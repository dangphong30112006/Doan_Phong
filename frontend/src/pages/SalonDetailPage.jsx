import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, Star, Clock, Scissors, ArrowLeft, ChevronRight, Sparkles, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'
import { getDemoSalons, formatPrice } from '../utils/demoStore'

export default function SalonDetailPage() {
  const { id }     = useParams()
  const { user }   = useAuth()
  const navigate   = useNavigate()
  const [salon, setSalon]       = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading]   = useState(true)
  const [activeTab, setActiveTab] = useState('services')

  useEffect(() => {
    const fetchSalon = async () => {
      setLoading(true)
      setNotFound(false)
      try {
        const res = await api.get(`/salons/${id}`)
        setSalon(res.data)
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true)
        } else {
          const demo = getDemoSalons().find(s => s.id === Number(id))
          if (demo) {
            setSalon({
              ...demo,
              services:    demo.serviceList || demo.services || [],
              beauticians: demo.beauticians || [],
            })
          } else {
            setNotFound(true)
          }
        }
      } finally {
        setLoading(false)
      }
    }
    fetchSalon()
  }, [id])

  const handleBook = () => {
    if (!user) {
      toast.error('Vui lòng đăng nhập để đặt lịch')
      navigate('/login', { state: { from: `/booking/${id}` } })
      return
    }
    navigate(`/booking/${id}`)
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (notFound || !salon) return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="glass rounded-3xl p-10 text-center max-w-md border border-white/10">
        <h2 className="font-serif text-3xl font-bold text-white mb-2">404 — Không tìm thấy salon</h2>
        <p className="text-white/50 text-sm mb-6">Salon bạn đang tìm không tồn tại hoặc đã bị gỡ.</p>
        <Link to="/salons" className="btn-neon inline-block px-6 py-3 text-sm">
          <span className="relative z-10">Quay lại danh sách salon</span>
        </Link>
      </div>
    </div>
  )

  const servicesList    = salon.services || []
  const beauticiansList = salon.beauticians || []
  const categories      = [...new Set(servicesList.map(s => s.category || 'Khác'))]
  const imgSrc          = salon.image || salon.image_url
  const reviewCount     = salon.reviews ?? salon.review_count ?? 0

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={imgSrc} alt={salon.name} className="w-full h-full object-cover scale-110" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, #1a0a2e 100%)' }} />
        <Link to="/salons" className="absolute top-6 left-6 flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm hover:border-primary-500/40 transition-all">
          <ArrowLeft className="w-4 h-4" /> Quay lại
        </Link>
      </div>

      <div className="container-custom px-4 -mt-16 relative z-10">
        {/* Salon info card */}
        <div className="glass rounded-3xl p-6 md:p-8 mb-8 border border-white/10 animate-slide-up"
          style={{ boxShadow: '0 20px 60px rgba(236,72,153,0.1)' }}>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge text-xs">💅 Salon</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-white mb-2">{salon.name}</h1>
              <div className="flex items-center gap-1.5 text-white/50 text-sm mb-1">
                <MapPin className="w-4 h-4 text-primary-400" /> {salon.address}
              </div>
              {salon.phone && (
                <div className="flex items-center gap-1.5 text-white/50 text-sm mb-1">
                  <Phone className="w-4 h-4 text-primary-400" /> {salon.phone}
                </div>
              )}
              <div className="flex items-center gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-white">{salon.rating}</span>
                  <span className="text-white/40">({reviewCount} đánh giá)</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/40">
                  <Scissors className="w-4 h-4 text-primary-400" /> {servicesList.length} dịch vụ
                </div>
              </div>
              {salon.description && (
                <p className="text-white/50 text-sm mt-4 max-w-xl leading-relaxed">{salon.description}</p>
              )}
            </div>
            <button onClick={handleBook}
              disabled={servicesList.length === 0}
              className="btn-neon px-8 py-3.5 text-sm whitespace-nowrap flex items-center gap-2 self-start disabled:opacity-40">
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Đặt lịch ngay
              </span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['services', 'beauticians'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'btn-neon py-2.5 px-5'
                  : 'glass text-white/60 hover:text-white hover:border-white/20'
              }`}>
              <span className="relative z-10">
                {tab === 'services' ? '💅 Dịch vụ' : '👩 Beautician'}
              </span>
            </button>
          ))}
        </div>

        {/* Services tab */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fade-in">
            {servicesList.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center text-white/40">Salon chưa có dịch vụ</div>
            ) : (
              categories.map(cat => (
                <div key={cat}>
                  <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-3">{cat}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {servicesList.filter(s => (s.category || 'Khác') === cat).map(service => (
                      <div key={service.id}
                        className="glass rounded-xl p-4 flex items-center justify-between hover:border-primary-500/30 transition-all duration-300 group">
                        <div>
                          <p className="font-medium text-white group-hover:text-primary-300 transition-colors">{service.name}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {service.duration} phút</span>
                          </div>
                        </div>
                        <span className="text-primary-400 font-semibold text-sm">{formatPrice(service.price)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Beauticians tab */}
        {activeTab === 'beauticians' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
            {beauticiansList.length === 0 ? (
              <div className="col-span-3 glass rounded-2xl p-8 text-center text-white/40">Chưa có beautician</div>
            ) : (
              beauticiansList.map((b, i) => (
                <div key={b.id}
                  className="glass-card text-center group hover:border-primary-500/30"
                  style={{ transitionDelay: `${i * 50}ms` }}>
                  <div className="relative inline-block mb-4">
                    <img src={b.avatar || b.avatar_url} alt={b.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-primary-500/30 group-hover:border-primary-400 transition-colors" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-salon-dark" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{b.name}</h3>
                  <p className="text-primary-400 text-sm mb-1">{b.specialty}</p>
                  <p className="text-white/40 text-xs">{b.experience} kinh nghiệm</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* CTA bottom */}
        {servicesList.length > 0 && (
          <div className="mt-12 text-center">
            <button onClick={handleBook}
              className="btn-neon text-base px-12 py-4 inline-flex items-center gap-2">
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Đặt lịch tại {salon.name}
                <ChevronRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
