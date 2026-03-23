import { apiClient } from './client'
import Cookies from 'js-cookie'

export const authApi = {
  async login(clinicSlug: string, email: string, password: string) {
    const { data } = await apiClient.post('/auth/login', { clinicSlug, email, password })
    Cookies.set('access_token', data.accessToken)
    Cookies.set('refresh_token', data.refreshToken)
    return data // { user, accessToken }
  },

  async getMe() {
    const { data } = await apiClient.get('/auth/me')
    return data
  },

  async logout() {
    await apiClient.post('/auth/logout')
    Cookies.remove('access_token')
    Cookies.remove('refresh_token')
    window.location.href = '/app/clinic/login'
  },

  async refreshToken() {
    const { data } = await apiClient.post('/auth/refresh', {
      refreshToken: Cookies.get('refresh_token')
    })
    Cookies.set('access_token', data.accessToken)
    return data
  }
}
