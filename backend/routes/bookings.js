const express = require('express')
const pool    = require('../db/pool')
const { auth } = require('../middlewares/auth')
const router  = express.Router()

// POST /api/bookings  — tạo lịch
router.post('/', auth, async (req, res) => {
  const { salon_id, service_ids, beautician_id, booking_date, start_time } = req.body
  const user_id = req.user.id  // filter bởi req.user.id

  if (!service_ids?.length || !booking_date || !start_time)
    return res.status(400).json({ message: 'Thiếu thông tin đặt lịch' })

  // Validate booking_date: phải ít nhất 2 giờ từ hiện tại (BR-07)
  const bookingDateTime = new Date(`${booking_date}T${start_time}`)
  const minAllowed = new Date(Date.now() + 2 * 60 * 60 * 1000)
  const maxAllowed = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  if (bookingDateTime < minAllowed)
    return res.status(400).json({ message: 'Phải đặt trước ít nhất 2 giờ' })
  if (bookingDateTime > maxAllowed)
    return res.status(400).json({ message: 'Chỉ được đặt trong vòng 30 ngày tới' })

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    // Tính tổng thời gian & giá (tính ở server — không tin FE)
    const placeholders = service_ids.map(() => '?').join(',')
    const [services] = await conn.query(
      `SELECT id, price, duration FROM services WHERE id IN (${placeholders}) AND salon_id = ?`,
      [...service_ids, salon_id]
    )
    if (services.length !== service_ids.length)
      return res.status(400).json({ message: 'Dịch vụ không hợp lệ' })

    const totalPrice    = services.reduce((s, x) => s + Number(x.price),    0)
    const totalDuration = services.reduce((s, x) => s + Number(x.duration), 0)

    // Tính giờ kết thúc
    const endTime = new Date(bookingDateTime.getTime() + totalDuration * 60000)
      .toTimeString().slice(0, 5)

    // Kiểm trùng lịch beautician (BR-09, GAP-06)
    if (beautician_id) {
      const [conflict] = await conn.query(
        `SELECT id FROM bookings
         WHERE beautician_id = ? AND booking_date = ?
           AND status != 'cancelled'
           AND start_time < ? AND end_time > ?`,
        [beautician_id, booking_date, endTime, start_time]
      )
      if (conflict.length)
        return res.status(409).json({ message: 'Beautician đã có lịch trong khung giờ này' })
    }

    // Tạo booking code
    const booking_code = `BK${Date.now()}`

    const [result] = await conn.query(
      `INSERT INTO bookings (user_id, salon_id, beautician_id, booking_date, start_time, end_time, total_price, status, booking_code)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [user_id, salon_id, beautician_id || null, booking_date, start_time, endTime, totalPrice, booking_code]
    )
    const booking_id = result.insertId

    // Insert booking_services
    for (const sid of service_ids) {
      await conn.query('INSERT INTO booking_services (booking_id, service_id) VALUES (?, ?)', [booking_id, sid])
    }

    await conn.commit()
    res.status(201).json({ booking_id, booking_code, total_price: totalPrice })
  } catch (err) {
    await conn.rollback()
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  } finally {
    conn.release()
  }
})

// GET /api/bookings/my  — lịch của user đang đăng nhập
router.get('/my', auth, async (req, res) => {
  const user_id = req.user.id  // chỉ trả dữ liệu của chính user
  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.booking_code, b.booking_date, b.start_time, b.end_time, b.total_price, b.status,
              s.name AS salon_name,
              IFNULL(bc.name, 'Bất kỳ') AS beautician,
              GROUP_CONCAT(sv.name SEPARATOR ', ') AS services,
              NOW() > CONCAT(b.booking_date, ' ', b.end_time) AS can_feedback
       FROM bookings b
       JOIN salons s ON s.id = b.salon_id
       LEFT JOIN beauticians bc ON bc.id = b.beautician_id
       LEFT JOIN booking_services bsv ON bsv.booking_id = b.id
       LEFT JOIN services sv ON sv.id = bsv.service_id
       WHERE b.user_id = ?
       GROUP BY b.id
       ORDER BY b.booking_date DESC, b.start_time DESC`,
      [user_id]
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// POST /api/bookings/:id/feedback
router.post('/:id/feedback', auth, async (req, res) => {
  const booking_id = parseInt(req.params.id)
  const user_id    = req.user.id
  const { rating, comment } = req.body

  if (!rating || rating < 1 || rating > 5)
    return res.status(400).json({ message: 'Rating phải từ 1–5' })
  if (comment?.length > 500)
    return res.status(400).json({ message: 'Nhận xét tối đa 500 ký tự' })

  try {
    // Phải là lịch của chính user (IDOR)
    const [[booking]] = await pool.query(
      'SELECT id, user_id FROM bookings WHERE id = ? AND user_id = ?',
      [booking_id, user_id]
    )
    if (!booking) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })

    // 1 feedback / lịch (BR-11)
    const [[existing]] = await pool.query(
      'SELECT id FROM feedbacks WHERE booking_id = ?', [booking_id]
    )
    if (existing) return res.status(409).json({ message: 'Lịch này đã có phản hồi rồi' })

    await pool.query(
      'INSERT INTO feedbacks (booking_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
      [booking_id, user_id, rating, comment || '']
    )
    res.status(201).json({ message: 'Phản hồi đã được ghi nhận' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

module.exports = router
