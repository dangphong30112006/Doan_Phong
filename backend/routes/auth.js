const express  = require('express')
const bcrypt   = require('bcryptjs')
const jwt      = require('jsonwebtoken')
const { body, validationResult } = require('express-validator')
const pool     = require('../db/pool')
const { JWT_SECRET, JWT_EXPIRES } = require('../middlewares/auth')

const router = express.Router()

// Login attempt tracker — in-memory (cải thiện bằng Redis sau)
const loginAttempts = new Map()
const MAX_ATTEMPTS  = 5
const LOCK_MS       = 15 * 60 * 1000

// POST /api/auth/register
router.post('/register', [
  body('full_name').trim().notEmpty().withMessage('Họ tên không được trống'),
  body('email').isEmail().normalizeEmail().withMessage('Email không hợp lệ'),
  body('phone').matches(/^0\d{9}$/).withMessage('Số điện thoại phải 10 số, bắt đầu bằng 0'),
  body('password').isLength({ min: 8 }).matches(/(?=.*[a-zA-Z])(?=.*\d)/)
    .withMessage('Mật khẩu ít nhất 8 ký tự, có cả chữ và số'),
  body('consent').equals('true').withMessage('Phải đồng ý xử lý dữ liệu cá nhân'),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty())
    return res.status(400).json({ message: errors.array()[0].msg })

  const { full_name, email, phone, password, consent } = req.body
  try {
    const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', [email])
    if (rows.length) return res.status(409).json({ message: 'Email đã được sử dụng' })

    const hash = await bcrypt.hash(password, 12)
    const consent_at = new Date()
    const [result] = await pool.query(
      'INSERT INTO users (full_name, email, phone, password_hash, consent_at) VALUES (?, ?, ?, ?, ?)',
      [full_name, email, phone, hash, consent_at]
    )
    const user = { id: result.insertId, full_name, email }
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: JWT_EXPIRES })
    res.status(201).json({ user, token })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

// POST /api/auth/login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty())
    return res.status(400).json({ message: 'Email hoặc mật khẩu không hợp lệ' })

  const { email, password } = req.body
  const key = email.toLowerCase()

  // Check lock (AC-02.3)
  const record = loginAttempts.get(key) || { count: 0, lockedUntil: 0 }
  if (record.lockedUntil > Date.now())
    return res.status(429).json({ message: 'Tài khoản tạm khóa 15 phút do đăng nhập sai quá nhiều lần' })

  try {
    const [rows] = await pool.query(
      'SELECT id, full_name, email, password_hash FROM users WHERE email = ?', [email]
    )
    const user = rows[0]
    const valid = user && await bcrypt.compare(password, user.password_hash)

    if (!valid) {
      record.count++
      if (record.count >= MAX_ATTEMPTS) record.lockedUntil = Date.now() + LOCK_MS
      loginAttempts.set(key, record)
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' })
    }

    // Reset attempts
    loginAttempts.delete(key)
    const payload = { id: user.id, full_name: user.full_name, email: user.email }
    const token   = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES })
    res.json({ user: payload, token })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
})

module.exports = router
