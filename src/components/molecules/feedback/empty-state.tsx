import * as React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 w-full rounded-2xl border border-dashed border-black/10 bg-im-mist/50',
        className
      )}
      {...props}
    >
      {icon && (
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-im-teal/60 mb-6 shadow-sm">
          {icon}
        </div>
      )}
      
      <h3 className="font-serif text-2xl text-im-navy mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-im-slate text-sm max-w-sm mx-auto mb-6">
          {description}
        </p>
      )}
      
      {action && (
        <div>{action}</div>
      )}
    </div>
  )
}
