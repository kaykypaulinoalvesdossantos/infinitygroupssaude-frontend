import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const textareaVariants = cva(
  'flex w-full rounded-[8px] border bg-white px-4 py-3 text-sm ring-offset-white placeholder:text-im-slate/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-none',
  {
    variants: {
      state: {
        default: 'border-im-border focus-visible:border-im-teal focus-visible:ring-im-teal/20 text-im-navy',
        error: 'border-im-danger focus-visible:border-im-danger focus-visible:ring-im-danger/20 text-im-danger placeholder:text-im-danger/40',
        success: 'border-im-success focus-visible:border-im-success focus-visible:ring-im-success/20 text-im-success placeholder:text-im-success/40',
      },
    },
    defaultVariants: {
      state: 'default',
    },
  }
)

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, state, ...props }, ref) => {
    return (
      <textarea
        className={cn(textareaVariants({ state, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea, textareaVariants }
