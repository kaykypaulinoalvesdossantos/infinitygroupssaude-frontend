'use client'

import * as React from 'react'
import { Plus } from 'lucide-react'
import { useAgendaStore } from '@/stores/agenda.store'
import { useAppointmentsByDate } from '@/hooks/appointments/use-appointments-by-date'
import { DateNavigator } from '@/components/molecules/navigation/date-navigator'
import { DayView } from '@/components/organisms/agenda/day-view'
import { AppointmentForm } from '@/components/organisms/agenda/appointment-form'

export default function AgendaPage() {
  const { selectedDate, setDate, selectedProfessionalId, setProfessional } = useAgendaStore()
  
  const { data: appointments = [], isLoading } = useAppointmentsByDate(selectedDate, selectedProfessionalId)

  const [formOpen, setFormOpen] = React.useState(false)
  const [initialTime, setInitialTime] = React.useState('')

  const handleSlotClick = (time: string) => {
    setInitialTime(time)
    setFormOpen(true)
  }

  const handleAppointmentClick = (id: string) => {
    // Abriria alert ou infos completas (substituir console com UI depois)
    console.log('Open appointment details:', id)
  }

  return (
    <div className="h-full flex flex-col gap-5 md:gap-6 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both] pb-4">
      
      {/* Header controls */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 shrink-0">
        <DateNavigator date={selectedDate} onChange={setDate} />

        <div className="flex items-center gap-3 w-full xl:w-auto">
          <select 
            value={selectedProfessionalId || ''}
            onChange={(e) => setProfessional(e.target.value || null)}
            className="flex-1 xl:w-64 h-10 sm:h-11 rounded-xl border border-black/5 bg-white px-4 text-sm font-medium text-im-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-im-teal shadow-sm cursor-pointer transition-shadow"
          >
            <option value="">Todos os profissionais</option>
            <option value="prof-1">Dr. Usuário</option>
            <option value="prof-2">Dra. Maria Silva</option>
          </select>

          <button 
            onClick={() => { setInitialTime(''); setFormOpen(true) }}
            className="h-10 sm:h-11 px-4 sm:px-6 shrink-0 flex items-center justify-center gap-2 rounded-xl bg-im-teal text-white shadow-sm hover:shadow-md hover:bg-[#085E53] hover:-translate-y-[1px] transition-all font-bold text-sm"
          >
            <Plus size={20} />
            <span className="hidden sm:block">Novo Agendamento</span>
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="flex-1 min-h-0">
        <DayView 
          date={selectedDate}
          appointments={appointments}
          onSlotClick={handleSlotClick}
          onAppointmentClick={handleAppointmentClick}
        />
      </div>

      {formOpen && (
        <AppointmentForm 
          initialDate={selectedDate}
          initialTime={initialTime}
          professionalId={selectedProfessionalId}
          onClose={() => setFormOpen(false)}
        />
      )}
    </div>
  )
}
