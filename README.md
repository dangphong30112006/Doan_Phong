# 💅 SAMS-2026 — Beauty Salon Management System

> Hệ thống đặt lịch làm đẹp trực tuyến với giao diện 3D hiện đại

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS + Three.js |
| Backend | Node.js + Express |
| Database | MySQL |
| Auth | JWT + bcryptjs |
| Deploy | Vercel (FE) + Render (BE) + TiDB Cloud (DB) |

## 📁 Cấu trúc dự án

```
sams-js/
├── frontend/          # React 18 + Vite + Tailwind
│   ├── src/
│   │   ├── components/   # UI Components (3D effects)
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API calls
│   │   └── utils/        # Helpers
├── backend/           # Node.js + Express API
│   ├── routes/
│   ├── middlewares/
│   └── db/
└── database/          # MySQL schema & seed data
```

## ⚡ Chạy nhanh

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## 🔑 Biến môi trường

Tạo file `.env` trong `backend/`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sams_db
JWT_SECRET=your_jwt_secret
PORT=5000
```

Tạo file `.env` trong `frontend/`:
```env
VITE_API_URL=http://localhost:5000/api
```

## 👥 Team

| Vai trò | Tên |
|---------|-----|
| Sponsor / Dev | Đặng Chiều Phổng |
| PM | Hồ Tuấn Hùng |
| BA | Thái Tuấn Việt |
| DevOps | Cao Đình Thức |
