import axios from 'axios'
import Cookies from 'js-cookie'

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
})

// Request Interceptor
apiClient.interceptors.request.use((config) => {
  const isPortal = config.url?.startsWith('/portal')
  const token = isPortal 
    ? Cookies.get('patient_access_token') 
    : Cookies.get('access_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const isPortal = originalRequest.url?.startsWith('/portal')

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        if (isPortal) {
          const refreshToken = Cookies.get('patient_refresh_token')
          if (!refreshToken) throw new Error('No refresh token')
          
          const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/portal/auth/refresh`, {
            refreshToken
          })
          Cookies.set('patient_access_token', data.accessToken)
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
          return apiClient(originalRequest)
        } else {
          const refreshToken = Cookies.get('refresh_token')
          if (!refreshToken) throw new Error('No refresh token')
          
          const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
            refreshToken
          })
          Cookies.set('access_token', data.accessToken)
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        if (isPortal) {
          Cookies.remove('patient_access_token')
          Cookies.remove('patient_refresh_token')
          if (typeof window !== 'undefined' && !window.location.pathname.endsWith('/app/patient/login')) {
            window.location.href = '/app/patient/login'
          }
        } else {
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
          if (typeof window !== 'undefined' && !window.location.pathname.endsWith('/app/clinic/login')) {
            window.location.href = '/app/clinic/login'
          }
        }
        return Promise.reject(refreshError)
      }
    }

    // Default error handling
    const message = error.response?.data?.message || error.message || 'Erro desconhecido'
    const customError = new Error(Array.isArray(message) ? message[0] : message)
    ;(customError as any).status = error.response?.status
    return Promise.reject(customError)
  }
)
