'use client'
import { toast } from '@/components/providers/toast-provider'

export function useApiError() {
  const handleError = (error: any) => {
    const status = error.status || error.response?.status
    
    if (status === 400) {
      toast.error(error.message || 'Dados inválidos')
    } else if (status === 401) {
      toast.error('Sessão expirada')
    } else if (status === 403) {
      toast.error('Sem permissão para esta ação')
    } else if (status === 404) {
      toast.error('Não encontrado')
    } else if (status === 500) {
      toast.error('Erro interno. Tente novamente.')
    } else {
      toast.error(error.message || 'Um erro inesperado ocorreu')
    }
  }

  return { handleError }
}
