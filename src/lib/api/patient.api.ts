import { apiClient } from './client'

export interface ListPatientsParams {
  page?: number
  limit?: number
  search?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'ALL'
}

export const patientApi = {
  async listPatients(params?: ListPatientsParams) {
    const { data } = await apiClient.get('/patients', { params })
    return data
  },

  async searchPatients(query: string) {
    const { data } = await apiClient.get('/patients/search', { params: { q: query } })
    return data
  },

  async getPatient(id: string) {
    const { data } = await apiClient.get(`/patients/${id}`)
    return data
  },

  async createPatient(patientData: any) {
    const { data } = await apiClient.post('/patients', patientData)
    return data
  },

  async updatePatient(id: string, patientData: any) {
    const { data } = await apiClient.patch(`/patients/${id}`, patientData)
    return data
  },

  async deactivatePatient(id: string, reason?: string) {
    const { data } = await apiClient.delete(`/patients/${id}`, { params: { reason } })
    return data
  },

  async inviteToPortal(id: string) {
    const { data } = await apiClient.post(`/patients/${id}/invite-portal`)
    return data
  }
}
