import { apiClient } from './client'

export interface Professional {
  id: string
  name: string
  email: string
  role: string
  specialty?: string
  councilType?: string   // CRM | CRO | CRP | CREFITO | CREF | CRN | CRF
  councilNumber?: string
  councilState?: string
  isActive: boolean
  createdAt: string
}

export interface InviteProfessionalDto {
  name: string
  email: string
  role: 'DOCTOR' | 'PROFESSIONAL' | 'RECEPTIONIST' | 'FINANCIAL'
  specialty?: string
  councilType?: string
  councilNumber?: string
  councilState?: string
}

export interface UpdateProfessionalDto {
  name?: string
  specialty?: string
  councilType?: string
  councilNumber?: string
  councilState?: string
  isActive?: boolean
}

export const professionalsApi = {
  list: () =>
    apiClient.get<Professional[]>('/users').then(r => r.data),

  invite: (data: InviteProfessionalDto) =>
    apiClient.post<Professional>('/users/invite', data).then(r => r.data),

  update: (id: string, data: UpdateProfessionalDto) =>
    apiClient.patch<Professional>(`/users/${id}`, data).then(r => r.data),

  deactivate: (id: string) =>
    apiClient.patch(`/users/${id}`, { isActive: false }).then(r => r.data),
}
