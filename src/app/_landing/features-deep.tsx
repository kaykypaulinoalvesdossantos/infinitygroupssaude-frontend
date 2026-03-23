'use client'
import { CalendarDays, FileText, MessageSquare, DollarSign, Smartphone, ShieldCheck, Eye } from 'lucide-react'
import { useScrollAnimation } from './use-scroll-animation'

const FEATURES = [
  {
    id: 'agenda',
    icon: CalendarDays,
    title: 'Agenda visual com atualização em tempo real',
    desc: [
      'Visualize todos os profissionais lado a lado em uma grade interativa. Arraste e solte consultas, bloqueie horários e gerencie salas simultaneamente.',
      'Confirmação e lembrete automáticos via WhatsApp. Check-in pelo QR Code da recepção ou pelo celular do próprio paciente.'
    ],
    points: ['Múltiplos profissionais e salas', 'Lista de espera automática', 'Agendamento recorrente', 'Telemedicina integrada', 'App mobile'],
    mockup: (
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-im-border h-[380px] w-full max-w-[580px] lg:ml-auto">
        <div className="bg-im-navy h-10 flex items-center px-4 gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
          <div className="ml-4 flex-1 bg-white/10 rounded h-4 max-w-48" />
        </div>
        <div className="flex h-[340px] bg-im-mist p-4 gap-4 overflow-hidden">
          <div className="w-12 flex flex-col gap-12 pt-6 text-[10px] text-im-slate font-medium text-right pr-2 border-r border-black/10">
            <span>08:00</span><span>09:00</span><span>10:00</span><span>11:00</span>
          </div>
          <div className="flex-1 grid grid-cols-3 gap-3 relative pt-4 text-xs font-semibold">
            <div className="text-center text-im-navy opacity-50 mb-2">Sala 1</div>
            <div className="text-center text-im-navy opacity-50 mb-2">Sala 2</div>
            <div className="text-center text-im-navy opacity-50 mb-2">Virtual</div>
            
            <div className="absolute top-10 left-[7%] w-[25%] h-20 bg-im-teal/20 border border-im-teal/30 rounded-md p-2 shadow-sm"><div className="w-full h-2 bg-im-teal/50 rounded mb-1.5"/><div className="w-2/3 h-2 bg-im-teal/30 rounded"/></div>
            
            <div className="absolute top-24 left-[38%] w-[25%] h-24 bg-[#FEF3DC]/70 border border-[#FEF3DC] rounded-md p-2 shadow-sm"><div className="w-full h-2 bg-[#8A6318]/40 rounded mb-1.5"/><div className="w-3/4 h-2 bg-[#8A6318]/20 rounded"/></div>
            
            <div className="absolute top-40 left-[70%] w-[25%] h-20 bg-im-aqua border border-im-teal/50 rounded-md p-2 shadow-md z-10"><div className="w-full h-2 bg-im-teal/70 rounded mb-1.5"/><div className="flex items-center gap-1 mt-2 text-[8px] text-im-danger font-bold"><span className="w-1 h-1 rounded-full bg-im-danger animate-[pulse-badge_1s_infinite]"></span> AO VIVO</div></div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'prontuario',
    icon: FileText,
    title: 'Prontuário completo para cada especialidade',
    desc: [
      'Templates personalizados para mais de 17 especialidades: odontograma interativo, escalas psicológicas (PHQ-9, GAD-7), mapa postural, curvas de crescimento pediátrico e muito mais.',
      'Assinatura digital, versionamento automático e prontuário privado para psicologia e psiquiatria — tudo em conformidade com o CFM.'
    ],
    points: ['17+ especialidades', 'Assinatura digital', 'Histórico de versões', 'Salvo automaticamente', 'Conforme CFM e LGPD'],
    mockup: (
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-im-border h-[380px] w-full max-w-[580px] mr-auto flex">
        <div className="hidden sm:flex w-[80px] bg-im-mist p-3 flex-col items-center gap-4 border-r border-black/5">
          <div className="w-12 h-12 rounded-full bg-im-teal/20 mb-2" />
          <div className="w-8 h-8 rounded-md bg-[#FEF3DC] text-[8px] flex items-center justify-center font-bold text-[#8A6318]">ALRG</div>
          <div className="w-8 h-8 rounded-md bg-im-danger/10 text-[8px] flex items-center justify-center font-bold text-im-danger">RSC</div>
        </div>
        <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4 bg-white z-10">
          <div className="w-full h-1/3 bg-im-mist rounded-xl border border-black/5 p-4"><div className="w-24 h-3 bg-im-slate/30 rounded mb-4" /><div className="w-full h-2 bg-im-slate/20 rounded mb-2.5" /><div className="w-[80%] h-2 bg-im-slate/20 rounded" /></div>
          <div className="w-full flex-1 bg-im-mist rounded-xl border border-black/5 p-4 flex gap-4">
            <div className="w-1/2 h-full"><div className="w-32 h-3 bg-im-slate/30 rounded mb-4" /><div className="w-full h-2 bg-im-slate/20 rounded mb-2.5" /><div className="w-[60%] h-2 bg-im-slate/20 rounded" /></div>
            <div className="w-1/2 h-full bg-white rounded-lg border border-im-teal/20 p-3 flex flex-col justify-center"><div className="text-[10px] text-im-teal font-bold mb-3">Escala PHQ-9</div><div className="flex gap-1.5 mb-2"><div className="flex-1 h-4 bg-im-teal/10 rounded-sm"/><div className="w-4 h-4 rounded-full bg-im-teal/30"/></div><div className="flex gap-1.5"><div className="flex-1 h-4 bg-im-teal/10 rounded-sm"/><div className="w-4 h-4 rounded-full bg-im-teal/30"/></div></div>
          </div>
        </div>
        <div className="hidden md:flex w-[120px] bg-im-mist p-4 border-l border-black/5 flex-col gap-3">
          <div className="w-full h-8 bg-im-navy rounded-md" />
          <div className="w-full h-8 bg-white border border-black/10 rounded-md shadow-sm" />
          <div className="w-full h-8 bg-white border border-black/10 rounded-md shadow-sm" />
        </div>
      </div>
    )
  },
  {
    id: 'whatsapp',
    icon: MessageSquare,
    title: 'Comunicação automática pelo WhatsApp',
    desc: [
      'Confirmação, lembrete, resultado de exame, receita digital — tudo enviado automaticamente no momento certo, sem trabalho manual.',
      'Seu paciente responde SIM ou NÃO e a agenda é atualizada em tempo real. Configure os templates do jeito que quiser.'
    ],
    points: ['Confirmação automática', 'Lembrete configurável', 'Resultado de exame', 'Receitas digitais', 'Templates personalizáveis', 'Opt-out respeitado'],
    mockup: (
      <div className="relative bg-[#E5DDD5] rounded-2xl shadow-xl overflow-hidden border border-[#d1c7bc] h-[380px] w-full max-w-[400px] lg:ml-auto flex flex-col">
        <div className="bg-[#075E54] h-14 flex items-center px-4 gap-3 text-white">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-medium">IS</div>
          <div><p className="font-bold text-sm leading-tight">Infinity Saúde</p><p className="text-[10px] opacity-80">Conta comercial</p></div>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-end gap-3 pb-8">
          <div className="bg-white p-3 rounded-lg rounded-tl-none self-start max-w-[85%] shadow-sm relative text-[13px] text-[#303030] leading-snug">
            Olá Ana, sua consulta com a Dra. Marina amanhã às 09:30 está confirmada?
            <div className="mt-3 flex gap-2"><div className="flex-1 bg-[#F0F2F5] text-center py-1.5 rounded font-bold text-[#00A884] text-xs">SIM</div><div className="flex-1 bg-[#F0F2F5] text-center py-1.5 rounded font-bold text-[#EA0038] text-xs">NÃO</div></div>
          </div>
          <div className="bg-[#DCF8C6] p-2.5 rounded-lg rounded-tr-none self-end max-w-[70%] shadow-sm text-[13px] text-[#303030] flex items-end gap-2">
            SIM
            <span className="text-[10px] text-[#4FC3F7] font-bold">✓✓</span>
          </div>
          <div className="bg-white p-3 rounded-lg rounded-tl-none self-start max-w-[85%] shadow-sm text-[13px] text-[#303030] leading-snug">
            Ótimo! Consulta confirmada. Nos vemos amanhã às 09:30.
          </div>
          <div className="mx-auto bg-black/10 text-black/50 text-[10px] font-bold px-3 py-1 rounded-full mt-3 uppercase tracking-wide">Agenda atualizada automaticamente</div>
        </div>
      </div>
    )
  },
  {
    id: 'financeiro',
    icon: DollarSign,
    title: 'Financeiro completo com gestão de convênios',
    desc: [
      'Controle de receitas, despesas, inadimplência e repasse para profissionais. Dashboard em tempo real com gráficos de evolução.',
      'Faturamento TISS para convênios, emissão de NFS-e automática e relatórios exportáveis para o contador.'
    ],
    points: ['Dashboard financeiro', 'TISS para convênios', 'NFS-e automática', 'Repasse de profissionais', 'Relatório de inadimplência', 'Export contábil'],
    mockup: (
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-im-border h-[380px] w-full max-w-[580px] mr-auto flex flex-col">
        <div className="bg-im-navy h-12 flex items-center px-4"><span className="text-white font-medium text-sm">Dashboard Financeiro</span></div>
        <div className="p-4 sm:p-6 flex-1 bg-im-mist flex flex-col gap-4 sm:gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded-xl border border-black/5 shadow-sm"><div className="w-16 h-2 bg-im-slate/20 rounded mb-3"/><div className="w-full h-4 bg-im-navy rounded"/></div>
            <div className="bg-white p-3 rounded-xl border border-black/5 shadow-sm"><div className="w-16 h-2 bg-im-slate/20 rounded mb-3"/><div className="w-full h-4 bg-[#FEBC2E] rounded"/></div>
            <div className="bg-white p-3 rounded-xl border border-black/5 shadow-sm"><div className="w-16 h-2 bg-im-slate/20 rounded mb-3"/><div className="w-full h-4 bg-im-teal rounded"/></div>
            <div className="bg-white p-3 rounded-xl border border-black/5 shadow-sm"><div className="w-16 h-2 bg-im-slate/20 rounded mb-3"/><div className="w-full h-4 bg-im-danger rounded"/></div>
          </div>
          <div className="hidden sm:flex bg-white rounded-xl border border-black/5 shadow-sm p-4 items-end gap-3 h-28">
            <div className="w-full h-[40%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
            <div className="w-full h-[60%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
            <div className="w-full h-[30%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
            <div className="w-full h-[80%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
            <div className="w-full h-[50%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
            <div className="w-full h-[100%] bg-im-teal/20 rounded-t-md relative"><div className="absolute w-full h-1 bg-im-teal top-0 rounded-t-sm"/></div>
          </div>
          <div className="bg-white rounded-xl border border-black/5 flex flex-col shadow-sm divide-y divide-black/5 flex-1">
            <div className="p-3 sm:p-4 flex items-center justify-between"><div className="w-32 h-3 bg-im-slate/20 rounded"/><div className="w-12 h-4 bg-im-success/20 rounded-sm"/></div>
            <div className="p-3 sm:p-4 flex items-center justify-between"><div className="w-40 h-3 bg-im-slate/20 rounded"/><div className="w-16 h-4 bg-[#FEBC2E]/20 rounded-sm"/></div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'portal',
    icon: Smartphone,
    title: 'Portal e app para seu paciente',
    desc: [
      'Cada clínica tem seu portal exclusivo. O paciente acessa pelo computador ou pelo app mobile (iOS e Android), sem precisar instalar nada para usar no navegador.',
      'Consultas, exames, receitas e documentos em um só lugar. Agendamento online 24h por dia.'
    ],
    points: ['App iOS e Android', 'Agendamento online 24h', 'Exames e receitas', 'Login por WhatsApp (sem senha)', 'Múltiplas clínicas', 'LGPD compliant'],
    mockup: (
      <div className="relative mx-auto bg-im-navy rounded-[36px] shadow-2xl p-2 w-[240px] h-[460px] lg:ml-auto">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-im-navy rounded-b-xl z-20 flex justify-center items-end pb-1"><div className="w-8 h-1.5 bg-black/50 rounded-full" /></div>
        {/* Screen */}
        <div className="bg-im-warm w-full h-full rounded-[28px] overflow-hidden relative">
          <div className="bg-im-navy p-5 pt-8 pb-10"><h4 className="text-white text-lg font-serif">Olá, Ana ✋</h4></div>
          <div className="px-4 -mt-6">
            <div className="bg-im-teal text-white p-4 rounded-xl shadow-lg mb-4">
              <p className="text-[10px] font-bold uppercase tracking-wide opacity-80 mb-2">Próxima consulta</p>
              <p className="font-bold text-sm">15 Mar, 10:00</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-xl shadow-sm border border-black/[0.03]"><div className="w-8 h-8 rounded-full bg-im-aqua mb-2"/><div className="w-12 h-2 bg-im-slate/20 rounded"/></div>
              <div className="bg-white p-3 rounded-xl shadow-sm border border-black/[0.03]"><div className="w-8 h-8 rounded-full bg-im-aqua mb-2"/><div className="w-12 h-2 bg-im-slate/20 rounded"/></div>
              <div className="bg-white p-3 rounded-xl shadow-sm border border-black/[0.03]"><div className="w-8 h-8 rounded-full bg-im-aqua mb-2"/><div className="w-12 h-2 bg-im-slate/20 rounded"/></div>
              <div className="bg-white p-3 rounded-xl shadow-sm border border-black/[0.03]"><div className="w-8 h-8 rounded-full bg-im-aqua mb-2"/><div className="w-12 h-2 bg-im-slate/20 rounded"/></div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'seguranca',
    icon: ShieldCheck,
    title: 'Segurança, conformidade e tranquilidade',
    desc: [
      'Dados criptografados em repouso e em trânsito. Infraestrutura com 99,9% de uptime. Logs de auditoria em toda ação clínica.',
      '100% em conformidade com a LGPD, CFM e regulamentações de saúde. Prontuários mantidos pelo prazo legal de 20 anos.'
    ],
    points: ['Criptografia ponta a ponta', 'Logs de auditoria', 'Conformidade LGPD', 'Backup automático diário', '99,9% uptime', 'Prazo legal CFM'],
    mockup: (
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-im-border h-[380px] w-full max-w-[580px] mr-auto flex items-center justify-center p-4 sm:p-8 bg-im-mist">
        <div className="w-full max-w-sm bg-white rounded-xl border border-black/5 shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="px-3 py-1.5 bg-im-navy text-white text-[10px] font-bold rounded uppercase tracking-wide">99,9% Uptime</div>
            <div className="px-3 py-1 bg-im-success/10 text-im-success border border-im-success/20 text-[10px] font-bold rounded uppercase tracking-wide flex items-center gap-1.5"><ShieldCheck size={14}/> LGPD Compliant</div>
          </div>
          <div className="text-xs font-bold text-im-slate uppercase tracking-wide mb-4">Logs de Auditoria Recentes</div>
          <div className="space-y-5 relative before:absolute before:inset-y-0 before:left-2 before:w-[2px] before:bg-im-border/50">
            <div className="flex gap-4 relative">
              <div className="w-4 h-4 rounded-full bg-im-teal border-[3px] border-white shrink-0 shadow-sm flex items-center justify-center z-10"><Eye size={6} className="text-white"/></div>
              <div><p className="text-sm text-im-navy font-bold">Dr. João visualizou prontuário</p><p className="text-[11px] text-im-slate mt-0.5">14:30 · IP 192.168.1.5</p></div>
            </div>
            <div className="flex gap-4 relative">
              <div className="w-4 h-4 rounded-full bg-im-slate/20 border-[3px] border-white shrink-0 shadow-sm z-10"/>
              <div><p className="text-sm text-im-navy font-bold">Maria Clara editou agenda</p><p className="text-[11px] text-im-slate mt-0.5">13:15</p></div>
            </div>
            <div className="flex gap-4 relative">
              <div className="w-4 h-4 rounded-full bg-im-slate/20 border-[3px] border-white shrink-0 shadow-sm z-10"/>
              <div><p className="text-sm text-im-navy font-bold">Backup automático realizado</p><p className="text-[11px] text-im-slate mt-0.5">02:00</p></div>
            </div>
          </div>
        </div>
      </div>
    )
  }
]

export default function FeaturesDeep() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="funcionalidades" className="bg-im-mist py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className={`text-center mb-24 animate-on-scroll ${isVisible ? 'visible' : ''}`} ref={ref}>
          <span className="text-[10px] font-bold uppercase tracking-widest text-im-teal mb-4 block">Funcionalidades</span>
          <h2 className="font-serif text-[32px] md:text-[44px] text-im-navy leading-[1.2]">
            Tudo que sua clínica precisa,<br className="hidden md:block"/>em um só sistema
          </h2>
        </div>

        <div className="flex flex-col gap-24 lg:gap-32">
          {FEATURES.map((feat, index) => {
            const isLeft = index % 2 === 0
            return (
              <div key={feat.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Texto */}
                <div className={`order-2 ${isLeft ? 'lg:order-1' : 'lg:order-2'} animate-on-scroll ${isVisible ? 'visible' : ''}`}>
                  <div className="w-16 h-16 rounded-2xl bg-im-teal/10 flex items-center justify-center text-im-teal mb-8">
                    <feat.icon size={32} />
                  </div>
                  <h3 className="font-serif text-[28px] md:text-[36px] text-im-navy mb-6 leading-[1.2]">
                    {feat.title}
                  </h3>
                  <div className="space-y-4 mb-8">
                    {feat.desc.map((p, i) => <p key={i} className="text-im-slate leading-relaxed">{p}</p>)}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {feat.points.map((point, i) => (
                      <span key={i} className="inline-flex items-center text-[13px] font-medium text-im-navy bg-white px-3 py-1.5 rounded-full border border-black/5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-im-teal mr-2" />
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Mockup */}
                <div className={`order-1 ${isLeft ? 'lg:order-2' : 'lg:order-1'} animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
                  {feat.mockup}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
