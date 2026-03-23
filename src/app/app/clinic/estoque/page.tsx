'use client'

import React, { useState } from 'react'
import { Package, ShieldAlert, ArrowDownCircle, ArrowUpCircle, Settings, Plus, Search, AlertTriangle, CalendarDays } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { stockApi } from '@/lib/api/stock.api'
import { useAuth } from '@/hooks/use-auth'
import { PageHeader } from '@/components/shared/page-header'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'
import { Badge } from '@/components/atoms/data-display/badge'
import { FormField } from '@/components/molecules/form/form-field'

// Tela Guard
const WHATSAPP_URL = 'https://wa.me/5500000000000?text=Olá!%20Tenho%20interesse%20em%20ativar%20o%20Módulo%20de%20Estoque.'

export default function StockPage() {
  const { user } = useAuth() as any
  const features = user?.clinic?.plan?.features || { stock: true }

  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [onlyAlerts, setOnlyAlerts] = useState(false)

  const [entryModal, setEntryModal] = useState<any>(null)
  const [exitModal, setExitModal] = useState<any>(null)
  const [adjustModal, setAdjustModal] = useState<any>(null)

  if (features.stock === false) {
    return (
      <div className="flex flex-col items-center justify-center p-12 lg:p-24 bg-im-mist/50 min-h-[500px] border border-black/5 rounded-[32px] mt-8 max-w-4xl mx-auto shadow-sm animate-[fadeIn_0.5s]">
         <div className="w-20 h-20 bg-im-navy/10 text-im-navy rounded-full flex items-center justify-center mb-6 shadow-inner">
           <ShieldAlert size={40} />
         </div>
         <h2 className="font-serif text-3xl text-im-navy mb-2 text-center">Módulo de Estoque Indisponível</h2>
         <p className="text-[15px] font-medium text-im-slate max-w-md text-center mb-8">
           O controle fino de suprimentos médicos, seringas e medicações está disponível no plano Clínica.
         </p>
         <Button onClick={() => window.open(WHATSAPP_URL, '_blank')} className="h-14 px-8 text-[15px] font-bold shadow-lg bg-[#25D366] hover:bg-[#20bd5a] text-white border-transparent">
           Falar com consultor
         </Button>
      </div>
    )
  }

  // MOCK DATA for Demo
  const mockItems = [
    { id: '1', name: 'Lidocaína 2%', category: 'Injetáveis', qty: 5, minQty: 10, unit: 'ampolas', isControlled: false, nextExpiration: '2023-12-01' },
    { id: '2', name: 'Seringa 10ml', category: 'Descartáveis', qty: 550, minQty: 300, unit: 'unidades', isControlled: false, nextExpiration: null },
    { id: '3', name: 'Toxina Botulínica (Botox)', category: 'Estética', qty: 2, minQty: 5, unit: 'frascos', isControlled: true, nextExpiration: '2023-10-15' },
    { id: '4', name: 'Dipirona Sódica 500mg', category: 'Medicamentos', qty: 15, minQty: 12, unit: 'comp', isControlled: false, nextExpiration: '2024-05-30' },
  ]

  const totalItems = mockItems.length
  const lowStock = mockItems.filter(i => i.qty <= i.minQty).length
  // mock vencendo < 30 (just one mock here)
  const expiring = 1

  const filteredItems = mockItems.filter(i => {
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false
    if (filterCategory && i.category !== filterCategory) return false
    if (onlyAlerts && (i.qty > i.minQty)) return false // Simplified logic just low stock
    return true
  })

  return (
    <div className="flex flex-col gap-8 w-full animate-[fadeIn_0.3s]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/5 pb-2">
         <PageHeader title="Gestão de Estoque" subtitle="Controle as entradas, perdas e saídas dos seus insumos com baixa automática." />
         <div className="pb-6">
           <Button className="shadow-md">
             <Plus size={16} className="mr-2" /> Novo Insumo
           </Button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white border-2 border-black/5 p-6 rounded-[24px] shadow-sm flex flex-col gap-1">
            <span className="text-[11px] font-extrabold tracking-widest text-im-slate uppercase">Itens Cadastrados</span>
            <span className="text-3xl font-serif text-im-navy">{totalItems}</span>
         </div>
         <div className="bg-white border-2 border-im-danger/20 p-6 rounded-[24px] shadow-sm flex flex-col gap-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-im-danger/5 rounded-bl-[100px]" />
            <div className="flex items-center gap-2">
               <AlertTriangle size={14} className="text-im-danger" />
               <span className="text-[11px] font-extrabold tracking-widest text-im-danger uppercase">Abaixo do Mínimo</span>
            </div>
            <span className="text-3xl font-serif text-im-navy">{lowStock} <span className="text-sm font-sans font-medium text-im-slate">insumos</span></span>
         </div>
         <div className="bg-white border-2 border-[#E8A020]/30 p-6 rounded-[24px] shadow-sm flex flex-col gap-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8A020]/5 rounded-bl-[100px]" />
            <div className="flex items-center gap-2">
               <CalendarDays size={14} className="text-[#E8A020]" />
               <span className="text-[11px] font-extrabold tracking-widest text-[#E8A020] uppercase">Vencendo (30D)</span>
            </div>
            <span className="text-3xl font-serif text-im-navy">{expiring} <span className="text-sm font-sans font-medium text-im-slate">lote</span></span>
         </div>
      </div>

      <div className="flex flex-col bg-white border-2 border-black/5 rounded-[32px] p-6 shadow-sm gap-6">
         <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-sm">
               <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-im-slate/50" />
               <Input placeholder="Buscar insumo..." value={search} onChange={e => setSearch(e.target.value)} className="pl-11 bg-im-mist border-transparent focus:bg-white" />
            </div>
            <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="h-12 px-4 rounded-xl border-black/10 bg-im-mist text-sm font-bold text-im-navy">
               <option value="">Todas categorias</option>
               <option value="Descartáveis">Descartáveis</option>
               <option value="Injetáveis">Injetáveis</option>
            </select>
            <label className="flex items-center gap-2 cursor-pointer bg-im-mist px-4 rounded-xl border border-black/5 hover:bg-black/5 transition-colors">
               <input type="checkbox" checked={onlyAlerts} onChange={e => setOnlyAlerts(e.target.checked)} className="w-4 h-4 rounded border-black/20 text-im-danger focus:ring-im-danger" />
               <span className="text-sm font-bold text-im-danger">Apenas alertas</span>
            </label>
         </div>

         <div className="grid grid-cols-1 gap-4">
            {filteredItems.map(item => {
               // Logic for level bar
               const ratio = item.qty / item.minQty
               let barColor = 'bg-im-success'
               if (ratio <= 1) barColor = 'bg-im-danger'
               else if (ratio < 1.5) barColor = 'bg-[#E8A020]'

               const flexBasis = Math.min((ratio * 50), 100) + '%' // visual max

               return (
                 <div key={item.id} className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 rounded-[24px] border border-black/10 hover:border-im-teal/30 transition-colors bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                    
                    <div className="flex flex-col gap-1 w-full lg:w-1/4">
                       <div className="flex items-center gap-2">
                          <h3 className="font-bold text-im-navy text-lg line-clamp-1">{item.name}</h3>
                          {item.isControlled && <Badge variant="danger" className="scale-75 origin-left">CONTROLADO</Badge>}
                       </div>
                       <span className="text-[13px] font-medium text-im-slate">{item.category}</span>
                    </div>

                    <div className="flex flex-col gap-2 w-full lg:w-[200px]">
                       <div className="flex items-end justify-between">
                          <span className="font-serif text-2xl text-im-navy leading-none">{item.qty} <span className="text-xs font-sans font-bold text-im-slate uppercase">{item.unit}</span></span>
                       </div>
                       <div className="w-full h-1.5 bg-im-mist rounded-full overflow-hidden">
                          <div className={`h-full ${barColor} rounded-full transition-all`} style={{ width: flexBasis }} />
                       </div>
                       <span className="text-[10px] font-bold tracking-widest text-im-slate/50 uppercase text-right">Mín: {item.minQty}</span>
                    </div>

                    <div className="flex items-center gap-4 w-full lg:w-auto">
                       <Button onClick={() => setEntryModal(item)} variant="outline" className="w-12 h-12 p-0 flex items-center justify-center rounded-2xl border-im-success/30 text-im-success hover:bg-im-success/10" aria-label="Entrada">
                         <ArrowUpCircle size={20} />
                       </Button>
                       <Button onClick={() => setExitModal(item)} variant="outline" className="w-12 h-12 p-0 flex items-center justify-center rounded-2xl border-im-danger/30 text-im-danger hover:bg-im-danger/10" aria-label="Saída">
                         <ArrowDownCircle size={20} />
                       </Button>
                       <Button onClick={() => setAdjustModal(item)} variant="outline" className="w-12 h-12 p-0 flex items-center justify-center rounded-2xl border-black/10 text-im-slate hover:bg-black/5" aria-label="Ajuste Admin">
                         <Settings size={20} />
                       </Button>
                    </div>

                 </div>
               )
            })}
         </div>
      </div>

      {/* ENTRY MODAL */}
      {entryModal && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-1">Registrar Entrada</h3>
             <p className="text-[13px] font-medium text-im-slate mb-6">Insumo: <strong className="text-im-navy">{entryModal.name}</strong></p>
             <div className="flex flex-col gap-4">
               <FormField label="Quantidade (Entrada)"><Input type="number" placeholder="0" /></FormField>
               <div className="grid grid-cols-2 gap-4">
                  <FormField label="Lote"><Input placeholder="Alfa-123" /></FormField>
                  <FormField label="Validade"><Input type="date" /></FormField>
               </div>
               <FormField label="Nota Fiscal / Opcional"><Input placeholder="Nº NF" /></FormField>
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setEntryModal(null)}>Cancelar</Button>
                 <Button onClick={() => setEntryModal(null)} className="bg-im-success border-im-success hover:bg-[#259b66]">Confirmar</Button>
               </div>
             </div>
           </div>
         </div>
      )}

      {/* EXIT MODAL */}
      {exitModal && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-1">Registrar Saída/Uso</h3>
             <p className="text-[13px] font-medium text-im-slate mb-6">Insumo: <strong className="text-im-navy">{exitModal.name}</strong></p>
             <div className="flex flex-col gap-4">
               <FormField label="Quantidade (Consumida)"><Input type="number" placeholder="0" /></FormField>
               {exitModal.isControlled && (
                 <div className="p-4 bg-im-danger/5 border border-im-danger/20 rounded-2xl flex flex-col gap-4">
                   <span className="text-[11px] font-bold text-im-danger uppercase tracking-widest border-b border-im-danger/10 pb-2">Informações Obrigatórias (Controlado)</span>
                   <FormField label="Nome do Paciente"><Input placeholder="Registro do prontuário" /></FormField>
                   <FormField label="Profissional Responsável"><select className="h-12 px-3 border-black/10 rounded-xl bg-white"><option>Dr. Admin (CRM 123)</option></select></FormField>
                 </div>
               )}
               <FormField label="Motivo (Opcional)"><Input placeholder="Uso clínico..." /></FormField>
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setExitModal(null)}>Cancelar</Button>
                 <Button onClick={() => setExitModal(null)} className="bg-im-danger border-im-danger hover:bg-[#c44031]">Dar Baixa</Button>
               </div>
             </div>
           </div>
         </div>
      )}
    </div>
  )
}
