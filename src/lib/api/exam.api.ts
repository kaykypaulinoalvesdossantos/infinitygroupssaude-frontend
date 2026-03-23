import { apiClient } from './client'

export const examApi = {
  async listExams(params?: any) {
    const { data } = await apiClient.get('/exams', { params })
    return data
  },
  async getExam(id: string) {
    const { data } = await apiClient.get(`/exams/${id}`)
    return data
  },
  async createExam(examData: any) {
    const { data } = await apiClient.post('/exams', examData)
    return data
  },
  async uploadResult(id: string, files: FormData) {
    const { data } = await apiClient.post(`/exams/${id}/results`, files, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return data
  },
  async releaseToPatient(id: string) {
    const { data } = await apiClient.post(`/exams/${id}/release`)
    return data
  },
  async revokeRelease(id: string) {
    const { data } = await apiClient.post(`/exams/${id}/revoke`)
    return data
  },
  async writeLaudo(id: string, laudoData: any) {
    const { data } = await apiClient.post(`/exams/${id}/laudo`, laudoData)
    return data
  },
  async signLaudo(id: string) {
    const { data } = await apiClient.post(`/exams/${id}/laudo/sign`)
    return data
  }
}
