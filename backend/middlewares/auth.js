const jwt  = require('jsonwebtoken')
const pool = require('../db/pool')

const JWT_SECRET  = process.env.JWT_SECRET  || 'sams_dev_secret_change_in_prod'
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d'

const auth = (req, res, next) => {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer '))
    return res.status(401).json({ message: 'Yêu cầu xác thực' })

  try {
    const token = header.split(' ')[1]
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ message: 'Token không hợp lệ hoặc đã hết hạn' })
  }
}

const requireAdmin = async (req, res, next) => {
  if (!req.user?.id) {
    return res.status(401).json({ message: 'Yêu cầu xác thực' })
  }
  try {
    const [[user]] = await pool.query(
      'SELECT id, full_name, email, role FROM users WHERE id = ?',
      [req.user.id]
    )
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ tài khoản Quản trị viên (Admin) mới có quyền truy cập' })
    }
    req.user.role = user.role
    next()
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi kiểm tra quyền quản trị' })
  }
}

module.exports = { auth, requireAdmin, JWT_SECRET, JWT_EXPIRES }
