require('dotenv').config()
const express   = require('express')
const cors      = require('cors')
const helmet    = require('helmet')
const rateLimit = require('express-rate-limit')

const pool                    = require('./db/pool')
const { ensureDatabaseReady } = require('./db/init')
const authRoutes              = require('./routes/auth')
const salonRoutes             = require('./routes/salons')
const bookingRoutes           = require('./routes/bookings')
const adminRoutes             = require('./routes/admin')

const app = express()

// Tin cậy reverse proxy (Render / Vercel / Nginx) để express-rate-limit hoạt động chuẩn
app.set('trust proxy', 1)

// Security
app.use(helmet())
app.use(express.json({ limit: '10kb' }))

// CORS (hỗ trợ nhiều domain phân tách bằng dấu phẩy trong CLIENT_ORIGIN)
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:3000,http://localhost:5173')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true)
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new Error('Origin không được phép bởi CORS'))
  },
  credentials: true,
}))

// Rate limit — 200 req/15min per IP (NFR-2)
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Quá nhiều yêu cầu, vui lòng thử lại sau.' },
}))

// Routes
app.use('/api/auth',     authRoutes)
app.use('/api/salons',   salonRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/admin',    adminRoutes)

// Health check
const healthHandler = async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', db: 'connected', time: new Date().toISOString() })
  } catch (err) {
    res.status(503).json({ status: 'degraded', db: 'disconnected', message: err.message })
  }
}
app.get('/health',     healthHandler)
app.get('/api/health', healthHandler)

// 404
app.use((req, res) => res.status(404).json({ message: 'Route không tồn tại' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ message: err.message || 'Lỗi server' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, async () => {
  console.log(`🚀 SAMS API running on port ${PORT}`)
  await ensureDatabaseReady()
})
