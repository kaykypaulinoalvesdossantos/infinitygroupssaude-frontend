'use client'

import * as React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { PdfViewer } from '@/components/shared/pdf-viewer'
import { Button } from '@/components/atoms/action/button'
import { ArrowLeft, FileText } from 'lucide-react'

export default function ClinicExamLaudoPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  // Mock URL para demonstração. Em produção carregar da API usando o `id`.
  const pdfUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto py-4 h-[calc(100vh-120px)] animate-[fadeIn_0.3s]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/5 pb-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="secondary" 
            size="icon" 
            onClick={() => router.back()}
            className="rounded-full w-9 h-9"
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="font-serif text-2xl font-bold text-im-navy flex items-center gap-2">
              <FileText size={22} className="text-im-teal" />
              Laudo de Exame
            </h1>
            <p className="text-xs text-im-slate mt-0.5 font-medium">
              ID do Exame: <span className="font-mono bg-im-mist px-1.5 py-0.5 rounded text-im-navy">{id}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Viewer Container */}
      <div className="flex-1 overflow-hidden">
        <PdfViewer 
          url={pdfUrl} 
          filename={`laudo-${id}.pdf`} 
          className="h-full"
        />
      </div>
    </div>
  )
}
