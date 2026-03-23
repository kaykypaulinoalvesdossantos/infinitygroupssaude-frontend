'use client'

import * as React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { Badge } from '@/components/atoms/data-display/badge'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Button } from '@/components/atoms/action/button'
import { toast } from '@/components/providers/toast-provider'
import { Plus, XCircle, CalendarDays } from 'lucide-react'

/* ─── Swipeable Appointment Card ─── */
function SwipeAptCard({ apt, onCancel }: { apt: any; onCancel: (id: string) => void }) {
  const startXRef = React.useRef(0)
  const [offset, setOffset] = React.useState(0)
  const THRESHOLD = 72 // to reveal actions

  // Allow Cancellation condition
  const allowCancel = apt.status === 'SCHEDULED' || apt.status === 'CONFIRMED'

  function handleTouchStart(e: React.TouchEvent) {
    if (!allowCancel) return
    startXRef.current = e.touches[0].clientX
  }
  function handleTouchMove(e: React.TouchEvent) {
    if (!allowCancel) return
    const dx = e.touches[0].clientX - startXRef.current
    if (dx < 0) setOffset(Math.max(dx, -100)) // left swipe only
  }
  function handleTouchEnd() {
    if (!allowCancel) return
    if (offset <= -THRESHOLD) setOffset(-100)
    else setOffset(0)
  }

  function getStatusBadge(status: string) {
    const map: any = {
      SCHEDULED: { variant: 'warning', label: 'Agendado' },
      CONFIRMED: { variant: 'info', label: 'Confirmado' },
      COMPLETED: { variant: 'success', label: 'Concluído' },
      CANCELLED: { variant: 'danger', label: 'Cancelado' },
    }
    const match = map[status] || { variant: 'neutral', label: status }
    return <Badge variant={match.variant as any} className="text-[10px]">{match.label}</Badge>
  }

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Behind Action */}
      {allowCancel && (
        <div className="absolute inset-y-0 right-0 flex h-full">
          <button
            onClick={() => { setOffset(0); onCancel(apt.id) }}
            className="w-24 bg-red-500 text-white flex flex-col items-center justify-center gap-1 active:bg-red-600 transition-colors"
          >
            <XCircle size={20} />
            <span className="text-[10px] font-bold">Cancelar</span>
          </button>
        </div>
      )}

      {/* Main Face */}
      <div
        style={{ transform: `translateX(${offset}px)`, transition: offset === 0 || offset === -100 ? 'transform 0.25s ease' : 'none' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="bg-white rounded-2xl border border-black/5 p-4 flex flex-col gap-3 shadow-sm relative active:bg-im-mist/50 transition-colors"
      >
        <div className="flex justify-between items-start">
          <div>
            <p className="text-base font-bold text-im-navy font-serif">
              {new Date(apt.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} às {apt.startTime}
            </p>
            <p className="text-xs text-im-slate mt-0.5">{apt.type ?? 'Consulta'}</p>
          </div>
          {getStatusBadge(apt.status)}
        </div>

        <div className="h-px bg-black/5" />

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-im-teal/10 flex items-center justify-center text-im-teal font-bold text-xs">
            {apt.professional?.name?.charAt(0) ?? '?'}
          </div>
          <div>
            <p className="text-xs font-bold text-im-navy">{apt.professional?.name ?? 'Médico'}</p>
            <p className="text-[10px] text-im-slate">{apt.professional?.specialty ?? 'Especialista'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MobilePatientConsultasPage() {
  const qc = useQueryClient()

  const { data: appointments, isLoading } = useQuery({
    queryKey: ['portal', 'appointments-mobile-all'],
    queryFn: () => portalApi.getPortalAppointments(),
  })

  const cancelMutation = useMutation({
    mutationFn: (id: string) => portalApi.cancelAppointment(id),
    onSuccess: async () => {
      const { Haptics } = await import('@capacitor/haptics').catch(() => ({ Haptics: null }))
      Haptics?.notification({ type: 'SUCCESS' as any })
      qc.invalidateQueries({ queryKey: ['portal'] })
      toast.success('Consulta cancelada')
    },
    onError: () => toast.error('Erro ao cancelar consulta'),
  })

  const list: any[] = Array.isArray(appointments) ? appointments : []

  return (
    <div className="flex flex-col h-full">
      <h2 className="font-serif text-xl text-im-navy px-1 mb-4">Minhas Consultas</h2>

      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pb-24">
        {isLoading ? (
          [...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-24 animate-pulse border border-black/5" />)
        ) : list.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-14 h-14 rounded-2xl bg-im-mist flex items-center justify-center">
              <CalendarDays size={26} className="text-im-slate/40" />
            </div>
            <p className="font-serif text-lg text-im-navy">Nenhuma consulta</p>
            <p className="text-sm text-im-slate">Aperte o botão abaixo para agendar.</p>
          </div>
        ) : (
          list
            .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || (b.startTime ?? '').localeCompare(a.startTime ?? '')) // desc
            .map(apt => (
              <SwipeAptCard
                key={apt.id}
                apt={apt}
                onCancel={id => cancelMutation.mutate(id)}
              />
            ))
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => toast.info('Modal de agendamento — em breve')}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-im-teal text-white shadow-xl flex items-center justify-center active:scale-95 transition-transform z-30"
        aria-label="Agendar consulta"
      >
        <Plus size={26} />
      </button>
    </div>
  )
}
