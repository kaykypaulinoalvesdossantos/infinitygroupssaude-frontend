'use client'

import React from 'react'
import { BottomNav } from '@/components/organisms/navigation/bottom-nav'
import { Bell } from 'lucide-react'

export function MobileClinicTemplate({ 
  children, 
  title = 'Infinity Clinic' 
}: { 
  children: React.ReactNode
  title?: string
}) {
  return (
    <div className="flex flex-col w-full h-[100dvh] bg-im-mist relative overflow-hidden">
      
      {/* Mobile Top Header */}
      <header 
        className="w-full bg-im-navy text-white flex items-center justify-between px-4 pb-4 shadow-sm z-40 shrink-0"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 16px)' }}
      >
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-im-teal flex items-center justify-center font-bold text-white shrink-0">I</div>
            <h1 className="font-serif text-lg font-bold leading-none tracking-tight">{title}</h1>
         </div>
         <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
            <Bell size={20} className="text-white" />
         </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 pb-24 scroll-smooth">
         {children}
      </main>

      {/* Bottom Nav */}
      <BottomNav variant="clinic" />
    </div>
  )
}
