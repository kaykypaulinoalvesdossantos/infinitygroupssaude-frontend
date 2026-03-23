'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { Skeleton } from '@/components/atoms/feedback/skeleton'
import { toast } from '@/components/providers/toast-provider'
import { Pill, ChevronDown, ChevronUp, Share2 } from 'lucide-react'

const TYPE_LABELS: Record<string, string> = {
  SIMPLE:        'Simples',
  SPECIAL:       'Especial',
  ANTIMICROBIAL: 'Antimicrobiano',
  DIET:          'Dieta',
  EXERCISE:      'Exercício',
}
const TYPE_COLORS: Record<string, string> = {
  SIMPLE:        'bg-blue-50 text-blue-600 border-blue-100',
  SPECIAL:       'bg-purple-50 text-purple-600 border-purple-100',
  ANTIMICROBIAL: 'bg-orange-50 text-orange-600 border-orange-100',
  DIET:          'bg-green-50 text-green-600 border-green-100',
  EXERCISE:      'bg-cyan-50 text-cyan-600 border-cyan-100',
}

function isActive(rx: any): boolean {
  if (!rx.validUntil) return true
  return new Date(rx.validUntil) >= new Date()
}

function PrescricaoCard({ rx }: { rx: any }) {
  const [expanded, setExpanded] = React.useState(false)
  const active = isActive(rx)
  const typeColor = TYPE_COLORS[rx.type] ?? 'bg-im-mist text-im-slate border-black/10'

  async function handleShare() {
    try {
      const { Share } = await import('@capacitor/share').catch(() => ({ Share: null }))
      if (Share) {
        await Share.share({ title: `Receita — ${TYPE_LABELS[rx.type] ?? rx.type}`, text: rx.items?.map((i: any) => `${i.medication} ${i.dosage} — ${i.frequency}`).join('\n') })
      }
    } catch {
      toast.error('Compartilhamento não disponível')
    }
  }

  return (
    <div className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${active ? 'border-emerald-100' : 'border-black/5 opacity-70'}`}>

      {/* Header */}
      <button
        onClick={() => setExpanded(v => !v)}
        className="w-full p-4 flex items-center gap-3 text-left"
      >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-emerald-50' : 'bg-im-mist'}`}>
          <Pill size={18} className={active ? 'text-emerald-500' : 'text-im-slate/50'} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${typeColor}`}>
              {TYPE_LABELS[rx.type] ?? rx.type}
            </span>
            {active ? (
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Ativa</span>
            ) : (
              <span className="text-[10px] font-bold text-im-slate/50 bg-im-mist border border-black/5 px-2 py-0.5 rounded-full">Expirada</span>
            )}
          </div>
          <p className="text-xs text-im-slate mt-1">
            {rx.signedAt ? new Date(rx.signedAt).toLocaleDateString('pt-BR') : '—'} · {rx.professional?.name ?? 'Profissional'}
          </p>
        </div>

        <div className="text-im-slate/50 shrink-0">
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {/* Expanded items */}
      {expanded && (
        <div className="border-t border-black/5 px-4 pb-4">
          <div className="flex flex-col gap-2 mt-3">
            {(rx.items ?? []).map((item: any, i: number) => (
              <div key={i} className="bg-im-mist rounded-xl p-3 flex flex-col gap-0.5">
                <p className="text-sm font-bold text-im-navy">{item.medication}</p>
                <p className="text-xs text-im-slate">{item.dosage} · {item.frequency}</p>
                {item.duration && <p className="text-xs text-im-slate/70">Duração: {item.duration}</p>}
                {item.instructions && <p className="text-xs text-im-teal mt-0.5 italic">{item.instructions}</p>}
              </div>
            ))}
          </div>

          {rx.signedAt && (
            <button
              onClick={handleShare}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-black/10 text-sm font-semibold text-im-slate hover:bg-im-mist active:bg-im-mist/70 transition-colors"
            >
              <Share2 size={15} /> Compartilhar receita
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function MobilePatientPrescricoesPage() {
  const { data: prescriptions, isLoading } = useQuery({
    queryKey: ['portal', 'prescriptions-mobile'],
    queryFn: () => portalApi.getPortalPrescriptions(),
  })

  const list: any[] = Array.isArray(prescriptions) ? prescriptions : []
  const ativas   = list.filter(isActive)
  const historico = list.filter(rx => !isActive(rx))

  function Section({ title, items }: { title: string; items: any[] }) {
    if (items.length === 0) return null
    return (
      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-bold uppercase tracking-widest text-im-slate/60 px-1">{title}</p>
        {items.map(rx => <PrescricaoCard key={rx.id} rx={rx} />)}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 pb-28">
      <h2 className="font-serif text-xl text-im-navy">Minhas Receitas</h2>

      {isLoading ? (
        [...Array(3)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)
      ) : list.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-im-mist flex items-center justify-center">
            <Pill size={26} className="text-im-slate/40" />
          </div>
          <p className="font-serif text-lg text-im-navy">Nenhuma receita</p>
          <p className="text-sm text-im-slate">Suas receitas médicas aparecerão aqui.</p>
        </div>
      ) : (
        <>
          <Section title="✅ Ativas" items={ativas} />
          <Section title="Histórico" items={historico} />
        </>
      )}
    </div>
  )
}
