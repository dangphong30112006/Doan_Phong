import { Link } from 'react-router-dom'
import { Sparkles, Star, ChevronRight, Scissors, Clock, Shield, Award } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// 3D Floating card component
function FloatingCard3D({ children, className = '', delay = 0 }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (card) card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card transition-transform duration-200 ease-out ${className}`}
      style={{
        animationDelay: `${delay}ms`,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  )
}

// Animated counter
function Counter({ target, label, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = target / 60
        const timer = setInterval(() => {
          start = Math.min(start + step, target)
          setCount(Math.floor(start))
          if (start >= target) clearInterval(timer)
        }, 20)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold text-neon font-serif">
        {count}{suffix}
      </div>
      <div className="text-sm text-white/50 mt-1">{label}</div>
    </div>
  )
}

export default function HomePage() {
  const heroRef = useRef(null)

  // Hero parallax on mouse move
  useEffect(() => {
    const handleMove = (e) => {
      const el = heroRef.current
      if (!el) return
      const { innerWidth: w, innerHeight: h } = window
      const x = (e.clientX / w - 0.5) * 20
      const y = (e.clientY / h - 0.5) * 10
      el.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const features = [
    { icon: Scissors, title: 'Đa dạng dịch vụ',   desc: 'Cắt tóc, nhuộm, uốn, nail, spa và hàng trăm dịch vụ làm đẹp khác.' },
    { icon: Clock,    title: 'Đặt lịch nhanh',      desc: 'Chọn thời gian thuận tiện, nhận xác nhận ngay lập tức trong vài giây.' },
    { icon: Shield,   title: 'An toàn & tin cậy',   desc: 'Bảo mật dữ liệu cá nhân, chống IDOR, JWT authentication.' },
    { icon: Award,    title: 'Beautician chuyên nghiệp', desc: 'Đội ngũ chuyên gia được đào tạo bài bản, nhiều năm kinh nghiệm.' },
  ]

  return (
    <div className="min-h-screen">
      {/* ======= HERO ======= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Aurora background */}
        <div className="aurora" />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20 animate-spin-slow"
          style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-15 animate-spin-slow"
          style={{ background: 'radial-gradient(circle, #9333ea, transparent)', animationDirection: 'reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }} />

        <div
          className="relative z-10 container-custom text-center px-4"
          style={{ transformStyle: 'preserve-3d' }}
          ref={heroRef}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 badge mb-6 animate-fade-in">
            <Sparkles className="w-3 h-3" />
            <span>Hệ thống đặt lịch làm đẹp #1 Việt Nam</span>
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          </div>

          {/* Title */}
          <h1 className="hero-title mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Vẻ đẹp của bạn<br />
            <span>Là ưu tiên của chúng tôi</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 animate-slide-up font-light"
            style={{ animationDelay: '0.2s' }}>
            Đặt lịch làm đẹp dễ dàng tại hàng trăm salon uy tín. Chọn dịch vụ,
            beautician và thời gian phù hợp — tất cả chỉ trong vài cú click.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/salons" className="btn-neon text-base group">
              <span className="flex items-center gap-2">
                Khám phá Salon
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link to="/register" className="btn-outline-neon text-base">
              Đăng ký miễn phí
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <Counter target={50}   label="Salon đối tác" suffix="+" />
            <Counter target={2000} label="Khách hàng"     suffix="+" />
            <Counter target={98}   label="Hài lòng"       suffix="%" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs text-white/50">Cuộn xuống</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-primary-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ======= FEATURES 3D ======= */}
      <section className="section relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold gradient-text mb-4">
              Tại sao chọn SAMS?
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Trải nghiệm đặt lịch làm đẹp hiện đại nhất với công nghệ tiên tiến
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <FloatingCard3D key={i} delay={i * 100}>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(147,51,234,0.2))', border: '1px solid rgba(236,72,153,0.3)' }}>
                      <f.icon className="w-7 h-7 text-primary-400" />
                    </div>
                    <div className="absolute inset-0 blur-xl opacity-50"
                      style={{ background: 'radial-gradient(circle, #ec489940, transparent)' }} />
                  </div>
                  <h3 className="font-semibold text-white">{f.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
                </div>
              </FloatingCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ======= HOW IT WORKS ======= */}
      <section className="section relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-white mb-4">
              Chỉ <span className="text-neon">3 bước</span> đơn giản
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5"
              style={{ background: 'linear-gradient(90deg, #ec4899, #9333ea, #ec4899)' }} />

            {[
              { step: '01', title: 'Chọn Salon', desc: 'Duyệt qua danh sách salon, xem ảnh, dịch vụ và beautician' },
              { step: '02', title: 'Chọn Dịch vụ', desc: 'Chọn nhiều dịch vụ, thấy ngay tổng giá và thời gian' },
              { step: '03', title: 'Xác nhận Lịch', desc: 'Chọn ngày giờ, xác nhận và nhận mã đặt lịch tức thì' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 group">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
                  <div className="w-20 h-20 rounded-full border-2 border-primary-500/40 glass flex items-center justify-center group-hover:border-primary-400 group-hover:scale-110 transition-all duration-300">
                    <span className="font-serif text-2xl font-bold text-neon">{item.step}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg text-white">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======= CTA ======= */}
      <section className="section relative overflow-hidden">
        <div className="container-custom">
          <div className="relative glass rounded-3xl p-12 text-center overflow-hidden"
            style={{ border: '1px solid rgba(236,72,153,0.2)' }}>
            {/* BG glow */}
            <div className="absolute inset-0 opacity-30"
              style={{ background: 'radial-gradient(ellipse at center, rgba(236,72,153,0.3) 0%, transparent 60%)' }} />

            <div className="relative z-10">
              <Sparkles className="w-10 h-10 text-primary-400 mx-auto mb-4 animate-pulse-glow" />
              <h2 className="font-serif text-4xl font-bold text-white mb-4">
                Sẵn sàng trải nghiệm?
              </h2>
              <p className="text-white/60 mb-8 max-w-md mx-auto">
                Đăng ký ngay hôm nay để khám phá hàng trăm dịch vụ làm đẹp tốt nhất
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-neon text-base">
                  <span>Bắt đầu ngay — Miễn phí</span>
                </Link>
                <Link to="/salons" className="btn-outline-neon text-base">
                  Xem Salon
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4 text-center text-white/40 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary-400" />
          <span className="font-serif font-semibold text-white/70">SAMS Beauty</span>
        </div>
        <p className="mb-1">
          Hotline đặt lịch & hỗ trợ:{' '}
          <a href="tel:0348482495" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors">
            0348482495
          </a>
        </p>
        <p className="text-white/30">© 2026 SAMS-2026 · Beauty Salon Management System · Nhóm 1</p>
      </footer>
    </div>
  )
}
