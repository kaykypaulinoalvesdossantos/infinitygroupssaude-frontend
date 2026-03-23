'use client'

import * as React from 'react'
import { Badge } from '@/components/atoms/data-display/badge'
import { Button } from '@/components/atoms/action/button'
import { SearchField } from '@/components/molecules/form/search-field'
import { CheckCircle2, FileText, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const MOCK_ENTRIES = [
  { id: '1', description: 'Consulta Clínico Geral - João Alves', date: '2026-03-23', amount: 350.00, status: 'PAID', type: 'INCOME' },
  { id: '2', description: 'Exame Analítico (Painel Base)', date: '2026-03-24', amount: 800.00, status: 'PENDING', type: 'INCOME' },
  { id: '3', description: 'Repasse Automático - Dr. Carlos (Ref. Fev)', date: '2026-03-05', amount: 4500.00, status: 'PAID', type: 'EXPENSE' },
  { id: '4', description: 'Manutenção Servidor NAS PACS', date: '2026-02-10', amount: 1200.00, status: 'OVERDUE', type: 'EXPENSE' },
]

export function FinancialEntryList() {
  const [filter, setFilter] = React.useState('ALL')

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'PENDING': return <Badge variant="gold">Pendente</Badge>
      case 'PAID': return <Badge variant="green">Quitado</Badge>
      case 'OVERDUE': return <Badge variant="red">Atrasado</Badge>
      case 'REFUNDED': return <Badge variant="slate">Estornado</Badge>
      default: return <Badge variant="slate">{status}</Badge>
    }
  }

  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="flex flex-col gap-6">
      
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-white p-4 sm:p-5 rounded-2xl border border-black/5 shadow-sm">
        <div className="w-full lg:w-[400px]">
          <SearchField placeholder="Buscar lançamento ou paciente..." />
        </div>
        
        <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto scrollbar-hide pb-1 lg:pb-0">
          {['ALL', 'INCOME', 'EXPENSE', 'PAID', 'PENDING'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 text-[11px] uppercase tracking-widest font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${filter === f ? 'bg-im-navy text-white shadow-sm' : 'bg-im-mist text-im-navy hover:bg-black/5'}`}
            >
              {f === 'ALL' ? 'Geral' : f === 'INCOME' ? 'Receitas' : f === 'EXPENSE' ? 'Despesas' : f === 'PAID' ? 'Quitados' : 'Pendentes'}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-black/5 rounded-[24px] shadow-sm overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-im-mist/80 border-b-[2px] border-black/5">
              <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-im-slate">Descrição / Origem</th>
              <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-im-slate">Vencimento</th>
              <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-im-slate text-right">Valor Líquido</th>
              <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-im-slate w-32">Situação</th>
              <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-im-slate text-right w-40">Controle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {MOCK_ENTRIES.map(entry => (
              <tr key={entry.id} className="hover:bg-im-teal/5 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${entry.type === 'INCOME' ? 'bg-im-success/10 text-im-success border border-im-success/10' : 'bg-im-danger/10 text-im-danger border border-im-danger/10'}`}>
                        {entry.type === 'INCOME' ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                     </div>
                     <div>
                        <p className="font-bold text-[15px] text-[#11243E]">{entry.description}</p>
                        <p className="text-[11px] uppercase tracking-widest font-bold text-im-slate mt-0.5">{entry.type === 'INCOME' ? 'Receita Operacional' : 'Saída Administrativa'}</p>
                     </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm font-bold text-im-navy font-mono bg-im-mist px-2.5 py-1 rounded-md shadow-inner border border-black/5">
                    {new Date(entry.date).toLocaleDateString('pt-BR')}
                  </span>
                </td>
                <td className={`px-6 py-5 text-right font-serif text-[19px] font-bold tracking-tight ${entry.type === 'INCOME' ? 'text-im-success' : 'text-im-danger'}`}>
                  {entry.type === 'INCOME' ? '+' : '-'} {formatCurrency(entry.amount)}
                </td>
                <td className="px-6 py-5">
                  {getStatusBadge(entry.status)}
                </td>
                <td className="px-6 py-5 text-right">
                  {entry.status === 'PENDING' || entry.status === 'OVERDUE' ? (
                     <Button size="sm" onClick={() => alert('Abrir modal de Confirmação de Pagamento Via Pix/Cartão/Boleto')} className="w-full justify-center shadow-sm font-bold text-xs" variant="primary">
                        <CheckCircle2 size={16} className="mr-1.5" /> Baixar Recebimento
                     </Button>
                  ) : (
                     <Button variant="ghost" size="sm" className="w-full justify-center text-im-slate hover:text-im-navy hover:bg-black/5 text-xs font-bold">
                        <FileText size={16} className="mr-1.5" /> Gerar Recibo
                     </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
