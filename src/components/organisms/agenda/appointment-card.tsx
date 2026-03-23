'use client'

import * as React from 'react'
import { MoreVertical } from 'lucide-react'
import { Badge, appointmentStatusBadge, appointmentStatusLabel } from '@/components/atoms/data-display/badge'

export interface Appointment {
  id: string
  patient: { id: string; name: string }
  professionalId: string
  professionalColor: string // hex
  startTime: string // "08:00"
  endTime: string // "08:15"
  status: string
  type: string
}

interface AppointmentCardProps {
  data: Appointment
  top: number // in px
  height: number // in px
  onClick?: (id: string) => void
}

export function AppointmentCard({ data, top, height, onClick }: AppointmentCardProps) {
  
  // Generate an rgba color for background safely
  const hexToRgba = (hex: string, alpha: number) => {
    if (!hex || hex.length !== 7) return `rgba(10, 123, 108, ${alpha})`
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  const bgColor = data.professionalColor ? hexToRgba(data.professionalColor, 0.15) : 'rgba(10, 123, 108, 0.15)'
  const borderColor = data.professionalColor || '#0A7B6C'

  return (
    <div
      onClick={() => onClick && onClick(data.id)}
      className="absolute left-1 right-1 sm:left-2 sm:right-2 rounded-lg p-2 flex flex-col gap-1 cursor-pointer transition-all hover:brightness-95 hover:shadow-md overflow-hidden z-10 group"
      style={{
        top: `${top}px`,
        height: `${height}px`,
        backgroundColor: bgColor,
        borderLeft: `4px solid ${borderColor}`,
      }}
    >
      <div className="flex items-center justify-between pointer-events-none">
        <span className="text-[10px] font-bold text-im-navy/70 leading-none tracking-wide">
          {data.startTime} - {data.endTime}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); /* open menu */ }}
          className="pointer-events-auto opacity-0 group-hover:opacity-100 hover:bg-black/5 rounded-full p-0.5 text-im-navy/70 transition-all focus:outline-none"
        >
          <MoreVertical size={14} />
        </button>
      </div>
      
      <span className="text-xs font-extrabold text-[#11243E] truncate leading-tight">
        {data.patient?.name || 'Paciente'}
      </span>
      
      {height > 50 && (
        <div className="mt-auto pointer-events-none">
          <Badge variant={appointmentStatusBadge(data.status)} className="text-[8px] px-1.5 py-0.5 shadow-sm">
            {appointmentStatusLabel(data.status)}
          </Badge>
        </div>
      )}
    </div>
  )
}
