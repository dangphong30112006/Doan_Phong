// Shared helpers & demo fallback store when Backend API is not yet deployed

export const DEMO_SALONS = [
  {
    id: 1,
    name: 'Bella Beauty Salon',
    address: '123 Nguyễn Huệ, Q.1, TP.HCM',
    phone: '0348482495',
    rating: 4.9,
    reviews: 328,
    services: 10,
    tags: ['Tóc', 'Nail', 'Spa'],
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=450&fit=crop',
    description: 'Bella Beauty là salon cao cấp với hơn 10 năm kinh nghiệm, chuyên các dịch vụ làm đẹp toàn diện từ tóc, nail đến spa. Đội ngũ beautician được đào tạo chuyên nghiệp tại Hàn Quốc và Nhật Bản.',
    serviceList: [
      { id: 1,  name: 'Cắt tóc nữ',             category: 'Tóc',  price: 200000, duration: 60  },
      { id: 2,  name: 'Cắt tóc nam',            category: 'Tóc',  price: 100000, duration: 30  },
      { id: 3,  name: 'Nhuộm highlight',        category: 'Tóc',  price: 800000, duration: 180 },
      { id: 4,  name: 'Uốn tóc Hàn',            category: 'Tóc',  price: 600000, duration: 120 },
      { id: 5,  name: 'Nail gel cơ bản',        category: 'Nail', price: 150000, duration: 60  },
      { id: 6,  name: 'Nail 3D Nhật',           category: 'Nail', price: 350000, duration: 90  },
      { id: 7,  name: 'Massage thư giãn 60p',   category: 'Spa',  price: 300000, duration: 60  },
      { id: 8,  name: 'Chăm sóc da mặt',        category: 'Spa',  price: 450000, duration: 90  },
      { id: 9,  name: 'Làm sạch da chuyên sâu', category: 'Spa',  price: 550000, duration: 60  },
      { id: 10, name: 'Gội đầu dưỡng',          category: 'Tóc',  price: 120000, duration: 45  },
    ],
    beauticians: [
      { id: 1, name: 'Trần Thị Hoa', specialty: 'Tóc & Nail',   experience: '5 năm', avatar: 'https://i.pravatar.cc/80?img=1', service_ids: [1,2,3,4,5,6,10] },
      { id: 2, name: 'Lê Thị Mai',   specialty: 'Spa & Facial', experience: '7 năm', avatar: 'https://i.pravatar.cc/80?img=5', service_ids: [7,8,9,10] },
      { id: 3, name: 'Phạm Thị Lan', specialty: 'Nail Art',     experience: '3 năm', avatar: 'https://i.pravatar.cc/80?img=9', service_ids: [5,6,1,10] },
    ],
  },
  {
    id: 2,
    name: 'Luxe Hair Studio',
    address: '45 Lê Lợi, Q.1, TP.HCM',
    phone: '0348482495',
    rating: 4.8,
    reviews: 215,
    services: 9,
    tags: ['Tóc', 'Nail', 'Lash'],
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=450&fit=crop',
    description: 'Chuyên gia tạo mẫu tóc phong cách Hàn Quốc, nhuộm balayage và phục hồi keratin chuẩn salon quốc tế.',
    serviceList: [
      { id: 11, name: 'Cắt tóc sáng tạo',   category: 'Tóc',  price: 350000,  duration: 60  },
      { id: 12, name: 'Nhuộm balayage',     category: 'Tóc',  price: 1200000, duration: 240 },
      { id: 13, name: 'Keratin treatment',  category: 'Tóc',  price: 900000,  duration: 180 },
      { id: 14, name: 'Phục hồi tóc hư',    category: 'Tóc',  price: 500000,  duration: 90  },
      { id: 15, name: 'Nail classic',       category: 'Nail', price: 120000,  duration: 45  },
      { id: 16, name: 'Pedicure',           category: 'Nail', price: 200000,  duration: 60  },
      { id: 17, name: 'Lash extension',     category: 'Lash', price: 400000,  duration: 120 },
      { id: 18, name: 'Brow shaping',       category: 'Brow', price: 150000,  duration: 45  },
      { id: 19, name: 'Gội đầu thảo dược',  category: 'Tóc',  price: 150000,  duration: 45  },
    ],
    beauticians: [
      { id: 4, name: 'Kim Ji Young',    specialty: 'Tóc Hàn Quốc', experience: '8 năm', avatar: 'https://i.pravatar.cc/80?img=10', service_ids: [11,12,13,14,19] },
      { id: 5, name: 'Nguyễn Thị Bích', specialty: 'Màu tóc',      experience: '4 năm', avatar: 'https://i.pravatar.cc/80?img=20', service_ids: [11,12,13,14,19] },
      { id: 6, name: 'Trần Văn Minh',   specialty: 'Styling',      experience: '6 năm', avatar: 'https://i.pravatar.cc/80?img=30', service_ids: [11,15,16,17,18,19] },
    ],
  },
  {
    id: 3,
    name: 'Phan Thiet Spa & Beauty',
    address: '78 Trần Phú, Phan Thiết, Bình Thuận',
    phone: '0348482495',
    rating: 4.7,
    reviews: 189,
    services: 9,
    tags: ['Spa', 'Tóc', 'Laser'],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=450&fit=crop',
    description: 'Không gian spa thư giãn đẳng cấp ven biển với liệu trình massage body, đắp mặt nạ vàng 24K và công nghệ chăm sóc da hiện đại.',
    serviceList: [
      { id: 20, name: 'Massage body 90p',     category: 'Spa',   price: 500000,  duration: 90  },
      { id: 21, name: 'Massage mặt',          category: 'Spa',   price: 300000,  duration: 60  },
      { id: 22, name: 'Tắm trắng',            category: 'Spa',   price: 800000,  duration: 120 },
      { id: 23, name: 'Đắp mặt nạ vàng 24k',  category: 'Spa',   price: 600000,  duration: 60  },
      { id: 24, name: 'Cắt tóc nữ',           category: 'Tóc',   price: 180000,  duration: 60  },
      { id: 25, name: 'Nail gel pháp',        category: 'Nail',  price: 200000,  duration: 75  },
      { id: 26, name: 'Triệt lông laser',     category: 'Laser', price: 1500000, duration: 60  },
      { id: 27, name: 'Điều trị mụn',         category: 'Spa',   price: 450000,  duration: 90  },
      { id: 28, name: 'Chăm sóc tóc hư tổn',  category: 'Tóc',   price: 400000,  duration: 60  },
    ],
    beauticians: [
      { id: 7, name: 'Võ Thị Thu',     specialty: 'Massage & Spa',   experience: '10 năm', avatar: 'https://i.pravatar.cc/80?img=40', service_ids: [20,21,22,23,27] },
      { id: 8, name: 'Lý Thị Ngọc',    specialty: 'Chăm sóc da',     experience: '5 năm',  avatar: 'https://i.pravatar.cc/80?img=50', service_ids: [21,22,23,24,25,27,28] },
      { id: 9, name: 'Đặng Thị Hương', specialty: 'Laser & Triệt lông', experience: '3 năm', avatar: 'https://i.pravatar.cc/80?img=60', service_ids: [20,24,25,26,28] },
    ],
  },
]

