'use client'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

const QUESTIONS = [
  {
    q: 'Preciso instalar algum programa?',
    a: 'Não. O Infinity Saúde é 100% online. Funciona em qualquer navegador moderno (Chrome, Safari, Firefox) no computador ou celular. Para o app mobile dos pacientes, há versão iOS e Android disponível.'
  },
  {
    q: 'Meus dados ficam seguros?',
    a: 'Sim. Todos os dados são criptografados em repouso e em trânsito. Nossa infraestrutura tem backup automático diário e 99,9% de uptime. Somos 100% conformes com a LGPD e as resoluções do CFM.'
  },
  {
    q: 'Funciona para qualquer especialidade médica?',
    a: 'Sim. Temos templates exclusivos para mais de 17 especialidades, incluindo odontologia, psicologia, fisioterapia, nutrição, pediatria e muitas outras. Não encontrou a sua? Fale conosco — desenvolvemos sob demanda.'
  },
  {
    q: 'Como funciona a integração com o WhatsApp?',
    a: 'Usamos a API oficial do WhatsApp Business. Você conecta o número da clínica e o sistema passes a enviar confirmações, lembretes e resultados automaticamente. O paciente responde SIM/NÃO e a agenda atualiza em tempo real.'
  },
  {
    q: 'Funciona com convênios de saúde?',
    a: 'Sim. Os planos Profissional e Clínica incluem o módulo TISS completo para geração de guias, envio de lotes XML e controle de glosas para os principais convênios do Brasil.'
  },
  {
    q: 'Posso migrar os dados do sistema que uso hoje?',
    a: 'Sim. Nossa equipe de suporte auxilia na migração de dados de outros sistemas. O processo é feito com cuidado para garantir que nenhum histórico de paciente seja perdido.'
  },
  {
    q: 'E se eu quiser cancelar?',
    a: 'Você pode cancelar a qualquer momento, sem multa e sem burocracia. Seus dados ficam disponíveis para exportação por 90 dias após o cancelamento.'
  },
  {
    q: 'Como é o suporte?',
    a: 'Todos os planos têm acesso à base de conhecimento e chat no sistema. O plano Profissional inclui suporte via WhatsApp em horário comercial. O plano Clínica tem suporte prioritário e Customer Success dedicado.'
  }
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="bg-im-mist py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 md:px-8" ref={ref}>
        <div className={`text-center mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Dúvidas Frequentes</span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-im-navy leading-[1.2]">
            Tem dúvidas? A gente explica.
          </h2>
        </div>

        <div className={`space-y-4 animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div 
                key={index}
                className={`bg-white rounded-[20px] transition-all duration-300 border overflow-hidden ${isOpen ? 'shadow-lg border-im-teal/20' : 'shadow-sm border-black/5 hover:border-black/10 hover:shadow-md'}`}
              >
                <button
                  className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => toggle(index)}
                >
                  <span className={`font-semibold md:text-lg pr-4 ${isOpen ? 'text-im-teal' : 'text-im-navy'}`}>{item.q}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${isOpen ? 'bg-im-teal text-white rotate-45' : 'bg-im-mist text-im-slate'}`}>
                    <Plus size={20} />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out`}
                  style={{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 text-im-slate text-sm md:text-base leading-relaxed border-t border-black/5 mt-2 pt-4 md:pt-6">
                    {item.a}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
