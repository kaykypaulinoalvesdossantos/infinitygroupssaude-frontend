import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface PaginationProps {
  page: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, total, pageSize, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize)
  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, total)

  if (total <= 0) return null

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3 text-sm text-im-slate border-t border-black/5">
      <div className="font-medium">
        Mostrando <span className="text-im-navy">{start}</span>–<span className="text-im-navy">{end}</span> de <span className="text-im-navy">{total}</span> resultados
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-black/10 hover:bg-im-mist hover:text-im-navy disabled:pointer-events-none disabled:opacity-50 transition-colors"
          aria-label="Página anterior"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-im-teal text-white font-medium shadow-sm">
          {page}
        </div>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-black/10 hover:bg-im-mist hover:text-im-navy disabled:pointer-events-none disabled:opacity-50 transition-colors"
          aria-label="Próxima página"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
