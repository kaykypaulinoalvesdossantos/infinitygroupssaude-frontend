'use client'

import * as React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, History } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { medicalRecordApi } from '@/lib/api/medical-record.api'
import { RecordForm } from '@/components/organisms/medical-record/record-form'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Button } from '@/components/atoms/action/button'

export default function EditMedicalRecordPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const { data, isLoading } = useQuery({
    queryKey: ['medical-record', id],
    queryFn: () => medicalRecordApi.getRecord(id),
  })

  // Controla exibição da aba lateral de versões
  const [showVersions, setShowVersions] = React.useState(false)

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] gap-4">
        <Spinner size="lg" color="teal" />
        <p className="text-im-slate font-medium text-sm">Carregando evolução clínica...</p>
      </div>
    )
  }

  if (!data) return <p className="text-center text-im-slate mt-10">Prontuário não encontrado</p>

  const isSigned = !!data.signedAt

  return (
    <div className="animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both] flex flex-col gap-4 relative">
      <div className="flex items-center justify-between bg-white px-4 md:px-6 py-3 rounded-2xl border border-black/5 shadow-sm">
        <button 
          onClick={() => router.back()}
          className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-im-slate hover:text-im-teal transition-colors w-max"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Voltar ao Histórico
        </button>

        {isSigned && (
          <Button variant="secondary" size="xs" onClick={() => setShowVersions(true)}>
             <History size={14} className="mr-2" /> Versões
          </Button>
        )}
      </div>

      <RecordForm 
         patientId={data.patientId} 
         appointmentId={data.appointmentId} 
         initialData={data} 
         recordId={id} 
         isReadOnly={isSigned} 
      />

      {/* Simulated Versions Drawer */}
      {showVersions && (
         <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-im-navy/20 backdrop-blur-sm" onClick={() => setShowVersions(false)} />
            <div className="relative w-full max-w-sm bg-white h-full shadow-2xl animate-[slideInRight_0.3s_ease-out] p-6 flex flex-col border-l border-black/10">
               <h3 className="font-serif text-2xl text-im-navy mb-8">Evolução do Histórico</h3>
               
               <div className="flex flex-col gap-8 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-black/10">
                  <div className="relative pl-8">
                     <div className="absolute left-0.5 top-1.5 w-3.5 h-3.5 rounded-full bg-im-success border-[3px] border-white shadow-sm z-10" />
                     <p className="text-sm font-bold text-im-navy tracking-tight">Assinado Eletronicamente</p>
                     <span className="text-xs text-im-slate font-medium">15/03/2026 às 14:30 por Dr. Usuário</span>
                  </div>
                  <div className="relative pl-8">
                     <div className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-im-slate border-2 border-white shadow-sm z-10" />
                     <p className="text-sm font-bold text-im-navy/70 tracking-tight">Salvo Automaticamente</p>
                     <span className="text-xs text-im-slate font-medium">15/03/2026 às 14:15</span>
                  </div>
               </div>
               
               <div className="mt-auto border-t border-black/5 pt-4">
                 <Button className="w-full" onClick={() => setShowVersions(false)}>
                   Fechar Histórico
                 </Button>
               </div>
            </div>
         </div>
      )}
    </div>
  )
}
