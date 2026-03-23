'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import { useUIStore } from '@/stores/ui.store'
import { useAuth } from '@/hooks/use-auth'
import { Menu, Bell, ChevronDown } from 'lucide-react'
import { Avatar } from '@/components/atoms/data-display/avatar'

export function TopBar() {
  const { toggleSidebar } = useUIStore()
  const { user } = useAuth()
  const pathname = usePathname()

  // Mapear páginas para título simples
  const getPageTitle = (path: string) => {
    if (path.includes('/agenda')) return 'Agenda'
    if (path.includes('/patients')) return 'Pacientes'
    if (path.includes('/records')) return 'Prontuário'
    if (path.includes('/exams')) return 'Exames'
    if (path.includes('/financial')) return 'Financeiro'
    if (path.includes('/insurance')) return 'Convênios'
    if (path.includes('/stock')) return 'Estoque'
    if (path.includes('/reports')) return 'Relatórios'
    if (path.includes('/settings')) return 'Configurações'
    return 'Dashboard'
  }

  const title = getPageTitle(pathname)

  return (
    <header className="h-16 bg-white border-b border-im-border flex items-center justify-between px-4 md:px-6 shrink-0 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="w-10 h-10 flex items-center justify-center rounded-lg text-im-slate hover:bg-im-mist transition-colors focus:outline-none focus:ring-2 focus:ring-im-teal"
          aria-label="Alternar menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="font-serif text-xl sm:text-2xl text-im-navy">{title}</h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full text-im-slate hover:bg-im-mist transition-colors">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-im-danger border-2 border-white" />
        </button>
        
        <div className="h-6 w-px bg-im-border hidden sm:block" />
        
        <button className="flex items-center gap-2 hover:bg-im-mist p-1 sm:pr-3 rounded-full sm:rounded-lg transition-colors text-left">
          <Avatar name={user?.name || 'User'} size="sm" />
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-im-navy leading-none">{user?.name?.split(' ')[0] || 'Usuário'}</p>
          </div>
          <ChevronDown size={14} className="text-im-slate hidden sm:block" />
        </button>
      </div>
    </header>
  )
}
