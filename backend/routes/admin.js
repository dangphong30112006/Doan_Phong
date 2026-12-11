const express = require('express')
const pool    = require('../db/pool')
const { auth, requireAdmin } = require('../middlewares/auth')

const router = express.Router()

// Tất cả route trong /api/admin đều bắt buộc đăng nhập + quyền admin
router.use(auth, requireAdmin)

// GET /api/admin/stats — Thống kê tổng quan cho Admin Dashboard
router.get('/stats', async (req, res) => {
  try {
    const [[bookingStats]] = await pool.query(`
      SELECT
        COUNT(*) AS totalBookings,
        SUM(CASE WHEN status = 'pending'   THEN 1 ELSE 0 END) AS pendingCount,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS confirmedCount,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completedCount,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelledCount,
        COALESCE(SUM(CASE WHEN status IN ('confirmed', 'completed') THEN total_price ELSE 0 END), 0) AS totalRevenue
      FROM bookings
    `)
    const [[{ totalUsers }]]  = await pool.query('SELECT COUNT(*) AS totalUsers FROM users')
    const [[{ totalSalons }]] = await pool.query('SELECT COUNT(*) AS totalSalons FROM salons')

    res.json({
      totalBookings:  Number(bookingStats.totalBookings  || 0),
      pendingCount:   Number(bookingStats.pendingCount   || 0),
      confirmedCount: Number(bookingStats.confirmedCount || 0),
      completedCount: Number(bookingStats.completedCount || 0),
      cancelledCount: Number(bookingStats.cancelledCount || 0),
      totalRevenue:   Number(bookingStats.totalRevenue   || 0),
      totalUsers:     Number(totalUsers || 0),
      totalSalons:    Number(totalSalons || 0),
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server khi tải thống kê' })
  }
})

// GET /api/admin/bookings — Xem toàn bộ lịch hẹn của tất cả khách hàng
router.get('/bookings', async (req, res) => {
  const { status = 'all', q = '', date = '' } = req.query

  try {
    const conditions = []
    const params     = []

    if (status && status !== 'all') {
      conditions.push('b.status = ?')
      params.push(status)
    }

    if (date) {
      conditions.push('b.booking_date = ?')
      params.push(date)
    }

    if (q && q.trim()) {
      const like = `%${q.trim()}%`
      conditions.push(`(
        b.booking_code LIKE ?
        OR u.full_name LIKE ?
        OR u.phone LIKE ?
        OR u.email LIKE ?
        OR s.name LIKE ?
      )`)
      params.push(like, like, like, like, like)
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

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
              MAX(u.id)        AS customer_id,
              MAX(u.full_name) AS customer_name,
              MAX(u.email)     AS customer_email,
              MAX(u.phone)     AS customer_phone,
              b.salon_id,
              MAX(s.name)      AS salon_name,
              b.beautician_id,
              IFNULL(MAX(bc.name), 'Bất kỳ') AS beautician_name,
              GROUP_CONCAT(sv.name ORDER BY sv.id SEPARATOR ', ') AS services,
              MAX(f.rating)    AS feedback_rating,
              MAX(f.comment)   AS feedback_comment
       FROM bookings b
       JOIN users u ON u.id = b.user_id
       JOIN salons s ON s.id = b.salon_id
       LEFT JOIN beauticians bc ON bc.id = b.beautician_id
       LEFT JOIN booking_services bsv ON bsv.booking_id = b.id
       LEFT JOIN services sv ON sv.id = bsv.service_id
       LEFT JOIN feedbacks f ON f.booking_id = b.id
       ${whereClause}
       GROUP BY b.id, b.booking_code, b.booking_date, b.start_time, b.end_time,
                b.total_price, b.status, b.admin_note, b.created_at, b.salon_id, b.beautician_id
       ORDER BY FIELD(b.status, 'pending', 'confirmed', 'completed', 'cancelled'),
                b.booking_date DESC, b.start_time DESC`,
      params
    )

    res.json(rows.map(r => ({
      ...r,
      total_price: Number(r.total_price),
    })))
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server khi tải danh sách lịch hẹn' })
  }
})

// PATCH /api/admin/bookings/:id/status — Xác nhận / Từ chối / Hủy / Hoàn thành lịch hẹn
router.patch('/bookings/:id/status', async (req, res) => {
  const bookingId = parseInt(req.params.id, 10)
  const { status, admin_note } = req.body

  const ALLOWED_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled']
  if (!bookingId || !ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ message: 'Trạng thái không hợp lệ' })
  }

  if (admin_note && admin_note.length > 500) {
    return res.status(400).json({ message: 'Ghi chú tối đa 500 ký tự' })
  }

  try {
    const [[existing]] = await pool.query(
      `SELECT id, beautician_id, booking_date, start_time, end_time, status
       FROM bookings WHERE id = ?`,
      [bookingId]
    )
    if (!existing) {
      return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })
    }

    // Nếu khôi phục/xác nhận lại từ trạng thái cancelled, kiểm tra có trùng với lịch active khác không
    if (existing.status === 'cancelled' && (status === 'confirmed' || status === 'pending') && existing.beautician_id) {
      const [conflict] = await pool.query(
        `SELECT id FROM bookings
         WHERE id != ? AND beautician_id = ? AND booking_date = ?
           AND status != 'cancelled'
           AND start_time < ? AND end_time > ?`,
        [bookingId, existing.beautician_id, existing.booking_date, existing.end_time, existing.start_time]
      )
      if (conflict.length) {
        return res.status(409).json({
          message: 'Không thể khôi phục/xác nhận vì beautician đã có lịch khác trùng khung giờ này'
        })
      }
    }

    const noteValue = admin_note !== undefined ? (admin_note || null) : existing.admin_note
    await pool.query(
      'UPDATE bookings SET status = ?, admin_note = ? WHERE id = ?',
      [status, noteValue, bookingId]
    )

    res.json({
      id: bookingId,
      status,
      admin_note: noteValue,
      message: 'Cập nhật trạng thái lịch hẹn thành công',
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server khi cập nhật lịch hẹn' })
  }
})

// DELETE /api/admin/bookings/:id — Xóa vĩnh viễn lịch hẹn
router.delete('/bookings/:id', async (req, res) => {
  const bookingId = parseInt(req.params.id, 10)
  if (!bookingId) {
    return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })
  }

  try {
    const [result] = await pool.query('DELETE FROM bookings WHERE id = ?', [bookingId])
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' })
    }
    res.json({ id: bookingId, message: 'Đã xóa lịch hẹn thành công' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server khi xóa lịch hẹn' })
  }
})

// GET /api/admin/users — Danh sách khách hàng (không bao giờ trả password_hash)
router.get('/users', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, full_name, email, phone, role, created_at
       FROM users
       ORDER BY created_at DESC`
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server khi tải người dùng' })
  }
})

module.exports = router
