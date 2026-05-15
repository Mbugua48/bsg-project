import axios from 'axios'

// Use 127.0.0.1 instead of localhost to avoid IPv6 resolution issues in some environments
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token from localStorage to every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('bsg_access_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 — redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('bsg_access_token')
      window.location.href = '/auth/login'
    }
    return Promise.reject(err)
  }
)

// ── AUTH ──
export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login/', { username, password }),
}

// ── DASHBOARD ──
export const dashboardAPI = {
  getOverview: () => api.get('/dashboard/overview/'),
}

// ── CLIENTS ──
export const clientsAPI = {
  list: (params) => api.get('/clients/', { params }),
  get: (id) => api.get(`/clients/${id}/`),
  create: (data) => api.post('/clients/', data),
  update: (id, data) => api.patch(`/clients/${id}/`, data),
  delete: (id) => api.delete(`/clients/${id}/`),
  projects: (id) => api.get(`/clients/${id}/projects/`),
}

// ── LEADS ──
export const leadsAPI = {
  list: (params) => api.get('/leads/', { params }),
  create: (data) => api.post('/leads/', data),  // public
  convert: (id) => api.post(`/leads/${id}/convert/`),
}

// ── PROJECTS ──
export const projectsAPI = {
  list: (params) => api.get('/projects/', { params }),
  get: (id) => api.get(`/projects/${id}/`),
  create: (data) => api.post('/projects/', data),
  update: (id, data) => api.patch(`/projects/${id}/`, data),
  delete: (id) => api.delete(`/projects/${id}/`),
  exportList: (params) => api.get('/projects/export/', { params, responseType: 'blob' }),
  toggleRisk: (id, notes) => api.post(`/projects/${id}/toggle_risk/`, { risk_notes: notes }),
  export: (id) => api.get(`/projects/${id}/export/`, { responseType: 'blob' }),
  milestones: (id) => api.get(`/projects/${id}/milestones/`),
  addMilestone: (id, data) => api.post(`/projects/${id}/milestones/`, data),
}

// ── STAFF ──
export const staffAPI = {
  list: () => api.get('/staff/'),
  create: (data) => api.post('/staff/', data),
  workload: (id) => api.get(`/staff/${id}/workload/`),
}

export default api
