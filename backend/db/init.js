const bcrypt = require('bcryptjs')
const pool   = require('./pool')

async function ensureColumn(tableName, columnName, alterSql) {
  const [cols] = await pool.query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [tableName, columnName]
  )
  if (!cols.length) {
    await pool.query(alterSql)
    console.log(`🔧 Added missing column ${tableName}.${columnName}`)
  }
}

async function ensureDatabaseReady() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        full_name     VARCHAR(100)              NOT NULL,
        email         VARCHAR(255)              NOT NULL UNIQUE,
        phone         CHAR(10)                  NOT NULL,
        password_hash VARCHAR(255)              NOT NULL,
        role          ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
        consent_at    DATETIME                  NOT NULL,
        created_at    DATETIME                  DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS salons (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name          VARCHAR(200) NOT NULL,
        address       VARCHAR(500) NOT NULL,
        phone         VARCHAR(20),
        description   TEXT,
        image_url     VARCHAR(500),
        rating        DECIMAL(2,1) DEFAULT 0.0,
        review_count  INT UNSIGNED DEFAULT 0,
        created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS services (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        salon_id      INT UNSIGNED      NOT NULL,
        name          VARCHAR(200)      NOT NULL,
        category      VARCHAR(100),
        price         DECIMAL(10,0)     NOT NULL,
        duration      SMALLINT UNSIGNED NOT NULL,
        FOREIGN KEY (salon_id) REFERENCES salons(id) ON DELETE CASCADE
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS beauticians (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        salon_id      INT UNSIGNED NOT NULL,
        name          VARCHAR(100) NOT NULL,
        specialty     VARCHAR(200),
        experience    VARCHAR(50),
        avatar_url    VARCHAR(500),
        FOREIGN KEY (salon_id) REFERENCES salons(id) ON DELETE CASCADE
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS beautician_services (
        beautician_id INT UNSIGNED NOT NULL,
        service_id    INT UNSIGNED NOT NULL,
        PRIMARY KEY (beautician_id, service_id),
        FOREIGN KEY (beautician_id) REFERENCES beauticians(id) ON DELETE CASCADE,
        FOREIGN KEY (service_id)    REFERENCES services(id)    ON DELETE CASCADE
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        booking_code  VARCHAR(30)  NOT NULL UNIQUE,
        user_id       INT UNSIGNED NOT NULL,
        salon_id      INT UNSIGNED NOT NULL,
        beautician_id INT UNSIGNED,
        booking_date  DATE         NOT NULL,
        start_time    TIME         NOT NULL,
        end_time      TIME         NOT NULL,
        total_price   DECIMAL(10,0) NOT NULL,
        status        ENUM('pending','confirmed','completed','cancelled') DEFAULT 'pending',
        admin_note    VARCHAR(500) NULL,
        created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id)       REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (salon_id)      REFERENCES salons(id),
        FOREIGN KEY (beautician_id) REFERENCES beauticians(id),
        INDEX idx_conflict (beautician_id, booking_date, start_time, end_time)
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS booking_services (
        booking_id    INT UNSIGNED NOT NULL,
        service_id    INT UNSIGNED NOT NULL,
        PRIMARY KEY (booking_id, service_id),
        FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
        FOREIGN KEY (service_id) REFERENCES services(id)
      ) ENGINE=InnoDB
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedbacks (
        id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        booking_id    INT UNSIGNED     NOT NULL UNIQUE,
        user_id       INT UNSIGNED     NOT NULL,
        rating        TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
        comment       VARCHAR(500),
        created_at    DATETIME         DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE
      ) ENGINE=InnoDB
    `)

    // Upgrade existing DBs if missing new columns
    await ensureColumn(
      'users',
      'role',
      `ALTER TABLE users ADD COLUMN role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer' AFTER password_hash`
    )
    await ensureColumn(
      'bookings',
      'admin_note',
      `ALTER TABLE bookings ADD COLUMN admin_note VARCHAR(500) NULL AFTER status`
    )

    // Seed salons if empty
    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM salons')
    if (total === 0) {
      await pool.query(`
        INSERT IGNORE INTO salons (id, name, address, phone, description, image_url, rating, review_count) VALUES
          (1, 'Bella Beauty Salon',     '123 Nguyễn Huệ, Q.1, TP.HCM',         '0348482495', 'Salon cao cấp, 10 năm kinh nghiệm.', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800', 4.9, 328),
          (2, 'Luxe Hair Studio',       '45 Lê Lợi, Q.1, TP.HCM',              '0348482495', 'Chuyên gia tóc người Hàn.',         'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', 4.8, 215),
          (3, 'Phan Thiet Spa & Beauty','78 Trần Phú, Phan Thiết, Bình Thuận', '0348482495', 'Spa thư giãn ven biển.',            'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800', 4.7, 189)
      `)

      await pool.query(`
        INSERT IGNORE INTO services (id, salon_id, name, category, price, duration) VALUES
          (1,  1,'Cắt tóc nữ','Tóc',200000,60),
          (2,  1,'Cắt tóc nam','Tóc',100000,30),
          (3,  1,'Nhuộm highlight','Tóc',800000,180),
          (4,  1,'Uốn tóc Hàn','Tóc',600000,120),
          (5,  1,'Nail gel cơ bản','Nail',150000,60),
          (6,  1,'Nail 3D Nhật','Nail',350000,90),
          (7,  1,'Massage thư giãn 60p','Spa',300000,60),
          (8,  1,'Chăm sóc da mặt','Spa',450000,90),
          (9,  1,'Làm sạch da chuyên sâu','Spa',550000,60),
          (10, 1,'Gội đầu dưỡng','Tóc',120000,45),
          (11, 2,'Cắt tóc sáng tạo','Tóc',350000,60),
          (12, 2,'Nhuộm balayage','Tóc',1200000,240),
          (13, 2,'Keratin treatment','Tóc',900000,180),
          (14, 2,'Phục hồi tóc hư','Tóc',500000,90),
          (15, 2,'Nail classic','Nail',120000,45),
          (16, 2,'Pedicure','Nail',200000,60),
          (17, 2,'Lash extension','Lash',400000,120),
          (18, 2,'Brow shaping','Brow',150000,45),
          (19, 2,'Gội đầu thảo dược','Tóc',150000,45),
          (20, 3,'Massage body 90p','Spa',500000,90),
          (21, 3,'Massage mặt','Spa',300000,60),
          (22, 3,'Tắm trắng','Spa',800000,120),
          (23, 3,'Đắp mặt nạ vàng 24k','Spa',600000,60),
          (24, 3,'Cắt tóc nữ','Tóc',180000,60),
          (25, 3,'Nail gel pháp','Nail',200000,75),
          (26, 3,'Triệt lông laser','Laser',1500000,60),
          (27, 3,'Điều trị mụn','Spa',450000,90),
          (28, 3,'Chăm sóc tóc hư tổn','Tóc',400000,60)
      `)

      await pool.query(`
        INSERT IGNORE INTO beauticians (id, salon_id, name, specialty, experience, avatar_url) VALUES
          (1, 1,'Trần Thị Hoa','Tóc & Nail','5 năm','https://i.pravatar.cc/80?img=1'),
          (2, 1,'Lê Thị Mai','Spa & Facial','7 năm','https://i.pravatar.cc/80?img=5'),
          (3, 1,'Phạm Thị Lan','Nail Art','3 năm','https://i.pravatar.cc/80?img=9'),
          (4, 2,'Kim Ji Young','Tóc Hàn Quốc','8 năm','https://i.pravatar.cc/80?img=10'),
          (5, 2,'Nguyễn Thị Bích','Màu tóc','4 năm','https://i.pravatar.cc/80?img=20'),
          (6, 2,'Trần Văn Minh','Styling','6 năm','https://i.pravatar.cc/80?img=30'),
          (7, 3,'Võ Thị Thu','Massage & Spa','10 năm','https://i.pravatar.cc/80?img=40'),
          (8, 3,'Lý Thị Ngọc','Chăm sóc da','5 năm','https://i.pravatar.cc/80?img=50'),
          (9, 3,'Đặng Thị Hương','Laser & Triệt lông','3 năm','https://i.pravatar.cc/80?img=60')
      `)

      await pool.query(`
        INSERT IGNORE INTO beautician_services (beautician_id, service_id) VALUES
          (1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(1,10),
          (2,7),(2,8),(2,9),(2,10),
          (3,5),(3,6),(3,1),(3,10),
          (4,11),(4,12),(4,13),(4,14),(4,19),
          (5,11),(5,12),(5,13),(5,14),(5,19),
          (6,11),(6,15),(6,16),(6,17),(6,18),(6,19),
          (7,20),(7,21),(7,22),(7,23),(7,27),
          (8,21),(8,22),(8,23),(8,24),(8,25),(8,27),(8,28),
          (9,20),(9,24),(9,25),(9,26),(9,28)
      `)
      console.log('🌱 Seeded initial salons, services, and beauticians')
    } else {
      // Cập nhật các SĐT mẫu mặc định ban đầu sang hotline chính thức của chủ salon
      await pool.query(
        `UPDATE salons SET phone = '0348482495' WHERE phone IN ('0901111111', '0902222222', '0903333333')`
      )
    }

    // Bootstrap Admin account from environment variables if provided
    const adminEmail    = process.env.ADMIN_EMAIL?.trim().toLowerCase()
    const adminPassword = process.env.ADMIN_PASSWORD
    const adminName     = process.env.ADMIN_NAME?.trim() || 'Chủ Salon (Admin)'
    const adminPhone    = process.env.ADMIN_PHONE?.trim() || '0900000000'

    if (adminEmail) {
      const [existing] = await pool.query('SELECT id, role FROM users WHERE email = ?', [adminEmail])
      if (existing.length > 0) {
        if (existing[0].role !== 'admin') {
          await pool.query(`UPDATE users SET role = 'admin' WHERE id = ?`, [existing[0].id])
          console.log(`👑 Promoted ${adminEmail} to admin`)
        }
      } else if (adminPassword && adminPassword.length >= 8) {
        const hash = await bcrypt.hash(adminPassword, 12)
        await pool.query(
          `INSERT INTO users (full_name, email, phone, password_hash, role, consent_at)
           VALUES (?, ?, ?, ?, 'admin', NOW())`,
          [adminName, adminEmail, adminPhone, hash]
        )
        console.log(`👑 Created admin account: ${adminEmail}`)
      }
    }

    console.log('✅ Database schema verified')
  } catch (err) {
    console.error('⚠️ Database auto-init skipped/error:', err.message)
  }
}

module.exports = { ensureDatabaseReady }
