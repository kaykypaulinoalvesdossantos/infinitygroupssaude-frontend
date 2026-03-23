'use client'
import { useEffect, useState } from 'react'
import { useScrollAnimation } from './use-scroll-animation'

function AnimatedCounter({ end, prefix = '', suffix = '' }: { end: number, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, isVisible } = useScrollAnimation()

  useEffect(() => {
    if (!isVisible) return

    let startTimestamp: number
    const duration = 2000
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const current = Math.floor(progress * end)
      setCount(current)
      
      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }
    window.requestAnimationFrame(step)
  }, [end, isVisible])

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  )
}

export default function StatsBar() {
  return (
    <section className="bg-white border-y border-im-border py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 text-center">
          
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-[40px] text-im-navy leading-none">
              <AnimatedCounter end={500} prefix="+" />
            </span>
            <span className="font-sans text-[14px] text-im-slate">Clínicas atendidas</span>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-[40px] text-im-navy leading-none">
              <AnimatedCounter end={17} prefix="+" />
            </span>
            <span className="font-sans text-[14px] text-im-slate">Especialidades suportadas</span>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-[40px] text-im-navy leading-none">
              <AnimatedCounter end={50} prefix="+" suffix="mil" />
            </span>
            <span className="font-sans text-[14px] text-im-slate">Pacientes gerenciados</span>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-[40px] text-im-navy leading-none">
              99,9%
            </span>
            <span className="font-sans text-[14px] text-im-slate">Uptime garantido</span>
          </div>
          
        </div>
      </div>
    </section>
  )
}
