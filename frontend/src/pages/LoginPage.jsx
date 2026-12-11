import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api, { isApiConfigured } from '../services/api'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const redirectTo = location.state?.from || '/'

  const [form, setForm]       = useState({ email: '', password: '' })
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [tilt, setTilt]       = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10
    setTilt({ x, y })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      toast.error('Vui lòng điền đầy đủ thông tin')
      return
    }
    setLoading(true)
    try {
      const res = await api.post('/auth/login', form)
      const userData = res.data.user
      login(userData, res.data.token)
      toast.success('Đăng nhập thành công! 🎉')
      navigate(userData?.role === 'admin' && redirectTo === '/' ? '/admin' : redirectTo)
    } catch (err) {
      if (err.response?.data?.message) {
        toast.error(err.response.data.message)
      } else {
        // Fallback demo mode khi Backend API chưa kết nối
        const isDemoAdmin = form.email.trim().toLowerCase() === 'admin@samsbeauty.vn'
        const mockUser = {
          id:        Date.now(),
          full_name: isDemoAdmin ? 'Chủ Salon (Admin)' : form.email.split('@')[0],
          email:     form.email.trim(),
          phone:     '0900000000',
          role:      isDemoAdmin ? 'admin' : 'customer',
        }
        const mockToken = 'demo_token_' + Date.now()
        login(mockUser, mockToken)
        toast.success(isDemoAdmin ? 'Đăng nhập Admin (Demo) thành công! 👑' : 'Đăng nhập thành công! 🎉')
        navigate(isDemoAdmin && redirectTo === '/' ? '/admin' : redirectTo)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4 py-8">
      {/* BG effects */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 animate-pulse pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
      <div className="fixed bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-10 animate-pulse pointer-events-none"
        style={{ background: 'radial-gradient(circle, #9333ea, transparent)', animationDelay: '1s' }} />

      <div
        className="w-full max-w-md"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: 'transform 0.3s ease',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="glass rounded-3xl p-8 border border-white/10 animate-slide-up"
          style={{ boxShadow: '0 25px 80px rgba(236,72,153,0.15), 0 0 0 1px rgba(255,255,255,0.05)' }}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
              style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(147,51,234,0.2))', border: '1px solid rgba(236,72,153,0.3)' }}>
              <Sparkles className="w-8 h-8 text-primary-400 animate-pulse-glow" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-white mb-1">Chào mừng lại!</h1>
            <p className="text-white/40 text-sm">Đăng nhập để tiếp tục</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-sm text-white/60 font-medium">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-glass pl-10"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-sm text-white/60 font-medium">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="input-glass pl-10 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-neon w-full mt-2 flex items-center justify-center gap-2 py-3.5"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2 relative z-10">
                  Đăng nhập
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          {!isApiConfigured && (
            <div className="mt-5 p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200/90 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
              <span>
                Đang ở <strong>Chế độ Demo</strong>: dùng email{' '}
                <code className="text-amber-300">admin@samsbeauty.vn</code> (mật khẩu bất kỳ) để xem trang Quản trị 3D.
              </span>
            </div>
          )}

          <p className="text-center text-sm text-white/40 mt-6">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
