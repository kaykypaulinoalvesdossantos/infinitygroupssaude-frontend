'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { appointmentApi } from '@/lib/api/appointment.api'
import { toast } from '@/components/providers/toast-provider'
import { useApiError } from '@/hooks/use-api-error'

export function useCancelAppointment() {
  const queryClient = useQueryClient()
  const { handleError } = useApiError()

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => appointmentApi.cancelAppointment(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments', 'date'] })
      queryClient.invalidateQueries({ queryKey: ['appointments', 'slots'] })
      toast.success('Agendamento cancelado.')
    },
    onError: handleError,
  })
}
