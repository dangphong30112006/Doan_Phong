const express  = require('express')
const pool     = require('../db/pool')
const { auth } = require('../middlewares/auth')
const router   = express.Router()

function toMinutes(timeStr) {
  const [h, m] = String(timeStr).split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

function minutesToTime(totalMinutes) {
  const h = Math.floor(totalMinutes / 60) % 24
  const m = totalMinutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

// GET /api/bookings/booked-slots — lấy danh sách khung giờ đã bận để làm mờ trên lịch (AC-11.3)
router.get('/booked-slots', async (req, res) => {
  const salon_id      = parseInt(req.query.salon_id, 10)
  const date          = req.query.date
  const beautician_id = req.query.beautician_id ? parseInt(req.query.beautician_id, 10) : null

  if (!salon_id || !date) {
    return res.status(400).json({ message: 'Thiếu salon_id hoặc date' })
  }

  try {
    const params = [salon_id, date]
    let sql = `
      SELECT beautician_id,
             TIME_FORMAT(start_time, '%H:%i') AS start_time,
             TIME_FORMAT(end_time, '%H:%i')   AS end_time
      FROM bookings
      WHERE salon_id = ? AND booking_date = ? AND status != 'cancelled'
    `
    if (beautician_id) {
      sql += ' AND beautician_id = ?'
      params.push(beautician_id)
    }

    const [booked] = await pool.query(sql, params)
    const [beauticians] = await pool.query(
      'SELECT id FROM beauticians WHERE salon_id = ?',
      [salon_id]
    )

    res.json({
      booked,
      total_beauticians: beauticians.length,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// POST /api/bookings — tạo lịch hẹn (AC-09, AC-10.3, AC-11, AC-12, AC-13)
router.post('/', auth, async (req, res) => {
  const { salon_id, service_ids, beautician_id, booking_date, start_time } = req.body
  const user_id = req.user.id

  if (!salon_id || !Array.isArray(service_ids) || !service_ids.length || !booking_date || !start_time) {
    return res.status(400).json({ message: 'Thiếu thông tin đặt lịch' })
  }

  // Validate khoảng thời gian đặt: tối thiểu trước 2 giờ, tối đa 30 ngày (BR-07, BR-08)
  const bookingDateTime = new Date(`${booking_date}T${start_time}:00`)
  if (Number.isNaN(bookingDateTime.getTime())) {
    return res.status(400).json({ message: 'Ngày hoặc giờ không hợp lệ' })
  }
  const now        = Date.now()
  const minAllowed = new Date(now + 2 * 60 * 60 * 1000)
  const maxAllowed = new Date(now + 30 * 24 * 60 * 60 * 1000)
  if (bookingDateTime < minAllowed) {
    return res.status(400).json({ message: 'Phải đặt trước ít nhất 2 giờ' })
  }
  if (bookingDateTime > maxAllowed) {
    return res.status(400).json({ message: 'Chỉ được đặt trong vòng 30 ngày tới' })
  }

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    // Kiểm tra chống bấm Xác nhận hai lần liên tiếp (AC-12.3)
    const [recentSame] = await conn.query(
      `SELECT id, booking_code, total_price, beautician_id
       FROM bookings
       WHERE user_id = ? AND salon_id = ? AND booking_date = ? AND start_time = ?
         AND status != 'cancelled'
         AND created_at >= DATE_SUB(NOW(), INTERVAL 15 SECOND)
       LIMIT 1`,
      [user_id, salon_id, booking_date, `${start_time}:00`]
    )
    if (recentSame.length) {
      await conn.commit()
      return res.status(200).json({
        booking_id:   recentSame[0].id,
        booking_code: recentSame[0].booking_code,
        total_price:  Number(recentSame[0].total_price),
        duplicate_prevented: true,
      })
    }

    // Tính tổng giá & thời lượng tại server (BR-05)
    const uniqueServiceIds = [...new Set(service_ids.map(Number).filter(Boolean))]
    const placeholders     = uniqueServiceIds.map(() => '?').join(',')
    const [services]       = await conn.query(
      `SELECT id, price, duration FROM services WHERE id IN (${placeholders}) AND salon_id = ?`,
      [...uniqueServiceIds, salon_id]
    )
    if (services.length !== uniqueServiceIds.length) {
      await conn.rollback()
      return res.status(400).json({ message: 'Dịch vụ không hợp lệ cho salon này' })
    }

    const totalPrice    = services.reduce((s, x) => s + Number(x.price), 0)
    const totalDuration = services.reduce((s, x) => s + Number(x.duration), 0)
    const startMins     = toMinutes(start_time)
    const endTime       = minutesToTime(startMins + totalDuration)

    // Xác định beautician (chọn cụ thể hoặc "Bất kỳ" theo AC-10.3, AC-13.4)
    let assignedBeauticianId   = beautician_id ? parseInt(beautician_id, 10) : null
    let assignedBeauticianName = 'Bất kỳ'

    if (assignedBeauticianId) {
      const [[bRow]] = await conn.query(
        'SELECT id, name FROM beauticians WHERE id = ? AND salon_id = ?',
        [assignedBeauticianId, salon_id]
      )
      if (!bRow) {
        await conn.rollback()
        return res.status(400).json({ message: 'Beautician không thuộc salon này' })
      }
      assignedBeauticianName = bRow.name

      // Lock & kiểm trùng lịch beautician trong transaction (AC-13.3)
      const [conflict] = await conn.query(
        `SELECT id FROM bookings
         WHERE beautician_id = ? AND booking_date = ?
           AND status != 'cancelled'
           AND start_time < ? AND end_time > ?
         FOR UPDATE`,
        [assignedBeauticianId, booking_date, endTime, start_time]
      )
      if (conflict.length) {
        await conn.rollback()
        return res.status(409).json({ message: 'Khung giờ vừa được đặt, vui lòng chọn giờ khác' })
      }
    } else {
      // Chọn "Bất kỳ": tìm beautician đủ điều kiện (nếu có mapping) theo tên A-Z còn trống
      const [allBeauticians] = await conn.query(
        'SELECT id, name FROM beauticians WHERE salon_id = ? ORDER BY name ASC',
        [salon_id]
      )

      if (allBeauticians.length > 0) {
        const [mappings] = await conn.query(
          `SELECT bs.beautician_id, bs.service_id
           FROM beautician_services bs
           JOIN beauticians b ON b.id = bs.beautician_id
           WHERE b.salon_id = ?`,
          [salon_id]
        )

        let candidates = allBeauticians
        if (mappings.length > 0) {
          const skillsByBeautician = new Map()
          for (const m of mappings) {
            if (!skillsByBeautician.has(m.beautician_id)) {
              skillsByBeautician.set(m.beautician_id, new Set())
            }
            skillsByBeautician.get(m.beautician_id).add(m.service_id)
          }
          const qualified = allBeauticians.filter(b => {
            const skillSet = skillsByBeautician.get(b.id)
            return skillSet && uniqueServiceIds.every(sid => skillSet.has(sid))
          })
          if (qualified.length > 0) candidates = qualified
        }

        let found = null
        for (const candidate of candidates) {
          const [conflict] = await conn.query(
            `SELECT id FROM bookings
             WHERE beautician_id = ? AND booking_date = ?
               AND status != 'cancelled'
               AND start_time < ? AND end_time > ?
             FOR UPDATE`,
            [candidate.id, booking_date, endTime, start_time]
          )
          if (!conflict.length) {
            found = candidate
            break
          }
        }

        if (!found) {
          await conn.rollback()
          return res.status(409).json({ message: 'Khung giờ này tất cả beautician đều đã kín lịch, vui lòng chọn giờ khác' })
        }

        assignedBeauticianId   = found.id
        assignedBeauticianName = found.name
      }
    }

    const randomSuffix = Math.floor(100 + Math.random() * 900)
    const booking_code = `BK${Date.now().toString().slice(-6)}${randomSuffix}`

    const [result] = await conn.query(
      `INSERT INTO bookings (user_id, salon_id, beautician_id, booking_date, start_time, end_time, total_price, status, booking_code)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [user_id, salon_id, assignedBeauticianId, booking_date, start_time, endTime, totalPrice, booking_code]
    )
    const booking_id = result.insertId

    for (const sid of uniqueServiceIds) {
      await conn.query('INSERT INTO booking_services (booking_id, service_id) VALUES (?, ?)', [booking_id, sid])
    }

    await conn.commit()
    res.status(201).json({
      booking_id,
      booking_code,
      total_price:     totalPrice,
      total_duration:  totalDuration,
      end_time:        endTime,
      beautician_id:   assignedBeauticianId,
      beautician_name: assignedBeauticianName,
    })
  } catch (err) {
    await conn.rollback()
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  } finally {
    conn.release()
  }
})

// GET /api/bookings/my — lịch của chính user đang đăng nhập (AC-03, AC-14)
router.get('/my', auth, async (req, res) => {
  const user_id = req.user.id
  try {
    const [rows] = await pool.query(
      `SELECT b.id,
              b.booking_code,
              DATE_FORMAT(b.booking_date, '%Y-%m-%d') AS booking_date,
              TIME_FORMAT(b.start_time, '%H:%i')      AS start_time,
              TIME_FORMAT(b.end_time, '%H:%i')        AS end_time,
              b.total_price,
              b.status,
              b.admin_note,
              b.created_at,
              MAX(s.name)                             AS salon_name,
              MAX(s.address)                          AS salon_address,
              MAX(s.phone)                            AS salon_phone,
              IFNULL(MAX(bc.name), 'Bất kỳ')          AS beautician,
              GROUP_CONCAT(sv.name ORDER BY sv.id SEPARATOR ', ') AS services,
              MAX(f.id) IS NOT NULL                   AS has_feedback,
              MAX(f.rating)                           AS feedback_rating,
              MAX(f.comment)                          AS feedback_comment,
              MAX(f.created_at)                       AS feedback_created_at,
              (b.status != 'cancelled' AND NOW() > CONCAT(b.booking_date, ' ', b.end_time)) AS is_past,
              (b.status != 'cancelled' AND MAX(f.id) IS NULL AND NOW() > CONCAT(b.booking_date, ' ', b.end_time)) AS can_feedback
       FROM bookings b
       JOIN salons s ON s.id = b.salon_id
       LEFT JOIN beauticians bc ON bc.id = b.beautician_id
       LEFT JOIN booking_services bsv ON bsv.booking_id = b.id
       LEFT JOIN services sv ON sv.id = bsv.service_id
       LEFT JOIN feedbacks f ON f.booking_id = b.id
       WHERE b.user_id = ?
       GROUP BY b.id, b.booking_code, b.booking_date, b.start_time, b.end_time, b.total_price, b.status, b.admin_note, b.created_at
       ORDER BY (b.status != 'cancelled' AND NOW() <= CONCAT(b.booking_date, ' ', b.end_time)) DESC,
                b.booking_date DESC, b.start_time DESC`,
      [user_id]
    )

    const formatted = rows.map(r => ({
      ...r,
      total_price:  Number(r.total_price),
      has_feedback: Boolean(r.has_feedback),
      is_past:      Boolean(r.is_past),
      can_feedback: Boolean(r.can_feedback),
    }))

    res.json(formatted)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// GET /api/bookings/:id — chi tiết 1 lịch (IDOR protection -> trả 404 nếu không phải của user)
router.get('/:id', auth, async (req, res) => {
  const booking_id = parseInt(req.params.id, 10)
  const user_id    = req.user.id
  if (!booking_id) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })

  try {
    const [[booking]] = await pool.query(
      `SELECT b.id, b.booking_code,
              DATE_FORMAT(b.booking_date, '%Y-%m-%d') AS booking_date,
              TIME_FORMAT(b.start_time, '%H:%i')      AS start_time,
              TIME_FORMAT(b.end_time, '%H:%i')        AS end_time,
              b.total_price, b.status, b.admin_note, b.created_at,
              s.name AS salon_name, s.address AS salon_address, s.phone AS salon_phone,
              IFNULL(bc.name, 'Bất kỳ') AS beautician
       FROM bookings b
       JOIN salons s ON s.id = b.salon_id
       LEFT JOIN beauticians bc ON bc.id = b.beautician_id
       WHERE b.id = ? AND b.user_id = ?`,
      [booking_id, user_id]
    )
    if (!booking) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })

    const [services] = await pool.query(
      `SELECT sv.id, sv.name, sv.price, sv.duration
       FROM booking_services bsv
       JOIN services sv ON sv.id = bsv.service_id
       WHERE bsv.booking_id = ?`,
      [booking_id]
    )
    const [[feedback]] = await pool.query(
      'SELECT rating, comment, created_at FROM feedbacks WHERE booking_id = ?',
      [booking_id]
    )

    res.json({
      ...booking,
      total_price: Number(booking.total_price),
      services:    services.map(s => ({ ...s, price: Number(s.price) })),
      feedback:    feedback || null,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// POST /api/bookings/:id/feedback — gửi đánh giá cho lịch đã sử dụng (AC-16)
router.post('/:id/feedback', auth, async (req, res) => {
  const booking_id = parseInt(req.params.id, 10)
  const user_id    = req.user.id
  const { rating, comment } = req.body

  if (!rating || rating < 1 || rating > 5)
    return res.status(400).json({ message: 'Rating phải từ 1–5' })
  if (comment && comment.length > 500)
    return res.status(400).json({ message: 'Nhận xét tối đa 500 ký tự' })

  try {
    // Phải là lịch của chính user (IDOR)
    const [[booking]] = await pool.query(
      `SELECT id, user_id, status,
              (NOW() > CONCAT(booking_date, ' ', end_time)) AS is_past
       FROM bookings
       WHERE id = ? AND user_id = ?`,
      [booking_id, user_id]
    )
    if (!booking) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Không thể đánh giá lịch đã bị hủy' })
    }
    if (!booking.is_past && booking.status !== 'completed') {
      return res.status(400).json({ message: 'Chỉ có thể đánh giá sau khi đã sử dụng dịch vụ' })
    }

    // 1 feedback / lịch (BR-11)
    const [[existing]] = await pool.query(
      'SELECT id FROM feedbacks WHERE booking_id = ?', [booking_id]
    )
    if (existing) return res.status(409).json({ message: 'Lịch này đã có phản hồi rồi' })

    await pool.query(
      'INSERT INTO feedbacks (booking_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
      [booking_id, user_id, rating, (comment || '').trim()]
    )
    res.status(201).json({ message: 'Cảm ơn bạn đã đánh giá' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

module.exports = router
