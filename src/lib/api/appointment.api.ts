import { apiClient } from './client'

export interface GetAppointmentsParams {
  startDate?: string
  endDate?: string
  professionalId?: string
  patientId?: string
  status?: string
}

export const appointmentApi = {
  async listAppointments(params?: GetAppointmentsParams) {
    const { data } = await apiClient.get('/appointments', { params })
    return data
  },

  async getByDate(date: string, professionalId?: string) {
    const { data } = await apiClient.get(`/appointments/date/${date}`, { params: { professionalId } })
    return data
  },

  async getAvailableSlots(professionalId: string, date: string, duration?: number) {
    const { data } = await apiClient.get('/appointments/slots', {
      params: { professionalId, date, duration }
    })
    return data
  },

  async getAppointment(id: string) {
    const { data } = await apiClient.get(`/appointments/${id}`)
    return data
  },

  async createAppointment(appointmentData: any) {
    const { data } = await apiClient.post('/appointments', appointmentData)
    return data
  },

  async cancelAppointment(id: string, reason?: string) {
    const { data } = await apiClient.post(`/appointments/${id}/cancel`, { reason })
    return data
  },

  async checkIn(id: string) {
    const { data } = await apiClient.post(`/appointments/${id}/checkin`)
    return data
  },

  async completeAppointment(id: string) {
    const { data } = await apiClient.post(`/appointments/${id}/complete`)
    return data
  },

  async rescheduleAppointment(id: string, rescheduleData: any) {
    const { data } = await apiClient.post(`/appointments/${id}/reschedule`, rescheduleData)
    return data
  },

  async markNoShow(id: string) {
    const { data } = await apiClient.post(`/appointments/${id}/no-show`)
    return data
  }
}
