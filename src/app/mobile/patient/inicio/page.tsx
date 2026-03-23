'use client'

import * as React from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { PatientAuthContext } from '@/components/providers/patient-auth-provider'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Avatar } from '@/components/atoms/data-display/avatar'
import { Button } from '@/components/atoms/action/button'
import { Calendar, FileText, FlaskConical, Pill, ChevronRight, AlertCircle } from 'lucide-react'

function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

function GridCard({ icon: Icon, title, href, color }: { icon: React.ElementType; title: string; href: string; color: string }) {
  return (
    <Link
      href={href}
      className="bg-white rounded-2xl p-4 border border-black/5 flex flex-col gap-4 shadow-sm active:scale-95 transition-all duration-100"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="font-bold text-im-navy text-sm">{title}</p>
        <p className="text-[11px] text-im-slate mt-0.5">Acessar módulo</p>
      </div>
    </Link>
  )
}

export default function MobilePatientInicioPage() {
  const { patientAccount } = React.useContext(PatientAuthContext)

  const { data: appointments, isLoading, refetch } = useQuery({
    queryKey: ['portal', 'appointments-mobile-next'],
    queryFn: () => portalApi.getPortalAppointments({ startDate: todayIso(), status: 'SCHEDULED' }),
  })

  /* Pull-to-refresh */
  const [pulling, setPulling] = React.useState(false)
  const pullStartY = React.useRef(0)

  function onTouchStart(e: React.TouchEvent) { pullStartY.current = e.touches[0].clientY }
  function onTouchEnd(e: React.TouchEvent) {
    const dy = e.changedTouches[0].clientY - pullStartY.current
    if (dy > 60) {
      setPulling(true)
      refetch().finally(() => setPulling(false))
    }
  }

  const nextApt = Array.isArray(appointments)
    ? appointments.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '') || (a.startTime ?? '').localeCompare(b.startTime ?? ''))[0]
    : null

  const firstName = patientAccount?.name?.split(' ')[0] ?? 'Paciente'

  return (
    <div
      className="flex flex-col gap-5 h-full"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {pulling && (
        <div className="flex items-center justify-center py-2 bg-im-teal/5 text-im-teal text-xs font-semibold gap-2 rounded-xl">
          <Spinner size="xs" color="teal" /> Atualizando…
        </div>
      )}

      {/* Greeting */}
      <div className="flex items-center gap-3">
        <Avatar name={patientAccount?.name ?? '?'} size="lg" />
        <div>
          <p className="text-xs text-im-slate font-medium">Bem-vindo(a)</p>
          <p className="font-serif text-xl font-bold text-im-navy">Olá, {firstName}! 👋</p>
        </div>
      </div>

      {/* Next Appointment Card */}
      {isLoading ? (
        <div className="bg-white rounded-2xl h-32 flex items-center justify-center border border-black/5"><Spinner size="sm" color="teal" /></div>
      ) : nextApt ? (
        <div className="bg-im-teal rounded-2xl p-5 text-white shadow-lg overflow-hidden relative flex flex-col gap-4">
          <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <p className="text-xs font-bold uppercase tracking-wide bg-white/20 px-2.5 py-1 rounded-full self-start">Próxima Consulta</p>
          <div>
            <p className="font-serif text-[22px] font-bold leading-none">
              {new Date(nextApt.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} às {nextApt.startTime}
            </p>
            <p className="text-sm opacity-90 mt-1">{nextApt.professional?.name ?? 'Médico'}</p>
          </div>
          <Button variant="secondary" className="text-white border-white/30 hover:bg-white/10 active:bg-white/20 self-start text-xs h-9 px-4">
            Ver detalhes
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-im-teal/10 flex items-center justify-center text-2xl">🗓️</div>
          <div>
            <p className="font-bold text-im-navy">Nenhuma consulta agendada</p>
            <p className="text-xs text-im-slate mt-0.5">Agende uma consulta com nossos especialistas.</p>
          </div>
          <Link href="/mobile/patient/consultas" className="w-full">
            <Button size="sm" className="w-full text-xs h-10">Agendar agora</Button>
          </Link>
        </div>
      )}

      {/* Actions Grid */}
      <div className="grid grid-cols-2 gap-3">
        <GridCard icon={Calendar}    title="Consultas"   href="/mobile/patient/consultas"   color="bg-im-teal" />
        <GridCard icon={FlaskConical} title="Exames"      href="/mobile/patient/exames"      color="bg-blue-500" />
        <GridCard icon={FileText}     title="Documentos"  href="/mobile/patient/documentos"  color="bg-purple-500" />
        <GridCard icon={Pill}         title="Receitas"    href="/mobile/patient/prescricoes" color="bg-orange-500" />
      </div>

      {/* Quick notice/ banner placeholder */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start mt-auto">
        <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-amber-800">Dica de Saúde</p>
          <p className="text-[11px] text-amber-700 mt-0.5">Mantenha seu histórico preenchido para um atendimento mais ágil.</p>
        </div>
      </div>
    </div>
  )
}
