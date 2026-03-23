'use client'
import { WHATSAPP_URL } from './constants'
import { CalendarPlus, Stethoscope, Send, BarChart3 } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

const STEPS = [
  {
    num: '01',
    icon: CalendarPlus,
    title: 'Agendamento inteligente',
    desc: 'Paciente agenda online pelo portal ou a recepcionista usa a agenda visual. Confirmação automática via WhatsApp.',
    ui: (
      <div className="flex gap-1.5 mb-2 mt-4 opacity-80">
        <div className="w-8 h-12 bg-white rounded border border-black/10 shadow-sm" />
        <div className="w-12 h-6 bg-im-teal rounded-sm mt-2 relative shadow-sm"><div className="absolute right-[-4px] top-full w-[2px] h-6 bg-im-teal" /></div>
        <div className="w-8 h-8 bg-[#FEBC2E] rounded-sm mt-6 shadow-sm" />
      </div>
    )
  },
  {
    num: '02',
    icon: Stethoscope,
    title: 'Atendimento digital',
    desc: 'Médico abre o prontuário com histórico completo. Preenche a consulta, solicita exames e emite prescrições em segundos.',
    ui: (
      <div className="flex flex-col gap-1.5 mt-4 w-full opacity-80 pl-4 items-start">
        <div className="w-[80%] h-2.5 bg-im-navy/20 rounded" />
        <div className="w-[60%] h-2.5 bg-im-navy/20 rounded" />
        <div className="w-[40%] h-2.5 bg-im-teal/30 rounded" />
      </div>
    )
  },
  {
    num: '03',
    icon: Send,
    title: 'Documentos na palma da mão',
    desc: 'Receitas, atestados e resultados de exames são enviados automaticamente pelo WhatsApp e disponibilizados no portal.',
    ui: (
      <div className="bg-[#E5DDD5] px-2.5 py-2 rounded-lg border border-black/10 shadow-sm mt-4 inline-block opacity-90 relative">
        <div className="w-16 h-1.5 bg-[#075E54] rounded mb-2" />
        <div className="w-12 h-1.5 bg-[#128C7E]/40 rounded" />
      </div>
    )
  },
  {
    num: '04',
    icon: BarChart3,
    title: 'Gestão em tempo real',
    desc: 'Dashboard com receita, ocupação, NPS e inadimplência. Lembrete automático para retorno do paciente na data certa.',
    ui: (
      <div className="flex items-end gap-1 mt-4 h-8 opacity-80 pb-2">
        <div className="w-3.5 h-[40%] bg-im-teal/40 rounded-t-sm" />
        <div className="w-3.5 h-[70%] bg-im-teal/60 rounded-t-sm" />
        <div className="w-3.5 h-[50%] bg-im-teal/80 rounded-t-sm" />
        <div className="w-3.5 h-[100%] bg-im-teal rounded-t-sm" />
      </div>
    )
  }
]

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="como-funciona" className="bg-white py-24 relative overflow-hidden border-b border-im-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Como funciona</span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-im-navy leading-[1.2]">
            Da chegada do paciente ao<br />pós-consulta, tudo automático
          </h2>
        </div>

        <div className="relative mt-20 mb-20">
          {/* Linha tracejada (Desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-im-teal/30 z-0" />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {STEPS.map((step, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col items-center lg:items-start text-center lg:text-left animate-on-scroll delay-${index + 1} ${isVisible ? 'visible' : ''}`}
              >
                {/* Linha tracejada (Mobile) */}
                {index !== STEPS.length - 1 && (
                  <div className="lg:hidden absolute top-[100px] left-1/2 -translate-x-[50%] bottom-[calc(-48px-100%)] border-l-2 border-dashed border-im-teal/30 z-0 h-[100px]" />
                )}
                
                <span className="absolute -top-14 lg:-top-16 left-1/2 lg:left-0 -translate-x-[50%] lg:translate-x-0 font-serif text-[80px] leading-none text-im-mist z-0 select-none pointer-events-none font-bold opacity-70">
                  {step.num}
                </span>
                
                <div className="relative w-16 h-16 rounded-2xl bg-white shadow-xl border border-black/5 flex items-center justify-center text-im-teal mb-6 z-10">
                  <step.icon size={28} />
                </div>
                
                <h3 className="font-serif text-xl text-im-navy mb-3 relative z-10">{step.title}</h3>
                <p className="text-sm text-im-slate leading-relaxed mb-6 relative z-10 max-w-sm">{step.desc}</p>
                
                <div className="bg-im-mist rounded-xl w-full flex items-center justify-center lg:justify-start lg:pl-6 h-24 border border-black/5 overflow-hidden">
                  {step.ui}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`text-center mt-24 animate-on-scroll delay-5 ${isVisible ? 'visible' : ''}`}>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block bg-im-navy text-white font-medium px-8 py-4 rounded-[8px] hover:bg-[#1A3355] transition-colors shadow-lg shadow-im-border/50">
            Ver uma demonstração completa
          </a>
        </div>
      </div>
    </section>
  )
}
