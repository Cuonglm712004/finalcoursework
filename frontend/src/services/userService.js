import api from './api'

const userService = {
  login: (credentials) => api.post('/auth/login', credentials).then(res => res.data),
  register: (userData) => api.post('/auth/register', userData).then(res => res.data),
  updateProfile: (profileData) => api.put('/auth/profile', profileData).then(res => res.data),
  getProfile: () => api.get('/auth/me').then(res => res.data),
  changePassword: (passwordData) => api.put('/auth/change-password', passwordData).then(res => res.data)
}

export default userService
