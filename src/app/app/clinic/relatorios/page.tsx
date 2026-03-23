'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Download, Calendar, Filter, Users, DollarSign, Activity, FileSpreadsheet } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { PageHeader } from '@/components/shared/page-header'
import { Button } from '@/components/atoms/action/button'
import { Input } from '@/components/atoms/form/input'
import { reportsApi } from '@/lib/api/reports.api'
import { startOfMonth, endOfMonth, format } from 'date-fns'

export default function ReportsPage() {
  const { user } = useAuth() as any
  const plan = user?.clinic?.plan?.tier || 'STARTER' // 'STARTER' | 'PROFESSIONAL' | 'CLINIC'
  const canExport = plan === 'PROFESSIONAL' || plan === 'CLINIC'

  const [dateFrom, setDateFrom] = useState(format(startOfMonth(new Date()), 'yyyy-MM-dd'))
  const [dateTo, setDateTo] = useState(format(endOfMonth(new Date()), 'yyyy-MM-dd'))
  const [professionalId, setProfessionalId] = useState('')
  
  // Handlers
  const handleExport = (module: string) => {
    if (!canExport) return
    alert(`Exportando ${module} p/ Excel...`)
  }

  const exportBtnProps = {
    variant: 'outline' as any,
    className: `mt-4 md:mt-0 ${!canExport ? 'opacity-50 cursor-not-allowed bg-im-mist border-black/5 text-im-slate' : 'border-im-teal text-im-teal hover:bg-im-teal/10'}`,
    title: !canExport ? 'Disponível no plano Profissional ou Clínica' : 'Exportar Excel (XLSX)',
    disabled: !canExport
  }

  // MOCK QUERIES
  const { data: occData } = useQuery({ queryKey: ['occ', dateFrom, dateTo, professionalId], queryFn: () => ({ rate: 78, done: 342, noShowRate: 12, days: [10, 15, 8, 20, 18, 5, 2] }) })
  const { data: prodData } = useQuery({ queryKey: ['prod', dateFrom, dateTo, professionalId], queryFn: () => ([ { name: 'Dra. Maria (Ped)', count: 120, gross: 24000, rep: 9600, net: 14400 }, { name: 'Dr. João (Cardio)', count: 95, gross: 38000, rep: 19000, net: 19000 } ]) })
  const { data: patData } = useQuery({ queryKey: ['pat', dateFrom, dateTo, professionalId], queryFn: () => ({ active: 1250, new: 45, returnRate: 68, inactive: 310, topSpecs: ['Cardiologia (45%)', 'Pediatria (30%)', 'Clínico (15%)'] }) })
  const { data: finData } = useQuery({ queryKey: ['fin', dateFrom, dateTo, professionalId], queryFn: () => ({ total: 75000, plans: 45000, private: 30000, defaultRate: 4, pct1: 60, pct2: 100 }) })

  return (
    <div className="flex flex-col gap-8 w-full animate-[fadeIn_0.3s] pb-12">
      <PageHeader title="Relatórios e B.I." subtitle="Métricas de ocupação, produção clínica, perfil de pacientes e fechamento financeiro consolidado." />

      {/* FILTROS GLOBAIS STICKY */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-black/5 pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
         <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1 w-full sm:max-w-[200px]">
               <label className="text-[12px] font-bold text-im-navy uppercase tracking-widest block mb-1">De</label>
               <Input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
            </div>
            <div className="flex-1 w-full sm:max-w-[200px]">
               <label className="text-[12px] font-bold text-im-navy uppercase tracking-widest block mb-1">Ate</label>
               <Input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} />
            </div>
            <div className="flex-1 w-full sm:max-w-xs">
               <label className="text-[12px] font-bold text-im-navy uppercase tracking-widest block mb-1">Profissional</label>
               <select value={professionalId} onChange={e => setProfessionalId(e.target.value)} className="h-12 w-full px-4 rounded-xl border border-black/10 bg-white text-[14px] font-medium text-im-navy focus:ring-2 focus:ring-im-teal focus:outline-none">
                  <option value="">Todos os profissionais</option>
                  <option value="1">Dra. Maria Silva</option>
               </select>
            </div>
            <Button className="h-12 px-8 shadow-md shrink-0 w-full sm:w-auto"><Filter size={16} className="mr-2" /> Aplicar Filtros</Button>
         </div>
      </div>

      <div className="flex flex-col gap-16 mt-4">
         
         {/* SEÇÃO 1: Ocupação */}
         <section className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/5 pb-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-im-teal/10 text-im-teal rounded-xl flex items-center justify-center"><Calendar size={20} /></div>
                  <h2 className="font-serif text-2xl text-im-navy">Ocupação e Agenda</h2>
               </div>
               <Button {...exportBtnProps} onClick={() => handleExport('Ocupação')}><FileSpreadsheet size={16} className="mr-2" /> Exportar Relatório (XLSX)</Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
               <StatCard label="Taxa Ocupação" value={`${occData?.rate}%`} />
               <StatCard label="Consultas Realizadas" value={`${occData?.done}`} />
               <StatCard label="Taxa de No-Show" value={`${occData?.noShowRate}%`} color="danger" />
            </div>

            <div className="bg-white border-2 border-black/5 p-6 sm:p-8 rounded-[32px] shadow-sm flex flex-col gap-6">
               <h3 className="text-[13px] font-bold text-im-navy uppercase tracking-widest">Fluxo de Atendimento (7 Dias)</h3>
               <div className="flex items-end gap-2 sm:gap-4 h-48 mt-4 pt-4 border-b border-black/5 relative">
                  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-medium text-im-slate/50 pb-2">
                     <span>Max</span><span>Med</span><span>Min</span>
                  </div>
                  <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 pl-8 h-full">
                     {occData?.days.map((val: number, i: number) => {
                        const height = `${(val / 20) * 100}%`
                        return (
                           <div key={i} className="flex-1 bg-im-teal/20 rounded-t-lg relative group flex items-end justify-center mb-0" style={{ height: '100%' }}>
                              <div className="w-full bg-im-teal rounded-t-lg transition-all" style={{ height }} />
                              <span className="absolute -top-6 text-[10px] font-bold text-im-navy opacity-0 group-hover:opacity-100 transition-opacity bg-white px-2 py-0.5 rounded shadow-sm border border-black/5">{val}</span>
                           </div>
                        )
                     })}
                  </div>
               </div>
               <div className="flex justify-center gap-4 text-[11px] font-bold text-im-slate">
                  <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-im-teal" /> Realizadas</span>
                  <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-im-teal/20" /> Agendadas</span>
               </div>
            </div>
         </section>

         {/* SEÇÃO 2: Produção */}
         <section className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/5 pb-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-im-info/10 text-im-info rounded-xl flex items-center justify-center"><Activity size={20} /></div>
                  <h2 className="font-serif text-2xl text-im-navy">Produção Profissional</h2>
               </div>
               <Button {...exportBtnProps} onClick={() => handleExport('Produção')}><FileSpreadsheet size={16} className="mr-2" /> Exportar (XLSX)</Button>
            </div>

            <div className="bg-white border-[2px] border-black/5 rounded-[32px] overflow-hidden shadow-sm">
               <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                     <thead className="bg-im-mist/50 text-[11px] uppercase tracking-widest text-im-slate font-extrabold border-b border-black/5">
                        <tr>
                           <th className="px-6 py-4">Profissional</th>
                           <th className="px-6 py-4">Consultas</th>
                           <th className="px-6 py-4">Valor Bruto</th>
                           <th className="px-6 py-4">Repasse Padrão</th>
                           <th className="px-6 py-4">Líquido Clínica</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-black/5">
                        {prodData?.map((p: any, i: number) => (
                           <tr key={i} className="hover:bg-im-info/[0.02] transition-colors">
                              <td className="px-6 py-4 font-bold text-im-navy">{p.name}</td>
                              <td className="px-6 py-4 font-medium text-im-slate">{p.count}</td>
                              <td className="px-6 py-4 font-medium text-im-slate">R$ {p.gross.toLocaleString('pt-BR')}</td>
                              <td className="px-6 py-4 font-medium text-im-danger">R$ {p.rep.toLocaleString('pt-BR')}</td>
                              <td className="px-6 py-4 font-bold text-im-success">R$ {p.net.toLocaleString('pt-BR')}</td>
                           </tr>
                        ))}
                     </tbody>
                     <tfoot className="bg-im-navy text-white text-[13px]">
                        <tr>
                           <td className="px-6 py-4 font-bold uppercase tracking-widest text-[11px]">Total Consolidado</td>
                           <td className="px-6 py-4 font-bold">215</td>
                           <td className="px-6 py-4 font-bold">R$ 62.000</td>
                           <td className="px-6 py-4 font-bold">R$ 28.600</td>
                           <td className="px-6 py-4 font-black">R$ 33.400</td>
                        </tr>
                     </tfoot>
                  </table>
               </div>
            </div>
         </section>

         {/* SEÇÃO 3: Pacientes */}
         <section className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/5 pb-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-im-gold/10 text-im-gold rounded-xl flex items-center justify-center"><Users size={20} /></div>
                  <h2 className="font-serif text-2xl text-im-navy">Demografia e Pacientes</h2>
               </div>
               <Button {...exportBtnProps} onClick={() => handleExport('Pacientes')}><FileSpreadsheet size={16} className="mr-2" /> Exportar (XLSX)</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               <StatCard label="Total Ativos" value={patData?.active} />
               <StatCard label="Novos no Período" value={`+${patData?.new}`} color="success" />
               <StatCard label="Taxa Retorno" value={`${patData?.returnRate}%`} />
               <StatCard label="Inativos (+90d)" value={patData?.inactive} color="warning" />
            </div>

            <div className="bg-white border-2 border-black/5 p-6 rounded-[24px] shadow-sm flex flex-col gap-4">
               <span className="text-[11px] font-extrabold tracking-widest text-im-slate uppercase">Top Especialidades (Volume)</span>
               <div className="flex flex-wrap gap-2">
                  {patData?.topSpecs.map((s: string, i: number) => (
                     <span key={i} className="px-4 py-2 bg-im-gold/5 border border-im-gold/20 text-im-navy font-bold rounded-xl text-[13px]">{i+1}º - {s}</span>
                  ))}
               </div>
            </div>
         </section>

         {/* SEÇÃO 4: Financeiro */}
         <section className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/5 pb-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-im-success/10 text-im-success rounded-xl flex items-center justify-center"><DollarSign size={20} /></div>
                  <h2 className="font-serif text-2xl text-im-navy">Resumo Financeiro</h2>
               </div>
               <Button {...exportBtnProps} onClick={() => handleExport('Financeiro')}><FileSpreadsheet size={16} className="mr-2" /> Exportar Relatório Fim</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
               
               <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 h-max">
                  <StatCard label="Receita Bruta Total" value={`R$ ${finData?.total?.toLocaleString('pt-BR')}`} />
                  <StatCard label="Inadimplência Média" value={`${finData?.defaultRate}%`} color="danger" />
                  <StatCard label="Entrada Convênios" value={`R$ ${finData?.plans?.toLocaleString('pt-BR')}`} />
                  <StatCard label="Entrada Particular" value={`R$ ${finData?.private?.toLocaleString('pt-BR')}`} color="success" />
               </div>

               {/* CSS Donut Chart */}
               <div className="md:col-span-4 bg-white border-2 border-black/5 p-8 rounded-[32px] shadow-sm flex flex-col items-center justify-center gap-6">
                  <span className="text-[11px] font-extrabold tracking-widest text-im-slate uppercase">Fontes de Receita</span>
                  
                  <div 
                     className="relative flex items-center justify-center rounded-full drop-shadow-sm"
                     style={{
                        width: '140px', height: '140px',
                        background: `conic-gradient(var(--im-teal) 0% ${finData?.pct1 || 60}%, var(--im-info) ${finData?.pct1 || 60}% ${finData?.pct2 || 100}%, var(--im-mist) ${finData?.pct2 || 100}% 100%)`
                     }}
                  >
                     <div className="absolute inset-0 m-auto bg-white rounded-full flex items-center justify-center shadow-inner" style={{ width: '90px', height: '90px' }}>
                        <span className="font-serif text-xl text-im-navy">{(finData?.pct1 || 60)}%</span>
                     </div>
                  </div>

                  <div className="flex flex-col gap-2 w-full mt-2">
                     <div className="flex items-center justify-between text-[12px] font-bold">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-im-teal" /> Convênios ANS</span>
                        <span className="text-im-navy">{(finData?.pct1 || 60)}%</span>
                     </div>
                     <div className="flex items-center justify-between text-[12px] font-bold">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-im-info" /> Particulares</span>
                        <span className="text-im-navy">{(finData?.pct2 || 100) - (finData?.pct1 || 60)}%</span>
                     </div>
                  </div>
               </div>
            </div>
         </section>

      </div>
    </div>
  )
}

function StatCard({ label, value, color = 'navy' }: { label: string, value: any, color?: 'navy'|'danger'|'success'|'warning'|'teal' }) {
  const colors = {
     navy: 'text-im-navy',
     danger: 'text-im-danger',
     success: 'text-im-success',
     warning: 'text-[#E8A020]',
     teal: 'text-im-teal'
  }
  return (
    <div className="bg-white border-2 border-black/5 p-6 rounded-[24px] shadow-sm flex flex-col gap-1 hover:border-black/10 transition-colors justify-center min-h-[110px]">
       <span className="text-[11px] font-extrabold tracking-widest text-im-slate uppercase">{label}</span>
       <span className={`text-3xl font-serif ${colors[color]}`}>{value}</span>
    </div>
  )
}
