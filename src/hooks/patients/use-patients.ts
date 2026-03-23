'use client'
import { useQuery } from '@tanstack/react-query'
import { patientApi, ListPatientsParams } from '@/lib/api/patient.api'

export function usePatients(params?: ListPatientsParams) {
  return useQuery({
    queryKey: ['patients', params],
    queryFn: () => patientApi.listPatients(params),
  })
}
