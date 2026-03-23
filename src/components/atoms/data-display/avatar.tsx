import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const avatarVariants = cva(
  'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold text-white',
  {
    variants: {
      size: {
        xs: 'h-6 w-6 text-[10px]',
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
      },
      color: {
        0: 'bg-im-teal',
        1: 'bg-[#FEBC2E]',
        2: 'bg-[#2D7DD2]',
        3: 'bg-im-navy',
        4: 'bg-im-danger',
      }
    },
    defaultVariants: {
      size: 'md',
      color: 0,
    },
  }
)

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement>, Omit<VariantProps<typeof avatarVariants>, 'color'> {
  name?: string
  src?: string
}

function getInitials(name: string) {
  const parts = name.trim().split(' ')
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function getColorIndex(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash % 5) as 0 | 1 | 2 | 3 | 4
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, name = 'User', src, ...props }, ref) => {
    const initials = getInitials(name)
    const colorIndex = getColorIndex(name)

    return (
      <div
        ref={ref}
        className={cn(avatarVariants({ size, color: src ? undefined : colorIndex }), className, src ? 'bg-im-mist' : '')}
        title={name}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>
    )
  }
)
Avatar.displayName = 'Avatar'

export { Avatar, avatarVariants }
