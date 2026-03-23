'use client'

import * as React from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { PatientList } from '@/components/organisms/patient/patient-list'

export default function PatientsPage() {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-im-navy mb-2 md:mb-3">Pacientes</h1>
          <p className="text-im-slate text-sm font-medium">Gerencie o cadastro e os dados de saúde dos seus pacientes.</p>
        </div>
        
        <Link 
          href="/app/clinic/pacientes/novo"
          className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-im-teal text-white text-sm font-bold shadow-[0_4px_12px_rgba(10,123,108,0.2)] hover:shadow-[0_6px_16px_rgba(10,123,108,0.3)] hover:bg-[#085E53] hover:-translate-y-[1px] transition-all w-full sm:w-auto"
        >
          <Plus size={18} className="mr-2" />
          Novo paciente
        </Link>
      </div>

      <React.Suspense fallback={<div className="h-64 rounded-2xl bg-im-slate/5 animate-pulse" />}>
        <PatientList />
      </React.Suspense>
    </div>
  )
}
