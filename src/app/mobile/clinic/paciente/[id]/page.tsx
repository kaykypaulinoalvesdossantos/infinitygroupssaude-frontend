'use client'

import * as React from 'react'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { usePatient } from '@/hooks/patients/use-patient'
import { appointmentApi } from '@/lib/api/appointment.api'
import { Avatar } from '@/components/atoms/data-display/avatar'
import { Badge, appointmentStatusBadge, appointmentStatusLabel } from '@/components/atoms/data-display/badge'
import { Skeleton } from '@/components/atoms/feedback/skeleton'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Phone, Mail, Calendar, Droplets, AlertCircle, Clock } from 'lucide-react'

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value?: string | null }) {
  if (!value) return null
  return (
    <div className="flex items-start gap-3 py-3 border-b border-black/5 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-im-teal/10 flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={15} className="text-im-teal" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-im-slate/60">{label}</p>
        <p className="text-sm font-semibold text-im-navy mt-0.5">{value}</p>
      </div>
    </div>
  )
}

export default function MobileClinicPacientePage() {
  const { id } = useParams<{ id: string }>()
  const { data: patient, isLoading } = usePatient(id)

  const { data: history, isLoading: histLoading } = useQuery({
    queryKey: ['appointments', 'patient', id],
    queryFn: () => appointmentApi.listAppointments({ patientId: id }),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 rounded-full" />
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 rounded-xl" />)}
      </div>
    )
  }

  const aptList: any[] = Array.isArray(history) ? history : []
  const dob = patient?.dateOfBirth
    ? new Date(patient.dateOfBirth).toLocaleDateString('pt-BR')
    : null

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24">

      {/* Hero */}
      <div className="bg-im-navy px-4 py-6 flex items-center gap-4">
        <Avatar name={patient?.name ?? '?'} size="xl" />
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-white truncate">{patient?.name ?? '—'}</h2>
          {dob && <p className="text-sm text-white/60 mt-0.5">Nascimento: {dob}</p>}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {patient?.bloodType && (
              <span className="flex items-center gap-1 text-xs font-bold text-im-teal bg-im-teal/20 px-2 py-0.5 rounded-full">
                <Droplets size={10} /> {patient.bloodType}
              </span>
            )}
            {!patient?.isActive && (
              <span className="text-xs bg-red-500/20 text-red-300 font-bold px-2 py-0.5 rounded-full">
                Inativo
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Allergies banner */}
      {patient?.allergies?.length > 0 && (
        <div className="mx-4 mt-4 flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4">
          <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-1">Alergias</p>
            <div className="flex flex-wrap gap-1.5">
              {patient.allergies.map((a: string, i: number) => (
                <span key={i} className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contact info */}
      <div className="mx-4 mt-4 bg-white rounded-2xl border border-black/5 px-4 overflow-hidden shadow-sm">
        <InfoRow icon={Phone} label="Telefone"     value={patient?.phone} />
        <InfoRow icon={Mail}  label="E-mail"       value={patient?.email} />
        <InfoRow icon={Calendar} label="Data de nascimento" value={dob} />
      </div>

      {/* Chronic conditions */}
      {patient?.chronicConditions?.length > 0 && (
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-black/5 p-4 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-widest text-im-slate/60 mb-3">
            Condições crônicas
          </p>
          <div className="flex flex-wrap gap-2">
            {patient.chronicConditions.map((c: string, i: number) => (
              <span key={i} className="text-xs bg-im-mist text-im-navy font-semibold px-3 py-1 rounded-full border border-black/5">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Appointment history */}
      <div className="mx-4 mt-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-im-slate/60 mb-3 flex items-center gap-2">
          <Clock size={12} /> Histórico de consultas
        </p>

        {histLoading ? (
          <div className="flex justify-center py-6"><Spinner size="sm" color="teal" /></div>
        ) : aptList.length === 0 ? (
          <p className="text-sm text-im-slate text-center py-6">Nenhuma consulta registrada</p>
        ) : (
          <div className="flex flex-col gap-2">
            {aptList.slice(0, 10).map(apt => (
              <div key={apt.id} className="bg-white rounded-xl border border-black/5 px-4 py-3 flex items-center gap-3 shadow-sm">
                <div className="shrink-0 text-center w-12">
                  <p className="text-xs font-bold text-im-navy">{apt.startTime}</p>
                  <p className="text-[10px] text-im-slate">
                    {apt.date ? new Date(apt.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }) : '—'}
                  </p>
                </div>
                <div className="w-px self-stretch bg-black/5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-im-navy truncate">{apt.type ?? 'Consulta'}</p>
                </div>
                <Badge variant={appointmentStatusBadge(apt.status)} className="text-[10px] shrink-0">
                  {appointmentStatusLabel(apt.status)}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
