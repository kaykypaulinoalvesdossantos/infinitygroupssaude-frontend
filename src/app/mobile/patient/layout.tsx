'use client'

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { PatientAuthProvider, PatientAuthContext } from '@/components/providers/patient-auth-provider'
import { AuthTemplate } from '@/components/templates/auth-template'
import { MobilePatientTemplate } from '@/components/templates/mobile-patient-template'
import { Spinner } from '@/components/atoms/feedback/spinner'

function MobilePatientAuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = React.useContext(PatientAuthContext)
  const pathname = usePathname()
  const router = useRouter()

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated && !pathname.includes('/login')) {
      router.push('/mobile/patient/login')
    }
  }, [isLoading, isAuthenticated, pathname, router])

  if (isLoading) {
    return (
      <div className="flex h-[100dvh] w-screen items-center justify-center bg-im-warm">
        <Spinner size="lg" color="teal" />
      </div>
    )
  }

  if (pathname.includes('/login')) {
    return <>{children}</> // Login page will use its own layout or AuthTemplate
  }

  if (isAuthenticated) {
    return (
      <MobilePatientTemplate title="Portal do Paciente">
        {children}
      </MobilePatientTemplate>
    )
  }

  return null
}

export default function MobilePatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <PatientAuthProvider>
      <MobilePatientAuthGuard>{children}</MobilePatientAuthGuard>
    </PatientAuthProvider>
  )
}
