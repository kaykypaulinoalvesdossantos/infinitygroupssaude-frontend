'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building2, Users, Bell, CreditCard } from 'lucide-react'

const MENU = [
  { href: '/app/clinic/configuracoes/clinica', label: 'Dados da Clínica', icon: Building2 },
  { href: '/app/clinic/configuracoes/usuarios', label: 'Usuários e Permissões', icon: Users },
  { href: '/app/clinic/configuracoes/notificacoes', label: 'Notificações (WhatsApp)', icon: Bell },
  { href: '/app/clinic/configuracoes/plano', label: 'Assinatura & Faturas', icon: CreditCard },
]

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 pb-10 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
        <h1 className="font-serif text-3xl md:text-4xl text-im-navy mb-4 px-2">Ajustes</h1>
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible scrollbar-hide pb-2 lg:pb-0">
          {MENU.map(item => {
            const active = pathname.startsWith(item.href)
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 sm:py-[18px] rounded-2xl transition-all whitespace-nowrap shrink-0 border ${active ? 'bg-im-teal/10 text-im-teal border-im-teal/20 shadow-sm font-bold' : 'bg-transparent text-im-slate border-transparent hover:bg-black/5 hover:text-im-navy font-bold'}`}
              >
                <item.icon size={20} className={active ? 'text-im-teal' : 'text-im-slate opacity-70'} />
                <span className="text-[15px]">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </aside>

      <main className="flex-1 min-w-0 bg-white rounded-[32px] p-6 lg:p-10 border border-black/5 shadow-[0_8px_40px_rgba(0,0,0,0.03)] min-h-[600px] flex flex-col relative z-10">
        {children}
      </main>

    </div>
  )
}
