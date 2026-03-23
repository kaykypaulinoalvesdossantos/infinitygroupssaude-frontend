'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patientApi } from '@/lib/api/patient.api'
import { toast } from '@/components/providers/toast-provider'
import { useApiError } from '@/hooks/use-api-error'

export function useUpdatePatient() {
  const queryClient = useQueryClient()
  const { handleError } = useApiError()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => patientApi.updatePatient(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['patient', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['patients'] })
      toast.success('Paciente atualizado com sucesso!')
    },
    onError: handleError,
  })
}
