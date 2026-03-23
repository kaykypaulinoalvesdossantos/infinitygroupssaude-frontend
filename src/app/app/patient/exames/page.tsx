'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { TestTube, Download, Eye, FileText } from 'lucide-react'
import { Badge } from '@/components/atoms/data-display/badge'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { PageHeader } from '@/components/shared/page-header'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { PdfViewer } from '@/components/shared/pdf-viewer'

export default function ExamsPage() {
  const [filter, setFilter] = useState<'Todos' | 'Disponíveis' | 'Solicitados' | 'Em análise'>('Todos')
  const [viewingPdf, setViewingPdf] = useState<{ url: string; name: string } | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['portal-exams', { page: 1, pageSize: 20 }],
    queryFn: () => portalApi.getPortalExams({ page: 1, pageSize: 20 }),
  })

  // Mock data se nao tiver internet ou API incompleta
  const exams = data?.items || [
    { id: '1', name: 'Hemograma Completo', date: '2023-10-01', professionalName: 'Dr. João Silva', clinicName: 'Infinity Med', status: 'COMPLETED', isVisibleToPatient: true },
    { id: '2', name: 'Ultrassom Abdominal', date: '2023-10-15', professionalName: 'Dra. Maria Souza', clinicName: 'Infinity Med', status: 'IN_ANALYSIS', isVisibleToPatient: false },
    { id: '3', name: 'Ecocardiograma', date: '2023-10-20', professionalName: 'Dr. Pedro Santos', clinicName: 'CardioCenter', status: 'REQUESTED', isVisibleToPatient: false },
    { id: '4', name: 'Raio-X Torax', date: '2023-09-05', professionalName: 'Dr. Lucas Alves', clinicName: 'Infinity Med', status: 'COMPLETED', isVisibleToPatient: false },
  ]

  const filteredExams = exams.filter((exam: any) => {
    if (filter === 'Todos') return true
    if (filter === 'Disponíveis') return exam.status === 'COMPLETED' && exam.isVisibleToPatient
    if (filter === 'Solicitados') return exam.status === 'REQUESTED'
    if (filter === 'Em análise') return exam.status === 'IN_ANALYSIS' || exam.status === 'COLLECTED'
    return true
  })

  const getStatusInfo = (status: string, visible: boolean) => {
    if (status === 'COMPLETED' && visible) return { label: 'Disponível', variant: 'success' }
    if (status === 'COMPLETED' && !visible) return { label: 'Aguardando liberação', variant: 'neutral' }
    if (status === 'IN_ANALYSIS') return { label: 'Em análise', variant: 'info' }
    if (status === 'COLLECTED') return { label: 'Coletado', variant: 'gold' }
    return { label: 'Solicitado', variant: 'neutral' }
  }

  const handleDownload = async (id: string) => {
    // try { const url = await portalApi.downloadDocument(id); window.open(url, '_blank') } catch(e){}
    alert('Simulando download / abertura de resultado')
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto py-4 animate-[fadeIn_0.3s]">
      <PageHeader 
        title="Meus Exames" 
        subtitle="Acompanhe o status e baixe resultados de exames solicitados na clínica." 
      />

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Todos', 'Disponíveis', 'Solicitados', 'Em análise'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${
              filter === f ? 'bg-im-teal text-white shadow-md' : 'bg-white border text-im-slate hover:bg-im-mist border-black/10'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center p-12"><Spinner color="teal" /></div>
      ) : filteredExams.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[32px] border border-black/5 text-center">
          <div className="w-16 h-16 bg-im-mist text-im-slate rounded-full flex items-center justify-center mb-4">
             <FileText size={32} />
          </div>
          <p className="font-bold text-im-navy text-lg">Nenhum exame encontrado</p>
          <p className="text-sm font-medium text-im-slate mt-1">Seus exames aparecerão aqui.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExams.map((exam: any) => {
            const status = getStatusInfo(exam.status, exam.isVisibleToPatient)
            return (
              <div key={exam.id} className="bg-white rounded-3xl p-6 border-2 border-black/5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${exam.isVisibleToPatient ? 'bg-im-teal/10 text-im-teal' : 'bg-im-mist text-im-slate/50'}`}>
                    <TestTube size={24} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <h3 className="font-bold text-im-navy text-lg leading-tight mb-1">{exam.name}</h3>
                    <div className="flex flex-col gap-0.5 text-[13px] font-medium text-im-slate">
                       <span>{exam.professionalName} • {exam.clinicName}</span>
                       <span>Solicitado em {format(new Date(exam.date), "dd 'de' MMMM, yyyy", { locale: ptBR })}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/5 mt-auto">
                   <Badge variant={status.variant as any}>{status.label}</Badge>
                   {status.label === 'Disponível' && (
                     <div className="flex gap-2">
                       <button onClick={() => setViewingPdf({ url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', name: exam.name })} className="w-10 h-10 rounded-full text-im-slate bg-im-mist hover:text-im-teal hover:bg-im-teal/10 flex items-center justify-center transition-colors tooltip" aria-label="Visualizar">
                         <Eye size={18} />
                       </button>
                       <button onClick={() => handleDownload(exam.id)} className="w-10 h-10 rounded-full text-im-slate bg-im-mist hover:text-im-teal hover:bg-im-teal/10 flex items-center justify-center transition-colors" aria-label="Baixar">
                         <Download size={18} />
                       </button>
                     </div>
                   )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    
      {/* PDF Viewer Modal */}
      {viewingPdf && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setViewingPdf(null)}>
          <div className="bg-white w-full max-w-4xl h-[85dvh] rounded-3xl flex flex-col shadow-2xl overflow-hidden relative" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setViewingPdf(null)} 
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-im-navy hover:bg-im-mist transition-colors border border-black/5"
              aria-label="Fechar"
            >
              ✕
            </button>
            <div className="flex-1 overflow-hidden">
               <PdfViewer url={viewingPdf.url} filename={viewingPdf.name} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
