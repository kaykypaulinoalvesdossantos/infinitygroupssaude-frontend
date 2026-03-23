'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { appointmentApi } from '@/lib/api/appointment.api'
import { toast } from '@/components/providers/toast-provider'
import { useApiError } from '@/hooks/use-api-error'

export function useCreateAppointment() {
  const queryClient = useQueryClient()
  const { handleError } = useApiError()

  return useMutation({
    mutationFn: (data: any) => appointmentApi.createAppointment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments', 'date'] })
      queryClient.invalidateQueries({ queryKey: ['appointments', 'slots'] })
      toast.success('Agendamento criado com sucesso!')
    },
    onError: handleError,
  })
}
