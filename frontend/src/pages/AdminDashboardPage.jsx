import { useState, useEffect, useRef, useMemo } from 'react'
import {
  ShieldCheck, Calendar, Clock, CheckCircle2, XCircle, Trash2,
  Search, RefreshCw, Users, DollarSign, Sparkles, Phone, Mail,
  MapPin, Star, AlertTriangle, Check, Filter, Ban, Building2
} from 'lucide-react'
import toast from 'react-hot-toast'
import api, { isApiConfigured } from '../services/api'
import AdminSalonManager from '../components/AdminSalonManager'
import {
  BOOKING_STATUS_MAP,
  formatPrice,
  getDemoBookings,
  getDemoSalons,
  updateDemoBookingStatus,
  deleteDemoBooking,
} from '../utils/demoStore'

// 3D Tilt Card component for Admin KPI & interactive surfaces
function TiltCard3D({ children, className = '', glowColor = 'rgba(236,72,153,0.22)' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateZ(8px)`
    el.style.boxShadow = `0 20px 50px ${glowColor}`
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    el.style.boxShadow = ''
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`glass rounded-2xl transition-all duration-200 ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  )
}

function StatusBadge({ status }) {
  const info = BOOKING_STATUS_MAP[status] || BOOKING_STATUS_MAP.pending
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${info.color} ${info.bg}`}>
      {info.label}
    </span>
  )
}

const REJECT_PRESETS = [
  'Beautician bận đột xuất, vui lòng chọn khung giờ khác',
  'Salon đã kín lịch trong khung giờ này',
  'Không liên hệ được khách hàng để xác nhận',
]

export default function AdminDashboardPage() {
  const [bookings, setBookings]       = useState([])
  const [salons, setSalons]           = useState([])
  const [users, setUsers]             = useState([])
  const [loading, setLoading]         = useState(true)
  const [isDemoMode, setIsDemoMode]   = useState(!isApiConfigured)
  const [activeTab, setActiveTab]     = useState('bookings') // 'bookings' | 'salons' | 'users'
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchQuery, setSearchQuery]   = useState('')
  const [dateFilter, setDateFilter]     = useState('')
  const [busyId, setBusyId]             = useState(null)

  // Modal states
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejectNote, setRejectNote]     = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const loadData = async () => {
    setLoading(true)
    try {
      const [bookingsRes, salonsRes, usersRes] = await Promise.all([
        api.get('/admin/bookings'),
        api.get('/admin/salons').catch(() => ({ data: [] })),
        api.get('/admin/users').catch(() => ({ data: [] })),
      ])
      setBookings(bookingsRes.data || [])
      setSalons(salonsRes.data || [])
      setUsers(usersRes.data || [])
      setIsDemoMode(false)
    } catch (err) {
      if (!err.response) {
        // Backend chưa kết nối -> dùng demoStore đồng bộ localStorage
        setBookings(getDemoBookings())
        setSalons(getDemoSalons())
        setIsDemoMode(true)
      } else {
        toast.error(err.response.data?.message || 'Không thể tải dữ liệu quản trị')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // Tính KPI stats trực tiếp từ danh sách bookings để luôn khớp tức thì
  const stats = useMemo(() => {
    const pending   = bookings.filter(b => b.status === 'pending').length
    const confirmed = bookings.filter(b => b.status === 'confirmed').length
    const completed = bookings.filter(b => b.status === 'completed').length
    const cancelled = bookings.filter(b => b.status === 'cancelled').length
    const revenue   = bookings
      .filter(b => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + Number(b.total_price || 0), 0)

    return {
      total: bookings.length,
      pending,
      confirmed,
      completed,
      cancelled,
      revenue,
    }
  }, [bookings])

  // Filtered bookings
  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return bookings.filter(b => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false
      if (dateFilter && b.booking_date !== dateFilter) return false
      if (q) {
        const hay = [
          b.booking_code,
          b.customer_name,
          b.customer_phone,
          b.customer_email,
          b.salon_name,
          b.services,
        ].filter(Boolean).join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [bookings, statusFilter, dateFilter, searchQuery])

  const handleUpdateStatus = async (booking, nextStatus, note = null) => {
    setBusyId(booking.id)
    try {
      if (isDemoMode) {
        const nextList = updateDemoBookingStatus(booking.id, nextStatus, note)
        setBookings(nextList)
      } else {
        await api.patch(`/admin/bookings/${booking.id}/status`, {
          status: nextStatus,
          admin_note: note,
        })
        setBookings(prev =>
          prev.map(b => b.id === booking.id ? { ...b, status: nextStatus, admin_note: note } : b)
        )
      }
      const msgMap = {
        confirmed: `Đã xác nhận lịch #${booking.booking_code}`,
        completed: `Đã đánh dấu hoàn thành #${booking.booking_code}`,
        cancelled: `Đã từ chối / hủy lịch #${booking.booking_code}`,
        pending:   `Đã chuyển #${booking.booking_code} về chờ duyệt`,
      }
      toast.success(msgMap[nextStatus] || 'Đã cập nhật trạng thái')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cập nhật thất bại')
    } finally {
      setBusyId(null)
    }
  }

  const handleConfirmReject = async () => {
    if (!rejectTarget) return
    const target = rejectTarget
    const note   = rejectNote.trim() || 'Salon không thể phục vụ khung giờ này'
    setRejectTarget(null)
    setRejectNote('')
    await handleUpdateStatus(target, 'cancelled', note)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    const target = deleteTarget
    setDeleteTarget(null)
    setBusyId(target.id)
    try {
      if (isDemoMode) {
        const nextList = deleteDemoBooking(target.id)
        setBookings(nextList)
      } else {
        await api.delete(`/admin/bookings/${target.id}`)
        setBookings(prev => prev.filter(b => b.id !== target.id))
      }
      toast.success(`Đã xóa vĩnh viễn lịch #${target.booking_code}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xóa lịch hẹn thất bại')
    } finally {
      setBusyId(null)
    }
  }

  const statusTabs = [
    { key: 'all',       label: 'Tất cả',           count: stats.total },
    { key: 'pending',   label: 'Chờ xác nhận',     count: stats.pending },
    { key: 'confirmed', label: 'Đã xác nhận',      count: stats.confirmed },
    { key: 'completed', label: 'Đã hoàn thành',    count: stats.completed },
    { key: 'cancelled', label: 'Từ chối / Hủy',    count: stats.cancelled },
  ]

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative">
      {/* Ambient 3D glow orbs */}
      <div className="fixed top-24 left-10 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }} />
      <div className="fixed bottom-10 right-10 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-slide-up">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="badge">
                <ShieldCheck className="w-3.5 h-3.5 text-yellow-400" />
                Bảng điều khiển Chủ Salon (Admin)
              </span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                isDemoMode
                  ? 'bg-amber-500/10 border-amber-400/30 text-amber-300'
                  : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
              }`}>
                <span className={`w-2 h-2 rounded-full animate-pulse ${isDemoMode ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                {isDemoMode ? 'Chế độ Demo (Local)' : 'Kết nối MySQL Live'}
              </span>
            </div>
            <h1 className="font-serif text-4xl font-bold">
              <span className="gradient-text">Quản lý Lịch hẹn</span>
              <span className="text-white"> 3D</span>
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Xác nhận, từ chối, hủy, hoàn thành hoặc xóa lịch hẹn của khách hàng theo thời gian thực
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="glass px-4 py-2.5 rounded-xl text-sm text-white/80 hover:text-white hover:border-primary-500/40 flex items-center gap-2 transition-all"
            >
              <RefreshCw className={`w-4 h-4 text-primary-400 ${loading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
          </div>
        </div>

        {/* 3D KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <TiltCard3D className="p-5 border border-white/10" glowColor="rgba(236,72,153,0.25)">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/50 uppercase tracking-wider">Tổng lịch hẹn</span>
              <div className="w-10 h-10 rounded-xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white font-serif">{stats.total}</div>
            <p className="text-xs text-white/40 mt-1">Tất cả lịch trong hệ thống</p>
          </TiltCard3D>

          <TiltCard3D className="p-5 border border-amber-400/25" glowColor="rgba(251,191,36,0.25)">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-amber-300/80 uppercase tracking-wider">Chờ xác nhận</span>
              <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-300" />
              </div>
            </div>
            <div className="text-3xl font-bold text-amber-300 font-serif">{stats.pending}</div>
            <p className="text-xs text-white/40 mt-1">Cần bạn duyệt ngay</p>
          </TiltCard3D>

          <TiltCard3D className="p-5 border border-sky-400/25" glowColor="rgba(56,189,248,0.25)">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-sky-300/80 uppercase tracking-wider">Đã duyệt / Xong</span>
              <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-sky-300" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white font-serif">
              {stats.confirmed + stats.completed}
            </div>
            <p className="text-xs text-white/40 mt-1">
              {stats.confirmed} đã duyệt · {stats.completed} hoàn thành
            </p>
          </TiltCard3D>

          <TiltCard3D className="p-5 border border-yellow-500/25" glowColor="rgba(212,175,55,0.28)">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gold uppercase tracking-wider">Doanh thu dự kiến</span>
              <div className="w-10 h-10 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gold font-serif">{formatPrice(stats.revenue)}</div>
            <p className="text-xs text-white/40 mt-1">Từ lịch đã duyệt & hoàn thành</p>
          </TiltCard3D>
        </div>

        {/* Main view switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'bookings' ? 'btn-neon py-2.5 px-5' : 'glass text-white/60 hover:text-white'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Danh sách lịch hẹn ({bookings.length})
            </span>
          </button>
          <button
            onClick={() => setActiveTab('salons')}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'salons' ? 'btn-neon py-2.5 px-5' : 'glass text-white/60 hover:text-white'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> Quản lý Salon & Ảnh ({salons.length})
            </span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'users' ? 'btn-neon py-2.5 px-5' : 'glass text-white/60 hover:text-white'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Users className="w-4 h-4" /> Khách hàng ({users.length || 'Demo'})
            </span>
          </button>
        </div>

        {/* TAB 1: Bookings Management */}
        {activeTab === 'bookings' && (
          <>
            {/* Filter & Search Bar */}
            <div className="glass rounded-2xl p-4 md:p-5 mb-6 border border-white/10 space-y-4">
              {/* Status filter pills */}
              <div className="flex flex-wrap gap-2">
                {statusTabs.map(t => (
                  <button
                    key={t.key}
                    onClick={() => setStatusFilter(t.key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 border ${
                      statusFilter === t.key
                        ? 'bg-primary-500/25 border-primary-400 text-white shadow-lg shadow-primary-500/20'
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <span>{t.label}</span>
                    <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-[11px]">{t.count}</span>
                  </button>
                ))}
              </div>

              {/* Search & Date inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo mã #BK..., tên khách, số điện thoại, email hoặc salon..."
                    className="input-glass pl-10 py-2.5 text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={e => setDateFilter(e.target.value)}
                    className="input-glass py-2.5 text-sm"
                  />
                  {(searchQuery || dateFilter || statusFilter !== 'all') && (
                    <button
                      onClick={() => { setSearchQuery(''); setDateFilter(''); setStatusFilter('all') }}
                      className="glass px-3 rounded-xl text-xs text-primary-300 hover:border-primary-400 whitespace-nowrap"
                    >
                      Xóa lọc
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Bookings List */}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-12 h-12 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="glass rounded-3xl p-16 text-center border border-white/10">
                <Filter className="w-12 h-12 mx-auto mb-3 text-white/20" />
                <p className="text-white/50">Không có lịch hẹn nào khớp bộ lọc</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map(b => {
                  const isBusy = busyId === b.id
                  return (
                    <TiltCard3D
                      key={b.id}
                      className="p-5 md:p-6 border border-white/10 hover:border-primary-500/40"
                      glowColor="rgba(236,72,153,0.16)"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                        {/* Left Info */}
                        <div className="space-y-3 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-bold text-primary-300 bg-primary-500/10 border border-primary-500/30 px-2.5 py-0.5 rounded-lg">
                              #{b.booking_code}
                            </span>
                            <StatusBadge status={b.status} />
                            <span className="text-xs text-white/40 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-primary-400" />
                              {b.salon_name}
                            </span>
                          </div>

                          {/* Customer details */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm bg-white/5 rounded-xl p-3 border border-white/5">
                            <div className="flex items-center gap-2 text-white font-medium">
                              <Users className="w-4 h-4 text-primary-400 flex-shrink-0" />
                              <span className="truncate">{b.customer_name || 'Khách hàng'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/70">
                              <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              <a href={`tel:${b.customer_phone}`} className="hover:text-white transition-colors">
                                {b.customer_phone || 'Chưa có SĐT'}
                              </a>
                            </div>
                            <div className="flex items-center gap-2 text-white/60">
                              <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                              <span className="truncate text-xs">{b.customer_email || '—'}</span>
                            </div>
                          </div>

                          {/* Time & Services */}
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                            <span className="flex items-center gap-1.5 text-white/80">
                              <Calendar className="w-4 h-4 text-primary-400" />
                              <strong>{b.booking_date}</strong>
                            </span>
                            <span className="flex items-center gap-1.5 text-white/80">
                              <Clock className="w-4 h-4 text-primary-400" />
                              <strong>{b.start_time}{b.end_time ? ` – ${b.end_time}` : ''}</strong>
                            </span>
                            <span className="text-white/70">
                              👩 Thợ: <strong className="text-white">{b.beautician_name || b.beautician || 'Bất kỳ'}</strong>
                            </span>
                            <span className="text-primary-300 font-bold text-base">
                              {formatPrice(b.total_price)}
                            </span>
                          </div>

                          <div className="text-xs text-white/60 flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                            <span>Dịch vụ: <strong className="text-white/90">{b.services || '—'}</strong></span>
                          </div>

                          {b.admin_note && (
                            <div className="text-xs text-rose-200 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3 py-2">
                              <strong>Ghi chú Admin:</strong> {b.admin_note}
                            </div>
                          )}

                          {b.feedback_rating && (
                            <div className="text-xs text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-lg px-3 py-2 flex items-center gap-2">
                              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                              <span>Khách đánh giá {b.feedback_rating}/5: “{b.feedback_comment || 'Không có nhận xét'}”</span>
                            </div>
                          )}
                        </div>

                        {/* Right Action Buttons */}
                        <div className="flex flex-wrap lg:flex-col gap-2 lg:min-w-[175px]">
                          {(b.status === 'pending' || b.status === 'cancelled') && (
                            <button
                              disabled={isBusy}
                              onClick={() => handleUpdateStatus(b, 'confirmed', null)}
                              className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500/35 transition-all disabled:opacity-50"
                            >
                              <Check className="w-4 h-4" />
                              {b.status === 'cancelled' ? 'Khôi phục & Duyệt' : 'Xác nhận lịch'}
                            </button>
                          )}

                          {(b.status === 'confirmed' || b.status === 'pending') && (
                            <button
                              disabled={isBusy}
                              onClick={() => handleUpdateStatus(b, 'completed', b.admin_note)}
                              className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/40 hover:bg-sky-500/35 transition-all disabled:opacity-50"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              Hoàn thành
                            </button>
                          )}

                          {b.status !== 'cancelled' && (
                            <button
                              disabled={isBusy}
                              onClick={() => { setRejectTarget(b); setRejectNote('') }}
                              className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30 transition-all disabled:opacity-50"
                            >
                              <Ban className="w-4 h-4" />
                              Từ chối / Hủy
                            </button>
                          )}

                          <button
                            disabled={isBusy}
                            onClick={() => setDeleteTarget(b)}
                            className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 transition-all disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                            Xóa lịch
                          </button>
                        </div>
                      </div>
                    </TiltCard3D>
                  )
                })}
              </div>
            )}
          </>
        )}

        {/* TAB 2: Users List */}
        {activeTab === 'users' && (
          <div className="glass rounded-2xl p-6 border border-white/10">
            {isDemoMode ? (
              <div className="text-center py-10 text-white/50 text-sm">
                Danh sách tài khoản khách hàng thực tế sẽ hiển thị khi kết nối Backend & MySQL Cloud.
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-10 text-white/50 text-sm">Chưa có tài khoản nào.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-white/50 text-xs uppercase">
                      <th className="py-3 px-3">Họ tên</th>
                      <th className="py-3 px-3">Email</th>
                      <th className="py-3 px-3">Số điện thoại</th>
                      <th className="py-3 px-3">Vai trò</th>
                      <th className="py-3 px-3">Ngày tạo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-3 font-medium text-white">{u.full_name}</td>
                        <td className="py-3 px-3 text-white/70">{u.email}</td>
                        <td className="py-3 px-3 text-white/70">{u.phone}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs border ${
                            u.role === 'admin'
                              ? 'bg-yellow-500/15 border-yellow-400/40 text-yellow-300'
                              : 'bg-white/5 border-white/15 text-white/60'
                          }`}>
                            {u.role === 'admin' ? 'Admin' : 'Khách hàng'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-white/40 text-xs">
                          {u.created_at ? new Date(u.created_at).toLocaleDateString('vi-VN') : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Salons & Services Management */}
        {activeTab === 'salons' && (
          <AdminSalonManager
            salons={salons}
            setSalons={setSalons}
            isDemoMode={isDemoMode}
          />
        )}
      </div>

      {/* Modal Từ chối / Hủy lịch */}
      {rejectTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        >
          <div className="glass rounded-3xl p-7 w-full max-w-md border border-amber-400/30 animate-slide-up">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-400/30">
                <XCircle className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Từ chối / Hủy lịch</h3>
                <p className="text-xs text-white/50">Mã lịch: #{rejectTarget.booking_code}</p>
              </div>
            </div>

            <p className="text-sm text-white/60 mb-3">
              Chọn nhanh hoặc nhập lý do để khách hàng biết (tùy chọn):
            </p>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {REJECT_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRejectNote(preset)}
                  className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={rejectNote}
              onChange={e => setRejectNote(e.target.value.slice(0, 500))}
              placeholder="Ví dụ: Beautician bận đột xuất, vui lòng đặt lại khung giờ khác..."
              className="input-glass resize-none text-sm mb-5"
            />

            <div className="flex gap-3">
              <button
                onClick={() => { setRejectTarget(null); setRejectNote('') }}
                className="btn-outline-neon flex-1 py-2.5 text-sm"
              >
                Đóng
              </button>
              <button
                onClick={handleConfirmReject}
                className="flex-1 py-2.5 rounded-xl font-semibold text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all"
              >
                Xác nhận hủy lịch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Xác nhận xóa lịch */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        >
          <div className="glass rounded-3xl p-7 w-full max-w-md border border-rose-500/30 animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center border border-rose-400/30">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Xóa lịch hẹn?</h3>
                <p className="text-xs text-white/50">Hành động này không thể hoàn tác</p>
              </div>
            </div>

            <p className="text-sm text-white/70 mb-6">
              Bạn có chắc chắn muốn xóa vĩnh viễn lịch{' '}
              <strong className="text-primary-300">#{deleteTarget.booking_code}</strong> của khách{' '}
              <strong className="text-white">{deleteTarget.customer_name || 'khách hàng'}</strong>?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="btn-outline-neon flex-1 py-2.5 text-sm"
              >
                Giữ lại
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 rounded-xl font-semibold text-sm bg-rose-600 hover:bg-rose-500 text-white transition-all"
              >
                Xóa vĩnh viễn
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
