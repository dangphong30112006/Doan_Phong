import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Sparkles, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../App'
import api from '../services/api'
import {
  BOOKING_STATUS_MAP,
  formatPrice,
  getDemoBookings,
  addDemoFeedback,
} from '../utils/demoStore'

function StatusBadge({ status }) {
  const { label, color, bg } = BOOKING_STATUS_MAP[status] || BOOKING_STATUS_MAP.pending
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${color} ${bg}`}>
      {label}
    </span>
  )
}

export default function MyBookingsPage() {
  const { user } = useAuth()
  const [bookings, setBookings]                   = useState([])
  const [loading, setLoading]                     = useState(true)
  const [isDemoMode, setIsDemoMode]               = useState(false)
  const [feedbackModal, setFeedbackModal]         = useState(null)
  const [feedbackText, setFeedbackText]           = useState('')
  const [feedbackRating, setFeedbackRating]       = useState(5)
  const [submittingFeedback, setSubmittingFeedback] = useState(false)

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true)
      try {
        const res = await api.get('/bookings/my')
        setBookings(res.data || [])
        setIsDemoMode(false)
      } catch {
        setBookings(getDemoBookings())
        setIsDemoMode(true)
      } finally {
        setLoading(false)
      }
    }
    fetchBookings()
  }, [])

  const handleFeedback = async (bookingId) => {
    if (!feedbackRating || feedbackRating < 1) { toast.error('Vui lòng chọn số sao'); return }
    if (feedbackText.length > 500) { toast.error('Nhận xét tối đa 500 ký tự'); return }
    setSubmittingFeedback(true)
    try {
      if (isDemoMode) {
        const updated = addDemoFeedback(bookingId, feedbackRating, feedbackText)
        setBookings(updated)
      } else {
        await api.post(`/bookings/${bookingId}/feedback`, { rating: feedbackRating, comment: feedbackText })
        setBookings(prev =>
          prev.map(b => b.id === bookingId
            ? {
                ...b,
                can_feedback: false,
                has_feedback: true,
                feedback_rating: feedbackRating,
                feedback_comment: feedbackText,
                feedback_created_at: new Date().toISOString(),
              }
            : b
          )
        )
      }
      toast.success('Cảm ơn bạn đã đánh giá! 🌸')
      setFeedbackModal(null)
      setFeedbackText('')
      setFeedbackRating(5)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gửi phản hồi thất bại')
    } finally {
      setSubmittingFeedback(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container-custom max-w-3xl">
        {/* Header */}
        <div className="mb-10 animate-slide-up">
          <div className="badge inline-flex mb-4"><Calendar className="w-3 h-3" /> Quản lý lịch hẹn</div>
          <h1 className="font-serif text-4xl font-bold">
            <span className="gradient-text">Lịch của tôi</span>
          </h1>
          <p className="text-white/40 mt-2">Chào {user?.full_name || 'bạn'} 👋 Đây là các lịch hẹn của bạn</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="glass rounded-3xl p-16 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-white/20" />
            <p className="text-white/50 mb-6">Bạn chưa có lịch hẹn nào</p>
            <Link to="/salons" className="btn-neon inline-block px-8 py-3 text-sm">
              <span className="relative z-10">Đặt lịch ngay</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b, i) => (
              <div key={b.id}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-primary-500/30 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${i * 80}ms` }}>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-primary-400" />
                      <h3 className="font-semibold text-white">{b.salon_name}</h3>
                      <StatusBadge status={b.status} />
                    </div>
                    <p className="text-xs text-white/40 font-mono">#{b.booking_code}</p>
                  </div>
                  <span className="text-primary-400 font-bold text-lg">{formatPrice(b.total_price)}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm mb-4">
                  <div className="flex items-center gap-2 text-white/50">
                    <Calendar className="w-4 h-4 text-primary-400/60" />
                    <span>{b.booking_date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/50">
                    <Clock className="w-4 h-4 text-primary-400/60" />
                    <span>{b.start_time}{b.end_time ? ` – ${b.end_time}` : ''}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/50">
                    <span>👩 {b.beautician_name || b.beautician || 'Bất kỳ'}</span>
                  </div>
                </div>

                <div className="text-sm text-white/60 mb-4 p-3 bg-white/5 rounded-xl">
                  💅 {b.services}
                </div>

                {b.admin_note && (
                  <div className="text-xs text-rose-200 bg-rose-500/10 border border-rose-500/25 rounded-xl p-3 mb-4">
                    <strong>Phản hồi từ Salon:</strong> {b.admin_note}
                  </div>
                )}

                {b.can_feedback && (
                  <button onClick={() => setFeedbackModal(b.id)}
                    className="flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors">
                    <Star className="w-4 h-4" /> Gửi đánh giá
                  </button>
                )}

                {b.has_feedback && (
                  <div className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 space-y-1">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span>Đánh giá của bạn: {b.feedback_rating}/5 sao</span>
                    </div>
                    {b.feedback_comment && <p className="text-white/70">“{b.feedback_comment}”</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Feedback modal */}
      {feedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <div className="glass rounded-3xl p-8 w-full max-w-md border border-primary-500/20 animate-slide-up"
            style={{ boxShadow: '0 25px 80px rgba(236,72,153,0.2)' }}>
            <h3 className="font-serif text-2xl font-bold text-white mb-2">Phản hồi dịch vụ</h3>
            <p className="text-white/40 text-sm mb-6">Chia sẻ trải nghiệm của bạn</p>

            {/* Star rating */}
            <div className="flex gap-2 mb-5">
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={() => setFeedbackRating(s)}>
                  <Star className={`w-8 h-8 transition-colors ${s <= feedbackRating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} />
                </button>
              ))}
            </div>

            {/* Comment */}
            <div className="mb-5">
              <textarea
                placeholder="Nhập nhận xét (tối đa 500 ký tự)..."
                value={feedbackText}
                onChange={e => setFeedbackText(e.target.value.slice(0, 500))}
                rows={4}
                className="input-glass resize-none"
              />
              <p className="text-xs text-white/30 text-right mt-1">{feedbackText.length}/500</p>
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setFeedbackModal(null); setFeedbackText(''); setFeedbackRating(5) }}
                className="btn-outline-neon flex-1 py-3">Hủy</button>
              <button onClick={() => handleFeedback(feedbackModal)} disabled={submittingFeedback}
                className="btn-neon flex-1 py-3 flex items-center justify-center">
                {submittingFeedback
                  ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <span className="relative z-10">Gửi</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
