const express = require('express')
const pool    = require('../db/pool')
const router  = express.Router()

// GET /api/salons  — danh sách salon (có filter, phân trang US-08)
router.get('/', async (req, res) => {
  const { q = '', page = 1, limit = 12 } = req.query
  const offset = (parseInt(page) - 1) * parseInt(limit)
  try {
    const like = `%${q}%`
    const [rows] = await pool.query(
      `SELECT id, name, address, phone, rating, review_count, image_url
       FROM salons
       WHERE name LIKE ? OR address LIKE ?
       ORDER BY rating DESC
       LIMIT ? OFFSET ?`,
      [like, like, parseInt(limit), offset]
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// GET /api/salons/:id  — chi tiết salon + services + beauticians
router.get('/:id', async (req, res) => {
  const { id } = req.params
  try {
    const [[salon]] = await pool.query(
      'SELECT * FROM salons WHERE id = ?', [id]
    )
    if (!salon) return res.status(404).json({ message: 'Không tìm thấy salon' })

    const [services]    = await pool.query('SELECT * FROM services WHERE salon_id = ?', [id])
    const [beauticians] = await pool.query('SELECT id, name, specialty, experience, avatar_url FROM beauticians WHERE salon_id = ?', [id])

    res.json({ ...salon, services, beauticians })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

module.exports = router
