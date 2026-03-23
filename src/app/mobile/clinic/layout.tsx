'use client'

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AuthProvider, AuthContext } from '@/components/providers/auth-provider'
import { AuthTemplate } from '@/components/templates/auth-template'
import { MobileClinicTemplate } from '@/components/templates/mobile-clinic-template'
import { Spinner } from '@/components/atoms/feedback/spinner'

const PAGE_TITLES: Record<string, string> = {
  '/mobile/clinic/agenda':  'Agenda',
  '/mobile/clinic/checkin': 'Check-in',
}

function MobileAuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = React.useContext(AuthContext)
  const pathname = usePathname()
  const router = useRouter()

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated && !pathname.includes('/login')) {
      router.push('/mobile/clinic/login')
    }
  }, [isLoading, isAuthenticated, pathname, router])

  if (isLoading) {
    return (
      <div className="flex h-[100dvh] w-screen items-center justify-center bg-im-navy">
        <Spinner size="lg" color="white" />
      </div>
    )
  }

  if (pathname.includes('/login')) {
    return <AuthTemplate>{children}</AuthTemplate>
  }

  if (isAuthenticated) {
    const title = Object.entries(PAGE_TITLES).find(([k]) => pathname.startsWith(k))?.[1] ?? 'Infinity Saúde'
    return (
      <MobileClinicTemplate title={title}>
        {children}
      </MobileClinicTemplate>
    )
  }

  return null
}

export default function MobileClinicLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <MobileAuthGuard>{children}</MobileAuthGuard>
    </AuthProvider>
  )
}
