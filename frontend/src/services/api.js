import axios from 'axios'

export const isApiConfigured = Boolean(
  import.meta.env.VITE_API_URL || import.meta.env.DEV
)

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : ''),
  timeout: import.meta.env.VITE_API_URL ? 25000 : 5000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT or fail fast in unconfigured production demo mode
api.interceptors.request.use(config => {
  if (!isApiConfigured) {
    const err = new Error('Backend API chưa được cấu hình (đang chạy chế độ Demo)')
    err.isDemoOffline = true
    return Promise.reject(err)
  }
  const token = localStorage.getItem('sams_token')
  if (token && !token.startsWith('demo_token_')) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 without breaking login/register toast errors
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      const url = err.config?.url || ''
      const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register')
      const token = localStorage.getItem('sams_token')
      if (!isAuthEndpoint && token && !token.startsWith('demo_token_')) {
        localStorage.removeItem('sams_token')
        localStorage.removeItem('sams_user')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(err)
  }
)

export default api
