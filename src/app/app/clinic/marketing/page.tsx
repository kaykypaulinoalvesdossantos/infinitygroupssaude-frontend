'use client'

import React, { useState } from 'react'
import { ShieldAlert, Plus, MessageCircle, Mail, BarChart3, AlertTriangle, X, CheckCircle2, ChevronRight, MessageSquare, Send } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { PageHeader } from '@/components/shared/page-header'
import { Button } from '@/components/atoms/action/button'
import { Badge } from '@/components/atoms/data-display/badge'
import { Input } from '@/components/atoms/form/input'
import { Textarea } from '@/components/atoms/form/textarea'
import { FormField } from '@/components/molecules/form/form-field'

// Tela Guard
const WHATSAPP_URL = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20ativar%20o%20Módulo%20de%20Marketing%20e%20NPS.'

export default function MarketingPage() {
  const { user } = useAuth() as any
  const features = user?.clinic?.plan?.features || { marketing: true }
  
  const [activeTab, setActiveTab] = useState<'CAMPAIGNS' | 'NPS'>('CAMPAIGNS')

  if (features.marketing === false) {
    return (
      <div className="flex flex-col items-center justify-center p-12 lg:p-24 bg-im-mist/50 min-h-[500px] border border-black/5 rounded-[32px] mt-8 max-w-4xl mx-auto shadow-sm animate-[fadeIn_0.5s]">
         <div className="w-20 h-20 bg-im-aqua text-im-teal rounded-full flex items-center justify-center mb-6 shadow-inner">
           <ShieldAlert size={40} />
         </div>
         <h2 className="font-serif text-3xl text-im-navy mb-2 text-center">NPS & Marketing Indisponível</h2>
         <p className="text-[15px] font-medium text-im-slate max-w-md text-center mb-8">
           A retenção avançada por campanhas diretas no WhatsApp e captação de satisfação NPS exige o plano Clínica Avançada.
         </p>
         <Button onClick={() => window.open(WHATSAPP_URL, '_blank')} className="h-14 px-8 text-[15px] font-bold shadow-lg bg-[#25D366] hover:bg-[#20bd5a] text-white border-transparent">
           Falar com consultor
         </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-[fadeIn_0.3s]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-black/5 pb-2">
         <PageHeader title="Marketing & Retenção" subtitle="Engaje seus pacientes com campanhas dinâmicas e monitore a qualidade via NPS." />
         
         <div className="flex items-center gap-2 overflow-x-auto pb-6 scrollbar-hide">
            <TabButton active={activeTab === 'CAMPAIGNS'} onClick={() => setActiveTab('CAMPAIGNS')}>Campanhas</TabButton>
            <TabButton active={activeTab === 'NPS'} onClick={() => setActiveTab('NPS')}>NPS Satisfaction</TabButton>
         </div>
      </div>

      <div className="flex flex-col relative w-full overflow-hidden min-h-[500px]">
         {activeTab === 'CAMPAIGNS' && <CampaignsTab />}
         {activeTab === 'NPS' && <NpsTab />}
      </div>
    </div>
  )
}

function TabButton({ active, onClick, children }: { active: boolean, onClick: () => void, children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-5 py-2.5 rounded-2xl text-[14px] font-bold whitespace-nowrap transition-all flex items-center shrink-0 ${active ? 'bg-im-teal text-white shadow-md' : 'bg-transparent text-im-slate hover:bg-black/5'}`}>
      {children}
    </button>
  )
}


// --- TAB 1: CAMPANHAS ---
function CampaignsTab() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const mockCampaigns = [
    { id: '1', name: 'Feliz Aniversário (Maio)', channel: 'WHATSAPP', target: 'Aniversariantes do Mês', status: 'SENT', sent: 154, delivered: 150, read: 142 },
    { id: '2', name: 'Resgate Preventivo - Odonto', channel: 'WHATSAPP', target: 'Inativos +90d', status: 'DRAFT', sent: 0, delivered: 0, read: 0 },
    { id: '3', name: 'Check-up de Inverno', channel: 'EMAIL', target: 'Todos (Base Ativa)', status: 'SCHEDULED', sent: 0, delivered: 0, read: 0 }
  ]

  const getStatusBadge = (status: string) => {
     switch(status) {
       case 'SENT': return <Badge variant="success">Enviada</Badge>
       case 'DRAFT': return <Badge variant="neutral">Rascunho</Badge>
       case 'SCHEDULED': return <Badge variant="info">Agendada</Badge>
       default: return <Badge variant="danger">Falha</Badge>
     }
  }

  return (
    <div className="flex flex-col gap-6 animate-[fadeInUp_0.4s]">
       <div className="flex justify-end">
          <Button onClick={() => setDrawerOpen(true)} className="shadow-md">
            <Plus size={16} className="mr-2" /> Nova Campanha
          </Button>
       </div>

       <div className="grid grid-cols-1 gap-4">
          {mockCampaigns.map(c => (
            <div key={c.id} className="bg-white border-2 border-black/5 p-6 rounded-[24px] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-im-teal/30 transition-colors">
               <div className="flex gap-4 items-start w-full md:w-1/3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${c.channel === 'WHATSAPP' ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-im-navy/10 text-im-navy'}`}>
                    {c.channel === 'WHATSAPP' ? <MessageCircle size={24} /> : <Mail size={24} />}
                  </div>
                  <div className="flex flex-col gap-1">
                     <h3 className="font-bold text-im-navy text-lg leading-tight">{c.name}</h3>
                     <span className="text-[13px] font-medium text-im-slate">Alvo: {c.target}</span>
                  </div>
               </div>

               <div className="flex flex-col w-full md:w-1/4 gap-2">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(c.status)}
                  </div>
                  {c.status === 'SENT' && (
                    <div className="flex items-center gap-4 text-[11px] font-extrabold text-im-slate uppercase tracking-widest mt-1">
                       <span title="Enviadas"><Send size={12} className="inline mr-1"/>{c.sent}</span>
                       <span title="Entregues"><CheckCircle2 size={12} className="inline mr-1 text-im-teal"/>{c.delivered}</span>
                       <span title="Lidas"><MessageSquare size={12} className="inline mr-1 text-im-info"/>{c.read}</span>
                    </div>
                  )}
               </div>

               <div className="flex gap-2 w-full md:w-auto">
                  {c.status === 'DRAFT' && <Button variant="outline" className="flex-1 md:flex-none">Editar</Button>}
                  {c.status === 'DRAFT' && <Button className="flex-1 md:flex-none">Enviar Agora</Button>}
                  {c.status === 'SCHEDULED' && <Button variant="outline" className="flex-1 md:flex-none">Cancelar Agendamento</Button>}
                  {c.status === 'SENT' && <Button variant="outline" className="flex-1 md:flex-none">Ver Relatório</Button>}
               </div>
            </div>
          ))}
       </div>

       {/* CAMPAIGN DRAWER MOCK OVERLAY */}
       {drawerOpen && (
         <>
           <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-40 transition-opacity" onClick={() => setDrawerOpen(false)} />
           <div className="fixed top-0 right-0 bottom-0 w-full max-w-[480px] bg-white z-50 shadow-2xl flex flex-col pt-16 animate-[slideInRight_0.4s_ease-out]">
              <div className="flex items-center justify-between p-6 border-b border-black/5 bg-white shrink-0">
                 <h2 className="font-serif text-2xl text-im-navy">Setup de Campanha</h2>
                 <button onClick={() => setDrawerOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-im-mist text-im-slate transition-colors"><X size={20}/></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 scrollbar-hide">
                 <FormField label="Nome de Controle (Interno)"><Input placeholder="Ex: Black Friday 2024" /></FormField>
                 
                 <FormField label="Canal de Disparo">
                    <div className="flex gap-2">
                       <button className="flex-1 h-12 rounded-xl flex items-center justify-center gap-2 border-2 border-[#25D366] bg-[#25D366]/5 font-bold text-[#20bd5a]"><MessageCircle size={18} /> WhatsApp</button>
                       <button className="flex-1 h-12 rounded-xl flex items-center justify-center gap-2 border-2 border-black/5 bg-im-mist hover:bg-black/5 font-bold text-im-slate transition-colors"><Mail size={18} /> E-mail</button>
                    </div>
                 </FormField>

                 <FormField label="Público / Segmentação">
                    <select className="h-12 w-full rounded-xl border border-black/10 bg-white text-im-navy font-bold px-3 focus:ring-2 focus:ring-im-teal focus:outline-none">
                       <option>Todos (Consentimento Ativo)</option>
                       <option>Inativos há +90 dias</option>
                       <option>Aniversariantes do Mês</option>
                       <option>Filtro por Especialidade...</option>
                    </select>
                 </FormField>

                 <FormField label="Mensagem">
                    <Textarea rows={6} placeholder="Olá {{paciente_nome}}! Temos uma novidade na {{clinica_nome}}..." className="resize-none" defaultValue={"Olá {{paciente_nome}}, percebemos que faz um tempo desde sua última consulta em {{clinica_nome}}. \n\nQue tal um novo Check-up?"} />
                 </FormField>

                 <div className="bg-[#25D366]/5 p-4 rounded-[20px] border border-[#25D366]/20 flex flex-col gap-2 relative shadow-inner">
                    <span className="text-[10px] uppercase font-extrabold text-[#25D366] tracking-widest absolute -top-2.5 bg-white px-2 left-4">Preview Dinâmico</span>
                    <p className="text-[14px] font-medium text-im-navy leading-relaxed">Olá <strong className="text-im-teal bg-im-teal/10 px-1 rounded">João Silva</strong>, percebemos que faz um tempo desde sua última consulta em <strong className="text-im-teal bg-im-teal/10 px-1 rounded">Infinity Saúde</strong>.<br/><br/>Que tal um novo Check-up?</p>
                 </div>

                 <FormField label="Agendamento do Disparo">
                    <select className="h-12 w-full rounded-xl border border-black/10 bg-white text-im-navy font-bold px-3 focus:ring-2 focus:ring-im-teal focus:outline-none">
                       <option>Enviar Imediatamente</option>
                       <option>Agendar Data/Hora Especial</option>
                    </select>
                 </FormField>

                 <div className="bg-[#E8A020]/10 p-4 rounded-xl border border-[#E8A020]/20 flex items-start gap-3 mt-auto">
                    <AlertTriangle size={18} className="text-[#E8A020] shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-im-navy">Conforme a LGPD, a campanha será disparada <strong>apenas</strong> para pacientes com consentimento de marketing ativo.</span>
                 </div>
              </div>

              <div className="p-6 border-t border-black/5 flex justify-end gap-3 bg-white shrink-0">
                 <Button variant="outline" className="flex-1" onClick={() => setDrawerOpen(false)}>Rascunho</Button>
                 <Button className="flex-1" onClick={() => setDrawerOpen(false)}><Send size={16} className="mr-2"/> Enviar</Button>
              </div>
           </div>
         </>
       )}
    </div>
  )
}


