import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors uppercase tracking-widest',
  {
    variants: {
      variant: {
        teal: 'bg-im-teal/10 text-im-teal border border-im-teal/20',
        green: 'bg-im-success/10 text-im-success border border-im-success/20',
        gold: 'bg-im-warning/10 text-im-warning border border-im-warning/20',
        red: 'bg-im-danger/10 text-im-danger border border-im-danger/20',
        slate: 'bg-im-slate/10 text-im-slate border border-im-slate/20',
        navy: 'bg-im-navy/10 text-im-navy border border-im-navy/20',
        purple: 'bg-[#EADDFF] text-[#4F378B] border border-[#4F378B]/20',
      },
    },
    defaultVariants: {
      variant: 'teal',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

// Helpers for specific domain
export function appointmentStatusBadge(status: string): BadgeProps['variant'] {
  switch (status) {
    case 'AGENDADO': return 'gold'
    case 'CONFIRMADO': return 'teal'
    case 'SALA_ESPERA': return 'purple'
    case 'EM_ATENDIMENTO': return 'navy'
    case 'FINALIZADO': return 'green'
    case 'FALTOU': return 'red'
    case 'CANCELADO': return 'slate'
    default: return 'slate'
  }
}

export function appointmentStatusLabel(status: string): string {
  switch (status) {
    case 'AGENDADO': return 'Agendado'
    case 'CONFIRMADO': return 'Confirmado'
    case 'SALA_ESPERA': return 'Recepção'
    case 'EM_ATENDIMENTO': return 'Em Atend.'
    case 'FINALIZADO': return 'Finalizado'
    case 'FALTOU': return 'Faltou'
    case 'CANCELADO': return 'Cancelado'
    default: return status
  }
}

export { Badge, badgeVariants }
