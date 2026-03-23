'use client'

import * as React from 'react'
import { AppointmentCard, type Appointment } from './appointment-card'

export interface DayViewProps {
  date: string // YYYY-MM-DD
  appointments: Appointment[]
  onSlotClick: (time: string) => void
  onAppointmentClick: (id: string) => void
}

export function DayView({ date, appointments, onSlotClick, onAppointmentClick }: DayViewProps) {
  const START_HOUR = 8
  const END_HOUR = 20
  const SLOT_MINUTES = 15
  const HOUR_HEIGHT = 80 // 80px per hour
  const SLOT_HEIGHT = HOUR_HEIGHT / (60 / SLOT_MINUTES) // 20px per 15 min

  const [currentTimeLine, setCurrentTimeLine] = React.useState(-1)

  React.useEffect(() => {
    const updateTimeLine = () => {
      const now = new Date()
      const d = date.split('-')
      if (now.getFullYear() === parseInt(d[0]) && now.getMonth() + 1 === parseInt(d[1]) && now.getDate() === parseInt(d[2])) {
        const h = now.getHours()
        const m = now.getMinutes()
        if (h >= START_HOUR && h <= END_HOUR) {
          const minutesFromStart = (h - START_HOUR) * 60 + m
          setCurrentTimeLine((minutesFromStart / 60) * HOUR_HEIGHT)
        } else {
          setCurrentTimeLine(-1)
        }
      } else {
        setCurrentTimeLine(-1)
      }
    }

    updateTimeLine()
    const interval = setInterval(updateTimeLine, 60000)
    return () => clearInterval(interval)
  }, [date])

  const hours = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i)
  
  const getTopPosition = (time: string) => {
    if (!time) return 0
    const [h, m] = time.split(':').map(Number)
    return ((h - START_HOUR) * 60 + m) / 60 * HOUR_HEIGHT
  }
  
  const getHeight = (start: string, end: string) => {
    if (!start || !end) return HOUR_HEIGHT / 2
    const [h1, m1] = start.split(':').map(Number)
    const [h2, m2] = end.split(':').map(Number)
    const minDiff = (h2 * 60 + m2) - (h1 * 60 + m1)
    return (minDiff / 60) * HOUR_HEIGHT
  }

  return (
    <div className="bg-white rounded-[24px] border border-black/5 shadow-sm overflow-hidden flex flex-col h-full relative">
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar relative">
        <div className="min-w-[700px] relative pb-8">
          
          {hours.map((hour) => (
            <div key={hour} className="relative flex group" style={{ height: HOUR_HEIGHT }}>
              {/* Coluna de Horário */}
              <div className="w-16 shrink-0 border-r border-black/5 flex justify-center pt-2 relative z-20 bg-white">
                <span className="text-[11px] font-bold text-im-slate group-hover:text-im-teal transition-colors">
                  {String(hour).padStart(2, '0')}:00
                </span>
              </div>
              
              {/* Grade de slots */}
              <div className="flex-1 flex flex-col relative border-b border-black/5">
                {Array.from({ length: 60 / SLOT_MINUTES }).map((_, slotIndex) => {
                  const m = String(slotIndex * SLOT_MINUTES).padStart(2, '0')
                  const time = `${String(hour).padStart(2, '0')}:${m}`
                  return (
                    <div 
                      key={slotIndex}
                      onClick={() => onSlotClick(time)}
                      className="flex-1 border-b border-black-[2%] last:border-b-0 hover:bg-im-teal/5 cursor-pointer transition-colors relative"
                    >
                      <div className="absolute inset-x-0 inset-y-0 opacity-0 hover:opacity-100 flex items-center px-4">
                        <span className="text-[10px] font-bold text-im-teal">+ Novo agendamento às {time}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Wrapper absoluto paras os cards */}
          <div className="absolute top-0 bottom-0 left-16 right-0 pointer-events-none">
            
            {/* Linha do tempo atual */}
            {currentTimeLine >= 0 && (
              <div 
                className="absolute left-0 right-0 z-30 pointer-events-none"
                style={{ top: currentTimeLine }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-im-danger absolute -left-1.5 -top-[4px] shadow-sm" />
                <div className="w-full h-[2px] bg-im-danger opacity-80" />
              </div>
            )}

            {/* Agendamentos */}
            <div className="relative w-full h-full pointer-events-auto filter drop-shadow-sm">
              {appointments?.map(app => (
                <AppointmentCard 
                  key={app.id} 
                  data={app} 
                  top={getTopPosition(app.startTime)}
                  height={getHeight(app.startTime, app.endTime)}
                  onClick={onAppointmentClick}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
