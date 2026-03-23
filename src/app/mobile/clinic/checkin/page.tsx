'use client'

import * as React from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAppointmentsByDate } from '@/hooks/appointments/use-appointments-by-date'
import { appointmentApi } from '@/lib/api/appointment.api'
import { Badge, appointmentStatusBadge, appointmentStatusLabel } from '@/components/atoms/data-display/badge'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Button } from '@/components/atoms/action/button'
import { toast } from '@/components/providers/toast-provider'
import { ClipboardCheck, QrCode, ScanLine, Keyboard } from 'lucide-react'

function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

/* ─── Lista Tab ─── */
function ListTab() {
  const { data: appointments, isLoading } = useAppointmentsByDate(todayIso())
  const qc = useQueryClient()

  const checkIn = useMutation({
    mutationFn: (id: string) => appointmentApi.checkIn(id),
    onSuccess: async () => {
      const { Haptics, ImpactStyle } = await import('@capacitor/haptics').catch(() => ({
        Haptics: null, ImpactStyle: null,
      }))
      Haptics?.impact({ style: (ImpactStyle?.Medium ?? 'MEDIUM') as any })
      qc.invalidateQueries({ queryKey: ['appointments', 'date'] })
      toast.success('Check-in confirmado!')
    },
    onError: () => toast.error('Não foi possível fazer check-in'),
  })

  const aptList: any[] = Array.isArray(appointments)
    ? appointments.filter(a => ['SCHEDULED', 'CONFIRMED'].includes(a.status))
    : []

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="md" color="teal" />
      </div>
    )
  }

  if (aptList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
        <div className="w-14 h-14 rounded-2xl bg-im-mist flex items-center justify-center text-2xl">✅</div>
        <p className="font-serif text-lg text-im-navy">Todos os check-ins feitos!</p>
        <p className="text-sm text-im-slate">Nenhum paciente aguardando.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      {aptList
        .sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''))
        .map(apt => (
          <div
            key={apt.id}
            className="bg-white rounded-2xl border border-black/5 p-4 flex items-center gap-4 shadow-sm"
          >
            {/* Time */}
            <div className="shrink-0 text-center w-14">
              <p className="text-base font-bold text-im-navy">{apt.startTime}</p>
            </div>

            <div className="w-px self-stretch bg-black/5 shrink-0" />

            {/* Patient */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-im-navy truncate">{apt.patient?.name ?? '—'}</p>
              <Badge variant={appointmentStatusBadge(apt.status)} className="text-[10px] mt-1">
                {appointmentStatusLabel(apt.status)}
              </Badge>
            </div>

            {/* Action */}
            <Button
              size="sm"
              onClick={() => checkIn.mutate(apt.id)}
              loading={checkIn.isPending && (checkIn.variables as string) === apt.id}
              className="shrink-0 h-10 px-4 text-xs"
            >
              <ClipboardCheck size={14} className="mr-1.5" />
              Check-in
            </Button>
          </div>
        ))}
    </div>
  )
}

/* ─── QR Tab ─── */
function QrTab() {
  const [manualCode, setManualCode] = React.useState('')
  const [scanning, setScanning] = React.useState(false)
  const qc = useQueryClient()

  async function handleScan() {
    setScanning(true)
    try {
      // Future: use a Capacitor QR scanner plugin
      // For now, open camera as placeholder
      const { Camera, CameraResultType } = await import('@capacitor/camera')
      await Camera.getPhoto({ resultType: CameraResultType.Uri })
      toast.info('Leitura de QR Code — brevemente disponível com plugin dedicado')
    } catch {
      toast.info('Câmera não disponível neste dispositivo')
    } finally {
      setScanning(false)
    }
  }

  async function handleManual() {
    if (!manualCode.trim()) return
    try {
      await appointmentApi.checkIn(manualCode.trim())
      const { Haptics, ImpactStyle } = await import('@capacitor/haptics').catch(() => ({
        Haptics: null, ImpactStyle: null,
      }))
      Haptics?.impact({ style: (ImpactStyle?.Medium ?? 'MEDIUM') as any })
      qc.invalidateQueries({ queryKey: ['appointments', 'date'] })
      toast.success('Check-in realizado!')
      setManualCode('')
    } catch {
      toast.error('Código inválido ou não encontrado')
    }
  }

  return (
    <div className="flex flex-col items-center gap-8 p-6 py-10">
      {/* QR Scan button */}
      <button
        onClick={handleScan}
        disabled={scanning}
        className="w-48 h-48 rounded-3xl border-2 border-dashed border-im-teal/40 bg-im-teal/5 flex flex-col items-center justify-center gap-4 text-im-teal active:scale-95 transition-all hover:bg-im-teal/10 disabled:opacity-60"
      >
        {scanning
          ? <Spinner size="lg" color="teal" />
          : <>
              <ScanLine size={56} strokeWidth={1.5} />
              <span className="text-sm font-bold">Escanear QR Code</span>
            </>
        }
      </button>

      <div className="flex items-center gap-3 w-full max-w-xs">
        <div className="flex-1 h-px bg-black/10" />
        <span className="text-xs text-im-slate font-semibold">ou código manual</span>
        <div className="flex-1 h-px bg-black/10" />
      </div>

      {/* Manual input */}
      <div className="flex gap-2 w-full max-w-xs">
        <div className="relative flex-1">
          <Keyboard size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-im-slate/50" />
          <input
            value={manualCode}
            onChange={e => setManualCode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleManual()}
            inputMode="text"
            placeholder="ID do agendamento"
            className="w-full h-12 pl-9 pr-3 rounded-xl border border-im-border bg-white text-sm text-im-navy placeholder:text-im-slate/40 focus:outline-none focus:ring-2 focus:ring-im-teal/30"
          />
        </div>
        <Button onClick={handleManual} className="h-12 px-4 shrink-0">
          OK
        </Button>
      </div>

      <p className="text-xs text-im-slate/60 text-center max-w-xs">
        O QR Code completo estará disponível após integração com plugin de leitura nativa.
      </p>
    </div>
  )
}

/* ─── Page ─── */
export default function MobileClinicCheckinPage() {
  const [tab, setTab] = React.useState<'lista' | 'qr'>('lista')

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex bg-white border-b border-black/5 shrink-0">
        {(['lista', 'qr'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold transition-colors border-b-2 ${
              tab === t
                ? 'text-im-teal border-im-teal'
                : 'text-im-slate/60 border-transparent'
            }`}
          >
            {t === 'lista' ? <ClipboardCheck size={16} /> : <QrCode size={16} />}
            {t === 'lista' ? 'Lista' : 'QR Code'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {tab === 'lista' ? <ListTab /> : <QrTab />}
      </div>
    </div>
  )
}
