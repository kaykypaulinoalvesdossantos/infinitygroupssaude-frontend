import * as React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  delta?: number
  trend?: 'up' | 'down' | 'neutral'
  icon?: React.ReactNode
}

export function StatCard({ label, value, delta, trend, icon, className, ...props }: StatCardProps) {
  
  const getTrendColor = () => {
    if (trend === 'up') return 'text-im-success'
    if (trend === 'down') return 'text-im-danger'
    return 'text-im-slate'
  }

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus

  return (
    <div
      className={cn(
        'bg-white rounded-[16px] p-5 border border-black/5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] uppercase font-bold tracking-widest text-im-slate">
          {label}
        </span>
        {icon && <div className="text-im-teal opacity-80">{icon}</div>}
      </div>
      
      <div className="flex items-end gap-3 mt-auto pt-2">
        <span className="font-serif text-[28px] text-im-navy leading-none">
          {value}
        </span>
        
        {delta !== undefined && trend && (
          <div className={cn('flex items-center gap-1 text-xs font-bold mb-1', getTrendColor())}>
            <TrendIcon size={14} />
            <span>{Math.abs(delta)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}
