'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { FileBadge, FileText, ClipboardList, PenTool, Share2, Download, File } from 'lucide-react'
import { PageHeader }
import { PdfViewer } from '@/components/shared/pdf-viewer' from '@/components/shared/page-header'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { patientAuthApi } from '@/lib/api/patient-auth.api'
import { format } from 'date-fns'

export default function DocumentsPage() {
  const [filter, setFilter] = useState<'Todos' | 'Atestados' | 'Declarações' | 'Laudos' | 'Receitas'>('Todos')
  const [viewingPdf, setViewingPdf] = useState<{ url: string; name: string } | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['portal-documents', { page: 1, pageSize: 20 }],
    queryFn: () => portalApi.getPortalDocuments({ page: 1, pageSize: 20 }),
  })

  const mockDocs = data?.items || [
    { id: '1', type: 'CERTIFICATE', title: 'Atestado Médico (2 dias)', date: '2023-11-01', professionalName: 'Dr. Augusto Cury' },
    { id: '2', type: 'DECLARATION', title: 'Declaração de Comparecimento', date: '2023-10-15', professionalName: 'Dra. Ana' },
    { id: '3', type: 'EXAM_RESULT', title: 'Laudo de Ultrassom', date: '2023-09-21', professionalName: 'Dr. Carlos' },
    { id: '4', type: 'PRESCRIPTION', title: 'Receita C Antibiótico', date: '2023-09-10', professionalName: 'Dra. Maria' },
  ]

  const getDocVisuals = (type: string) => {
    switch (type) {
      case 'CERTIFICATE': return { icon: FileBadge, color: 'text-im-teal', bg: 'bg-im-teal/10' }
      case 'DECLARATION': return { icon: ClipboardList, color: 'text-im-info', bg: 'bg-im-info/10' }
      case 'EXAM_RESULT': return { icon: FileText, color: 'text-im-navy', bg: 'bg-im-navy/10' }
      case 'PRESCRIPTION': return { icon: PenTool, color: 'text-im-gold', bg: 'bg-im-gold/10' }
      default: return { icon: File, color: 'text-im-slate', bg: 'bg-im-mist' }
    }
  }

  const handleDownload = async (id: string) => {
    alert('Simulando Download')
    // const url = await portalApi.downloadDocument(id)
    // window.open(url)
  }

  const handleShare = async (doc: any) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: doc.title,
          text: `Documento de Saúde - ${doc.title}`,
          url: 'https://app.infinitysaude.com/d/xyz' // Puxaria da API
        })
      } catch (err) {}
    } else {
      navigator.clipboard.writeText('https://app.infinitysaude.com/d/xyz')
      alert('Link copiado para a área de transferência!')
    }
  }

  const filtersMap: Record<string, string[]> = {
    'Todos': [],
    'Atestados': ['CERTIFICATE'],
    'Declarações': ['DECLARATION'],
    'Laudos': ['EXAM_RESULT'],
    'Receitas': ['PRESCRIPTION']
  }

  const filteredDocs = mockDocs.filter((doc: any) => 
    filter === 'Todos' ? true : filtersMap[filter].includes(doc.type)
  )

  return (
    <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto py-4 animate-[fadeIn_0.3s]">
      <PageHeader title="Meus Documentos" subtitle="Atestados, declarações e relatórios emitidos clinicamente para você." />

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Todos', 'Atestados', 'Declarações', 'Laudos', 'Receitas'].map((f) => (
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
      ) : filteredDocs.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[32px] border border-black/5 text-center">
          <p className="font-bold text-im-navy text-lg">Nenhum documento</p>
          <p className="text-sm font-medium text-im-slate">Você não possui documentos desta categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc: any) => {
            const Visuals = getDocVisuals(doc.type)
            return (
              <div key={doc.id} className="bg-white rounded-[24px] p-6 border-2 border-black/5 flex flex-col hover:border-im-teal/30 transition-colors shadow-sm gap-4 group">
                <div className="flex items-start justify-between">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${Visuals.bg} ${Visuals.color}`}>
                     <Visuals.icon size={28} />
                   </div>
                   <button onClick={() => handleShare(doc)} className="w-10 h-10 rounded-full flex items-center justify-center text-im-slate bg-transparent hover:bg-black/5 opacity-50 group-hover:opacity-100 transition-all" aria-label="Compartilhar">
                      <Share2 size={18} />
                   </button>
                </div>
                
                <div className="flex flex-col mt-2">
                   <h3 className="font-bold text-im-navy text-lg line-clamp-1">{doc.title}</h3>
                   <span className="text-sm font-medium text-im-slate">{doc.professionalName}</span>
                   <span className="text-xs font-bold text-im-slate/50 mt-1 uppercase tracking-widest">{format(new Date(doc.date), 'dd/MM/yyyy')}</span>
                </div>

                <div className="mt-2 pt-4 border-t border-black/5">
                   <button onClick={() => setViewingPdf({ url: 'https://pdfkit.org/docs/guide.pdf', name: doc.title })} className="text-[13px] font-extrabold text-im-teal flex items-center gap-2 hover:underline w-full justify-center bg-im-teal/5 py-2.5 rounded-xl">
                      <Download size={16} /> Baixar PDF Autenticado
                   </button>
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
