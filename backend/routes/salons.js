const express = require('express')
const pool    = require('../db/pool')
const router  = express.Router()

// GET /api/salons — danh sách salon (tìm kiếm, phân trang 12 salon/trang, sắp A–Z theo AC-04.1)
router.get('/', async (req, res) => {
  const { q = '', page = 1, limit = 12 } = req.query
  const pageNum  = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12))
  const offset   = (pageNum - 1) * limitNum

  try {
    const like = `%${q.trim()}%`
    const [rows] = await pool.query(
      `SELECT s.id,
              s.name,
              s.address,
              s.phone,
              s.rating,
              s.review_count,
              s.image_url,
              COUNT(DISTINCT sv.id) AS service_count,
              GROUP_CONCAT(DISTINCT sv.category ORDER BY sv.category SEPARATOR ',') AS categories
       FROM salons s
       LEFT JOIN services sv ON sv.salon_id = s.id
       WHERE s.name LIKE ? OR s.address LIKE ?
       GROUP BY s.id, s.name, s.address, s.phone, s.rating, s.review_count, s.image_url
       ORDER BY s.name ASC
       LIMIT ? OFFSET ?`,
      [like, like, limitNum, offset]
    )

    const formatted = rows.map(r => ({
      id:           r.id,
      name:         r.name,
      address:      r.address,
      phone:        r.phone,
      rating:       Number(r.rating || 0),
      review_count: r.review_count || 0,
      reviews:      r.review_count || 0,
      image_url:    r.image_url,
      image:        r.image_url,
      services:     Number(r.service_count || 0),
      tags:         r.categories ? r.categories.split(',').filter(Boolean) : ['Làm đẹp'],
    }))

    res.json(formatted)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// GET /api/salons/:id — chi tiết salon + services + beauticians + skill mapping
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10)
  if (!id) return res.status(404).json({ message: 'Không tìm thấy salon' })

  try {
    const [[salon]] = await pool.query('SELECT * FROM salons WHERE id = ?', [id])
    if (!salon) return res.status(404).json({ message: 'Không tìm thấy salon' })

    const [services] = await pool.query(
      'SELECT id, salon_id, name, category, price, duration FROM services WHERE salon_id = ? ORDER BY category, name',
      [id]
    )
    const [beauticians] = await pool.query(
      'SELECT id, name, specialty, experience, avatar_url FROM beauticians WHERE salon_id = ? ORDER BY name ASC',
      [id]
    )
    const [mappings] = await pool.query(
      `SELECT bs.beautician_id, bs.service_id
       FROM beautician_services bs
       JOIN beauticians b ON b.id = bs.beautician_id
       WHERE b.salon_id = ?`,
      [id]
    )

    const serviceMap = new Map()
    for (const m of mappings) {
      if (!serviceMap.has(m.beautician_id)) serviceMap.set(m.beautician_id, [])
      serviceMap.get(m.beautician_id).push(m.service_id)
    }

    const enrichedBeauticians = beauticians.map(b => ({
      ...b,
      avatar:      b.avatar_url,
      service_ids: serviceMap.get(b.id) || [],
    }))

    res.json({
      ...salon,
      image:       salon.image_url,
      reviews:     salon.review_count,
      rating:      Number(salon.rating || 0),
      services:    services.map(s => ({ ...s, price: Number(s.price), duration: Number(s.duration) })),
      beauticians: enrichedBeauticians,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

module.exports = router
