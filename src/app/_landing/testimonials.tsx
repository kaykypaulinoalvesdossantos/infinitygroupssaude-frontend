'use client'
import { useState, useEffect } from 'react'
import { useScrollAnimation } from './use-scroll-animation'

const TESTIMONIALS = [
  {
    avatar: 'MF', color: 'bg-im-teal', name: 'Dra. Marina Ferreira',
    role: 'Psicóloga · Consultório particular, SP', stars: 5,
    text: 'O Infinity Saúde transformou meu consultório. O prontuário para psicologia com as escalas PHQ-9 e GAD-7 me poupa mais de 1 hora por dia. E o fato de ser privado — nem eu como dona consigo ler — me dá total segurança para trabalhar com meus pacientes.'
  },
  {
    avatar: 'RO', color: 'bg-[#FEBC2E]', name: 'Dr. Ricardo Oliveira',
    role: 'Ortopedista · Clínica Ortocenter, Curitiba', stars: 5,
    text: 'Tínhamos 4 softwares diferentes para agenda, prontuário, financeiro e convênios. Hoje temos um só. A integração com o WhatsApp para confirmação de consultas reduziu nossas faltas em 40%.'
  },
  {
    avatar: 'CS', color: 'bg-[#2D7DD2]', name: 'Camila Santos',
    role: 'Administradora · Instituto Sorriso Dental, BH', stars: 5,
    text: 'A gestão financeira e o módulo de convênios resolveram um problema que tínhamos há anos com glosas. Agora temos visibilidade total do que o convênio vai pagar antes mesmo de enviar o lote.'
  },
  {
    avatar: 'AP', color: 'bg-[#8A6318]', name: 'Dr. André Pimentel',
    role: 'Nutrólogo · Clínica Vitale, Rio de Janeiro', stars: 5,
    text: 'Meus pacientes adoraram o portal. Eles recebem o plano alimentar direto no celular pelo WhatsApp, acessam no app e podem baixar quando quiserem. Parece coisa de hospital particular sendo usada em consultório.'
  },
  {
    avatar: 'FL', color: 'bg-im-danger', name: 'Fernanda Lima',
    role: 'Fisioterapeuta · FisioVida Clínica, Floripa', stars: 5,
    text: 'O mapa postural digital e o controle de sessões me ajudaram a profissionalizar meu atendimento. Os pacientes veem a evolução deles visualmente. A taxa de adesão ao tratamento aumentou muito.'
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { ref, isVisible } = useScrollAnimation()

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isPaused])

  const t = TESTIMONIALS[currentIndex]

  return (
    <section className="bg-im-mist py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Depoimentos</span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-im-navy leading-[1.2]">
            Quem usa, recomenda
          </h2>
        </div>

        <div 
          className={`max-w-4xl mx-auto bg-white rounded-[32px] p-8 md:p-14 shadow-xl border border-black/5 animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start min-h-[260px] md:min-h-[200px]">
            <div className="flex-1 text-center md:text-left flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-center md:justify-start gap-1 text-[#FEBC2E] mb-8">
                  {'★'.repeat(t.stars)}
                </div>
                <p className="text-xl md:text-2xl text-im-navy font-serif italic leading-relaxed mb-10 transition-opacity duration-500">
                  &quot;{t.text}&quot;
                </p>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className={`w-14 h-14 rounded-full ${t.color} text-white flex items-center justify-center font-bold text-xl shadow-md`}>
                  {t.avatar}
                </div>
                <div className="text-left">
                  <p className="text-im-navy font-bold text-base">{t.name}</p>
                  <p className="text-im-slate text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-3 mt-12 md:mt-10">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-im-teal w-10 shadow-sm' : 'bg-im-slate/20 hover:bg-im-slate/40 w-2.5'}`}
                aria-label={`Ir para depoimento ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
