'use client'
import { useQuery } from '@tanstack/react-query'
import { appointmentApi } from '@/lib/api/appointment.api'

export function useAvailableSlots(professionalId: string | null, date: string, duration?: number) {
  return useQuery({
    queryKey: ['appointments', 'slots', professionalId, date, duration],
    queryFn: () => appointmentApi.getAvailableSlots(professionalId as string, date, duration),
    enabled: !!professionalId && !!date,
  })
}
