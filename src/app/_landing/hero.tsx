'use client'
import { WHATSAPP_URL } from './constants'
import { useScrollAnimation } from './use-scroll-animation'

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative bg-im-navy overflow-hidden">
      {/* Grade de fundo (SVG inliner) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '32px 32px' }}
      />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-32 md:py-40 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          
          {/* Esquerda: Texto */}
          <div className="flex flex-col items-start">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(10,123,108,0.15)] border border-im-teal/30 mb-6 animate-on-scroll ${isVisible ? 'visible gap-2' : ''}`}>
              <div className="w-2 h-2 rounded-full bg-im-success animate-[pulse-badge_2s_ease-in-out_infinite]" />
              <span className="text-xs text-white/80 font-medium">Mais de 500 clínicas já usam o Infinity Saúde</span>
            </div>
            
            <h1 className={`font-serif text-[36px] md:text-[52px] text-white leading-[1.15] mb-6 animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
              A plataforma completa para gestão de clínicas de saúde
            </h1>
            
            <p className={`font-sans text-[18px] text-white/70 max-w-lg leading-[1.6] mb-8 animate-on-scroll delay-2 ${isVisible ? 'visible' : ''}`}>
              Prontuário eletrônico, agenda inteligente, financeiro, convênios e portal do paciente — tudo integrado, do consultório ao app mobile.
            </p>
            
            <div className={`flex flex-wrap gap-3 animate-on-scroll delay-3 ${isVisible ? 'visible' : ''} mb-6`}>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-im-teal text-white font-medium px-6 py-3 rounded-[8px] hover:bg-[#085E53] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.878-.788-1.472-1.761-1.645-2.059-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.015c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                Falar com um consultor
              </a>
              <a href="#como-funciona" className="flex items-center gap-2 bg-transparent text-white font-medium px-6 py-3 rounded-[8px] border border-white/20 hover:bg-white/10 transition-colors">
                Ver demonstração
              </a>
            </div>
            
            <div className={`flex flex-wrap items-center gap-4 text-xs font-medium text-white/50 animate-on-scroll delay-4 ${isVisible ? 'visible' : ''}`}>
              <span className="flex items-center gap-1.5"><span className="text-im-teal-lt">✓</span> 14 dias de teste gratuito</span>
              <span className="flex items-center gap-1.5"><span className="text-im-teal-lt">✓</span> Sem cartão de crédito</span>
              <span className="flex items-center gap-1.5"><span className="text-im-teal-lt">✓</span> Suporte em português</span>
            </div>
          </div>
          
          {/* Direita: Mockup */}
          <div className="relative mt-12 lg:mt-0 h-[450px]">
            {/* Main Mockup */}
            <div className={`absolute inset-0 bg-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '400ms' }}>
              <div className="bg-im-navy h-16 flex items-center justify-between px-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-im-teal text-white flex items-center justify-center font-bold text-xs">CS</div>
                  <span className="text-white/90 font-medium text-sm">Agenda — Hoje, 15 mar</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]"/>
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E]"/>
                  <div className="w-3 h-3 rounded-full bg-[#28C840]"/>
                </div>
              </div>
              
              <div className="p-6 space-y-4 bg-im-mist h-full">
                <div className="flex flex-col gap-3">
                  <div className="bg-[rgba(10,123,108,0.06)] border border-im-teal/20 rounded-lg p-4 flex flex-col gap-1">
                    <span className="text-im-navy font-medium text-sm">09:00 · Maria Clara</span>
                    <span className="text-im-teal font-medium text-xs flex items-center gap-2">Consulta <span className="text-im-success flex items-center gap-1"><span className="text-xs">✓</span> Confirmado</span></span>
                  </div>
                  
                  <div className="bg-[#FEF3DC]/50 border border-[#FEF3DC] rounded-lg p-4 flex flex-col gap-1">
                    <span className="text-im-navy font-medium text-sm">10:30 · João Silva</span>
                    <span className="text-[#8A6318] font-medium text-xs flex items-center gap-2">Retorno <span className="flex items-center gap-1">⏱ Aguardando</span></span>
                  </div>
                  
                  <div className="bg-im-aqua border border-im-teal/30 rounded-lg p-4 flex flex-col gap-1 shadow-[0_4px_16px_rgba(10,123,108,0.25)] relative transform scale-[1.02] z-10">
                    <span className="text-im-navy font-bold text-sm">11:00 · Ana Costa</span>
                    <span className="text-im-teal font-semibold text-xs flex items-center gap-2">Telemedicina <span className="text-im-danger flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-im-danger animate-[pulse-badge_1s_infinite]"></span> Ao vivo</span></span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-im-border/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-im-slate font-medium">Hoje: 8 de 12 consultas</span>
                    <span className="text-xs text-im-teal font-bold">66%</span>
                  </div>
                  <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                    <div className="h-full bg-im-teal rounded-full w-[66%]" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Satellite Cards */}
            <div className={`absolute -right-6 top-12 bg-white rounded-xl shadow-[0_12px_40px_rgba(11,31,58,0.2)] p-4 border border-black/5 w-48 float-animation animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '700ms' }}>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-im-success/10 text-im-success flex items-center justify-center shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-xs text-im-navy font-medium leading-tight">Confirmação enviada para Maria — agora mesmo</p>
              </div>
            </div>
            
            <div className={`absolute -left-6 bottom-16 bg-white rounded-xl shadow-[0_12px_40px_rgba(11,31,58,0.2)] p-4 border border-black/5 w-40 float-animation animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '900ms', animationDelay: '1.5s' }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-im-slate mb-1">Receita de hoje</p>
              <p className="font-serif text-2xl text-im-navy mb-0.5">R$ 2.400</p>
              <p className="text-[11px] text-im-success font-medium">↑ 12% vs Ontem</p>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  )
}
