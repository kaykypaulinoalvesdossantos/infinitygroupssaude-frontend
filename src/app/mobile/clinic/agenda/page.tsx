'use client'

import * as React from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAgendaStore } from '@/stores/agenda.store'
import { useAppointmentsByDate } from '@/hooks/appointments/use-appointments-by-date'
import { useCancelAppointment } from '@/hooks/appointments/use-cancel-appointment'
import { useRealtimeAgenda } from '@/hooks/use-realtime-agenda'
import { AuthContext } from '@/components/providers/auth-provider'
import { appointmentApi } from '@/lib/api/appointment.api'
import { Badge, appointmentStatusBadge, appointmentStatusLabel } from '@/components/atoms/data-display/badge'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { toast } from '@/components/providers/toast-provider'
import { Plus, ChevronLeft, ChevronRight, CheckSquare2, XCircle } from 'lucide-react'

/* ─── helpers ─── */
function todayIso() {
  return new Date().toISOString().slice(0, 10)
}
function dateLabel(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  })
}
function shiftDate(iso: string, days: number) {
  const d = new Date(iso + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

/* ─── Swipeable Appointment Card ─── */
function SwipeCard({
  apt,
  onCheckIn,
  onCancel,
}: {
  apt: any
  onCheckIn: (id: string) => void
  onCancel:  (id: string) => void
}) {
  const startXRef  = React.useRef(0)
  const [offset, setOffset] = React.useState(0)
  const THRESHOLD  = 72        // px to reveal actions

  function handleTouchStart(e: React.TouchEvent) {
    startXRef.current = e.touches[0].clientX
  }
  function handleTouchMove(e: React.TouchEvent) {
    const dx = e.touches[0].clientX - startXRef.current
    if (dx < 0) setOffset(Math.max(dx, -160))   // only left swipe
  }
  function handleTouchEnd() {
    if (offset <= -THRESHOLD) setOffset(-160)    // snap open
    else setOffset(0)                            // snap closed
  }

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Action buttons revealed behind */}
      <div className="absolute inset-y-0 right-0 flex h-full">
        <button
          className="w-20 flex flex-col items-center justify-center gap-1 bg-im-teal text-white shrink-0 active:brightness-90 transition-colors"
          onClick={() => { setOffset(0); onCheckIn(apt.id) }}
        >
          <CheckSquare2 size={20} />
          <span className="text-[10px] font-bold">Check-in</span>
        </button>
        <button
          className="w-20 flex flex-col items-center justify-center gap-1 bg-im-danger text-white shrink-0 active:brightness-90 transition-colors"
          onClick={() => { setOffset(0); onCancel(apt.id) }}
        >
          <XCircle size={20} />
          <span className="text-[10px] font-bold">Cancelar</span>
        </button>
      </div>

      {/* Card face */}
      <div
        style={{ transform: `translateX(${offset}px)`, transition: offset === 0 || offset === -160 ? 'transform 0.25s ease' : 'none' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative bg-white rounded-2xl border border-black/5 p-4 flex items-center gap-4 min-h-[72px] active:bg-im-mist/50 will-change-transform"
      >
        {/* Time pill */}
        <div className="shrink-0 w-16 text-center">
          <p className="text-lg font-bold text-im-navy leading-none">{apt.startTime}</p>
          <p className="text-[10px] text-im-slate font-medium mt-0.5">{apt.endTime}</p>
        </div>

        <div className="w-px self-stretch bg-black/5 rounded-full shrink-0" />

        {/* Patient info */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-im-navy truncate">{apt.patient?.name ?? 'Paciente'}</p>
          <p className="text-xs text-im-slate truncate mt-0.5">{apt.type ?? 'Consulta'}</p>
        </div>

        {/* Badge */}
        <Badge variant={appointmentStatusBadge(apt.status)} className="text-[10px] shrink-0">
          {appointmentStatusLabel(apt.status)}
        </Badge>
      </div>
    </div>
  )
}

/* ─── Page ─── */
export default function MobileClinicAgendaPage() {
  const { selectedDate, setDate } = useAgendaStore()
  const date = selectedDate || todayIso()

  // force today on mount if store is empty
  React.useEffect(() => { if (!selectedDate) setDate(todayIso()) }, [])

  const { data: appointments, isLoading, refetch } = useAppointmentsByDate(date)

  const cancelMutation = useCancelAppointment()
  const qc = useQueryClient()

  const checkInMutation = useMutation({
    mutationFn: (id: string) => appointmentApi.checkIn(id),
    onSuccess: async () => {
      const { Haptics } = await import('@capacitor/haptics').catch(() => ({ Haptics: null }))
      Haptics?.notification({ type: 'SUCCESS' as any })
      qc.invalidateQueries({ queryKey: ['appointments', 'date'] })
      toast.success('Check-in realizado!')
    },
  })

  /* Pull-to-refresh */
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const pullStartY = React.useRef(0)
  const [pulling, setPulling] = React.useState(false)

  function onPullStart(e: React.TouchEvent) { pullStartY.current = e.touches[0].clientY }
  function onPullEnd(e: React.TouchEvent) {
    const dy = e.changedTouches[0].clientY - pullStartY.current
    if (dy > 60 && scrollRef.current?.scrollTop === 0) {
      setPulling(true)
      refetch().finally(() => setPulling(false))
    }
  }

  /* Date nav */
  const dateInput = React.useRef<HTMLInputElement>(null)

  const aptList: any[] = Array.isArray(appointments) ? appointments : []

  return (
    <div className="flex flex-col h-full">

      {/* Date navigator */}
      <div className="bg-white border-b border-black/5 px-4 py-3 flex items-center gap-3 shrink-0">
        <button
          onClick={() => setDate(shiftDate(date, -1))}
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-im-mist active:bg-im-mist/80 transition-colors"
        >
          <ChevronLeft size={20} className="text-im-navy" />
        </button>

        <button
          onClick={() => dateInput.current?.showPicker?.()}
          className="flex-1 text-center"
        >
          <p className="text-sm font-bold text-im-navy capitalize">{dateLabel(date)}</p>
          <p className="text-xs text-im-teal font-semibold mt-0.5">{aptList.length} consultas</p>
        </button>

        {/* Hidden date input */}
        <input
          ref={dateInput}
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="sr-only"
        />

        <button
          onClick={() => setDate(shiftDate(date, 1))}
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-im-mist active:bg-im-mist/80 transition-colors"
        >
          <ChevronRight size={20} className="text-im-navy" />
        </button>
      </div>

      {/* Pull-to-refresh indicator */}
      {pulling && (
        <div className="flex items-center justify-center py-3 bg-im-aqua/40 text-im-teal text-xs font-semibold gap-2">
          <Spinner size="xs" color="teal" /> Atualizando…
        </div>
      )}

      {/* List */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 pb-28 flex flex-col gap-3"
        onTouchStart={onPullStart}
        onTouchEnd={onPullEnd}
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Spinner size="md" color="teal" />
          </div>
        ) : aptList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-im-mist flex items-center justify-center text-3xl">📅</div>
            <p className="font-serif text-lg text-im-navy">Sem consultas hoje</p>
            <p className="text-sm text-im-slate">Toque em + para agendar.</p>
          </div>
        ) : (
          aptList
            .sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''))
            .map(apt => (
              <SwipeCard
                key={apt.id}
                apt={apt}
                onCheckIn={id => checkInMutation.mutate(id)}
                onCancel={id => cancelMutation.mutate({ id, reason: 'Cancelado pelo profissional' })}
              />
            ))
        )}
      </div>

      {/* FAB */}
      <button
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-im-teal text-white shadow-xl flex items-center justify-center active:scale-95 transition-transform z-30"
        aria-label="Novo agendamento"
        onClick={() => toast.info('Modal de agendamento — em breve')}
      >
        <Plus size={26} />
      </button>
    </div>
  )
}