export const BOOKING_STATUS_MAP = {
  pending:   { label: 'Chờ xác nhận',  color: 'text-amber-300',   bg: 'bg-amber-400/15 border-amber-400/40' },
  confirmed: { label: 'Đã xác nhận',   color: 'text-sky-300',     bg: 'bg-sky-400/15 border-sky-400/40' },
  completed: { label: 'Đã hoàn thành', color: 'text-emerald-300', bg: 'bg-emerald-400/15 border-emerald-400/40' },
  cancelled: { label: 'Đã từ chối / Hủy', color: 'text-rose-300', bg: 'bg-rose-400/15 border-rose-400/40' },
  upcoming:  { label: 'Sắp tới',       color: 'text-sky-300',     bg: 'bg-sky-400/15 border-sky-400/40' },
}

export function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(price || 0))
}

const DEMO_BOOKINGS_KEY = 'sams_my_bookings'

const SEED_DEMO_BOOKINGS = [
  {
    id: 1001,
    booking_code: 'BK20261001',
    customer_name: 'Nguyễn Minh Anh',
    customer_email: 'minhanh@example.com',
    customer_phone: '0912345678',
    salon_id: 1,
    salon_name: 'Bella Beauty Salon',
    services: 'Cắt tóc nữ, Nail gel cơ bản',
    beautician_name: 'Trần Thị Hoa',
    beautician: 'Trần Thị Hoa',
    booking_date: '2026-12-20',
    start_time: '10:00',
    end_time: '12:00',
    total_price: 350000,
    status: 'pending',
    admin_note: null,
    can_feedback: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 1002,
    booking_code: 'BK20261002',
    customer_name: 'Trần Bảo Ngọc',
    customer_email: 'baongoc@example.com',
    customer_phone: '0987654321',
    salon_id: 2,
    salon_name: 'Luxe Hair Studio',
    services: 'Nhuộm balayage',
    beautician_name: 'Kim Ji Young',
    beautician: 'Kim Ji Young',
    booking_date: '2026-12-18',
    start_time: '14:00',
    end_time: '18:00',
    total_price: 1200000,
    status: 'confirmed',
    admin_note: null,
    can_feedback: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 1003,
    booking_code: 'BK20261003',
    customer_name: 'Lê Thảo Vy',
    customer_email: 'thaovy@example.com',
    customer_phone: '0909112233',
    salon_id: 3,
    salon_name: 'Phan Thiet Spa & Beauty',
    services: 'Massage body 90p',
    beautician_name: 'Võ Thị Thu',
    beautician: 'Võ Thị Thu',
    booking_date: '2026-11-10',
    start_time: '14:00',
    end_time: '15:30',
    total_price: 500000,
    status: 'completed',
    admin_note: null,
    can_feedback: true,
    created_at: new Date().toISOString(),
  },
]

