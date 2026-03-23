'use client'
import { useQuery } from '@tanstack/react-query'
import { patientApi } from '@/lib/api/patient.api'

export function usePatient(id: string) {
  return useQuery({
    queryKey: ['patient', id],
    queryFn: () => patientApi.getPatient(id),
    enabled: !!id,
  })
}
