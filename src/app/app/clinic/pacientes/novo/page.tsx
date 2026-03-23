import * as React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PatientForm } from '@/components/organisms/patient/patient-form'

export default function NewPatientPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      <div className="flex flex-col gap-4 mb-2">
        <Link 
          href="/app/clinic/pacientes"
          className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-im-slate hover:text-im-teal transition-colors w-max"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Voltar para pacientes
        </Link>
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-im-navy mb-2 md:mb-3">Novo Paciente</h1>
          <p className="text-im-slate text-sm font-medium">Preencha os dados abaixo para criar o prontuário no sistema.</p>
        </div>
      </div>

      <PatientForm />
    </div>
  )
}
