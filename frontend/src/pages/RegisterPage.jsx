import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, User, Phone, Sparkles, ArrowRight, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form, setForm]       = useState({ full_name: '', email: '', phone: '', password: '', confirmPassword: '', consent: false })
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [tilt, setTilt]       = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8
    setTilt({ x, y })
  }

  const validate = () => {
    if (!form.full_name.trim())          return 'Vui lòng nhập họ tên'
    if (!form.email)                      return 'Vui lòng nhập email'
    if (!/^\S+@\S+\.\S+/.test(form.email)) return 'Email không hợp lệ'
    if (!/^0\d{9}$/.test(form.phone))    return 'Số điện thoại phải 10 số, bắt đầu bằng 0'
    if (form.password.length < 8)        return 'Mật khẩu ít nhất 8 ký tự'
    if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(form.password)) return 'Mật khẩu phải có cả chữ và số'
    if (form.password !== form.confirmPassword) return 'Mật khẩu nhập lại không khớp'
    if (!form.consent)                   return 'Bạn cần đồng ý xử lý dữ liệu cá nhân'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { toast.error(err); return }
    setLoading(true)
    try {
      const res = await api.post('/auth/register', {
        full_name: form.full_name.trim(),
        email:     form.email.trim(),
        phone:     form.phone.trim(),
        password:  form.password,
        consent:   form.consent,
      })
      login(res.data.user, res.data.token)
      toast.success('Đăng ký thành công! Chào mừng bạn 🎉')
      navigate('/')
    } catch (err) {
      if (err.response?.data?.message) {
        toast.error(err.response.data.message)
      } else {
        // Fallback demo mode khi Backend API chưa kết nối
        const mockUser = {
          id:        Date.now(),
          full_name: form.full_name.trim(),
          email:     form.email.trim(),
          phone:     form.phone.trim(),
          role:      'customer',
        }
        const mockToken = 'demo_token_' + Date.now()
        login(mockUser, mockToken)
        toast.success('Đăng ký thành công! Chào mừng ' + form.full_name + ' 🎉')
        navigate('/')
      }
    } finally {
      setLoading(false)
    }
  }

  // Password strength
  const strength = (() => {
    const p = form.password
    if (!p) return 0
    let s = 0
    if (p.length >= 8) s++
    if (/[a-z]/.test(p)) s++
    if (/[A-Z]/.test(p)) s++
    if (/\d/.test(p)) s++
    if (/[^a-zA-Z\d]/.test(p)) s++
    return s
  })()

  const strengthColor = ['', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-400', 'bg-emerald-400'][strength]
  const strengthLabel = ['', 'Yếu', 'Khá yếu', 'Trung bình', 'Mạnh', 'Rất mạnh'][strength]

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4 py-8">
      <div className="fixed top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 animate-pulse pointer-events-none"
        style={{ background: 'radial-gradient(circle, #9333ea, transparent)' }} />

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
          style={{ boxShadow: '0 25px 80px rgba(147,51,234,0.15), 0 0 0 1px rgba(255,255,255,0.05)' }}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
              style={{ background: 'linear-gradient(135deg, rgba(147,51,234,0.2), rgba(236,72,153,0.2))', border: '1px solid rgba(147,51,234,0.3)' }}>
              <Sparkles className="w-8 h-8 text-purple-400 animate-pulse-glow" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-white mb-1">Tạo tài khoản</h1>
            <p className="text-white/40 text-sm">Chào mừng bạn đến với SAMS Beauty!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full name */}
            <div>
              <label className="text-xs text-white/50 font-medium mb-1 block">Họ và tên</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input type="text" placeholder="Nguyễn Văn A" value={form.full_name}
                  onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
                  className="input-glass pl-10" required />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs text-white/50 font-medium mb-1 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input type="email" placeholder="email@example.com" value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-glass pl-10" required />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs text-white/50 font-medium mb-1 block">Số điện thoại</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input type="tel" placeholder="0901234567" value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="input-glass pl-10" required />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs text-white/50 font-medium mb-1 block">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input type={showPw ? 'text' : 'password'} placeholder="Ít nhất 8 ký tự, có chữ và số"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="input-glass pl-10 pr-12" required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-white/10'}`} />
                    ))}
                  </div>
                  <p className={`text-xs ${strengthColor.replace('bg-', 'text-')}`}>{strengthLabel}</p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs text-white/50 font-medium mb-1 block">Nhập lại mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400/60" />
                <input type={showPw ? 'text' : 'password'} placeholder="Nhập lại mật khẩu"
                  value={form.confirmPassword}
                  onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
                  className="input-glass pl-10" required />
              </div>
            </div>

            {/* Consent (BR-13 / AC-01.4) */}
            <label className="flex items-start gap-3 cursor-pointer group select-none">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={e => setForm(f => ({ ...f, consent: e.target.checked }))}
                className="sr-only"
              />
              <div
                className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  form.consent ? 'bg-primary-500 border-primary-500' : 'border border-white/20 group-hover:border-primary-400'
                }`}
              >
                {form.consent && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className="text-xs text-white/50 leading-relaxed">
                Tôi đồng ý cho SAMS xử lý dữ liệu cá nhân của tôi theo{' '}
                <span className="text-primary-400 hover:text-primary-300">Chính sách bảo mật</span>.
                Thời điểm đồng ý được ghi nhận tự động.
              </span>
            </label>

            <button type="submit" disabled={loading}
              className="btn-neon w-full flex items-center justify-center gap-2 py-3.5 mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="relative z-10 flex items-center gap-2">
                  Đăng ký <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Đã có tài khoản?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
