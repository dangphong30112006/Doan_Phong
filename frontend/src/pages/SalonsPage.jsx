import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, Star, ChevronRight, Sparkles } from 'lucide-react'
import api from '../services/api'
import { getDemoSalons } from '../utils/demoStore'

function SalonCard3D({ salon, index }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * -10
    const rotateY = (x - 0.5) * 10
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(5px)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)'
  }

  const imgSrc      = salon.image || salon.image_url
  const reviewCount = salon.reviews ?? salon.review_count ?? 0
  const svcCount    = salon.services ?? salon.service_count ?? 0
  const tags        = salon.tags || ['Làm đẹp']

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary-500/40 group cursor-pointer"
      style={{
        transformStyle: 'preserve-3d',
        animationDelay: `${index * 80}ms`,
        transitionProperty: 'transform, box-shadow, border-color',
        transitionDuration: '300ms',
      }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imgSrc}
          alt={salon.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-salon-dark/80 via-transparent to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1 glass rounded-full px-2.5 py-1 text-xs font-semibold">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span>{salon.rating}</span>
        </div>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {tags.slice(0, 2).map(tag => (
            <span key={tag} className="badge text-xs">{tag}</span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">
          {salon.name}
        </h3>
        <div className="flex items-start gap-1.5 text-white/50 text-xs mb-3">
          <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-primary-400" />
          <span>{salon.address}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-white/40 mb-4">
          <span>{reviewCount} đánh giá</span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-primary-400" />
            {svcCount} dịch vụ
          </span>
        </div>

        <Link
          to={`/salons/${salon.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
          style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(147,51,234,0.15))', border: '1px solid rgba(236,72,153,0.3)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(236,72,153,0.3), rgba(147,51,234,0.25))' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(147,51,234,0.15))' }}
        >
          <span className="text-primary-300">Xem chi tiết</span>
          <ChevronRight className="w-4 h-4 text-primary-400" />
        </Link>
      </div>
    </div>
  )
}

export default function SalonsPage() {
  const [salons, setSalons]     = useState(() => getDemoSalons())
  const [search, setSearch]     = useState('')
  const [loading, setLoading]   = useState(false)
  const [filtered, setFiltered] = useState(() => getDemoSalons())

  useEffect(() => {
    const fetchSalons = async () => {
      setLoading(true)
      try {
        const res = await api.get('/salons')
        if (res.data?.length) setSalons(res.data)
      } catch {
        setSalons(getDemoSalons())
      } finally {
        setLoading(false)
      }
    }
    fetchSalons()
  }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(salons.filter(s =>
      s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q)
    ))
  }, [search, salons])

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="fixed top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />

      <div className="container-custom px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="badge inline-flex mb-4">
            <MapPin className="w-3 h-3" /> Khám phá salon
          </div>
          <h1 className="font-serif text-5xl font-bold mb-4">
            <span className="gradient-text">Chọn Salon</span>
            <span className="text-white"> của bạn</span>
          </h1>
          <p className="text-white/50 max-w-lg mx-auto">
            Tìm và đặt lịch tại hàng trăm salon làm đẹp uy tín trên toàn quốc
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-xl mx-auto mb-12 animate-slide-up">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
            <input
              type="text"
              placeholder="Tìm salon theo tên hoặc địa chỉ..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-glass pl-12"
            />
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <p className="text-white/40 text-sm mb-6">
              Hiển thị <span className="text-primary-400 font-medium">{filtered.length}</span> salon
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((salon, i) => (
                <SalonCard3D key={salon.id} salon={salon} index={i} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20 text-white/40">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>Không tìm thấy kết quả phù hợp</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
