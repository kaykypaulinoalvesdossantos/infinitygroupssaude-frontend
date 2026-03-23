'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { Pill, Calendar, Download, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/atoms/data-display/badge'
import { PageHeader } from '@/components/shared/page-header'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { format, isBefore } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function PrescriptionsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['portal-prescriptions', { page: 1, pageSize: 20 }],
    queryFn: () => portalApi.getPortalPrescriptions({ page: 1, pageSize: 20 }),
  })

  // Simulated Mock for quick UI evaluation
  const mockPrescriptions = data?.items || [
    { 
      id: '1', type: 'SIMPLE', date: '2025-10-10', validUntil: '2025-11-10', 
      professionalName: 'Dr. João Carlos', specialty: 'Clínica Médica', 
      medications: [
        { name: 'Amoxicilina 500mg', dose: '1 comp', frequency: '8/8h' },
        { name: 'Dipirona 1g', dose: '1 comp', frequency: '6/6h' }
      ] 
    },
    { 
      id: '2', type: 'CONTROLLED', date: '2023-01-05', validUntil: '2023-02-05', 
      professionalName: 'Dra. Maria Silva', specialty: 'Psiquiatria', 
      medications: [
        { name: 'Sertralina 50mg', dose: '1 comp', frequency: '1x ao dia' },
        { name: 'Clonazepam 2mg', dose: '1 comp', frequency: 'SOS' },
        { name: 'Zolpidem 10mg', dose: '1 comp', frequency: 'Noite' },
        { name: 'Vitamina D', dose: '1 gota', frequency: 'Semanal' }
      ] 
    }
  ]

  const today = new Date()
  const activePrescriptions = mockPrescriptions.filter(p => isBefore(today, new Date(p.validUntil)))
  const historyPrescriptions = mockPrescriptions.filter(p => !isBefore(today, new Date(p.validUntil)))

  const handleDownload = async (id: string) => {
    alert('Simulando Download de Receita')
    // const url = await portalApi.downloadDocument(id)
    // window.open(url)
  }

  const renderCard = (p: any, isActive: boolean) => {
    const medsToShow = p.medications.slice(0, 3)
    const extraCount = p.medications.length - 3

    return (
      <div key={p.id} className={`bg-white rounded-2xl border-2 border-black/5 shadow-sm p-6 flex flex-col gap-4 transition-all relative overflow-hidden ${isActive ? 'hover:shadow-md' : 'opacity-70 grayscale-[30%]'}`}>
         <div className={`absolute top-0 left-0 bottom-0 w-[4px] ${isActive ? 'bg-im-teal' : 'bg-im-slate/30'}`} />
         
         <div className="flex items-start justify-between">
           <div className="flex flex-col">
             <div className="flex items-center gap-2 mb-2">
               <Badge variant={p.type === 'SIMPLE' ? 'neutral' : 'danger'}>
                 {p.type === 'SIMPLE' ? 'Receita Simples' : 'Controle Especial'}
               </Badge>
               <span className="text-xs font-bold text-im-slate uppercase tracking-wider">{format(new Date(p.date), 'dd/MM/yyyy')}</span>
             </div>
             <h3 className="font-bold text-im-navy text-lg">{p.professionalName}</h3>
             <span className="text-sm font-medium text-im-slate">{p.specialty}</span>
           </div>
           
           <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isActive ? 'bg-im-aqua text-im-teal' : 'bg-im-mist text-im-slate'}`}>
              <Pill size={24} />
           </div>
         </div>

         <div className="flex flex-col gap-2 mt-2 bg-im-mist/50 p-4 rounded-xl border border-black/5">
           {medsToShow.map((med: any, i: number) => (
             <div key={i} className="flex items-center gap-3 text-sm">
               <div className="w-1.5 h-1.5 bg-im-navy rounded-full shrink-0" />
               <span className="font-bold text-im-navy">{med.name}</span>
               <span className="text-im-slate font-medium truncate">— {med.dose}, {med.frequency}</span>
             </div>
           ))}
           {extraCount > 0 && (
             <span className="text-xs font-bold text-im-teal ml-4 mt-1">+ {extraCount} {extraCount === 1 ? 'medicamento' : 'medicamentos'}...</span>
           )}
         </div>

         <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5">
            <div className={`text-[13px] font-extrabold flex items-center gap-1.5 ${isActive ? 'text-im-success' : 'text-im-danger'}`}>
               {isActive ? <Calendar size={16} /> : <AlertCircle size={16} />}
               {isActive ? `Válida até ${format(new Date(p.validUntil), 'dd/MM/yyyy')}` : `Expirou em ${format(new Date(p.validUntil), 'dd/MM/yyyy')}`}
            </div>
            
            <button onClick={() => handleDownload(p.id)} className="w-10 h-10 rounded-full flex items-center justify-center text-im-slate hover:bg-im-mist hover:text-im-teal transition-colors" aria-label="Baixar PDF">
              <Download size={18} />
            </button>
         </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-10 w-full max-w-5xl mx-auto py-4 animate-[fadeIn_0.3s]">
      <PageHeader title="Minhas Receitas" subtitle="Acesse o histórico de medicações prescritas e baixe vias originais validadas com certificação digital ICP-Brasil." />

      {isLoading ? (
        <div className="flex justify-center p-12"><Spinner color="teal" /></div>
      ) : (
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
             <h2 className="font-serif text-2xl text-im-navy px-2 py-1 bg-im-teal/10 w-max rounded-lg">Receitas Ativas</h2>
             {activePrescriptions.length === 0 ? (
               <div className="p-8 bg-im-mist rounded-2xl border-2 border-dashed border-black/10 text-center font-bold text-im-slate">
                 Nenhuma medicação vigente.
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {activePrescriptions.map(p => renderCard(p, true))}
               </div>
             )}
          </div>

          <div className="flex flex-col gap-4">
             <h2 className="font-serif text-2xl text-im-slate px-2 py-1 bg-im-mist w-max rounded-lg">Histórico (Expiradas)</h2>
             {historyPrescriptions.length === 0 ? (
               <div className="p-8 bg-im-mist rounded-2xl border border-black/5 text-center font-bold text-im-slate/50">
                 Sem histórico antigo registrado.
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {historyPrescriptions.map(p => renderCard(p, false))}
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  )
}
