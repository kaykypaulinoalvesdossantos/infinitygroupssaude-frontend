import { apiClient } from './client'

export const financialApi = {
  async getDashboard() {
    const { data } = await apiClient.get('/financial/dashboard')
    return data
  },
  async listEntries(params?: any) {
    const { data } = await apiClient.get('/financial/entries', { params })
    return data
  },
  async createEntry(entryData: any) {
    const { data } = await apiClient.post('/financial/entries', entryData)
    return data
  },
  async markPaid(id: string, paymentData: any) {
    const { data } = await apiClient.post(`/financial/entries/${id}/pay`, paymentData)
    return data
  },
  async refund(id: string, reason: string) {
    const { data } = await apiClient.post(`/financial/entries/${id}/refund`, { reason })
    return data
  },
  async getRepasseSummary(professionalId: string, params?: any) {
    const { data } = await apiClient.get(`/financial/repasse/${professionalId}`, { params })
    return data
  }
}
