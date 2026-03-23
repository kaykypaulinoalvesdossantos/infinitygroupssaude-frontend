'use client'
import { WHATSAPP_URL } from './constants'
import { Sparkles, Zap, Building2, Check, X } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

const PLANS = [
  {
    icon: Sparkles,
    name: 'Essencial',
    target: 'Para consultórios solo e autônomos',
    desc: 'O essencial para começar com o pé direito.',
    features: [
      { text: 'Até 3 usuários', inc: true },
      { text: 'Agenda e agendamento online', inc: true },
      { text: 'Prontuário eletrônico base', inc: true },
      { text: 'Confirmação por WhatsApp', inc: true },
      { text: 'Financeiro básico', inc: true },
      { text: 'Portal do paciente', inc: true },
      { text: 'Templates especializados', inc: false },
      { text: 'Planos de saúde (TISS)', inc: false },
      { text: 'Múltiplas unidades', inc: false },
    ],
    cta: 'Falar sobre o Essencial'
  },
  {
    isFeatured: true,
    badge: 'MAIS ESCOLHIDO',
    icon: Zap,
    name: 'Profissional',
    target: 'Para clínicas com múltiplos profissionais',
    desc: 'Tudo que uma clínica moderna precisa.',
    features: [
      { text: 'Até 10 usuários', inc: true },
      { text: 'Pacientes ilimitados', inc: true },
      { text: 'Templates de especialidades', inc: true },
      { text: 'Planos de saúde (TISS)', inc: true },
      { text: 'Telemedicina (200/mês)', inc: true },
      { text: 'Estoque de materiais', inc: true },
      { text: 'Repasse de profissionais', inc: true },
      { text: 'NFS-e automática', inc: true },
      { text: 'Relatórios gerenciais', inc: true },
      { text: 'Múltiplas unidades', inc: false },
      { text: 'Marketing e campanhas', inc: false },
    ],
    cta: 'Falar sobre o Profissional',
    note: 'Plano escolhido por clínicas com 2 a 10 profissionais'
  },
  {
    icon: Building2,
    name: 'Clínica',
    target: 'Para clínicas médias, grandes e redes',
    desc: 'Poder total, sem limites.',
    features: [
      { text: 'Usuários ilimitados', inc: true },
      { text: 'Múltiplas unidades', inc: true },
      { text: 'Telemedicina ilimitada', inc: true },
      { text: 'Marketing e automação', inc: true },
      { text: 'BI avançado e dashboards', inc: true },
      { text: 'TISS avançado', inc: true },
      { text: 'NFS-e ilimitada', inc: true },
      { text: 'WhatsApp ilimitado', inc: true },
      { text: 'API pública', inc: true },
      { text: 'White label do portal', inc: true },
      { text: 'Suporte prioritário (SLA)', inc: true },
    ],
    cta: 'Falar sobre o Clínica'
  }
]

export default function PlansCta() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="planos" className="bg-white py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Planos</span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-im-navy leading-[1.2] mb-6">
            Escolha o plano ideal para sua clínica
          </h2>
          <p className="text-im-slate text-lg max-w-2xl mx-auto leading-relaxed">
            Todos os planos incluem 14 dias grátis. Fale com nosso time para descobrir qual plano se encaixa melhor na sua necessidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start lg:items-stretch mb-20 lg:mb-24 px-0 lg:px-4">
          {PLANS.map((plan, i) => {
            const isFeatured = plan.isFeatured
            return (
              <div 
                key={i} 
                className={`relative rounded-[28px] p-8 md:p-10 flex flex-col h-full animate-on-scroll delay-${i + 1} ${isVisible ? 'visible' : ''} ${
                  isFeatured 
                    ? 'bg-im-navy text-white shadow-2xl scale-100 lg:scale-[1.05] z-10 border border-im-teal/50' 
                    : 'bg-white text-im-navy border border-black/10 shadow-lg z-0 mt-0 lg:mt-6'
                }`}
              >
                {isFeatured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-im-teal text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md z-20">
                    {plan.badge}
                  </div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 content-start ${isFeatured ? 'bg-im-teal/20 text-im-teal-lt' : 'bg-im-mist text-im-teal'}`}>
                  <plan.icon size={26} />
                </div>
                
                <h3 className={`font-serif text-[32px] md:text-4xl mb-3 ${isFeatured ? 'text-white' : 'text-im-navy'}`}>{plan.name}</h3>
                <p className={`text-[13px] font-medium mb-5 h-8 ${isFeatured ? 'text-white/80' : 'text-im-slate'}`}>{plan.target}</p>
                <p className={`text-sm mb-8 pb-8 border-b ${isFeatured ? 'text-white/60 border-white/10' : 'text-im-slate/70 border-black/10'} h-16 md:h-20 lg:h-16 flex items-start`}>{plan.desc}</p>
                
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feat, index) => (
                    <li key={index} className={`flex items-start gap-3 text-sm ${isFeatured ? (feat.inc ? 'text-white/90 font-medium' : 'text-white/30') : (feat.inc ? 'text-im-navy font-medium' : 'text-im-slate/40')}`}>
                      {feat.inc ? (
                        <Check size={18} className={`shrink-0 mt-0.5 ${isFeatured ? 'text-im-teal-lt' : 'text-im-teal'}`} />
                      ) : (
                        <X size={18} className="shrink-0 mt-0.5 opacity-50" />
                      )}
                      <span className={!feat.inc ? 'line-through' : ''}>{feat.text}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent('Olá! Tenho interesse no plano ' + plan.name)}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className={`w-full py-4 rounded-xl text-center font-bold text-[15px] transition-all duration-300 shadow-sm ${
                    isFeatured 
                      ? 'bg-im-teal text-white hover:bg-[#0BE3C8] hover:text-im-navy shadow-[0_0_20px_rgba(10,123,108,0.4)] hover:shadow-[0_0_30px_rgba(11,227,200,0.6)]' 
                      : 'bg-im-mist text-im-navy hover:bg-black/5 hover:text-im-teal border border-black/5'
                  }`}
                >
                  {plan.cta}
                </a>
                
                {plan.note ? (
                  <p className="text-center text-[11px] text-white/50 mt-5 font-medium min-h-[16px]">{plan.note}</p>
                ) : (
                  <div className="mt-5 min-h-[16px]" />
                )}
              </div>
            )
          })}
        </div>

        <div className={`bg-im-mist rounded-3xl p-8 md:p-12 border border-black/5 text-center max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 animate-on-scroll delay-4 ${isVisible ? 'visible' : ''}`}>
          <div className="text-center md:text-left">
            <h4 className="font-serif text-[26px] text-im-navy mb-3 leading-tight">Precisa de algo personalizado para sua rede de clínicas?</h4>
            <p className="text-im-slate text-base">Entre em contato e criamos uma proposta sob medida.</p>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="shrink-0 bg-white text-im-navy border border-black/10 shadow-sm font-bold px-8 py-4 rounded-xl hover:bg-im-navy hover:text-white hover:border-im-navy transition-all duration-300">
            Falar com o time comercial
          </a>
        </div>
      </div>
    </section>
  )
}
