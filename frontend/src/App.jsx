import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import SalonsPage from './pages/SalonsPage'
import SalonDetailPage from './pages/SalonDetailPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BookingPage from './pages/BookingPage'
import MyBookingsPage from './pages/MyBookingsPage'
import ParticleBackground from './components/ParticleBackground'

// Auth context
export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('sams_user')
      return stored ? JSON.parse(stored) : null
    } catch { return null }
  })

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
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  )
}
