'use client'

import * as React from 'react'
import { Plus } from 'lucide-react'
import { FinancialDashboard } from '@/components/organisms/financial/financial-dashboard'
import { FinancialEntryList } from '@/components/organisms/financial/financial-entry-list'

export default function FinancialPage() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both] pb-8">
      
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm">
        <div>
           <h1 className="font-serif text-3xl md:text-4xl text-im-navy mb-2 md:mb-3">Gestão Financeira e Faturamento</h1>
           <p className="text-im-slate text-sm font-medium">Acompanhe o painel de receitas consolidadas, contas a receber, controle de repasses médicos e evite a inadimplência.</p>
        </div>
        
        <button 
           className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-im-navy text-white text-[13px] font-bold shadow-md hover:bg-[#1A3355] hover:-translate-y-[1px] transition-all w-full sm:w-auto shrink-0"
        >
           <Plus size={18} className="mr-2" />
           Lançar Fatura Manual
        </button>
      </div>

      <FinancialDashboard />
      
      <div className="mt-2 flex flex-col gap-5">
         <h2 className="font-serif text-2xl text-im-navy px-2 border-l-4 border-im-teal rounded-l-[2px]">Histórico de Transações Recentes</h2>
         <FinancialEntryList />
      </div>

    </div>
  )
}
