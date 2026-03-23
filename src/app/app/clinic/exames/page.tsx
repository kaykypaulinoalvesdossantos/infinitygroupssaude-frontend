'use client'

import * as React from 'react'
import { Plus } from 'lucide-react'
import { ExamList } from '@/components/organisms/exam/exam-list'

export default function ExamsPage() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-im-navy mb-2 md:mb-3">Exames e Laudos</h1>
          <p className="text-im-slate text-sm font-medium">Solicite novos exames à recepção, emita laudos baseados no visualizador e libere acesso no portal.</p>
        </div>
        
        <button 
          className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-im-teal text-white text-sm font-bold shadow-[0_4px_12px_rgba(10,123,108,0.2)] hover:shadow-[0_6px_16px_rgba(10,123,108,0.3)] hover:bg-[#085E53] hover:-translate-y-[1px] transition-all w-full sm:w-auto"
        >
          <Plus size={18} className="mr-2" />
          Solicitar exame
        </button>
      </div>

      <ExamList />
    </div>
  )
}
