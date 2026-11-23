import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { Sparkles, Menu, X, LogOut, Calendar, User } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { to: '/',        label: 'Trang chủ' },
    { to: '/salons',  label: 'Salon' },
  ]

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <nav className={`navbar transition-all duration-500 ${scrolled ? 'shadow-2xl' : ''}`}>
      <div className="container-custom flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Sparkles className="w-7 h-7 text-primary-400 group-hover:text-primary-300 transition-colors" />
            <div className="absolute inset-0 blur-md bg-primary-500/40 group-hover:bg-primary-500/60 transition-all rounded-full" />
          </div>
          <span className="font-serif text-xl font-bold">
            <span className="text-white">SAMS</span>
            <span className="text-neon ml-1">Beauty</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-all duration-300 relative group ${
                location.pathname === link.to
                  ? 'text-primary-400'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary-400 transition-all duration-300 ${
                location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 glass rounded-xl hover:border-primary-500/40 transition-all duration-300"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center text-xs font-bold">
                  {user.full_name?.[0] || user.email?.[0] || 'U'}
                </div>
                <span className="text-sm text-white/80">{user.full_name || user.email}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 glass rounded-xl border border-white/10 overflow-hidden z-50 animate-slide-up">
                  <Link
                    to="/my-bookings"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-primary-400 transition-colors"
                  >
                    <Calendar className="w-4 h-4" /> Lịch của tôi
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-outline-neon text-sm py-2 px-5">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn-neon text-sm py-2 px-5">
                <span>Đăng ký</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 glass rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 backdrop-blur-xl bg-salon-dark/90 animate-slide-up">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`py-2 text-sm font-medium ${
                  location.pathname === link.to ? 'text-primary-400' : 'text-white/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/5 pt-3 flex flex-col gap-2">
              {user ? (
                <>
                  <Link to="/my-bookings" onClick={() => setMobileOpen(false)} className="btn-outline-neon text-sm py-2 text-center">
                    Lịch của tôi
                  </Link>
                  <button onClick={handleLogout} className="text-sm text-red-400 py-2">
                    Đăng xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login"    onClick={() => setMobileOpen(false)} className="btn-outline-neon text-sm py-2 text-center">Đăng nhập</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-neon text-sm py-2 text-center"><span>Đăng ký</span></Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
