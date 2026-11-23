-- ============================================================
-- SAMS-2026 Beauty Salon Management System — MySQL Schema
-- Stack: MySQL 8.0+ / TiDB Cloud / Aiven
-- ============================================================

CREATE DATABASE IF NOT EXISTS sams_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sams_db;

-- Users (US-01, US-02)
CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100)        NOT NULL,
  email         VARCHAR(255)        NOT NULL UNIQUE,
  phone         CHAR(10)            NOT NULL,          -- 10 số, bắt đầu 0 (BR-02)
  password_hash VARCHAR(255)        NOT NULL,
  consent_at    DATETIME            NOT NULL,          -- thời điểm đồng ý PDPA (BR-13, AC-01.4)
  created_at    DATETIME            DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_phone CHECK (phone REGEXP '^0[0-9]{9}$')
) ENGINE=InnoDB;

-- Salons (US-04, US-05)
CREATE TABLE salons (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(200)        NOT NULL,
  address       VARCHAR(500)        NOT NULL,
  phone         VARCHAR(20),
  description   TEXT,
  image_url     VARCHAR(500),
  rating        DECIMAL(2,1)        DEFAULT 0.0,
  review_count  INT UNSIGNED        DEFAULT 0,
  created_at    DATETIME            DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Services (US-06)
CREATE TABLE services (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  salon_id      INT UNSIGNED        NOT NULL,
  name          VARCHAR(200)        NOT NULL,
  category      VARCHAR(100),
  price         DECIMAL(10,0)       NOT NULL,          -- VND, tính ở server
  duration      SMALLINT UNSIGNED   NOT NULL,          -- phút
  FOREIGN KEY (salon_id) REFERENCES salons(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Beauticians (US-07)
CREATE TABLE beauticians (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  salon_id      INT UNSIGNED        NOT NULL,
  name          VARCHAR(100)        NOT NULL,
  specialty     VARCHAR(200),
  experience    VARCHAR(50),
  avatar_url    VARCHAR(500),
  FOREIGN KEY (salon_id) REFERENCES salons(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Beautician ↔ Service (GAP-05)
CREATE TABLE beautician_services (
  beautician_id INT UNSIGNED NOT NULL,
  service_id    INT UNSIGNED NOT NULL,
  PRIMARY KEY (beautician_id, service_id),
  FOREIGN KEY (beautician_id) REFERENCES beauticians(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id)    REFERENCES services(id)    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Bookings (US-09–US-13)
CREATE TABLE bookings (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_code  VARCHAR(30)         NOT NULL UNIQUE,
  user_id       INT UNSIGNED        NOT NULL,
  salon_id      INT UNSIGNED        NOT NULL,
  beautician_id INT UNSIGNED,                          -- NULL = "bất kỳ" (BR-06)
  booking_date  DATE                NOT NULL,
  start_time    TIME                NOT NULL,
  end_time      TIME                NOT NULL,
  total_price   DECIMAL(10,0)       NOT NULL,          -- tính ở server (BR không trao FE)
  status        ENUM('pending','confirmed','completed','cancelled') DEFAULT 'pending',
  created_at    DATETIME            DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)       REFERENCES users(id),
  FOREIGN KEY (salon_id)      REFERENCES salons(id),
  FOREIGN KEY (beautician_id) REFERENCES beauticians(id),
  -- Chống trùng lịch cùng beautician (BR-09)
  INDEX idx_conflict (beautician_id, booking_date, start_time, end_time)
) ENGINE=InnoDB;

-- Booking ↔ Services (many-to-many)
CREATE TABLE booking_services (
  booking_id    INT UNSIGNED NOT NULL,
  service_id    INT UNSIGNED NOT NULL,
  PRIMARY KEY (booking_id, service_id),
  FOREIGN KEY (booking_id)  REFERENCES bookings(id)  ON DELETE CASCADE,
  FOREIGN KEY (service_id)  REFERENCES services(id)
) ENGINE=InnoDB;

-- Feedbacks (US-16, BR-11)
CREATE TABLE feedbacks (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id    INT UNSIGNED        NOT NULL UNIQUE,   -- 1 feedback / lịch (BR-11)
  user_id       INT UNSIGNED        NOT NULL,
  rating        TINYINT UNSIGNED    NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment       VARCHAR(500),                          -- tối đa 500 ký tự (AC-16.3)
  created_at    DATETIME            DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)    REFERENCES users(id)
) ENGINE=InnoDB;

-- ============================================================
-- SEED DATA (3 salon, mỗi salon ≥ 8 dịch vụ, ≥ 3 beautician)
-- ============================================================

INSERT INTO salons (name, address, phone, description, image_url, rating, review_count) VALUES
  ('Bella Beauty Salon',      '123 Nguyễn Huệ, Q.1, TP.HCM',           '0901111111', 'Salon cao cấp, 10 năm kinh nghiệm.', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800', 4.9, 328),
  ('Luxe Hair Studio',         '45 Lê Lợi, Q.1, TP.HCM',                '0902222222', 'Chuyên gia tóc người Hàn.', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', 4.8, 215),
  ('Phan Thiet Spa & Beauty',  '78 Trần Phú, Phan Thiết, Bình Thuận',   '0903333333', 'Spa thư giãn ven biển.', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800', 4.7, 189);

-- Services salon 1
INSERT INTO services (salon_id, name, category, price, duration) VALUES
  (1,'Cắt tóc nữ','Tóc',200000,60),(1,'Cắt tóc nam','Tóc',100000,30),
  (1,'Nhuộm highlight','Tóc',800000,180),(1,'Uốn tóc Hàn','Tóc',600000,120),
  (1,'Nail gel cơ bản','Nail',150000,60),(1,'Nail 3D Nhật','Nail',350000,90),
  (1,'Massage thư giãn 60p','Spa',300000,60),(1,'Chăm sóc da mặt','Spa',450000,90),
  (1,'Làm sạch da chuyên sâu','Spa',550000,60),(1,'Gội đầu dưỡng','Tóc',120000,45);

-- Services salon 2
INSERT INTO services (salon_id, name, category, price, duration) VALUES
  (2,'Cắt tóc sáng tạo','Tóc',350000,60),(2,'Nhuộm balayage','Tóc',1200000,240),
  (2,'Keratin treatment','Tóc',900000,180),(2,'Phục hồi tóc hư','Tóc',500000,90),
  (2,'Nail classic','Nail',120000,45),(2,'Pedicure','Nail',200000,60),
  (2,'Lash extension','Lash',400000,120),(2,'Brow shaping','Brow',150000,45),
  (2,'Gội đầu thảo dược','Tóc',150000,45);

-- Services salon 3
INSERT INTO services (salon_id, name, category, price, duration) VALUES
  (3,'Massage body 90p','Spa',500000,90),(3,'Massage mặt','Spa',300000,60),
  (3,'Tắm trắng','Spa',800000,120),(3,'Đắp mặt nạ vàng 24k','Spa',600000,60),
  (3,'Cắt tóc nữ','Tóc',180000,60),(3,'Nail gel pháp','Nail',200000,75),
  (3,'Triệt lông laser','Laser',1500000,60),(3,'Điều trị mụn','Spa',450000,90),
  (3,'Chăm sóc tóc hư tổn','Tóc',400000,60);

-- Beauticians salon 1
INSERT INTO beauticians (salon_id, name, specialty, experience, avatar_url) VALUES
  (1,'Trần Thị Hoa','Tóc & Nail','5 năm','https://i.pravatar.cc/80?img=1'),
  (1,'Lê Thị Mai','Spa & Facial','7 năm','https://i.pravatar.cc/80?img=5'),
  (1,'Phạm Thị Lan','Nail Art','3 năm','https://i.pravatar.cc/80?img=9');

-- Beauticians salon 2
INSERT INTO beauticians (salon_id, name, specialty, experience, avatar_url) VALUES
  (2,'Kim Ji Young','Tóc Hàn Quốc','8 năm','https://i.pravatar.cc/80?img=10'),
  (2,'Nguyễn Thị Bích','Màu tóc','4 năm','https://i.pravatar.cc/80?img=20'),
  (2,'Trần Văn Minh','Styling','6 năm','https://i.pravatar.cc/80?img=30');

-- Beauticians salon 3
INSERT INTO beauticians (salon_id, name, specialty, experience, avatar_url) VALUES
  (3,'Võ Thị Thu','Massage & Spa','10 năm','https://i.pravatar.cc/80?img=40'),
  (3,'Lý Thị Ngọc','Chăm sóc da','5 năm','https://i.pravatar.cc/80?img=50'),
  (3,'Đặng Thị Hương','Laser & Triệt lông','3 năm','https://i.pravatar.cc/80?img=60');
