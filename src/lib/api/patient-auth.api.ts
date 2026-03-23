import { apiClient } from './client'
import Cookies from 'js-cookie'

export const patientAuthApi = {
  async loginPatient(email: string, password: string) {
    const { data } = await apiClient.post('/portal/auth/login', { email, password })
    Cookies.set('patient_access_token', data.accessToken)
    Cookies.set('patient_refresh_token', data.refreshToken)
    return data
  },

  async requestOtp(phone: string) {
    const { data } = await apiClient.post('/portal/auth/otp/request', { phone })
    return data // { otpId }
  },

  async verifyOtp(otpId: string, code: string) {
    const { data } = await apiClient.post('/portal/auth/otp/verify', { otpId, code })
    Cookies.set('patient_access_token', data.accessToken)
    Cookies.set('patient_refresh_token', data.refreshToken)
    return data
  },

  async logoutPatient() {
    await apiClient.post('/portal/auth/logout')
    Cookies.remove('patient_access_token')
    Cookies.remove('patient_refresh_token')
    window.location.href = '/app/patient/login'
  },

  async getPatientMe() {
    const { data } = await apiClient.get('/portal/auth/me')
    return data
  }
}
