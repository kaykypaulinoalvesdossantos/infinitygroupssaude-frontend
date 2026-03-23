import { apiClient } from './client'

export const stockApi = {
  listStock(params?: any) {
    return apiClient.get('/stock', { params }).then(res => res.data)
  },

  getStockItem(id: string) {
    return apiClient.get(`/stock/${id}`).then(res => res.data)
  },

  registerEntry(id: string, data: any) {
    return apiClient.post(`/stock/${id}/entry`, data).then(res => res.data)
  },

  registerExit(id: string, data: any) {
    return apiClient.post(`/stock/${id}/exit`, data).then(res => res.data)
  },

  adjustStock(id: string, data: any) {
    return apiClient.post(`/stock/${id}/adjustment`, data).then(res => res.data)
  },

  setMinQuantity(id: string, data: any) {
    return apiClient.patch(`/stock/${id}/min-quantity`, data).then(res => res.data)
  },

  getLowStockAlerts() {
    return apiClient.get('/stock/alerts/low').then(res => res.data)
  },

  getExpiringAlerts() {
    return apiClient.get('/stock/alerts/expiring').then(res => res.data)
  }
}
