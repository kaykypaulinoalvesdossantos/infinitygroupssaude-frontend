'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUIStore } from '@/stores/ui.store'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/hooks/use-auth'
import { stockApi } from '@/lib/api/stock.api'
import { 
  CalendarDays, Users, FileText, FlaskConical, DollarSign, 
  ShieldCheck, Package, Megaphone, BarChart3, Settings, LogOut 
} from 'lucide-react'
import { Avatar } from '@/components/atoms/data-display/avatar'

export function Sidebar() {
  const { sidebarCollapsed } = useUIStore()
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const role = user?.role || 'PROFESSIONAL'

  // Ocultar por role logic
  const isOwnerAdmin = role === 'OWNER' || role === 'ADMIN'
  const isFinancial = role === 'FINANCIAL' || isOwnerAdmin
  
  // Example features access checking logic
  const clinicFeatures = (user as any)?.clinic?.plan?.features;
  const hasMarketing = true
  const hasStock = clinicFeatures?.stock !== false

  const { data: stockAlerts } = useQuery({
    queryKey: ['stock-alerts-side'],
    queryFn: async () => {
      // Mock alert integration. Sub with actual fetch.
      // return await stockApi.getLowStockAlerts()
      return { totalLow: 2 }
    },
    refetchInterval: 5 * 60 * 1000, 
    enabled: hasStock,
  })

  const navGroups = [
    {
      title: 'Atendimento',
      items: [
        { name: 'Agenda', href: '/app/clinic/agenda', icon: CalendarDays },
        { name: 'Pacientes', href: '/app/clinic/pacientes', icon: Users },
        { name: 'Prontuário', href: '/app/clinic/prontuario', icon: FileText },
      ]
    },
    {
      title: 'Clínico',
      items: [
        { name: 'Exames', href: '/app/clinic/exames', icon: FlaskConical },
      ]
    },
    {
      title: 'Gestão',
      items: [
        { name: 'Financeiro', href: '/app/clinic/financeiro', icon: DollarSign },
        ...(isFinancial ? [{ name: 'Convênios', href: '/app/clinic/convenios', icon: ShieldCheck }] : []),
        ...(hasStock ? [{ name: 'Estoque', href: '/app/clinic/estoque', icon: Package, badge: stockAlerts?.totalLow }] : []),
      ]
    },
    {
      title: 'Comunicação',
      items: [
        ...(hasMarketing ? [{ name: 'Marketing', href: '/app/clinic/marketing', icon: Megaphone }] : []),
        { name: 'Relatórios', href: '/app/clinic/relatorios', icon: BarChart3 },
      ]
    },
    ...(isOwnerAdmin ? [{
      title: 'Sistema',
      items: [
        { name: 'Configurações', href: '/app/clinic/configuracoes', icon: Settings },
      ]
    }] : [])
  ]

  return (
    <aside 
      className={`bg-im-navy text-white flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-r border-white/5 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="h-16 flex items-center justify-center shrink-0 border-b border-white/5">
        <div className="w-8 h-8 bg-im-teal rounded-lg flex items-center justify-center font-bold text-white shadow-sm shrink-0">
          ∞
        </div>
        {!sidebarCollapsed && <span className="ml-3 font-serif text-lg whitespace-nowrap overflow-hidden origin-left transition-all">Infinity Saúde</span>}
      </div>

      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-6 scrollbar-hide">
        {navGroups.map((group, i) => (
          <div key={i} className="px-3 flex flex-col gap-1">
            {!sidebarCollapsed && (
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 px-3 mb-2 whitespace-nowrap">
                {group.title}
              </h4>
            )}
            {group.items.map((item) => {
              const isActive = pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={sidebarCollapsed ? item.name : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors overflow-hidden whitespace-nowrap ${
                    isActive 
                      ? 'bg-white/10 text-white shadow-sm' 
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className={`shrink-0 flex items-center justify-center relative ${isActive ? 'text-im-teal-lt' : ''}`}>
                    <item.icon size={20} />
                    {(item as any).badge > 0 && (
                      <span className="absolute -top-[6px] -right-[6px] w-4 h-4 bg-[#E84E4E] text-[9px] font-extrabold text-white rounded-full flex items-center justify-center shadow-lg pointer-events-none ring-2 ring-im-navy">
                        {(item as any).badge}
                      </span>
                    )}
                  </div>
                  {!sidebarCollapsed && <span className="text-sm font-medium">{item.name}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-white/5 mt-auto bg-im-navy z-10">
        <div className="flex items-center gap-3 px-2 py-2 mb-2 overflow-hidden whitespace-nowrap bg-black/10 rounded-xl">
          <Avatar name={user?.name || 'User'} size="sm" className="shrink-0 bg-im-teal/20 text-im-teal-lt" />
          {!sidebarCollapsed && (
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[13px] font-bold text-white truncate">{user?.name || 'Clínico Geral'}</span>
              <span className="text-[10px] text-white/50 truncate uppercase tracking-widest mt-0.5">{role}</span>
            </div>
          )}
        </div>
        
        <button
          onClick={logout}
          title={sidebarCollapsed ? 'Sair' : undefined}
          className={`w-full flex items-center p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-colors overflow-hidden whitespace-nowrap ${sidebarCollapsed ? 'justify-center' : 'gap-3 px-3'}`}
        >
          <LogOut size={18} className="shrink-0" />
          {!sidebarCollapsed && <span className="text-[13px] font-medium">Sair do sistema</span>}
        </button>
      </div>
    </aside>
  )
}
