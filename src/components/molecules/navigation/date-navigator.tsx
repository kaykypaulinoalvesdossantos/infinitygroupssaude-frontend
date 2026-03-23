'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'

export interface DateNavigatorProps {
  date: string // YYYY-MM-DD
  onChange: (newDate: string) => void
}

export function DateNavigator({ date, onChange }: DateNavigatorProps) {
  const [isEditing, setIsEditing] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  
  const currentDateObj = React.useMemo(() => {
    const [y, m, d] = date.split('-').map(Number)
    return new Date(y, m - 1, d)
  }, [date])

  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(currentDateObj)

  const handlePrevDay = () => {
    const d = new Date(currentDateObj)
    d.setDate(d.getDate() - 1)
    onChange(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
  }

  const handleNextDay = () => {
    const d = new Date(currentDateObj)
    d.setDate(d.getDate() + 1)
    onChange(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
  }

  const onTitleClick = () => {
    setIsEditing(true)
    setTimeout(() => {
      inputRef.current?.showPicker?.()
      inputRef.current?.focus()
    }, 10)
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      onChange(e.target.value)
    }
    setIsEditing(false)
  }

  return (
    <div className="flex items-center gap-1 sm:gap-3 bg-white border border-black/5 rounded-2xl p-1.5 shadow-sm w-max z-10 relative">
      <button 
        onClick={handlePrevDay}
        className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl hover:bg-im-mist text-im-navy transition-colors focus:ring-2 focus:ring-im-teal focus:outline-none"
        aria-label="Dia anterior"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="relative flex items-center justify-center min-w-[200px] sm:min-w-[240px]">
        {isEditing ? (
          <input
            ref={inputRef}
            type="date"
            value={date}
            onChange={handleDateChange}
            onBlur={() => setIsEditing(false)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        ) : null}
        <button 
          onClick={onTitleClick}
          className="flex items-center justify-center gap-2 w-full h-8 sm:h-10 px-4 rounded-xl hover:bg-im-mist transition-colors group"
        >
          <CalendarIcon size={16} className="text-im-teal opacity-70 group-hover:opacity-100 transition-opacity" />
          <span className="text-sm sm:text-base font-bold text-im-navy capitalize-first tracking-tight">
            {formattedDate}
          </span>
        </button>
      </div>

      <button 
        onClick={handleNextDay}
        className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl hover:bg-im-mist text-im-navy transition-colors focus:ring-2 focus:ring-im-teal focus:outline-none"
        aria-label="Próximo dia"
      >
        <ChevronRight size={20} />
      </button>
      <style dangerouslySetInnerHTML={{__html: `.capitalize-first::first-letter { text-transform: uppercase; }`}} />
    </div>
  )
}
