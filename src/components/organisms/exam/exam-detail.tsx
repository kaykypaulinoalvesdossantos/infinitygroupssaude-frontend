'use client'

import * as React from 'react'
import { Textarea } from '@/components/atoms/form/textarea'
import { Button } from '@/components/atoms/action/button'
import { FileSignature, Share, Download } from 'lucide-react'

export function ExamDetail({ examId }: { examId: string }) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)] animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      
      {/* PDF Viewer Embutido */}
      <div className="flex-1 bg-[#525659] rounded-[32px] border border-black/5 shadow-inner overflow-hidden flex flex-col relative h-[500px] lg:h-auto">
        <div className="absolute inset-0 flex items-center justify-center text-white/50 flex-col gap-4">
           <FileSignature size={64} className="opacity-40" />
           <div className="text-center">
             <p className="font-medium text-lg text-white">Visualizador PACS / PDF Isolado</p>
             <span className="text-sm">iframe de laudo gerado: exame-{examId}-result.pdf</span>
           </div>
           <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white mt-4 border border-white/20">
             <Download size={16} className="mr-2" /> Fazer Download do Anexo
           </Button>
        </div>
      </div>

      {/* Laudo Editor Area */}
      <div className="w-full lg:w-[420px] flex flex-col gap-0 bg-white rounded-[32px] border border-black/5 shadow-sm overflow-hidden flex-shrink-0">
        <div className="p-6 md:p-8 border-b border-black/5 bg-im-mist/50 shrink-0">
          <h3 className="font-serif text-2xl text-im-navy leading-none mb-1.5">Laudo Evolutivo</h3>
          <p className="text-xs text-im-slate font-medium leading-relaxed">Escreva suas considerações clínicas baseadas nos resultados antes de assinar.</p>
        </div>
        
        <div className="flex-1 flex flex-col items-stretch h-full relative">
          <Textarea 
            placeholder="Descreva o laudo detalhado, resultados alterados, considerações..."
            className="flex-1 h-full w-full absolute inset-0 resize-none border-none focus-visible:ring-0 px-6 py-6 custom-scrollbar text-base"
          />
        </div>

        <div className="p-6 border-t border-black/5 bg-white flex flex-col gap-3 shrink-0 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
          <Button className="w-full" size="lg">
            <FileSignature size={18} className="mr-2" /> Assinar Laudo Digitalmente
          </Button>
          <Button variant="secondary" className="w-full bg-im-mist hover:bg-black/5 text-im-navy border-transparent hover:border-black/5">
            <Share size={18} className="mr-2 opacity-70" /> Liberar via WhatsApp / Portal
          </Button>
        </div>
      </div>

    </div>
  )
}