// --- TAB 2: NPS ---
function NpsTab() {
  const [filterPeriod, setFilterPeriod] = useState('30D')

  return (
    <div className="flex flex-col gap-10 animate-[fadeInUp_0.4s]">
       
       {/* DASHBOARD HEADER NUMBERS */}
       <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative">
          
          <div className="md:col-span-4 bg-white border-2 border-black/5 p-8 rounded-[32px] shadow-sm flex flex-col items-center justify-center text-center hover:border-im-teal/30 transition-colors">
             <span className="font-serif text-[64px] text-im-teal leading-none tracking-tight mb-2">82</span>
             <Badge variant="success" className="mb-2">Zona de Excelência</Badge>
             <span className="text-[14px] font-bold text-im-slate uppercase tracking-widest">NPS Atual</span>
          </div>

          <div className="md:col-span-8 bg-white border-2 border-black/5 p-8 rounded-[32px] shadow-sm flex flex-col justify-center gap-6">
             <div className="flex justify-between items-center mb-2">
                <span className="text-[13px] font-bold text-im-navy uppercase tracking-widest">Distribuição de Notas</span>
                <select value={filterPeriod} onChange={e => setFilterPeriod(e.target.value)} className="h-8 rounded-lg bg-im-mist text-[12px] font-bold px-2 text-im-slate outline-none">
                  <option value="7D">Últimos 7 Dias</option>
                  <option value="30D">Últimos 30 Dias</option>
                  <option value="1Y">Último Ano</option>
                </select>
             </div>
             
             {/* Barras de Proporcao */}
             <div className="flex flex-col gap-4 w-full">
                
                <div className="flex items-center gap-4 w-full group">
                   <div className="w-24 text-[12px] font-bold text-im-success drop-shadow-sm text-right shrink-0">Promotores (9-10)</div>
                   <div className="flex-1 h-3 bg-im-mist rounded-full overflow-hidden"><div className="h-full bg-im-success rounded-full w-[85%] transition-all" /></div>
                   <div className="w-10 text-[12px] font-bold text-im-navy shrink-0">85%</div>
                </div>

                <div className="flex items-center gap-4 w-full group">
                   <div className="w-24 text-[12px] font-bold text-[#E8A020] drop-shadow-sm text-right shrink-0">Neutros (7-8)</div>
                   <div className="flex-1 h-3 bg-im-mist rounded-full overflow-hidden"><div className="h-full bg-[#E8A020] rounded-full w-[12%] transition-all" /></div>
                   <div className="w-10 text-[12px] font-bold text-im-navy shrink-0">12%</div>
                </div>

                <div className="flex items-center gap-4 w-full group">
                   <div className="w-24 text-[12px] font-bold text-im-danger drop-shadow-sm text-right shrink-0">Detratores (0-6)</div>
                   <div className="flex-1 h-3 bg-im-mist rounded-full overflow-hidden"><div className="h-full bg-im-danger rounded-full w-[3%] transition-all" /></div>
                   <div className="w-10 text-[12px] font-bold text-im-navy shrink-0">3%</div>
                </div>

             </div>
          </div>

       </div>

       {/* FEEDBACK RECENTE */}
       <div className="flex flex-col gap-4">
          <h3 className="font-serif text-2xl text-im-navy border-b border-black/5 pb-2">Feedbacks Recentes</h3>
          
          <div className="flex flex-col gap-3">
             
             {/* Item 1 - Promotor */}
             <div className="bg-white p-5 rounded-[24px] border-2 border-black/5 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-im-success text-white font-bold font-serif text-xl rounded-full flex items-center justify-center shrink-0 shadow-md ring-4 ring-im-success/10">10</div>
                <div className="flex flex-col">
                   <p className="font-medium text-[15px] text-im-navy leading-relaxed mb-3">"Atendimento maravilhoso, a Dra. Maria foi super atenciosa com minha filha. A estrutura da clínica é impecável."</p>
                   <div className="flex items-center gap-3 text-[12px] font-bold text-im-slate">
                      <span>👤 Júlia T. (Paciente)</span>
                      <span className="w-1 h-1 bg-black/20 rounded-full" />
                      <span>👨‍⚕️ Dra. Maria (Pediatria)</span>
                      <span className="w-1 h-1 bg-black/20 rounded-full" />
                      <span>📅 05/Out/2023</span>
                   </div>
                </div>
             </div>

             {/* Item 2 - Detrator */}
             <div className="bg-white p-5 rounded-[24px] border-2 border-im-danger/20 border-l-[6px] border-l-im-danger shadow-sm flex items-start gap-4 relatie">
                <div className="absolute top-4 right-4"><Badge variant="danger" className="animate-pulse">NOVO ALERTA</Badge></div>
                <div className="w-12 h-12 bg-im-danger text-white font-bold font-serif text-xl rounded-full flex items-center justify-center shrink-0 shadow-md ring-4 ring-im-danger/10">4</div>
                <div className="flex flex-col pt-1">
                   <p className="font-medium text-[15px] text-im-navy leading-relaxed mb-3 mr-24">"Tempo de espera absurdo na recepção, marcaram 14h e só passei as 15h. Decepcionado."</p>
                   <div className="flex items-center gap-3 text-[12px] font-bold text-im-slate">
                      <span>👤 Carlos M. (Paciente)</span>
                      <span className="w-1 h-1 bg-black/20 rounded-full" />
                      <span>👨‍⚕️ Geral</span>
                      <span className="w-1 h-1 bg-black/20 rounded-full" />
                      <span>📅 Hoje, 14:32</span>
                   </div>
                </div>
             </div>

             {/* Item 3 - Neutro */}
             <div className="bg-white p-5 rounded-[24px] border-2 border-black/5 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-[#E8A020] text-white font-bold font-serif text-xl rounded-full flex items-center justify-center shrink-0 shadow-md ring-4 ring-[#E8A020]/10">8</div>
                <div className="flex flex-col pt-1">
                   <p className="font-medium text-[15px] text-im-navy leading-relaxed mb-3 text-im-slate/60 italic">Sem comentário escrito.</p>
                   <div className="flex items-center gap-3 text-[12px] font-bold text-im-slate">
                      <span>👤 Anonimo (NPS SMS)</span>
                      <span className="w-1 h-1 bg-black/20 rounded-full" />
                      <span>📅 Ontem</span>
                   </div>
                </div>
             </div>

          </div>
       </div>

    </div>
  )
}
