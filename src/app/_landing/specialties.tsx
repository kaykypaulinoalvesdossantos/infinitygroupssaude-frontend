'use client'
import { WHATSAPP_URL } from './constants'
import { useScrollAnimation } from './use-scroll-animation'

const SPECIALTIES = [
  { icon: '🦷', name: 'Odontologia', sub: 'Odontograma interativo' },
  { icon: '🧠', name: 'Psicologia', sub: 'Escalas PHQ-9, GAD-7' },
  { icon: '🏃', name: 'Fisioterapia', sub: 'Mapa postural, EVA' },
  { icon: '🥗', name: 'Nutrição', sub: 'Anthropometria, plano' },
  { icon: '👶', name: 'Pediatria', sub: 'Curva de crescimento' },
  { icon: '❤️', name: 'Cardiologia', sub: 'ECG, risco cardíaco' },
  { icon: '🔬', name: 'Dermatologia', sub: 'Mapa de lesões' },
  { icon: '👁️', name: 'Oftalmologia', sub: 'Acuidade, refração' },
  { icon: '🦴', name: 'Ortopedia', sub: 'Scores funcionais' },
  { icon: '🧬', name: 'Clínica Médica', sub: 'Anamnese completa' },
  { icon: '🤰', name: 'Ginecologia', sub: 'Pré-natal, preventivo' },
  { icon: '💊', name: 'Psiquiatria', sub: 'Avaliação de risco' },
  { icon: '👂', name: 'Fonoaudiologia', sub: 'Audiometria' },
  { icon: '💆', name: 'Estética', sub: 'Fotos antes/depois' },
  { icon: '💪', name: 'Educação Física', sub: 'Plano de treino' },
  { icon: '🤲', name: 'Terapia Ocup.', sub: 'Avaliação funcional' },
  { icon: '🛁', name: 'Bem-estar', sub: 'Ficha simplificada' }
]

export default function Specialties() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="especialidades" className="bg-im-navy py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8" ref={ref}>
        
        <div className={`text-center mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8EDE7] mb-4 block opacity-80">Especialidades</span>
          <h2 className="font-serif text-[32px] md:text-[44px] text-white leading-[1.2] mb-4">
            Prontuário adaptado para<br className="hidden md:block"/>cada especialidade
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Templates criados por especialistas para registrar exatamente o que importa na sua área da saúde.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 animate-on-scroll delay-2 ${isVisible ? 'visible' : ''}`}>
          {SPECIALTIES.map((spec, i) => (
            <div key={i} className="group bg-white/[0.04] hover:bg-white/[0.08] transition-colors duration-300 rounded-xl p-5 border border-white/[0.05]">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{spec.icon}</div>
              <h3 className="text-white font-medium mb-1.5">{spec.name}</h3>
              <p className="text-white/50 text-xs flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-im-teal-lt"/> {spec.sub}</p>
            </div>
          ))}
          
          <div className="group bg-im-teal/10 hover:bg-im-teal/20 transition-colors duration-300 rounded-xl p-5 border border-im-teal/30 flex flex-col justify-center items-center text-center">
            <h3 className="text-white font-medium mb-2.5">+ Não encontrou a sua?</h3>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-im-teal-lt text-sm font-medium hover:text-white transition-colors">
              Fale conosco
            </a>
          </div>
        </div>
        
      </div>
    </section>
  )
}
