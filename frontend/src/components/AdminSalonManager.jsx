import { useState } from 'react'
import {
  Building2, Plus, Pencil, Trash2, Phone, MapPin, Image as ImageIcon,
  Scissors, Users, Clock, X, Check
} from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import { formatPrice, saveDemoSalons } from '../utils/demoStore'

const PRESET_IMAGES = [
  { label: 'Salon sang trọng', url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800' },
  { label: 'Hair Studio',      url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
  { label: 'Spa thư giãn',     url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800' },
  { label: 'Nail Lounge',      url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800' },
]

export default function AdminSalonManager({ salons, setSalons, isDemoMode }) {
  const [expandedId, setExpandedId] = useState(salons[0]?.id || null)

  // Modal tạo / sửa Salon
  const [salonModal, setSalonModal] = useState(null) // { mode: 'create'|'edit', data: {...} }
  const [savingSalon, setSavingSalon] = useState(false)

  // Modal thêm / sửa dịch vụ
  const [serviceModal, setServiceModal] = useState(null) // { mode: 'create'|'edit', salonId, data }
  const [savingService, setSavingService] = useState(false)

  // Modal thêm beautician
  const [beauticianModal, setBeauticianModal] = useState(null) // { salonId, data }
  const [savingBeautician, setSavingBeautician] = useState(false)

  const syncDemo = (nextSalons) => {
    setSalons(nextSalons)
    if (isDemoMode) saveDemoSalons(nextSalons)
  }

  const openCreateSalon = () => {
    setSalonModal({
      mode: 'create',
      data: {
        name:        '',
        address:     '',
        phone:       '0348482495',
        description: '',
        image_url:   PRESET_IMAGES[0].url,
      },
    })
  }

  const openEditSalon = (salon) => {
    setSalonModal({
      mode: 'edit',
      id: salon.id,
      data: {
        name:        salon.name || '',
        address:     salon.address || '',
        phone:       salon.phone || '0348482495',
        description: salon.description || '',
        image_url:   salon.image_url || salon.image || '',
      },
    })
  }

  const handleSaveSalon = async (e) => {
    e.preventDefault()
    const { mode, id, data } = salonModal
    if (!data.name.trim() || !data.address.trim()) {
      toast.error('Tên và địa chỉ salon không được để trống')
      return
    }
    setSavingSalon(true)
    try {
      if (isDemoMode) {
        if (mode === 'create') {
          const newSalon = {
            id:          Date.now(),
            ...data,
            image:       data.image_url,
            rating:      5.0,
            reviews:     0,
            services:    [],
            serviceList: [],
            beauticians: [],
            tags:        ['Làm đẹp'],
          }
          syncDemo([...salons, newSalon])
          toast.success('Đã thêm salon mới!')
        } else {
          const next = salons.map(s =>
            s.id === id ? { ...s, ...data, image: data.image_url } : s
          )
          syncDemo(next)
          toast.success('Đã cập nhật thông tin salon!')
        }
      } else if (mode === 'create') {
        const res = await api.post('/admin/salons', data)
        setSalons(prev => [...prev, res.data])
        toast.success('Đã thêm salon mới vào MySQL!')
      } else {
        const res = await api.put(`/admin/salons/${id}`, data)
        setSalons(prev => prev.map(s => (s.id === id ? { ...s, ...res.data } : s)))
        toast.success('Đã cập nhật thông tin salon!')
      }
      setSalonModal(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lưu thông tin salon thất bại')
    } finally {
      setSavingSalon(false)
    }
  }

  const handleDeleteSalon = async (salon) => {
    if (!window.confirm(`Xóa salon "${salon.name}"?`)) return
    try {
      if (isDemoMode) {
        syncDemo(salons.filter(s => s.id !== salon.id))
      } else {
        await api.delete(`/admin/salons/${salon.id}`)
        setSalons(prev => prev.filter(s => s.id !== salon.id))
      }
      toast.success('Đã xóa salon')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể xóa salon')
    }
  }

  const handleSaveService = async (e) => {
    e.preventDefault()
    const { mode, salonId, id, data } = serviceModal
    if (!data.name.trim() || Number(data.price) <= 0 || Number(data.duration) < 10) {
      toast.error('Nhập tên, giá (>0) và thời lượng (≥10 phút)')
      return
    }
    setSavingService(true)
    try {
      const payload = {
        name:     data.name.trim(),
        category: data.category.trim() || 'Tóc',
        price:    Number(data.price),
        duration: Number(data.duration),
      }
      if (isDemoMode) {
        const next = salons.map(s => {
          if (s.id !== salonId) return s
          const list = s.serviceList || s.services || []
          const updatedList = mode === 'create'
            ? [...list, { id: Date.now(), salon_id: salonId, ...payload }]
            : list.map(sv => (sv.id === id ? { ...sv, ...payload } : sv))
          return { ...s, services: updatedList, serviceList: updatedList }
        })
        syncDemo(next)
      } else if (mode === 'create') {
        const res = await api.post(`/admin/salons/${salonId}/services`, payload)
        setSalons(prev => prev.map(s =>
          s.id === salonId ? { ...s, services: [...(s.services || []), res.data] } : s
        ))
      } else {
        const res = await api.put(`/admin/services/${id}`, payload)
        setSalons(prev => prev.map(s =>
          s.id === salonId
            ? { ...s, services: (s.services || []).map(sv => (sv.id === id ? { ...sv, ...res.data } : sv)) }
            : s
        ))
      }
      toast.success(mode === 'create' ? 'Đã thêm dịch vụ!' : 'Đã cập nhật dịch vụ!')
      setServiceModal(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lưu dịch vụ thất bại')
    } finally {
      setSavingService(false)
    }
  }

  const handleDeleteService = async (salonId, serviceId) => {
    if (!window.confirm('Xóa dịch vụ này?')) return
    try {
      if (isDemoMode) {
        const next = salons.map(s => {
          if (s.id !== salonId) return s
          const list = (s.serviceList || s.services || []).filter(sv => sv.id !== serviceId)
          return { ...s, services: list, serviceList: list }
        })
        syncDemo(next)
      } else {
        await api.delete(`/admin/services/${serviceId}`)
        setSalons(prev => prev.map(s =>
          s.id === salonId ? { ...s, services: (s.services || []).filter(sv => sv.id !== serviceId) } : s
        ))
      }
      toast.success('Đã xóa dịch vụ')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể xóa dịch vụ')
    }
  }

  const handleSaveBeautician = async (e) => {
    e.preventDefault()
    const { salonId, data } = beauticianModal
    if (!data.name.trim()) {
      toast.error('Vui lòng nhập tên beautician')
      return
    }
    setSavingBeautician(true)
    try {
      if (isDemoMode) {
        const created = {
          id:         Date.now(),
          salon_id:   salonId,
          name:       data.name.trim(),
          specialty:  data.specialty.trim() || 'Làm đẹp',
          experience: data.experience.trim() || '2 năm',
          avatar_url: data.avatar_url.trim() || 'https://i.pravatar.cc/80?img=12',
          avatar:     data.avatar_url.trim() || 'https://i.pravatar.cc/80?img=12',
        }
        syncDemo(salons.map(s => s.id === salonId ? { ...s, beauticians: [...(s.beauticians || []), created] } : s))
      } else {
        const res = await api.post(`/admin/salons/${salonId}/beauticians`, data)
        setSalons(prev => prev.map(s =>
          s.id === salonId ? { ...s, beauticians: [...(s.beauticians || []), res.data] } : s
        ))
      }
      toast.success('Đã thêm beautician!')
      setBeauticianModal(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Thêm beautician thất bại')
    } finally {
      setSavingBeautician(false)
    }
  }

  const handleDeleteBeautician = async (salonId, beauticianId) => {
    if (!window.confirm('Xóa beautician này?')) return
    try {
      if (isDemoMode) {
        syncDemo(salons.map(s =>
          s.id === salonId ? { ...s, beauticians: (s.beauticians || []).filter(b => b.id !== beauticianId) } : s
        ))
      } else {
        await api.delete(`/admin/beauticians/${beauticianId}`)
        setSalons(prev => prev.map(s =>
          s.id === salonId ? { ...s, beauticians: (s.beauticians || []).filter(b => b.id !== beauticianId) } : s
        ))
      }
      toast.success('Đã xóa beautician')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể xóa beautician')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white">Quản lý Salon, Ảnh, SĐT & Dịch vụ</h2>
          <p className="text-xs text-white/50 mt-0.5">
            Chỉnh sửa trực tiếp số điện thoại, hình ảnh, giá dịch vụ — cập nhật ngay cho khách đặt lịch
          </p>
        </div>
        <button onClick={openCreateSalon} className="btn-neon px-5 py-2.5 text-sm flex items-center gap-2 self-start">
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Thêm Salon mới
          </span>
        </button>
      </div>

      {/* Salon list */}
      <div className="space-y-5">
        {salons.map(salon => {
          const imgSrc      = salon.image_url || salon.image || PRESET_IMAGES[0].url
          const svList      = Array.isArray(salon.services) ? salon.services : (salon.serviceList || [])
          const bcList      = salon.beauticians || []
          const isExpanded  = expandedId === salon.id

          return (
            <div key={salon.id} className="glass rounded-2xl p-5 md:p-6 border border-white/10 hover:border-primary-500/30 transition-all">
              <div className="flex flex-col md:flex-row gap-5">
                {/* Salon thumbnail */}
                <div className="w-full md:w-56 h-40 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 relative">
                  <img src={imgSrc} alt={salon.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] text-white/80">
                    ID #{salon.id}
                  </div>
                </div>

                {/* Salon details */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-primary-400" />
                        {salon.name}
                      </h3>
                      <p className="text-sm text-white/60 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-4 h-4 text-primary-400 flex-shrink-0" />
                        {salon.address}
                      </p>
                      <p className="text-sm text-emerald-300 flex items-center gap-1.5 mt-1 font-medium">
                        <Phone className="w-4 h-4" />
                        {salon.phone || 'Chưa có SĐT'}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => openEditSalon(salon)}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary-500/20 text-primary-300 border border-primary-400/40 hover:bg-primary-500/35 flex items-center gap-1.5 transition-all"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Sửa thông tin / Ảnh / SĐT
                      </button>
                      <button
                        onClick={() => handleDeleteSalon(salon)}
                        className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 flex items-center gap-1 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Xóa
                      </button>
                    </div>
                  </div>

                  {salon.description && (
                    <p className="text-xs text-white/50 line-clamp-2">{salon.description}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : salon.id)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 flex items-center gap-1.5 transition-colors"
                    >
                      <Scissors className="w-3.5 h-3.5 text-primary-400" />
                      {svList.length} dịch vụ · {bcList.length} beautician
                      <span className="text-primary-300 ml-1">{isExpanded ? '▲ Thu gọn' : '▼ Quản lý'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Services & Beauticians */}
              {isExpanded && (
                <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                  {/* Services */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                        <Scissors className="w-4 h-4 text-primary-400" /> Danh sách dịch vụ
                      </h4>
                      <button
                        onClick={() => setServiceModal({
                          mode: 'create',
                          salonId: salon.id,
                          data: { name: '', category: 'Tóc', price: 200000, duration: 60 },
                        })}
                        className="text-xs px-2.5 py-1 rounded-lg bg-primary-500/20 text-primary-300 border border-primary-400/30 hover:bg-primary-500/35 flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Thêm dịch vụ
                      </button>
                    </div>
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {svList.length === 0 ? (
                        <p className="text-xs text-white/40 py-4 text-center">Chưa có dịch vụ</p>
                      ) : (
                        svList.map(sv => (
                          <div key={sv.id} className="flex items-center justify-between bg-white/5 rounded-xl px-3 py-2 text-xs border border-white/5">
                            <div>
                              <p className="text-white font-medium">{sv.name} <span className="text-white/40">({sv.category})</span></p>
                              <p className="text-white/50 flex items-center gap-2 mt-0.5">
                                <span className="text-primary-300 font-semibold">{formatPrice(sv.price)}</span>
                                <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {sv.duration}p</span>
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setServiceModal({
                                  mode: 'edit',
                                  salonId: salon.id,
                                  id: sv.id,
                                  data: { name: sv.name, category: sv.category || 'Tóc', price: sv.price, duration: sv.duration },
                                })}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-primary-500/20 text-white/70 hover:text-primary-300"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteService(salon.id, sv.id)}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-white/70 hover:text-rose-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Beauticians */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-primary-400" /> Đội ngũ Beautician
                      </h4>
                      <button
                        onClick={() => setBeauticianModal({
                          salonId: salon.id,
                          data: { name: '', specialty: 'Tóc & Spa', experience: '3 năm', avatar_url: 'https://i.pravatar.cc/80?img=12' },
                        })}
                        className="text-xs px-2.5 py-1 rounded-lg bg-primary-500/20 text-primary-300 border border-primary-400/30 hover:bg-primary-500/35 flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Thêm thợ
                      </button>
                    </div>
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {bcList.length === 0 ? (
                        <p className="text-xs text-white/40 py-4 text-center">Chưa có beautician</p>
                      ) : (
                        bcList.map(b => (
                          <div key={b.id} className="flex items-center justify-between bg-white/5 rounded-xl px-3 py-2 text-xs border border-white/5">
                            <div className="flex items-center gap-2.5">
                              <img src={b.avatar_url || b.avatar} alt={b.name} className="w-8 h-8 rounded-full object-cover border border-primary-400/40" />
                              <div>
                                <p className="text-white font-medium">{b.name}</p>
                                <p className="text-white/50">{b.specialty} · {b.experience}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteBeautician(salon.id, b.id)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-white/70 hover:text-rose-300"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Modal Sửa / Thêm Salon */}
      {salonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}>
          <form onSubmit={handleSaveSalon} className="glass rounded-3xl p-6 md:p-7 w-full max-w-lg border border-primary-500/30 animate-slide-up max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-white">
                {salonModal.mode === 'create' ? 'Thêm Salon mới' : 'Chỉnh sửa thông tin Salon'}
              </h3>
              <button type="button" onClick={() => setSalonModal(null)} className="text-white/50 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-xs text-white/60 mb-1 block">Tên Salon *</label>
              <input
                type="text"
                required
                value={salonModal.data.name}
                onChange={e => setSalonModal(m => ({ ...m, data: { ...m.data, name: e.target.value } }))}
                className="input-glass py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-white/60 mb-1 block">Số điện thoại hotline</label>
                <input
                  type="tel"
                  value={salonModal.data.phone}
                  onChange={e => setSalonModal(m => ({ ...m, data: { ...m.data, phone: e.target.value } }))}
                  placeholder="0348482495"
                  className="input-glass py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-white/60 mb-1 block">Địa chỉ *</label>
                <input
                  type="text"
                  required
                  value={salonModal.data.address}
                  onChange={e => setSalonModal(m => ({ ...m, data: { ...m.data, address: e.target.value } }))}
                  className="input-glass py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-white/60 mb-1 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5 text-primary-400" /> Link hình ảnh (URL)
              </label>
              <input
                type="url"
                value={salonModal.data.image_url}
                onChange={e => setSalonModal(m => ({ ...m, data: { ...m.data, image_url: e.target.value } }))}
                placeholder="https://..."
                className="input-glass py-2.5 text-sm mb-2"
              />
              {/* Chọn nhanh ảnh mẫu */}
              <div className="flex flex-wrap gap-1.5 mb-2">
                {PRESET_IMAGES.map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setSalonModal(m => ({ ...m, data: { ...m.data, image_url: p.url } }))}
                    className="text-[11px] px-2 py-1 rounded bg-white/5 hover:bg-primary-500/20 border border-white/10 text-white/70"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {salonModal.data.image_url && (
                <img
                  src={salonModal.data.image_url}
                  alt="Preview"
                  className="w-full h-36 object-cover rounded-xl border border-white/10"
                />
              )}
            </div>

            <div>
              <label className="text-xs text-white/60 mb-1 block">Mô tả giới thiệu</label>
              <textarea
                rows={3}
                value={salonModal.data.description}
                onChange={e => setSalonModal(m => ({ ...m, data: { ...m.data, description: e.target.value } }))}
                className="input-glass resize-none text-sm"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setSalonModal(null)} className="btn-outline-neon flex-1 py-2.5 text-sm">
                Hủy
              </button>
              <button type="submit" disabled={savingSalon} className="btn-neon flex-1 py-2.5 text-sm flex items-center justify-center gap-1.5">
                <span className="relative z-10 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> {savingSalon ? 'Đang lưu...' : 'Lưu thay đổi'}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Dịch vụ */}
      {serviceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}>
          <form onSubmit={handleSaveService} className="glass rounded-3xl p-6 w-full max-w-md border border-primary-500/30 animate-slide-up space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">
              {serviceModal.mode === 'create' ? 'Thêm dịch vụ' : 'Sửa dịch vụ'}
            </h3>
            <div>
              <label className="text-xs text-white/60 mb-1 block">Tên dịch vụ *</label>
              <input type="text" required value={serviceModal.data.name}
                onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, name: e.target.value } }))}
                className="input-glass py-2.5 text-sm" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs text-white/60 mb-1 block">Nhóm</label>
                <input type="text" value={serviceModal.data.category}
                  onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, category: e.target.value } }))}
                  className="input-glass py-2.5 text-sm" />
              </div>
              <div>
                <label className="text-xs text-white/60 mb-1 block">Giá (VND) *</label>
                <input type="number" min="1000" step="1000" required value={serviceModal.data.price}
                  onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, price: e.target.value } }))}
                  className="input-glass py-2.5 text-sm" />
              </div>
              <div>
                <label className="text-xs text-white/60 mb-1 block">Phút *</label>
                <input type="number" min="10" step="5" required value={serviceModal.data.duration}
                  onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, duration: e.target.value } }))}
                  className="input-glass py-2.5 text-sm" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setServiceModal(null)} className="btn-outline-neon flex-1 py-2.5 text-sm">Hủy</button>
              <button type="submit" disabled={savingService} className="btn-neon flex-1 py-2.5 text-sm">
                <span className="relative z-10">{savingService ? 'Đang lưu...' : 'Lưu'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Beautician */}
      {beauticianModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}>
          <form onSubmit={handleSaveBeautician} className="glass rounded-3xl p-6 w-full max-w-md border border-primary-500/30 animate-slide-up space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">Thêm Beautician</h3>
            <div>
              <label className="text-xs text-white/60 mb-1 block">Họ tên *</label>
              <input type="text" required value={beauticianModal.data.name}
                onChange={e => setBeauticianModal(m => ({ ...m, data: { ...m.data, name: e.target.value } }))}
                className="input-glass py-2.5 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-white/60 mb-1 block">Chuyên môn</label>
                <input type="text" value={beauticianModal.data.specialty}
                  onChange={e => setBeauticianModal(m => ({ ...m, data: { ...m.data, specialty: e.target.value } }))}
                  className="input-glass py-2.5 text-sm" />
              </div>
              <div>
                <label className="text-xs text-white/60 mb-1 block">Kinh nghiệm</label>
                <input type="text" value={beauticianModal.data.experience}
                  onChange={e => setBeauticianModal(m => ({ ...m, data: { ...m.data, experience: e.target.value } }))}
                  className="input-glass py-2.5 text-sm" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60 mb-1 block">Link ảnh đại diện</label>
              <input type="url" value={beauticianModal.data.avatar_url}
                onChange={e => setBeauticianModal(m => ({ ...m, data: { ...m.data, avatar_url: e.target.value } }))}
                className="input-glass py-2.5 text-sm" />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setBeauticianModal(null)} className="btn-outline-neon flex-1 py-2.5 text-sm">Hủy</button>
              <button type="submit" disabled={savingBeautician} className="btn-neon flex-1 py-2.5 text-sm">
                <span className="relative z-10">{savingBeautician ? 'Đang lưu...' : 'Thêm'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
