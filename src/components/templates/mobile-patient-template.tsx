'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { BottomNav } from '@/components/organisms/navigation/bottom-nav'
import { Bell } from 'lucide-react'
import { portalApi } from '@/lib/api/portal.api'

export function MobilePatientTemplate({ 
  children, 
  title = 'Portal Saudável' 
}: { 
  children: React.ReactNode
  title?: string
}) {
  const router = useRouter()

  React.useEffect(() => {
    async function setupPush() {
      try {
        const { PushNotifications } = await import('@capacitor/push-notifications')
        
        let perm = await PushNotifications.checkPermissions()
        if (perm.receive === 'prompt') {
          perm = await PushNotifications.requestPermissions()
        }

        if (perm.receive === 'granted') {
          await PushNotifications.register()

          await PushNotifications.addListener('registration', async (token) => {
            await portalApi.updateProfile({ pushToken: token.value })
          })

          await PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
            const route = notification.notification.data?.route
            if (route) {
              router.push(route)
            }
          })
        }
      } catch { /* Fail silently if not native or Capacitor plugins unavailable */ }
    }
    
    setupPush()
  }, [router])

  return (
    <div className="flex flex-col w-full h-[100dvh] bg-im-warm relative overflow-hidden">
      
      {/* Mobile Top Header (Light Variant) */}
      <header 
        className="w-full bg-white text-im-navy flex items-center justify-between px-4 pb-4 border-b border-black/5 z-40 shrink-0"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 16px)' }}
      >
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-im-teal flex items-center justify-center bg-im-teal/5 text-im-teal">
               ∞
            </div>
            <h1 className="font-serif text-lg font-bold leading-none tracking-tight">{title}</h1>
         </div>
         <button className="w-10 h-10 rounded-full flex items-center justify-center bg-im-mist hover:bg-black/5 text-im-slate transition-colors relative">
            <Bell size={20} />
            <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
         </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 pb-24 scroll-smooth">
         {children}
      </main>

      {/* Patient Nav */}
      <BottomNav variant="patient" />
    </div>
  )
}
