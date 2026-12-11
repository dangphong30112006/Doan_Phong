import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Check, ChevronRight, ChevronLeft, Sparkles, Clock, User, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'
import { getDemoSalons, formatPrice, getDemoBookings, saveDemoBooking } from '../utils/demoStore'

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00',
]

function toMinutes(t) {
  const [h, m] = String(t).split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

function minutesToTime(mins) {
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function StepIndicator({ step, current }) {
  const done   = current > step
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
  const { user }    = useAuth()
  const navigate    = useNavigate()

  const [step, setStep]               = useState(1)
  const [salonInfo, setSalonInfo]     = useState(null)
  const [services, setServices]       = useState([])
  const [beauticians, setBeauticians] = useState([])
  const [loadingSalon, setLoadingSalon] = useState(true)
  const [bookedSlots, setBookedSlots]   = useState([])
  const [selected, setSelected] = useState({
    services:   [],
    beautician: null,
    date:       '',
    time:       '',
  })
  const [submitting, setSubmitting]             = useState(false)
  const [bookingCode, setBookingCode]           = useState(null)
  const [assignedBeautician, setAssignedBeautician] = useState('')

  // Load real salon services & beauticians (fallback to matching DEMO_SALONS)
  useEffect(() => {
    const loadSalon = async () => {
      setLoadingSalon(true)
      try {
        const res = await api.get(`/salons/${salonId}`)
        setSalonInfo(res.data)
        setServices(res.data.services || [])
        setBeauticians(res.data.beauticians || [])
      } catch {
        const list = getDemoSalons()
        const demo = list.find(s => s.id === Number(salonId)) || list[0]
        setSalonInfo(demo)
        setServices(demo.serviceList || demo.services || [])
        setBeauticians(demo.beauticians || [])
      } finally {
        setLoadingSalon(false)
      }
    }
    loadSalon()
  }, [salonId])

  // Min date = today (in local timezone), max = today + 30 days
  const todayStr = new Date().toLocaleDateString('en-CA')
  const maxDate  = (() => {
    const d = new Date()
    d.setDate(d.getDate() + 30)
    return d.toLocaleDateString('en-CA')
  })()

  const totalPrice    = selected.services.reduce((s, id) => s + (services.find(x => x.id === id)?.price || 0), 0)
  const totalDuration = selected.services.reduce((s, id) => s + (services.find(x => x.id === id)?.duration || 0), 0)

  // Lọc beautician làm được TẤT CẢ dịch vụ đã chọn (AC-10.1)
  const eligibleBeauticians = useMemo(() => {
    if (!selected.services.length) return beauticians
    const hasMapping = beauticians.some(b => Array.isArray(b.service_ids) && b.service_ids.length > 0)
    if (!hasMapping) return beauticians
    return beauticians.filter(b =>
      Array.isArray(b.service_ids) && selected.services.every(sid => b.service_ids.includes(sid))
    )
  }, [beauticians, selected.services])

  const beauticianOptions = useMemo(() => {
    if (!eligibleBeauticians.length) return []
    return [
      { id: 0, name: 'Bất kỳ', specialty: 'Hệ thống tự xếp người còn trống' },
      ...eligibleBeauticians,
    ]
  }, [eligibleBeauticians])

  // Fetch occupied time slots when date or beautician changes
  useEffect(() => {
    if (!selected.date || selected.beautician === null) return
    const loadBooked = async () => {
      try {
        const params = { salon_id: salonId, date: selected.date }
        if (selected.beautician !== 0) params.beautician_id = selected.beautician
        const res = await api.get('/bookings/booked-slots', { params })
        setBookedSlots(res.data?.booked || [])
      } catch {
        const demoBooked = getDemoBookings().filter(
          b => Number(b.salon_id) === Number(salonId) &&
               b.booking_date === selected.date &&
               b.status !== 'cancelled'
        )
        setBookedSlots(demoBooked)
      }
    }
    loadBooked()
  }, [salonId, selected.date, selected.beautician])

  // Check slot availability (BR-08: now + 2h, BR-09: overlap check)
  const slotStates = useMemo(() => {
    if (!selected.date) return []
    const minAllowedTime = Date.now() + 2 * 60 * 60 * 1000
    const closingMins    = 20 * 60 // Salon đóng cửa 20:00

    return TIME_SLOTS.map(slot => {
      const slotStartDate = new Date(`${selected.date}T${slot}:00`)
      if (slotStartDate.getTime() < minAllowedTime) {
        return { time: slot, disabled: true, reason: 'Cần đặt trước ít nhất 2 giờ' }
      }

      const startMins = toMinutes(slot)
      const endMins   = startMins + Math.max(30, totalDuration)
      if (endMins > closingMins) {
        return { time: slot, disabled: true, reason: 'Vượt giờ đóng cửa' }
      }

      if (selected.beautician && selected.beautician !== 0) {
        const conflict = bookedSlots.some(b => {
          if (b.beautician_id && Number(b.beautician_id) !== Number(selected.beautician)) return false
          const bStart = toMinutes(b.start_time)
          const bEnd   = b.end_time ? toMinutes(b.end_time) : bStart + 60
          return bStart < endMins && bEnd > startMins
        })
        if (conflict) return { time: slot, disabled: true, reason: 'Đã có lịch' }
      } else if (eligibleBeauticians.length > 0) {
        const allBusy = eligibleBeauticians.every(eb =>
          bookedSlots.some(b => {
            if (b.beautician_id && Number(b.beautician_id) !== Number(eb.id)) return false
            if (!b.beautician_id && b.beautician_name !== eb.name) return false
            const bStart = toMinutes(b.start_time)
            const bEnd   = b.end_time ? toMinutes(b.end_time) : bStart + 60
            return bStart < endMins && bEnd > startMins
          })
        )
        if (allBusy) return { time: slot, disabled: true, reason: 'Kín lịch' }
      }

      return { time: slot, disabled: false, reason: '' }
    })
  }, [selected.date, selected.beautician, bookedSlots, totalDuration, eligibleBeauticians])

  const allSlotsDisabled = selected.date && slotStates.length > 0 && slotStates.every(s => s.disabled)

  const toggleService = (id) => {
    setSelected(prev => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter(x => x !== id)
        : [...prev.services, id],
      beautician: null,
      time: '',
    }))
  }

  const handleSubmit = async () => {
    if (submitting) return
    setSubmitting(true)
    try {
      const payload = {
        salon_id:      parseInt(salonId, 10),
        service_ids:   selected.services,
        beautician_id: selected.beautician === 0 ? null : selected.beautician,
        booking_date:  selected.date,
        start_time:    selected.time,
      }
      const res = await api.post('/bookings', payload)
      setBookingCode(res.data?.booking_code || `BK${Date.now()}`)
      setAssignedBeautician(res.data?.beautician_name || 'Bất kỳ')
      toast.success('Đặt lịch thành công!')
      setStep(5)
    } catch (err) {
      if (err.response?.status === 409) {
        toast.error(err.response?.data?.message || 'Khung giờ vừa được đặt, vui lòng chọn giờ khác')
      } else if (err.response?.data?.message) {
        toast.error(err.response.data.message)
      } else {
        // Fallback demo mode
        const code          = `BK${Date.now().toString().slice(-6)}`
        const endTime       = minutesToTime(toMinutes(selected.time) + totalDuration)
        const selectedNames = selected.services.map(sid => services.find(x => x.id === sid)?.name).filter(Boolean).join(', ')
        const chosenB       = selected.beautician === 0
          ? (eligibleBeauticians[0] || { id: null, name: 'Bất kỳ' })
          : beauticians.find(b => b.id === selected.beautician)

        saveDemoBooking({
          id:             Date.now(),
          booking_code:   code,
          customer_name:  user?.full_name || 'Khách hàng',
          customer_email: user?.email || '',
          customer_phone: user?.phone || '0900000000',
          salon_id:       Number(salonId),
          salon_name:     salonInfo?.name || 'Bella Beauty Salon',
          services:       selectedNames,
          beautician_id:  chosenB?.id || null,
          beautician_name: chosenB?.name || 'Bất kỳ',
          beautician:     chosenB?.name || 'Bất kỳ',
          booking_date:   selected.date,
          start_time:     selected.time,
          end_time:       endTime,
          total_price:    totalPrice,
          status:         'pending',
          admin_note:     null,
          can_feedback:   false,
          created_at:     new Date().toISOString(),
        })
        setBookingCode(code)
        setAssignedBeautician(chosenB?.name || 'Bất kỳ')
        toast.success('Đặt lịch thành công!')
        setStep(5)
      }
    } finally {
      setSubmitting(false)
    }
  }

  const steps = ['Dịch vụ', 'Beautician', 'Lịch & Giờ', 'Xác nhận']

  if (loadingSalon) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container-custom max-w-2xl">
        {salonInfo && step <= 4 && (
          <div className="text-center mb-6">
            <span className="badge text-xs mb-2">💅 {salonInfo.name}</span>
          </div>
        )}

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
            <p className="text-white/40 text-sm mb-6">Có thể chọn nhiều dịch vụ trong một lần đặt</p>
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
            <p className="text-white/40 text-sm mb-6">Chọn "Bất kỳ" để hệ thống tự gán người phù hợp đang trống</p>

            {beauticianOptions.length === 0 ? (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-sm mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Không có beautician nào thực hiện đủ tất cả dịch vụ bạn đã chọn.</p>
                  <p className="text-xs text-amber-200/70">Vui lòng quay lại và bỏ bớt dịch vụ hoặc đặt tách thành 2 lịch.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 mb-8">
                {beauticianOptions.map(b => (
                  <div key={b.id} onClick={() => setSelected(p => ({ ...p, beautician: b.id, time: '' }))}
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
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-outline-neon flex-1 py-3 flex items-center justify-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Quay lại
              </button>
              <button
                disabled={beauticianOptions.length === 0}
                onClick={() => { if (selected.beautician === null) { toast.error('Vui lòng chọn beautician'); return } setStep(3) }}
                className="btn-neon flex-1 py-3 flex items-center justify-center gap-1 disabled:opacity-40"
              >
                <span className="relative z-10 flex items-center gap-1">Tiếp <ChevronRight className="w-4 h-4" /></span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Date & Time */}
        {step === 3 && (
          <div className="glass rounded-3xl p-6 md:p-8 animate-slide-up">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Chọn Ngày & Giờ</h2>
            <p className="text-white/40 text-sm mb-6">Đặt trước tối thiểu 2 giờ, tối đa 30 ngày (khung 30 phút)</p>

            <div className="mb-5">
              <label className="text-sm text-white/60 mb-2 block">Ngày hẹn</label>
              <input type="date" min={todayStr} max={maxDate}
                value={selected.date}
                onChange={e => setSelected(p => ({ ...p, date: e.target.value, time: '' }))}
                className="input-glass" />
            </div>

            {selected.date && (
              <div className="mb-6">
                <label className="text-sm text-white/60 mb-3 block">Giờ hẹn (mỗi slot 30 phút)</label>
                {allSlotsDisabled ? (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-sm text-center">
                    Ngày này đã kín lịch. Vui lòng chọn ngày khác.
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2">
                    {slotStates.map(({ time, disabled, reason }) => (
                      <button
                        key={time}
                        type="button"
                        disabled={disabled}
                        title={reason}
                        onClick={() => setSelected(p => ({ ...p, time }))}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                          disabled
                            ? 'bg-white/5 text-white/20 line-through cursor-not-allowed border border-white/5'
                            : selected.time === time
                              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40'
                              : 'glass text-white/70 hover:text-white hover:border-primary-500/30'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="btn-outline-neon flex-1 py-3 flex items-center justify-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Quay lại
              </button>
              <button
                disabled={allSlotsDisabled}
                onClick={() => { if (!selected.date || !selected.time) { toast.error('Vui lòng chọn ngày và giờ'); return } setStep(4) }}
                className="btn-neon flex-1 py-3 flex items-center justify-center gap-1 disabled:opacity-40"
              >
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
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Dịch vụ đã chọn ({salonInfo?.name})</p>
                {selected.services.map(id => {
                  const s = services.find(x => x.id === id)
                  return (
                    <div key={id} className="flex justify-between text-sm py-1.5 border-b border-white/5 last:border-0">
                      <span className="text-white">{s?.name} ({s?.duration}p)</span>
                      <span className="text-primary-400">{formatPrice(s?.price)}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between font-bold mt-3 pt-3 border-t border-white/10">
                  <span className="text-white">Tổng cộng ({totalDuration} phút)</span>
                  <span className="text-primary-400">{formatPrice(totalPrice)}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="glass rounded-xl p-3">
                  <p className="text-white/40 text-xs mb-1">Beautician</p>
                  <p className="text-white font-medium">{beauticianOptions.find(b => b.id === selected.beautician)?.name}</p>
                </div>
                <div className="glass rounded-xl p-3">
                  <p className="text-white/40 text-xs mb-1">Thời gian</p>
                  <p className="text-white font-medium">
                    {selected.date} · {selected.time} – {minutesToTime(toMinutes(selected.time) + totalDuration)}
                  </p>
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
            <p className="text-white/50 mb-2">Mã đặt lịch của bạn:</p>
            <div className="glass rounded-2xl px-8 py-4 inline-block mb-4 border border-primary-500/30">
              <span className="font-mono text-2xl font-bold text-primary-400">{bookingCode}</span>
            </div>
            {assignedBeautician && (
              <p className="text-sm text-white/60 mb-8">
                Beautician phục vụ: <strong className="text-white">{assignedBeautician}</strong>
              </p>
            )}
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
