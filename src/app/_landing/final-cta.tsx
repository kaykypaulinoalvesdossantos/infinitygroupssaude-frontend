'use client'
import { WHATSAPP_URL } from './constants'
import { MessageCircle } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

export default function FinalCta() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative overflow-hidden py-32 bg-gradient-to-br from-im-navy via-[#0D2644] to-im-teal">
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '24px 24px' }}
      />
      
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center relative z-10" ref={ref}>
        <h2 className={`font-serif text-[40px] md:text-[56px] text-white leading-[1.15] mb-6 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          Pronto para transformar sua clínica?
        </h2>
        
        <p className={`text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-12 animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
          Fale agora com nosso time. Em menos de 10 minutos você entende qual plano faz mais sentido para você e pode começar seu período de testes gratuito.
        </p>
        
        <div className={`flex flex-col items-center animate-on-scroll delay-2 ${isVisible ? 'visible' : ''}`}>
          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-3 bg-white text-im-teal font-medium px-8 py-4 md:px-10 md:py-5 rounded-2xl hover:bg-im-mist hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(10,123,108,0.3)] hover:shadow-[0_0_60px_rgba(10,123,108,0.5)]"
          >
            <MessageCircle size={24} />
            <span className="text-lg">Falar com um consultor agora</span>
          </a>
          <p className="text-sm font-medium text-white/50 mt-4 tracking-wide">
            Resposta em minutos · Sem compromisso · Em português
          </p>
        </div>
        
        <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 animate-on-scroll delay-3 ${isVisible ? 'visible' : ''}`}>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-2xl mb-3">🔒</div>
            <h4 className="text-white font-medium text-sm">Dados seguros e criptografados</h4>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-2xl mb-3">📋</div>
            <h4 className="text-white font-medium text-sm">Conformidade LGPD e CFM</h4>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-2xl mb-3">⭐</div>
            <h4 className="text-white font-medium text-sm">Suporte em português</h4>
          </div>
        </div>
      </div>
    </section>
  )
}
