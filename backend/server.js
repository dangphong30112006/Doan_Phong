require('dotenv').config()
const express  = require('express')
const cors     = require('cors')
const helmet   = require('helmet')
const rateLimit = require('express-rate-limit')

const authRoutes     = require('./routes/auth')
const salonRoutes    = require('./routes/salons')
const bookingRoutes  = require('./routes/bookings')

const app = express()

// Security
app.use(helmet())
app.use(express.json({ limit: '10kb' }))

// CORS
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  credentials: true,
}))

// Rate limit — 100 req/15min per IP (NFR-2)
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: 'Quá nhiều yêu cầu, vui lòng thử lại sau.' },
}))

// Routes
app.use('/api/auth',     authRoutes)
app.use('/api/salons',   salonRoutes)
app.use('/api/bookings', bookingRoutes)

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }))

// 404
app.use((req, res) => res.status(404).json({ message: 'Route không tồn tại' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ message: err.message || 'Lỗi server' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 SAMS API running on port ${PORT}`))
