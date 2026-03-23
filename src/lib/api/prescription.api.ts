import { apiClient } from './client'

export const prescriptionApi = {
  async listPrescriptions(params?: any) {
    const { data } = await apiClient.get('/prescriptions', { params })
    return data
  },
  async getPrescription(id: string) {
    const { data } = await apiClient.get(`/prescriptions/${id}`)
    return data
  },
  async createPrescription(prescriptionData: any) {
    const { data } = await apiClient.post('/prescriptions', prescriptionData)
    return data
  },
  async signPrescription(id: string) {
    const { data } = await apiClient.post(`/prescriptions/${id}/sign`)
    return data
  },
  async sendViaWhatsApp(id: string) {
    const { data } = await apiClient.post(`/prescriptions/${id}/send-whatsapp`)
    return data
  }
}
