'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patientApi } from '@/lib/api/patient.api'
import { toast } from '@/components/providers/toast-provider'
import { useApiError } from '@/hooks/use-api-error'

export function useCreatePatient() {
  const queryClient = useQueryClient()
  const { handleError } = useApiError()

  return useMutation({
    mutationFn: (data: any) => patientApi.createPatient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] })
      toast.success('Paciente cadastrado com sucesso!')
    },
    onError: handleError,
  })
}
