import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Check, ChevronRight, ChevronLeft, Sparkles, Clock, User, Calendar, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'

const MOCK_SERVICES = [
  { id: 1, name: 'Cắt tóc nữ',           price: 200000, duration: 60  },
  { id: 2, name: 'Nhuộm tóc highlight',   price: 800000, duration: 180 },
  { id: 3, name: 'Uốn tóc Hàn',           price: 600000, duration: 120 },
  { id: 4, name: 'Nail gel cơ bản',        price: 150000, duration: 60  },
  { id: 5, name: 'Massage thư giãn',       price: 300000, duration: 60  },
  { id: 6, name: 'Chăm sóc da mặt',        price: 450000, duration: 90  },
]
const MOCK_BEAUTICIANS = [
  { id: 0,  name: 'Bất kỳ',      specialty: 'Hệ thống tự gán' },
  { id: 1,  name: 'Trần Thị Hoa', specialty: 'Tóc & Nail' },
  { id: 2,  name: 'Lê Thị Mai',   specialty: 'Spa & Facial' },
  { id: 3,  name: 'Phạm Thị Lan', specialty: 'Nail Art' },
]
const TIME_SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00']

function formatPrice(p) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p)
}

function StepIndicator({ step, current }) {
  const done = current > step
  const active = current === step
  return (
    <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-500 font-semibold text-sm ${
      done   ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40' :
      active ? 'border-2 border-primary-400 text-primary-400 scale-110' :
               'border border-white/20 text-white/30'
    }`}>
      {done ? <Check className="w-5 h-5" /> : step}
    </div>
  )
}

export default function BookingPage() {
  const { salonId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [services, setServices] = useState(MOCK_SERVICES)
  const [beauticians, setBeauticians] = useState(MOCK_BEAUTICIANS)
  const [selected, setSelected] = useState({
    services:    [],
    beautician:  null,
    date:        '',
    time:        '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [bookingCode, setBookingCode] = useState(null)

  // Min date = now + 2h, max = now + 30 days
  const minDate = (() => {
    const d = new Date(); d.setHours(d.getHours() + 2); return d.toISOString().split('T')[0]
  })()
  const maxDate = (() => {
    const d = new Date(); d.setDate(d.getDate() + 30); return d.toISOString().split('T')[0]
  })()

  const totalPrice    = selected.services.reduce((s, id) => s + (services.find(x => x.id === id)?.price    || 0), 0)
  const totalDuration = selected.services.reduce((s, id) => s + (services.find(x => x.id === id)?.duration || 0), 0)

  const toggleService = (id) => {
    setSelected(prev => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter(x => x !== id)
        : [...prev.services, id]
    }))
  }

  const handleSubmit = async () => {
    if (submitting) return  // prevent double submit (GAP-08)
    setSubmitting(true)
    try {
      const payload = {
        salon_id:       parseInt(salonId),
        service_ids:    selected.services,
        beautician_id:  selected.beautician === 0 ? null : selected.beautician,
        booking_date:   selected.date,
        start_time:     selected.time,
      }
      const res = await api.post('/bookings', payload)
      setBookingCode(res.data?.booking_code || `BK${Date.now()}`)
      setStep(5)
    } catch (err) {
      if (err.response?.status === 409) {
        toast.error('Khung giờ này đã có người đặt. Vui lòng chọn giờ khác.')
      } else {
        // Fallback demo mode khi Backend API chưa kết nối
        const code = `BK${Date.now().toString().slice(-6)}`
        setBookingCode(code)
        try {
          const stored = JSON.parse(localStorage.getItem('sams_my_bookings') || '[]')
          const selectedServiceNames = selected.services.map(sid => services.find(x => x.id === sid)?.name).filter(Boolean).join(', ')
          const beauticianObj = beauticians.find(b => b.id === selected.beautician)
          stored.unshift({
            id: Date.now(),
            booking_code: code,
            salon_name: 'Bella Beauty Salon',
            services: selectedServiceNames,
            beautician: beauticianObj?.name || 'Bất kỳ',
            booking_date: selected.date,
            start_time: selected.time,
            total_price: totalPrice,
            status: 'upcoming',
            can_feedback: false,
          })
          localStorage.setItem('sams_my_bookings', JSON.stringify(stored))
        } catch (e) {
          console.error(e)
        }
        toast.success('Đặt lịch thành công!')
        setStep(5)
      }
    } finally {
      setSubmitting(false)
    }
  }

  const steps = ['Dịch vụ', 'Beautician', 'Lịch & Giờ', 'Xác nhận']

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container-custom max-w-2xl">
        {/* Step indicators */}
        {step <= 4 && (
          <div className="flex items-center justify-between mb-10 animate-fade-in">
            {steps.map((label, i) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <StepIndicator step={i + 1} current={step} />
                  <span className={`text-xs ${step === i + 1 ? 'text-primary-400' : 'text-white/30'}`}>{label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-0.5 w-12 md:w-20 mx-2 mb-4 transition-all duration-500 ${step > i + 1 ? 'bg-primary-500' : 'bg-white/10'}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* STEP 1: Choose services */}
        {step === 1 && (
          <div className="glass rounded-3xl p-6 md:p-8 animate-slide-up">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Chọn dịch vụ</h2>
            <p className="text-white/40 text-sm mb-6">Có thể chọn nhiều dịch vụ</p>
            <div className="space-y-3 mb-6">
              {services.map(s => {
                const checked = selected.services.includes(s.id)
                return (
                  <div key={s.id} onClick={() => toggleService(s.id)}
                    className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                      checked ? 'border-primary-500/60 bg-primary-500/10' : 'glass hover:border-white/20'
                    } border`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center transition-all ${checked ? 'bg-primary-500' : 'border border-white/20'}`}>
                        {checked && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{s.name}</p>
                        <p className="text-xs text-white/40 flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3" /> {s.duration} phút</p>
                      </div>
                    </div>
                    <span className="text-primary-400 font-semibold text-sm">{formatPrice(s.price)}</span>
                  </div>
                )
              })}
            </div>
            {selected.services.length > 0 && (
              <div className="glass rounded-xl p-4 mb-6 border border-primary-500/20">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Tổng thời gian:</span>
                  <span className="text-white font-medium">{totalDuration} phút</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-white/50">Tổng giá:</span>
                  <span className="text-primary-400 font-bold">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            )}
            <button onClick={() => { if (!selected.services.length) { toast.error('Chọn ít nhất 1 dịch vụ'); return } setStep(2) }}
              className="btn-neon w-full py-3.5 flex items-center justify-center gap-2">
              <span className="relative z-10 flex items-center gap-2">Tiếp theo <ChevronRight className="w-4 h-4" /></span>
            </button>
          </div>
        )}

        {/* STEP 2: Beautician */}
        {step === 2 && (
          <div className="glass rounded-3xl p-6 md:p-8 animate-slide-up">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Chọn Beautician</h2>
            <p className="text-white/40 text-sm mb-6">Chọn "Bất kỳ" để hệ thống tự gán</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {beauticians.map(b => (
                <div key={b.id} onClick={() => setSelected(p => ({ ...p, beautician: b.id }))}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-200 text-center ${
                    selected.beautician === b.id ? 'border-primary-500/60 bg-primary-500/10' : 'glass hover:border-white/20'
                  } border`}>
                  <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${b.id === 0 ? 'bg-white/10' : 'bg-gradient-to-br from-primary-500 to-purple-600'}`}>
                    {b.id === 0 ? <Sparkles className="w-6 h-6 text-white/60" /> : <User className="w-6 h-6 text-white" />}
                  </div>
                  <p className="font-medium text-white text-sm">{b.name}</p>
                  <p className="text-xs text-white/40 mt-0.5">{b.specialty}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-outline-neon flex-1 py-3 flex items-center justify-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Quay lại
              </button>
              <button onClick={() => { if (selected.beautician === null) { toast.error('Vui lòng chọn beautician'); return } setStep(3) }}
                className="btn-neon flex-1 py-3 flex items-center justify-center gap-1">
                <span className="relative z-10 flex items-center gap-1">Tiếp <ChevronRight className="w-4 h-4" /></span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Date & Time */}
        {step === 3 && (
          <div className="glass rounded-3xl p-6 md:p-8 animate-slide-up">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Chọn Ngày & Giờ</h2>
            <p className="text-white/40 text-sm mb-6">Đặt trước tối thiểu 2 giờ, tối đa 30 ngày</p>

            <div className="mb-5">
              <label className="text-sm text-white/60 mb-2 block">Ngày hẹn</label>
              <input type="date" min={minDate} max={maxDate}
                value={selected.date}
                onChange={e => setSelected(p => ({ ...p, date: e.target.value, time: '' }))}
                className="input-glass" />
            </div>

            {selected.date && (
              <div className="mb-6">
                <label className="text-sm text-white/60 mb-3 block">Giờ hẹn (mỗi slot 30 phút)</label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map(t => (
                    <button key={t} onClick={() => setSelected(p => ({ ...p, time: t }))}
                      className={`py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                        selected.time === t ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40' : 'glass text-white/60 hover:text-white hover:border-primary-500/30'
                      }`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="btn-outline-neon flex-1 py-3 flex items-center justify-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Quay lại
              </button>
              <button onClick={() => { if (!selected.date || !selected.time) { toast.error('Vui lòng chọn ngày và giờ'); return } setStep(4) }}
                className="btn-neon flex-1 py-3 flex items-center justify-center gap-1">
                <span className="relative z-10 flex items-center gap-1">Tiếp <ChevronRight className="w-4 h-4" /></span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Confirm */}
        {step === 4 && (
          <div className="glass rounded-3xl p-6 md:p-8 animate-slide-up">
            <h2 className="font-serif text-2xl font-bold text-white mb-6">Xác nhận đặt lịch</h2>

            <div className="space-y-4 mb-8">
              <div className="glass rounded-xl p-4">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Dịch vụ đã chọn</p>
                {selected.services.map(id => {
                  const s = services.find(x => x.id === id)
                  return (
                    <div key={id} className="flex justify-between text-sm py-1.5 border-b border-white/5 last:border-0">
                      <span className="text-white">{s?.name}</span>
                      <span className="text-primary-400">{formatPrice(s?.price)}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between font-bold mt-3 pt-3 border-t border-white/10">
                  <span className="text-white">Tổng cộng</span>
                  <span className="text-primary-400">{formatPrice(totalPrice)}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="glass rounded-xl p-3">
                  <p className="text-white/40 text-xs mb-1">Beautician</p>
                  <p className="text-white font-medium">{beauticians.find(b => b.id === selected.beautician)?.name}</p>
                </div>
                <div className="glass rounded-xl p-3">
                  <p className="text-white/40 text-xs mb-1">Thời gian</p>
                  <p className="text-white font-medium">{selected.date} · {selected.time}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(3)} className="btn-outline-neon flex-1 py-3 flex items-center justify-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Quay lại
              </button>
              <button onClick={handleSubmit} disabled={submitting}
                className="btn-neon flex-1 py-3 flex items-center justify-center gap-2">
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span className="relative z-10 flex items-center gap-1"><Sparkles className="w-4 h-4" /> Xác nhận đặt lịch</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Success */}
        {step === 5 && (
          <div className="glass rounded-3xl p-8 text-center animate-slide-up border border-green-400/20"
            style={{ boxShadow: '0 0 60px rgba(74,222,128,0.1)' }}>
            <div className="w-20 h-20 rounded-full bg-green-400/20 flex items-center justify-center mx-auto mb-6 border border-green-400/40">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-2">Đặt lịch thành công!</h2>
            <p className="text-white/50 mb-4">Mã đặt lịch của bạn:</p>
            <div className="glass rounded-2xl px-8 py-4 inline-block mb-8 border border-primary-500/30">
              <span className="font-mono text-2xl font-bold text-primary-400">{bookingCode}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => navigate('/my-bookings')} className="btn-neon px-8 py-3">
                <span className="relative z-10">Xem lịch của tôi</span>
              </button>
              <button onClick={() => navigate('/salons')} className="btn-outline-neon px-8 py-3">
                Khám phá thêm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
