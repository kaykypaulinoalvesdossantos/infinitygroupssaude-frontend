'use client'

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AuthProvider, AuthContext } from '@/components/providers/auth-provider'
import { AuthTemplate } from '@/components/templates/auth-template'
import { ClinicDashboardTemplate } from '@/components/templates/clinic-dashboard-template'
import { Sidebar } from '@/components/organisms/navigation/sidebar'
import { TopBar } from '@/components/organisms/navigation/top-bar'
import { Spinner } from '@/components/atoms/feedback/spinner'

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = React.useContext(AuthContext)
  const pathname = usePathname()
  const router = useRouter()

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated && !pathname.endsWith('/app/clinic/login')) {
      router.push('/app/clinic/login')
    }
  }, [isLoading, isAuthenticated, pathname, router])

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-im-mist">
        <Spinner size="lg" color="teal" />
      </div>
    )
  }

  if (pathname.endsWith('/app/clinic/login')) {
    return <AuthTemplate>{children}</AuthTemplate>
  }

  if (isAuthenticated) {
    return (
      <ClinicDashboardTemplate sidebar={<Sidebar />} topBar={<TopBar />}>
        {children}
      </ClinicDashboardTemplate>
    )
  }

  return null
}

export default function ClinicLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AuthGuard>{children}</AuthGuard>
    </AuthProvider>
  )
}
