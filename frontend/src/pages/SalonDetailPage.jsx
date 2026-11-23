import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, Star, Clock, Scissors, Users, ArrowLeft, ChevronRight, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'

const MOCK_DETAIL = {
  id: 1,
  name: 'Bella Beauty Salon',
  address: '123 Nguyễn Huệ, Q.1, TP.HCM',
  phone: '0901234567',
  rating: 4.9,
  reviews: 328,
  description: 'Bella Beauty là salon cao cấp với hơn 10 năm kinh nghiệm, chuyên các dịch vụ làm đẹp toàn diện từ tóc, nail đến spa. Đội ngũ beautician được đào tạo chuyên nghiệp tại Hàn Quốc và Nhật Bản.',
  image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=400&fit=crop',
  services: [
    { id: 1, name: 'Cắt tóc nữ',           price: 200000, duration: 60,  category: 'Tóc' },
    { id: 2, name: 'Nhuộm tóc highlight',   price: 800000, duration: 180, category: 'Tóc' },
    { id: 3, name: 'Uốn tóc Hàn',           price: 600000, duration: 120, category: 'Tóc' },
    { id: 4, name: 'Nail gel cơ bản',        price: 150000, duration: 60,  category: 'Nail' },
    { id: 5, name: 'Nail 3D Nhật',           price: 350000, duration: 90,  category: 'Nail' },
    { id: 6, name: 'Massage thư giãn 60p',   price: 300000, duration: 60,  category: 'Spa' },
    { id: 7, name: 'Chăm sóc da mặt',        price: 450000, duration: 90,  category: 'Spa' },
    { id: 8, name: 'Làm sạch da chuyên sâu', price: 550000, duration: 60,  category: 'Spa' },
  ],
  beauticians: [
    { id: 1, name: 'Trần Thị Hoa',   specialty: 'Tóc & Nail', experience: '5 năm', avatar: 'https://i.pravatar.cc/80?img=1' },
    { id: 2, name: 'Lê Thị Mai',     specialty: 'Spa & Facial', experience: '7 năm', avatar: 'https://i.pravatar.cc/80?img=5' },
    { id: 3, name: 'Phạm Thị Lan',   specialty: 'Nail Art',  experience: '3 năm', avatar: 'https://i.pravatar.cc/80?img=9' },
  ],
}

function formatPrice(p) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p)
}

export default function SalonDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [salon, setSalon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('services')

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/salons/${id}`)
        setSalon(res.data)
      } catch {
        setSalon(MOCK_DETAIL)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleBook = () => {
    if (!user) {
      toast.error('Vui lòng đăng nhập để đặt lịch')
      navigate('/login')
      return
    }
    navigate(`/booking/${id}`)
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!salon) return null

  const categories = [...new Set(salon.services.map(s => s.category))]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero image with 3D parallax */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={salon.image} alt={salon.name} className="w-full h-full object-cover scale-110" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, #1a0a2e 100%)' }} />
        {/* Back button */}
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
              <div className="flex items-center gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-white">{salon.rating}</span>
                  <span className="text-white/40">({salon.reviews} đánh giá)</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/40">
                  <Scissors className="w-4 h-4 text-primary-400" /> {salon.services.length} dịch vụ
                </div>
              </div>
              {salon.description && (
                <p className="text-white/50 text-sm mt-4 max-w-xl leading-relaxed">{salon.description}</p>
              )}
            </div>
            <button onClick={handleBook}
              className="btn-neon px-8 py-3.5 text-sm whitespace-nowrap flex items-center gap-2 self-start">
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
            {categories.map(cat => (
              <div key={cat}>
                <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-3">{cat}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {salon.services.filter(s => s.category === cat).map(service => (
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
            ))}
          </div>
        )}

        {/* Beauticians tab */}
        {activeTab === 'beauticians' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
            {salon.beauticians.map((b, i) => (
              <div key={b.id}
                className="glass-card text-center group hover:border-primary-500/30"
                style={{ transitionDelay: `${i * 50}ms` }}>
                <div className="relative inline-block mb-4">
                  <img src={b.avatar} alt={b.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-primary-500/30 group-hover:border-primary-400 transition-colors" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-salon-dark" />
                </div>
                <h3 className="font-semibold text-white mb-1">{b.name}</h3>
                <p className="text-primary-400 text-sm mb-1">{b.specialty}</p>
                <p className="text-white/40 text-xs">{b.experience} kinh nghiệm</p>
              </div>
            ))}
          </div>
        )}

        {/* CTA bottom */}
        <div className="mt-12 text-center">
          <button onClick={handleBook}
            className="btn-neon text-base px-12 py-4 inline-flex items-center gap-2">
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Đặt lịch tại {salon.name}
              <ChevronRight className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
