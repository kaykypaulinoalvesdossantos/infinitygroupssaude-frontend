import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Info, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const alertVariants = cva(
  'relative w-full rounded-lg p-4 border-l-[3px] flex gap-3 text-sm',
  {
    variants: {
      variant: {
        info: 'bg-[#E8F2FC] border-im-info text-[#1A4D8A]',
        success: 'bg-[#E8F8F0] border-im-success text-[#1a6b45]',
        warning: 'bg-[#FEF3DC] border-im-warning text-[#8A6318]',
        danger: 'bg-[#FDECEA] border-im-danger text-[#8B2020]',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
)

const icons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
}

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = 'info', title, children, ...props }, ref) => {
    const Icon = icons[variant || 'info']

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <Icon className="h-5 w-5 shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1">
          {title && <h5 className="font-bold leading-none tracking-tight">{title}</h5>}
          <div className="opacity-90 leading-relaxed font-medium">
            {children}
          </div>
        </div>
      </div>
    )
  }
)
Alert.displayName = 'Alert'
