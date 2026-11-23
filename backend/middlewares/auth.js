const jwt = require('jsonwebtoken')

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

module.exports = { auth, JWT_SECRET, JWT_EXPIRES }
