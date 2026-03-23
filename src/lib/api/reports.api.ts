import { apiClient } from './client'

export const reportsApi = {
  getOccupancyReport(params?: any) {
    return apiClient.get('/reports/occupancy', { params }).then(res => res.data)
  },

  getProductionReport(params?: any) {
    return apiClient.get('/reports/production', { params }).then(res => res.data)
  },

  getPatientReport(params?: any) {
    return apiClient.get('/reports/patients', { params }).then(res => res.data)
  },

  getFinancialReport(params?: any) {
    return apiClient.get('/reports/financial', { params }).then(res => res.data)
  }
}
