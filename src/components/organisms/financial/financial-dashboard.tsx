'use client'

import * as React from 'react'
import { StatCard } from '@/components/molecules/data-display/stat-card'
import { DollarSign, TrendingUp, AlertCircle, Clock } from 'lucide-react'

// Dummy info that usually comes from API
const API_DASHBOARD = {
  todayRevenue: 1450.00,
  monthRevenue: 32450.00,
  pending: 4500.00,
  overdue: 1200.00,
  
  last30Days: Array.from({length: 30}).map(() => Math.random()) // 0 to 1 scaling
}

export function FinancialDashboard() {
  const data = API_DASHBOARD
  
  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="flex flex-col gap-6">
      
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Receita Hoje" 
          value={formatCurrency(data.todayRevenue)} 
          delta={12} 
          trend="up" 
          icon={<DollarSign size={20} />} 
          className="border-l-4 border-l-im-teal" 
        />
        <StatCard 
          label="Receita do Mês" 
          value={formatCurrency(data.monthRevenue)} 
          delta={5.4} 
          trend="up" 
          icon={<TrendingUp size={20} />} 
          className="border-l-4 border-l-im-success"
        />
        <StatCard 
          label="A Receber (Pendente)" 
          value={formatCurrency(data.pending)} 
          icon={<Clock size={20} />} 
          className="border-l-4 border-l-[#FEBC2E]"
        />
        <StatCard 
          label="Inadimplência (Vencido)" 
          value={formatCurrency(data.overdue)} 
          icon={<AlertCircle size={20} />} 
          className="border-l-4 border-l-im-danger"
        />
      </div>

      {/* Mini Chart (30 dias) - Pure CSS */}
      <div className="bg-white rounded-[24px] border border-black/5 shadow-sm p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="font-serif text-2xl text-im-navy">Faturamento nos Últimos 30 Dias</h3>
            <p className="text-xs font-bold uppercase tracking-widest text-im-slate mt-1.5">Evolução diária de receitas brutas (R$)</p>
          </div>
          <span className="text-2xl sm:text-3xl font-bold font-serif text-im-teal bg-im-teal/5 px-4 py-2 rounded-xl border border-im-teal/10">{formatCurrency(data.monthRevenue)}</span>
        </div>
        
        <div className="h-40 flex items-end gap-1 md:gap-2 w-full pt-4 border-b border-black/10">
          {data.last30Days.map((val, i) => (
            <div 
              key={i} 
              className="flex-1 bg-im-teal/20 rounded-t-[4px] hover:bg-im-teal transition-all relative group"
              style={{ height: `${Math.max(5, val * 100)}%` }}
            >
              {/* Tooltip on hover */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-im-navy text-white text-[11px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 font-bold shadow-lg flex flex-col items-center">
                <span>Há {30 - i} dias</span>
                <span className="text-im-teal-lt">{formatCurrency(val * 2500)}</span>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-im-navy rotate-45" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-3 text-[10px] uppercase font-bold tracking-widest text-im-slate">
           <span>Há 30 dias (início do ciclo)</span>
           <span>Hoje</span>
        </div>
      </div>

    </div>
  )
}
