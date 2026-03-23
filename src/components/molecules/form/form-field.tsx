import * as React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  error?: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, error, hint, required, children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('flex flex-col gap-1.5 w-full', className)} {...props}>
        {label && (
          <label className="text-[10px] uppercase font-bold tracking-widest text-im-teal flex items-center gap-1">
            {label}
            {required && <span className="text-im-danger">*</span>}
          </label>
        )}
        
        {children}
        
        {error && (
          <span className="text-[11px] font-medium text-im-danger mt-0.5">
            {error}
          </span>
        )}
        
        {!error && hint && (
          <span className="text-xs text-im-slate/70 mt-0.5">
            {hint}
          </span>
        )}
      </div>
    )
  }
)
FormField.displayName = 'FormField'
