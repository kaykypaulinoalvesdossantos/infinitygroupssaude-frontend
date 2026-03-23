import { apiClient } from './client'

export const portalApi = {
  async getPortalMe() {
    const { data } = await apiClient.get('/portal/me')
    return data
  },
  async getPortalAppointments(params?: any) {
    const { data } = await apiClient.get('/portal/appointments', { params })
    return data
  },
  async getPortalExams(params?: any) {
    const { data } = await apiClient.get('/portal/exams', { params })
    return data
  },
  async getPortalDocuments(params?: any) {
    const { data } = await apiClient.get('/portal/documents', { params })
    return data
  },
  async getPortalPrescriptions(params?: any) {
    const { data } = await apiClient.get('/portal/prescriptions', { params })
    return data
  },
  async getNotifications() {
    const { data } = await apiClient.get('/portal/notifications')
    return data
  },
  async scheduleAppointment(scheduleData: any) {
    const { data } = await apiClient.post('/portal/appointments/schedule', scheduleData)
    return data
  },
  async cancelAppointment(id: string) {
    const { data } = await apiClient.post(`/portal/appointments/${id}/cancel`)
    return data
  },
  async downloadDocument(id: string) {
    const { data } = await apiClient.get(`/portal/documents/${id}/download`)
    return data
  },
  async acceptInvite(token: string, inviteData: any) {
    const { data } = await apiClient.post('/portal/accept-invite', { token, ...inviteData })
    return data
  },
  async submitNps(npsData: any) {
    const { data } = await apiClient.post('/portal/nps', npsData)
    return data
  },
  async updateProfile(profileData: any) {
    const { data } = await apiClient.patch('/portal/profile', profileData)
    return data
  }
}
