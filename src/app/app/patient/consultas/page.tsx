'use client'

import * as React from 'react'
import Link from 'next/link'
import { Plus, CalendarX2 } from 'lucide-react'
import { Badge } from '@/components/atoms/data-display/badge'
import { Button } from '@/components/atoms/action/button'

const MOCK_APPOINTMENTS = [
  { id: '1', date: '2026-03-25T14:30:00Z', professional: 'Dra. Maria Silva', specialty: 'Cardiologia', status: 'AGENDADO', allowCancellation: true },
  { id: '2', date: '2025-12-10T09:00:00Z', professional: 'Dr. Carlos Mendes', specialty: 'Clínico Geral', status: 'FINALIZADO', allowCancellation: false },
]

export default function AppointmentListPage() {
  const [tab, setTab] = React.useState('UPCOMING')

  const filtered = MOCK_APPOINTMENTS.filter(a => 
    tab === 'UPCOMING' ? a.status === 'AGENDADO' : a.status !== 'AGENDADO'
  )

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 pb-10 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl md:text-4xl text-im-navy">Minhas Consultas</h1>
      </div>

      <div className="flex items-center gap-2 p-1 bg-im-mist rounded-[12px] w-full border border-black/5">
        <button 
          onClick={() => setTab('UPCOMING')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${tab === 'UPCOMING' ? 'bg-white text-im-navy shadow-sm' : 'text-im-slate hover:bg-black/5'}`}
        >
          Próximas
        </button>
        <button 
          onClick={() => setTab('HISTORY')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${tab === 'HISTORY' ? 'bg-white text-im-navy shadow-sm' : 'text-im-slate hover:bg-black/5'}`}
        >
          Histórico
        </button>
      </div>

      <div className="flex flex-col gap-4 min-h-[300px]">
         {filtered.length === 0 ? (
           <div className="flex flex-col items-center justify-center flex-1 text-center opacity-70 border-2 border-dashed border-black/5 rounded-[24px]">
              <CalendarX2 size={48} className="text-im-slate mb-4" />
              <p className="font-bold text-im-navy text-lg">Nenhuma consulta encontrada.</p>
           </div>
         ) : (
           filtered.map(app => (
             <div key={app.id} className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/5 shadow-sm flex flex-col gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
               <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                 <div className="flex flex-col">
                   <span className="font-bold text-xl text-im-navy mb-1">{new Date(app.date).toLocaleDateString('pt-BR')} às {new Date(app.date).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}</span>
                   <span className="text-sm font-medium text-im-slate">{app.professional} • {app.specialty}</span>
                 </div>
                 <div>
                   {app.status === 'AGENDADO' ? <Badge variant="gold">Agendado</Badge> : <Badge variant="green">Concluído</Badge>}
                 </div>
               </div>
               
               {app.allowCancellation && (
                 <div className="border-t border-black/5 pt-4 mt-2">
                   <Button variant="ghost" size="sm" className="text-im-danger hover:text-im-danger hover:bg-im-danger/10 justify-center w-full font-bold">
                     Cancelar Consulta
                   </Button>
                 </div>
               )}
             </div>
           ))
         )}
      </div>

      <Link href="/app/patient/consultas/agendar" className="mt-2 w-full">
        <Button size="lg" className="w-full shadow-lg font-bold">
          <Plus size={18} className="mr-2" /> Agendar Nova Consulta
        </Button>
      </Link>
    </div>
  )
}
