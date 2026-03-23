'use client'

import * as React from 'react'
import { SearchField } from '@/components/molecules/form/search-field'
import { Badge } from '@/components/atoms/data-display/badge'
import { Button } from '@/components/atoms/action/button'
import { FileText, Eye, CheckCircle2 } from 'lucide-react'

// Mock data for presentation
const MOCK_EXAMS = [
  { id: '1', name: 'Hemograma Completo', patient: 'Maria Clara Souza', date: '2026-03-15', status: 'RESULTADO' },
  { id: '2', name: 'Ressonância Magnética', patient: 'João Pedro Alves', date: '2026-03-14', status: 'PENDENTE' },
  { id: '3', name: 'Ecocardiograma', patient: 'Ana Beatriz', date: '2026-03-10', status: 'LIBERADO' },
]

export function ExamList() {
  const [filter, setFilter] = React.useState('TODOS')
  const [search, setSearch] = React.useState('')

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'PENDENTE': return <Badge variant="gold">Pendente</Badge>
      case 'RESULTADO': return <Badge variant="teal">Resultado Pronto</Badge>
      case 'LIBERADO': return <Badge variant="green">Liberado paciente</Badge>
      default: return <Badge variant="slate">{status}</Badge>
    }
  }

  return (
    <div className="flex flex-col gap-6">
      
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="w-full sm:w-96">
          <SearchField 
            placeholder="Buscar por paciente ou exame..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            onClear={() => setSearch('')}
          />
        </div>
        
        <div className="flex overflow-x-auto scrollbar-hide bg-white rounded-xl border border-black/5 p-1.5 shadow-sm shrink-0">
          {['TODOS', 'PENDENTE', 'RESULTADO', 'LIBERADO'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${filter === f ? 'bg-im-teal/10 text-im-teal' : 'text-im-slate hover:bg-im-mist'}`}
            >
              {f.charAt(0) + f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-black/5 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
        <div className="flex flex-col divide-y divide-black/5 flex-1">
          {MOCK_EXAMS.map(exam => (
            <div key={exam.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 hover:bg-im-mist transition-all group gap-4 sm:gap-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-im-mist text-im-teal flex items-center justify-center shrink-0 shadow-sm border border-im-teal/10">
                  <FileText size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-im-navy text-[15px] group-hover:text-im-teal transition-colors">{exam.name}</span>
                  <span className="text-xs text-im-slate font-medium">{exam.patient} • Solicitado em {new Date(exam.date).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                {getStatusBadge(exam.status)}
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" title="Visualizar Detalhes" className="shrink-0">
                    <Eye size={18} className="text-im-slate group-hover:text-im-navy" />
                  </Button>
                  {exam.status === 'RESULTADO' && (
                    <Button variant="secondary" size="sm" className="hidden sm:flex shrink-0">
                      Liberar p/ Paciente
                    </Button>
                  )}
                  {exam.status === 'LIBERADO' && (
                    <span className="text-im-success flex items-center gap-1 text-xs font-bold mr-2">
                      <CheckCircle2 size={14} /> Liberado
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
