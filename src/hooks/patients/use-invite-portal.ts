'use client'
import { useMutation } from '@tanstack/react-query'
import { patientApi } from '@/lib/api/patient.api'
import { toast } from '@/components/providers/toast-provider'
import { useApiError } from '@/hooks/use-api-error'

export function useInviteToPortal() {
  const { handleError } = useApiError()

  return useMutation({
    mutationFn: (id: string) => patientApi.inviteToPortal(id),
    onSuccess: () => {
      toast.success('Convite enviado com sucesso para o paciente!')
    },
    onError: handleError,
  })
}
