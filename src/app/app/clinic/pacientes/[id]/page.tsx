'use client'

import * as React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, User, FileText, FlaskConical, DollarSign } from 'lucide-react'
import { usePatient } from '@/hooks/patients/use-patient'
import { PatientForm } from '@/components/organisms/patient/patient-form'
import { Avatar } from '@/components/atoms/data-display/avatar'
import { Badge } from '@/components/atoms/data-display/badge'
import { Skeleton } from '@/components/atoms/feedback/skeleton'

export default function PatientProfilePage() {
  const params = useParams()
  const id = params.id as string
  const [activeTab, setActiveTab] = React.useState('dados')

  const { data, isLoading } = usePatient(id)

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-4 space-y-8 animate-pulse">
        <div className="flex items-center gap-6">
          <Skeleton className="w-24 h-24 rounded-full" />
          <div className="space-y-4">
            <Skeleton className="w-64 h-8" />
            <Skeleton className="w-40 h-4" />
          </div>
        </div>
      </div>
    )
  }

  if (!data) return <p className="text-center text-im-slate p-8">Paciente não encontrado.</p>

  const TABS = [
    { id: 'dados', label: 'Dados Cadastrais', icon: User },
    { id: 'historico', label: 'Histórico Clínico', icon: FileText },
    { id: 'exames', label: 'Exames', icon: FlaskConical },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
  ]

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      
      {/* Header */}
      <div className="flex flex-col gap-6">
        <Link 
          href="/app/clinic/pacientes"
          className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-im-slate hover:text-im-teal transition-colors w-max"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Voltar para pacientes
        </Link>

        <div className="bg-white p-6 md:p-8 rounded-3xl border border-black/5 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
          <Avatar name={data.fullName} size="xl" className="w-24 h-24 text-4xl shadow-lg border-4 border-white" />
          
          <div className="flex flex-col text-center md:text-left flex-1 h-full justify-center">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-2">
              <h1 className="font-serif text-3xl md:text-4xl text-im-navy">{data.fullName}</h1>
              <Badge variant={data.isActive ? 'green' : 'slate'} className="w-max mx-auto md:mx-0">
                {data.isActive ? 'Paciente Ativo' : 'Inativo'}
              </Badge>
            </div>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-im-slate font-medium mt-1">
              {data.phone && <span>{data.phone}</span>}
              {data.email && <span>{data.email}</span>}
              {data.cpf && <span>CPF: {data.cpf}</span>}
              {data.birthDate && <span>Nasc: {new Date(data.birthDate).toLocaleDateString('pt-BR')}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-black/10 flex overflow-x-auto scrollbar-hide">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 font-bold text-sm tracking-wide transition-colors relative whitespace-nowrap ${
              activeTab === tab.id ? 'text-im-teal' : 'text-im-slate hover:text-im-navy'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-im-teal rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="pt-2">
        {activeTab === 'dados' && (
          <PatientForm initialData={data} patientId={id} />
        )}
        
        {activeTab !== 'dados' && (
          <div className="bg-white rounded-2xl p-12 text-center border border-black/5 shadow-sm">
            <div className="w-16 h-16 bg-im-mist rounded-full flex items-center justify-center mx-auto mb-4 text-im-slate">
               <tab.icon size={32} />
            </div>
            <h3 className="font-serif text-2xl text-im-navy mb-2">Módulo em desenvolvimento</h3>
            <p className="text-im-slate text-sm font-medium">A visualização detalhada desta aba será liberada nas próximas atualizações.</p>
          </div>
        )}
      </div>

    </div>
  )
}
