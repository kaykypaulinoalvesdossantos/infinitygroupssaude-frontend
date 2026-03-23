'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { Skeleton } from '@/components/atoms/feedback/skeleton'
import { toast } from '@/components/providers/toast-provider'
import { FileText, Download, FileCheck, FileArchive, ScrollText, Files } from 'lucide-react'

type DocType = 'all' | 'ATESTADO' | 'DECLARACAO' | 'LAUDO' | 'OUTRO'

const DOC_ICONS: Record<string, React.ElementType> = {
  ATESTADO:  FileCheck,
  DECLARACAO: ScrollText,
  LAUDO:     FileText,
  OUTRO:     FileArchive,
}
const DOC_LABELS: Record<string, string> = {
  all:       'Todos',
  ATESTADO:  'Atestados',
  DECLARACAO:'Declarações',
  LAUDO:     'Laudos',
  OUTRO:     'Outros',
}

async function downloadDoc(doc: any) {
  try {
    const result = await portalApi.downloadDocument(doc.id)
    const { Share } = await import('@capacitor/share').catch(() => ({ Share: null }))
    const url = result?.signedUrl ?? result

    if (Share) {
      await Share.share({ title: doc.title ?? 'Documento', url })
    } else {
      window.open(url, '_blank')
    }
  } catch {
    toast.error('Não foi possível abrir o documento')
  }
}

function DocCard({ doc }: { doc: any }) {
  const Icon = DOC_ICONS[doc.type] ?? FileText
  const date = doc.issuedAt
    ? new Date(doc.issuedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    : '—'

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-4 flex items-center gap-4 shadow-sm">
      <div className="w-10 h-10 rounded-xl bg-im-teal/10 flex items-center justify-center shrink-0">
        <Icon size={18} className="text-im-teal" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold text-im-navy text-sm truncate">{doc.title ?? 'Documento'}</p>
        <p className="text-xs text-im-slate mt-0.5">{DOC_LABELS[doc.type] ?? 'Documento'} · {date}</p>
      </div>

      <button
        onClick={() => downloadDoc(doc)}
        className="w-9 h-9 rounded-xl bg-im-mist text-im-slate hover:bg-im-teal/10 hover:text-im-teal flex items-center justify-center active:scale-95 transition-all"
        aria-label="Baixar documento"
      >
        <Download size={16} />
      </button>
    </div>
  )
}

export default function MobilePatientDocumentosPage() {
  const [filter, setFilter] = React.useState<DocType>('all')

  const { data: docs, isLoading } = useQuery({
    queryKey: ['portal', 'documents-mobile'],
    queryFn: () => portalApi.getPortalDocuments(),
  })

  const list: any[] = Array.isArray(docs) ? docs : []
  const filtered = filter === 'all' ? list : list.filter(d => d.type === filter)

  return (
    <div className="flex flex-col h-full">

      {/* Filter tabs */}
      <div className="flex gap-2 px-4 pt-4 pb-2 overflow-x-auto shrink-0 no-scrollbar">
        {(['all', 'ATESTADO', 'DECLARACAO', 'LAUDO', 'OUTRO'] as DocType[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
              filter === f
                ? 'bg-im-teal text-white border-im-teal shadow-sm'
                : 'bg-white text-im-slate border-black/10'
            }`}
          >
            {DOC_LABELS[f]}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 pb-28 flex flex-col gap-3">
        {isLoading
          ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-16 rounded-2xl" />)
          : filtered.length === 0
            ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                <div className="w-14 h-14 rounded-2xl bg-im-mist flex items-center justify-center">
                  <Files size={26} className="text-im-slate/40" />
                </div>
                <p className="font-serif text-lg text-im-navy">Nenhum documento</p>
                <p className="text-sm text-im-slate">
                  {filter !== 'all' ? `Nenhum ${DOC_LABELS[filter].toLowerCase()} encontrado.` : 'Seus documentos aparecerão aqui.'}
                </p>
              </div>
            )
            : filtered.map(doc => <DocCard key={doc.id} doc={doc} />)
        }
      </div>
    </div>
  )
}