export function getDemoBookings() {
  try {
    const raw = localStorage.getItem(DEMO_BOOKINGS_KEY)
    if (!raw) {
      localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify(SEED_DEMO_BOOKINGS))
      return SEED_DEMO_BOOKINGS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : SEED_DEMO_BOOKINGS
  } catch {
    return SEED_DEMO_BOOKINGS
  }
}

export function saveDemoBooking(booking) {
  const list = getDemoBookings()
  const next = [booking, ...list]
  localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify(next))
  return next
}

export function updateDemoBookingStatus(id, status, admin_note = null) {
  const list = getDemoBookings()
  const next = list.map(b =>
    b.id === id ? { ...b, status, admin_note: admin_note || null } : b
  )
  localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify(next))
  return next
}

export function deleteDemoBooking(id) {
  const list = getDemoBookings()
  const next = list.filter(b => b.id !== id)
  localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify(next))
  return next
}

export function addDemoFeedback(id, rating, comment) {
  const list = getDemoBookings()
  const next = list.map(b =>
    b.id === id
      ? {
          ...b,
          can_feedback: false,
          has_feedback: true,
          feedback_rating: rating,
          feedback_comment: comment,
          feedback_created_at: new Date().toISOString(),
        }
      : b
  )
  localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify(next))
  return next
}

const DEMO_SALONS_KEY = 'sams_demo_salons'

export function getDemoSalons() {
  try {
    const raw = localStorage.getItem(DEMO_SALONS_KEY)
    if (!raw) {
      localStorage.setItem(DEMO_SALONS_KEY, JSON.stringify(DEMO_SALONS))
      return DEMO_SALONS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length ? parsed : DEMO_SALONS
  } catch {
    return DEMO_SALONS
  }
}

export function saveDemoSalons(salons) {
  localStorage.setItem(DEMO_SALONS_KEY, JSON.stringify(salons))
  return salons
}
