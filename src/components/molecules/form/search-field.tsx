import * as React from 'react'
import { Search, X } from 'lucide-react'
import { Input, type InputProps } from '@/components/atoms/form/input'

export interface SearchFieldProps extends Omit<InputProps, 'leftAddon' | 'rightAddon' | 'type'> {
  onClear?: () => void
}

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  ({ className, value, onClear, onChange, ...props }, ref) => {
    
    // Controlled or uncontrolled clear
    const internalRef = React.useRef<HTMLInputElement>(null)
    const combinedRef = (node: HTMLInputElement) => {
      internalRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement>).current = node
    }

    const hasValue = Boolean(value || internalRef.current?.value)

    const handleClear = () => {
      if (onClear) onClear()
      if (internalRef.current) {
        internalRef.current.value = ''
        const event = new Event('input', { bubbles: true })
        internalRef.current.dispatchEvent(event)
      }
    }

    return (
      <Input
        ref={combinedRef}
        type="text"
        className={className}
        value={value}
        onChange={onChange}
        leftAddon={<Search size={18} />}
        rightAddon={
          hasValue ? (
            <button
              type="button"
              onClick={handleClear}
              className="text-im-slate/50 hover:text-im-navy transition-colors focus:outline-none"
              aria-label="Limpar busca"
            >
              <X size={16} />
            </button>
          ) : undefined
        }
        {...props}
      />
    )
  }
)
SearchField.displayName = 'SearchField'
