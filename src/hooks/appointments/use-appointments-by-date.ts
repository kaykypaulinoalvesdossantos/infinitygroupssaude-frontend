'use client'
import { useQuery } from '@tanstack/react-query'
import { appointmentApi } from '@/lib/api/appointment.api'

export function useAppointmentsByDate(date: string, professionalId?: string | null) {
  return useQuery({
    queryKey: ['appointments', 'date', date, professionalId],
    queryFn: () => appointmentApi.getByDate(date, professionalId || undefined),
    enabled: !!date,
    refetchInterval: 30000,
  })
}
