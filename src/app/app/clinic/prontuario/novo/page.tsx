'use client'

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { RecordForm } from '@/components/organisms/medical-record/record-form'

export default function NewMedicalRecordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const patientId = searchParams.get('patientId')
  const appointmentId = searchParams.get('appointmentId') || undefined

  if (!patientId) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-im-slate text-center font-medium bg-white p-8 rounded-2xl border border-black/5 shadow-sm">
          Nenhum paciente selecionado. Volte à agenda ou painel de pacientes e selecione um atendimento.
        </p>
      </div>
    )
  }

  return (
    <div className="animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both] flex flex-col gap-4">
      <button 
        onClick={() => router.back()}
        className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-im-slate hover:text-im-teal transition-colors w-max bg-white px-3 py-1.5 rounded-full border border-black/5 shadow-sm"
      >
        <ArrowLeft size={14} className="mr-1.5" />
        Voltar à Agenda
      </button>

      <RecordForm patientId={patientId} appointmentId={appointmentId} />
    </div>
  )
}
