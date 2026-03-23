'use client'

import * as React from 'react'
import { useQuery } from '@tanstack/react-query'
import { portalApi } from '@/lib/api/portal.api'
import { Badge } from '@/components/atoms/data-display/badge'
import { Skeleton } from '@/components/atoms/feedback/skeleton'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { toast } from '@/components/providers/toast-provider'
import { FlaskConical, Download, Share2, CheckCircle2, Clock } from 'lucide-react'

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  PENDING:   { label: 'Aguardando',   color: 'bg-amber-50 text-amber-600 border-amber-100',  icon: Clock },
  RESULT:    { label: 'Resultado',    color: 'bg-blue-50 text-blue-600 border-blue-100',       icon: FlaskConical },
  RELEASED:  { label: 'Disponível',   color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle2 },
}

async function downloadNative(exam: any) {
  try {
    const { signedUrl, name } = await portalApi.downloadDocument(exam.id)
    const { Filesystem, Directory, Encoding } = await import('@capacitor/filesystem').catch(() => ({
      Filesystem: null, Directory: null, Encoding: null,
    }))

    if (Filesystem && Directory) {
      // Fetch binary
      const resp = await fetch(signedUrl)
      const blob = await resp.blob()
      const base64 = await new Promise<string>(res => {
        const fr = new FileReader()
        fr.onload = () => res((fr.result as string).split(',')[1])
        fr.readAsDataURL(blob)
      })

      await Filesystem.writeFile({
        path: `InfinitySaude/${name ?? exam.name ?? 'exame'}.pdf`,
        data: base64,
        directory: Directory.Documents,
        recursive: true,
      })
      toast.success('Salvo em Documentos/InfinitySaude/')
    } else {
      // Browser fallback
      window.open(signedUrl, '_blank')
    }
  } catch {
    toast.error('Não foi possível baixar o exame')
  }
}

async function shareExam(exam: any) {
  try {
    const { signedUrl } = await portalApi.downloadDocument(exam.id)
    const { Share } = await import('@capacitor/share').catch(() => ({ Share: null }))
    if (Share) {
      await Share.share({ title: exam.name ?? 'Exame', url: signedUrl })
    } else {
      await navigator.share?.({ title: exam.name, url: signedUrl })
    }
  } catch {
    toast.error('Compartilhamento não disponível')
  }
}

function ExamCard({ exam }: { exam: any }) {
  const status = STATUS_CONFIG[exam.status] ?? STATUS_CONFIG.PENDING
  const isReleased = exam.status === 'RELEASED'

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-4 shadow-sm flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isReleased ? 'bg-emerald-50' : 'bg-im-mist'}`}>
        <status.icon size={18} className={isReleased ? 'text-emerald-500' : 'text-im-slate'} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold text-im-navy text-sm truncate">{exam.name ?? 'Exame'}</p>
        <p className="text-xs text-im-slate mt-0.5">
          {exam.requestedAt ? new Date(exam.requestedAt).toLocaleDateString('pt-BR') : '—'}
        </p>
        <span className={`inline-flex items-center gap-1 mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full border ${status.color}`}>
          {status.label}
        </span>
      </div>

      {isReleased && (
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={() => downloadNative(exam)}
            className="w-9 h-9 rounded-xl bg-im-teal/10 text-im-teal flex items-center justify-center active:scale-95 transition-transform"
            aria-label="Baixar"
          >
            <Download size={16} />
          </button>
          <button
            onClick={() => shareExam(exam)}
            className="w-9 h-9 rounded-xl bg-im-mist text-im-slate flex items-center justify-center active:scale-95 transition-transform"
            aria-label="Compartilhar"
          >
            <Share2 size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default function MobilePatientExamesPage() {
  const { data: exams, isLoading } = useQuery({
    queryKey: ['portal', 'exams-mobile'],
    queryFn: () => portalApi.getPortalExams(),
  })

  const list: any[] = Array.isArray(exams) ? exams : []

  return (
    <div className="flex flex-col gap-4 p-4 pb-28">
      <h2 className="font-serif text-xl text-im-navy">Meus Exames</h2>

      {isLoading ? (
        [...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)
      ) : list.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-im-mist flex items-center justify-center text-2xl">🧪</div>
          <p className="font-serif text-lg text-im-navy">Nenhum exame encontrado</p>
          <p className="text-sm text-im-slate">Seus exames aparecerão aqui quando disponíveis.</p>
        </div>
      ) : (
        list.map(e => <ExamCard key={e.id} exam={e} />)
      )}
    </div>
  )
}
