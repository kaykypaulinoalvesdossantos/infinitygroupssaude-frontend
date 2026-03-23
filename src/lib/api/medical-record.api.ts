import { apiClient } from './client'

export const medicalRecordApi = {
  async listRecords(patientId: string, params?: any) {
    const { data } = await apiClient.get('/medical-records', { params: { patientId, ...params } })
    return data
  },

  async getRecord(id: string) {
    const { data } = await apiClient.get(`/medical-records/${id}`)
    return data
  },

  async getRecordVersions(id: string) {
    const { data } = await apiClient.get(`/medical-records/${id}/versions`)
    return data
  },

  async createRecord(recordData: any) {
    const { data } = await apiClient.post('/medical-records', recordData)
    return data
  },

  async updateRecord(id: string, recordData: any) {
    const { data } = await apiClient.patch(`/medical-records/${id}`, recordData)
    return data
  },

  async signRecord(id: string) {
    const { data } = await apiClient.post(`/medical-records/${id}/sign`)
    return data
  }
}
