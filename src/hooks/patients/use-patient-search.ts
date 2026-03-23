'use client'
import { useQuery } from '@tanstack/react-query'
import { patientApi } from '@/lib/api/patient.api'

export function usePatientSearch(query: string) {
  return useQuery({
    queryKey: ['patients', 'search', query],
    queryFn: () => patientApi.searchPatients(query),
    enabled: query.length >= 2,
  })
}
