import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import SalonsPage from './pages/SalonsPage'
import SalonDetailPage from './pages/SalonDetailPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BookingPage from './pages/BookingPage'
import MyBookingsPage from './pages/MyBookingsPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import ParticleBackground from './components/ParticleBackground'
import api from './services/api'

// Auth context
export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

function PrivateRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  return user
    ? children
    : <Navigate to="/login" state={{ from: location.pathname }} replace />
}

function AdminRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="glass rounded-3xl p-8 max-w-md text-center border border-rose-500/30">
          <h2 className="font-serif text-2xl font-bold text-white mb-2">Không có quyền truy cập</h2>
          <p className="text-white/50 text-sm mb-6">
            Khu vực này chỉ dành riêng cho tài khoản Chủ Salon (Admin).
          </p>
          <Link to="/" className="btn-neon inline-block px-6 py-2.5 text-sm">
            <span className="relative z-10">Về trang chủ</span>
          </Link>
        </div>
      </div>
    )
  }

  return children
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('sams_user')
      return stored ? JSON.parse(stored) : null
    } catch { return null }
  })

  // Đồng bộ role & thông tin user mới nhất từ server nếu đang dùng JWT thật
  useEffect(() => {
    const token = localStorage.getItem('sams_token')
    if (!token || token.startsWith('demo_token_')) return

    api.get('/auth/me')
      .then(res => {
        if (res.data?.user) {
          localStorage.setItem('sams_user', JSON.stringify(res.data.user))
          setUser(res.data.user)
        }
      })
      .catch(() => {})
  }, [])

  const login = (userData, token) => {
    localStorage.setItem('sams_user', JSON.stringify(userData))
    localStorage.setItem('sams_token', token)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('sams_user')
    localStorage.removeItem('sams_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {/* Animated particle background */}
      <ParticleBackground />

      {/* Main layout */}
      <div className="relative z-10 min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/"           element={<HomePage />} />
            <Route path="/salons"     element={<SalonsPage />} />
            <Route path="/salons/:id" element={<SalonDetailPage />} />
            <Route path="/login"      element={<LoginPage />} />
            <Route path="/register"   element={<RegisterPage />} />
            <Route path="/booking/:salonId" element={
              <PrivateRoute><BookingPage /></PrivateRoute>
            } />
            <Route path="/my-bookings" element={
              <PrivateRoute><MyBookingsPage /></PrivateRoute>
            } />
            <Route path="/admin" element={
              <AdminRoute><AdminDashboardPage /></AdminRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  )
}
