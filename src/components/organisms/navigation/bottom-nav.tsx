'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, QrCode, Users, Bell, Home, Stethoscope, FileText, User } from 'lucide-react'

type BottomNavVariant = 'clinic' | 'patient'

export function BottomNav({ variant = 'clinic' }: { variant?: BottomNavVariant }) {
  const pathname = usePathname()

  const clinicTabs = [
    { name: 'Agenda', href: '/mobile/clinic/agenda', icon: CalendarDays },
    { name: 'Check-in', href: '/mobile/clinic/checkin', icon: QrCode },
    { name: 'Pacientes', href: '/mobile/clinic/patients', icon: Users },
    { name: 'Alertas', href: '/mobile/clinic/alerts', icon: Bell },
    { name: 'Perfil', href: '/mobile/clinic/profile', icon: User },
  ]

  const patientTabs = [
    { name: 'Início', href: '/mobile/patient/inicio', icon: Home },
    { name: 'Consultas', href: '/mobile/patient/consultas', icon: Stethoscope },
    { name: 'Exames', href: '/mobile/patient/exames', icon: FileText },
    { name: 'Docs', href: '/mobile/patient/documentos', icon: FileText },
    { name: 'Perfil', href: '/mobile/patient/perfil', icon: User },
  ]

  const tabs = variant === 'clinic' ? clinicTabs : patientTabs

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-2"
      style={{
         paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)',
         paddingTop: '8px'
      }}
    >
       {tabs.map((tab) => {
         const isActive = pathname.startsWith(tab.href)

         return (
           <Link
             key={tab.name}
             href={tab.href}
             className={`flex flex-col items-center justify-center gap-1 min-w-[44px] min-h-[44px] transition-colors p-1 rounded-xl ${
               isActive ? 'text-im-teal' : 'text-im-slate/50 hover:bg-black/5'
             }`}
           >
              <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform`}>
                 <tab.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold tracking-tight text-center truncate w-full px-1">
                 {tab.name}
              </span>
           </Link>
         )
       })}
    </nav>
  )
}
