'use client'
import { useState } from 'react'
import { WHATSAPP_URL } from './constants'
import { Building2, Stethoscope, Heart, Check } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

const TABS = [
  { id: 'gestores', label: 'Gestores de Clínica' },
  { id: 'profissionais', label: 'Profissionais de Saúde' },
  { id: 'pacientes', label: 'Pacientes' }
]

export default function Audiences() {
  const [activeTab, setActiveTab] = useState<'gestores' | 'profissionais' | 'pacientes'>('gestores')
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="para-quem" className="bg-im-mist py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8" ref={ref}>
        
        <div className={`text-center mb-12 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Para quem é</span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-im-navy leading-[1.2]">
            Uma solução para toda a jornada de saúde
          </h2>
        </div>

        {/* Tabs Desktop & Mobile */}
        <div className={`flex flex-wrap justify-center gap-2 md:gap-4 mb-16 animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-im-navy text-white shadow-md'
                  : 'bg-white text-im-slate hover:bg-im-border/50 border border-transparent hover:border-im-teal/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className={`bg-white rounded-[24px] md:rounded-[32px] shadow-xl border border-black/5 p-8 md:p-12 overflow-hidden animate-on-scroll delay-2 ${isVisible ? 'visible' : ''}`}>
          
          {/* GESTORES */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-opacity duration-500 ${activeTab === 'gestores' ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
            <div className="flex flex-col items-start justify-center">
              <div className="w-12 h-12 rounded-2xl bg-im-teal/10 flex items-center justify-center text-im-teal mb-6">
                <Building2 size={24} />
              </div>
              <h3 className="font-serif text-3xl text-im-navy mb-4">Controle total da sua clínica em um só lugar</h3>
              <p className="text-im-slate mb-8 leading-relaxed">Gerencie agenda, financeiro, convênios e equipe com relatórios em tempo real. Tome decisões com dados, não com intuição.</p>
              
              <ul className="space-y-4 mb-10 w-full">
                {['Agenda visual com múltiplos profissionais e salas', 'Dashboard financeiro: receita, inadimplência e projeções', 'Gestão de convênios e faturamento TISS', 'Controle de estoque de materiais e medicamentos', 'Relatórios de ocupação, produção e NPS', 'Múltiplas unidades em um só sistema'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-im-navy">
                    <Check size={18} className="text-im-teal shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block bg-im-teal text-white font-medium px-8 py-3.5 rounded-[8px] hover:bg-[#085E53] transition-colors">
                Quero saber mais
              </a>
            </div>
            
            <div className="relative bg-im-mist rounded-2xl p-6 lg:p-8 flex items-center justify-center min-h-[400px]">
              <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl border border-black/5 overflow-hidden flex flex-col pt-1">
                <div className="p-5 border-b border-black/5">
                  <h4 className="text-im-navy font-bold text-sm">Dashboard Financeiro</h4>
                </div>
                <div className="p-5 space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-im-mist rounded-xl p-3 border border-black/5">
                      <p className="text-[10px] text-im-slate uppercase font-bold mb-1">Receita mês</p>
                      <p className="text-im-navy font-serif text-lg leading-none">R$ 142k</p>
                    </div>
                    <div className="bg-im-mist rounded-xl p-3 border border-black/5">
                      <p className="text-[10px] text-im-slate uppercase font-bold mb-1">Consultas</p>
                      <p className="text-im-navy font-serif text-lg leading-none">1.284</p>
                    </div>
                  </div>
                  <div className="bg-im-mist rounded-xl p-3 border border-black/5 pb-4">
                    <div className="flex justify-between mb-2">
                      <p className="text-[10px] text-im-slate uppercase font-bold">Taxa de retorno</p>
                      <p className="text-[10px] text-im-success font-bold">85%</p>
                    </div>
                    <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-im-teal rounded-full" />
                    </div>
                  </div>
                  <div className="pt-2 flex items-end gap-2 h-20 px-1">
                    <div className="flex-1 bg-im-teal/20 rounded-t-md h-[40%]" />
                    <div className="flex-1 bg-im-teal/40 rounded-t-md h-[60%]" />
                    <div className="flex-1 bg-im-teal/60 rounded-t-md h-[80%]" />
                    <div className="flex-1 bg-im-teal rounded-t-md h-[100%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PROFISSIONAIS */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-opacity duration-500 ${activeTab === 'profissionais' ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
            <div className="flex flex-col items-start justify-center">
              <div className="w-12 h-12 rounded-2xl bg-im-teal/10 flex items-center justify-center text-im-teal mb-6">
                <Stethoscope size={24} />
              </div>
              <h3 className="font-serif text-3xl text-im-navy mb-4">Foque no paciente. Deixe a burocracia com a gente.</h3>
              <p className="text-im-slate mb-8 leading-relaxed">Prontuário eletrônico completo com templates por especialidade, prescrições digitais, laudos e telemedicina integrada.</p>
              
              <ul className="space-y-4 mb-10 w-full">
                {['Prontuário com template para sua especialidade', 'Odontograma, escalas psicológicas, mapa postural e muito mais', 'Prescrições e atestados com assinatura digital', 'Telemedicina integrada sem app adicional', 'Acesso pelo celular (iOS e Android)', 'Histórico completo do paciente em segundos'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-im-navy">
                    <Check size={18} className="text-im-teal shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block bg-im-teal text-white font-medium px-8 py-3.5 rounded-[8px] hover:bg-[#085E53] transition-colors">
                Quero testar
              </a>
            </div>
            
            <div className="relative bg-im-mist rounded-2xl p-6 lg:p-8 flex items-center justify-center min-h-[400px]">
              <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-black/5 overflow-hidden">
                <div className="bg-im-navy p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-im-teal text-white flex items-center justify-center text-sm font-bold">MC</div>
                    <div>
                      <p className="text-white font-medium text-sm">Maria Clara Souza</p>
                      <p className="text-white/60 text-xs mt-0.5">34 anos · Tipo O+</p>
                    </div>
                  </div>
                  <span className="bg-im-success/20 text-im-success text-[10px] font-bold px-2 py-1 rounded">SALVO · 14:32</span>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-im-slate uppercase mb-2">Queixa principal</p>
                    <div className="w-full h-16 bg-im-mist rounded-lg border border-black/5 p-3">
                      <div className="w-[80%] h-2 bg-im-slate/20 rounded mb-2" />
                      <div className="w-[60%] h-2 bg-im-slate/20 rounded" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-im-slate uppercase mb-2">Diagnóstico (CID)</p>
                    <div className="w-full h-10 bg-im-mist rounded-lg border border-black/5 p-3 flex items-center">
                      <div className="w-12 h-4 bg-im-teal/20 rounded mr-3" />
                      <div className="w-[50%] h-2 bg-im-slate/20 rounded" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-im-slate uppercase mb-2">Conduta / Receita</p>
                    <div className="w-full h-24 bg-im-mist rounded-lg border border-black/5 p-3">
                      <div className="w-[40%] h-2 bg-im-slate/20 rounded mb-3" />
                      <div className="w-[70%] h-2 bg-im-slate/20 rounded mb-2" />
                      <div className="w-[50%] h-2 bg-im-slate/20 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PACIENTES */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-opacity duration-500 ${activeTab === 'pacientes' ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
            <div className="flex flex-col items-start justify-center">
              <div className="w-12 h-12 rounded-2xl bg-im-teal/10 flex items-center justify-center text-im-teal mb-6">
                <Heart size={24} />
              </div>
              <h3 className="font-serif text-3xl text-im-navy mb-4">Seu histórico de saúde, sempre ao alcance da mão</h3>
              <p className="text-im-slate mb-8 leading-relaxed">Portal exclusivo para acompanhar consultas, receber resultados de exames e acessar receitas — pelo celular ou computador.</p>
              
              <ul className="space-y-4 mb-10 w-full">
                {['Agendar consultas online, a qualquer hora', 'Receber confirmação e lembrete pelo WhatsApp', 'Acessar resultados de exames assim que liberados', 'Baixar receitas e atestados digitais', 'Histórico completo em todas as clínicas', 'App gratuito para iOS e Android'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-im-navy">
                    <Check size={18} className="text-im-teal shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#como-funciona" className="inline-block bg-im-teal text-white font-medium px-8 py-3.5 rounded-[8px] hover:bg-[#085E53] transition-colors">
                Ver como funciona
              </a>
            </div>
            
            <div className="relative bg-im-mist rounded-2xl p-6 lg:p-8 flex items-center justify-center min-h-[400px]">
              {/* Celular Mockup */}
              <div className="relative mx-auto bg-im-navy rounded-[36px] shadow-2xl p-2" style={{ width: 260, height: 500 }}>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-im-navy rounded-b-xl z-20 flex justify-center items-end pb-1">
                  <div className="w-12 h-1.5 bg-black/50 rounded-full" />
                </div>
                {/* Tela */}
                <div className="bg-im-warm w-full h-full rounded-[28px] overflow-hidden relative">
                  <div className="bg-im-navy p-5 pt-8 pb-12 rounded-b-[24px]">
                    <p className="text-white/70 text-xs mb-1">Boa tarde,</p>
                    <p className="text-white font-serif text-xl">Ana Costa</p>
                  </div>
                  
                  <div className="px-5 -mt-8 relative z-10 space-y-4">
                    <div className="bg-white rounded-xl shadow-lg p-4">
                      <p className="text-[10px] font-bold text-im-teal uppercase mb-2 tracking-wide">Próxima Consulta</p>
                      <p className="text-im-navy font-bold text-sm mb-0.5">Amanhã, 14:00</p>
                      <p className="text-im-slate text-xs mb-3">Dra. Marina Ferreira</p>
                      <button className="w-full py-1.5 bg-im-mist text-im-navy text-xs font-bold rounded-md">Ver detalhes</button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-xl shadow-sm p-4 text-center border border-black/[0.03]">
                        <div className="w-8 h-8 mx-auto bg-im-aqua text-im-teal rounded-full flex items-center justify-center mb-2 text-xs">📅</div>
                        <p className="text-[10px] font-bold text-im-navy">Consultas</p>
                      </div>
                      <div className="bg-white rounded-xl shadow-sm p-4 text-center border border-black/[0.03]">
                        <div className="w-8 h-8 mx-auto bg-im-aqua text-im-teal rounded-full flex items-center justify-center mb-2 text-xs">📋</div>
                        <p className="text-[10px] font-bold text-im-navy">Exames</p>
                      </div>
                      <div className="bg-white rounded-xl shadow-sm p-4 text-center border border-black/[0.03]">
                        <div className="w-8 h-8 mx-auto bg-im-aqua text-im-teal rounded-full flex items-center justify-center mb-2 text-xs">💊</div>
                        <p className="text-[10px] font-bold text-im-navy">Receitas</p>
                      </div>
                      <div className="bg-white rounded-xl shadow-sm p-4 text-center border border-black/[0.03]">
                        <div className="w-8 h-8 mx-auto bg-im-aqua text-im-teal rounded-full flex items-center justify-center mb-2 text-xs">📄</div>
                        <p className="text-[10px] font-bold text-im-navy">Docs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
