import * as React from 'react'
import Link from 'next/link'
import { Button } from '@/components/atoms/action/button'

interface PageHeaderProps {
  title: string
  subtitle?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-[32px] text-im-navy leading-tight">{title}</h1>
        {subtitle && <p className="text-[14px] font-medium text-im-slate">{subtitle}</p>}
      </div>
      
      {action && (
        <div className="shrink-0 flex items-center">
          {action.href ? (
            <Link href={action.href}>
              <Button size="lg" className="min-h-[44px] min-w-[44px] shadow-md font-bold">
                {action.label}
              </Button>
            </Link>
          ) : (
            <Button size="lg" onClick={action.onClick} className="min-h-[44px] min-w-[44px] shadow-md font-bold">
              {action.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
