import { apiClient } from './client'

export const tissApi = {
  listGuides(params: any) {
    return apiClient.get('/tiss/guides', { params }).then(res => res.data)
  },

  getGuide(id: string) {
    return apiClient.get(`/tiss/guides/${id}`).then(res => res.data)
  },

  createGuide(data: any) {
    return apiClient.post('/tiss/guides', data).then(res => res.data)
  },

  updateGuide(id: string, data: any) {
    return apiClient.patch(`/tiss/guides/${id}`, data).then(res => res.data)
  },

  generateLotXml(params: any) {
    return apiClient.post('/tiss/guides/lot/generate', params).then(res => res.data)
  },

  registerGloss(id: string, data: any) {
    return apiClient.post(`/tiss/guides/${id}/gloss`, data).then(res => res.data)
  },

  registerPayment(id: string, data: any) {
    return apiClient.post(`/tiss/guides/${id}/payment`, data).then(res => res.data)
  },

  listHealthPlans() {
    return apiClient.get('/tiss/health-plans').then(res => res.data)
  },

  addClinicHealthPlan(data: any) {
    return apiClient.post('/tiss/clinic-health-plans', data).then(res => res.data)
  }
}
