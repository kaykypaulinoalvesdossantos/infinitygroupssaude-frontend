import { apiClient } from './client'

export const marketingApi = {
  listCampaigns(params?: any) {
    return apiClient.get('/marketing/campaigns', { params }).then(res => res.data)
  },

  createCampaign(data: any) {
    return apiClient.post('/marketing/campaigns', data).then(res => res.data)
  },

  scheduleCampaign(id: string, data: any) {
    return apiClient.post(`/marketing/campaigns/${id}/schedule`, data).then(res => res.data)
  },

  sendCampaign(id: string) {
    return apiClient.post(`/marketing/campaigns/${id}/send`).then(res => res.data)
  },

  getNpsReport() {
    return apiClient.get('/marketing/nps-report').then(res => res.data)
  }
}
