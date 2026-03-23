'use client'

import React, { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useCapacitor } from '@/hooks/use-capacitor'

export function CapacitorProvider({ children }: { children: React.ReactNode }) {
  const { isReady, isNative } = useCapacitor()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isReady) return

    // Route replacement rules matching Capacitor platforms
    if (isNative) {
      if (pathname.startsWith('/app/clinic')) {
         router.replace(pathname.replace('/app/clinic', '/mobile/clinic'))
      } else if (pathname.startsWith('/app/patient')) {
         router.replace(pathname.replace('/app/patient', '/mobile/patient'))
      } else if (pathname === '/' || pathname === '/login') {
         router.replace('/mobile/patient/login')
      }
    } else {
      // Browser running mobile route (e.g shared link), fallback to web layout
      if (pathname.startsWith('/mobile/clinic')) {
         router.replace(pathname.replace('/mobile/clinic', '/app/clinic'))
      } else if (pathname.startsWith('/mobile/patient')) {
         router.replace(pathname.replace('/mobile/patient', '/app/patient'))
      }
    }
  }, [isReady, isNative, pathname, router])

  // Prevent harsh flashes while checking native bridging
  if (!isReady) {
    return (
      <div className="min-h-screen bg-im-mist animate-pulse border-t-4 border-im-teal"></div>
    )
  }

  return <>{children}</>
}
