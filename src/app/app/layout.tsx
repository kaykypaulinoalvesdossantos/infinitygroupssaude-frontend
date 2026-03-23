'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCapacitor } from '@/hooks/use-capacitor'

export default function AppWebLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isNative, isReady } = useCapacitor()

  useEffect(() => {
    // Se em app nativo chegou na rota /app por engano → redireciona /mobile
    if (isReady && isNative) {
      router.replace('/mobile/patient/login')
    }
  }, [isNative, isReady]) // eslint-disable-line

  // Não renderiza nada enquanto não sabe a plataforma (evita flash)
  if (!isReady) return null

  return <>{children}</>
}
