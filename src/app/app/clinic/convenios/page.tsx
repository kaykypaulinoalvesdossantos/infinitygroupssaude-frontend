'use client'

import React, { useState } from 'react'
import { ShieldAlert, FileText, Plus, Search, Building2, Stethoscope, Hash, Download } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import { tissApi } from '@/lib/api/tiss.api'
import { useAuth } from '@/hooks/use-auth'
import { PageHeader } from '@/components/shared/page-header'
import { Badge } from '@/components/atoms/data-display/badge'
import { Button } from '@/components/atoms/action/button'
import { Input } from '@/components/atoms/form/input'
import { FormField } from '@/components/molecules/form/form-field'
import { useToast } from '@/components/providers/toast-provider'
import { Spinner } from '@/components/atoms/feedback/spinner'

// Guard State Constant
const WHATSAPP_URL = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20ativar%20o%20módulo%20TISS%20na%20minha%20clínica.'

export default function TissPage() {
  const { user } = useAuth() as any
  const features = user?.clinic?.plan?.features || { tiss: true }
  const [activeTab, setActiveTab] = useState<'GUIAS' | 'CONVENIOS' | 'GLOSAS'>('GUIAS')

  if (features.tiss === false) {
    return (
      <div className="flex flex-col items-center justify-center p-12 lg:p-24 bg-im-mist/50 min-h-[500px] border border-black/5 rounded-[32px] mt-8 max-w-4xl mx-auto shadow-sm animate-[fadeIn_0.5s]">
         <div className="w-20 h-20 bg-im-gold/10 text-im-gold rounded-full flex items-center justify-center mb-6 shadow-inner">
           <ShieldAlert size={40} />
         </div>
         <h2 className="font-serif text-3xl text-im-navy mb-2 text-center">Módulo TISS Indisponível</h2>
         <p className="text-[15px] font-medium text-im-slate max-w-md text-center mb-8">
           O faturamento via convênios (Padrão TISS/ANS) está disponível nos planos Profissional e Clínica.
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
         <PageHeader title="Faturamento TISS" subtitle="Gerencie as guias, faturas de convênio e relatórios de glosas da sua clínica." />
         
         <div className="flex items-center gap-2 overflow-x-auto pb-6 scrollbar-hide">
            <TabButton active={activeTab === 'GUIAS'} onClick={() => setActiveTab('GUIAS')}>Guias Abertas</TabButton>
            <TabButton active={activeTab === 'CONVENIOS'} onClick={() => setActiveTab('CONVENIOS')}>Meus Convênios</TabButton>
            <TabButton active={activeTab === 'GLOSAS'} onClick={() => setActiveTab('GLOSAS')}>Relatório de Glosas</TabButton>
         </div>
      </div>

      <div className="flex flex-col">
         {activeTab === 'GUIAS' && <GuiasTab />}
         {activeTab === 'CONVENIOS' && <ConveniosTab />}
         {activeTab === 'GLOSAS' && <GlosasTab />}
      </div>
    </div>
  )
}

function TabButton({ active, onClick, children }: { active: boolean, onClick: () => void, children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-5 py-2.5 rounded-2xl text-[14px] font-bold whitespace-nowrap transition-all flex items-center shrink-0 ${active ? 'bg-im-navy text-white shadow-md' : 'bg-transparent text-im-slate hover:bg-black/5'}`}>
      {children}
    </button>
  )
}

// --- TAB 1: GUIAS ---
function GuiasTab() {
  const [modalOpen, setModalOpen] = useState(false) // MOCK MDOAL
  const [lotModal, setLotModal] = useState(false)

  const mockGuides = [
     { id: '1', number: '123456789', patient: 'João Pedro', plan: 'Bradesco Saúde', type: 'CONSULTA', value: 120.00, status: 'PENDING' },
     { id: '2', number: '987654321', patient: 'Maria Silva', plan: 'Amil', type: 'SADT', value: 350.50, status: 'BILLED' },
  ]

  const getStatus = (status: string) => {
    switch(status) {
      case 'PENDING': return <Badge variant="neutral">Pendente</Badge>
      case 'BILLED': return <Badge variant="info">Faturado (Lote)</Badge>
      case 'PAID': return <Badge variant="success">Pago</Badge>
      default: return <Badge variant="danger">Glosado</Badge>
    }
  }

  return (
    <div className="flex flex-col gap-6 animate-[fadeInUp_0.4s]">
       <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
          <div className="flex flex-1 gap-4 w-full">
            <Input placeholder="Pesquisar paciente..." className="max-w-[200px]" />
            <select className="h-10 px-3 rounded-lg border border-black/10 bg-im-mist text-sm font-medium focus:ring-2 focus:ring-im-teal focus:outline-none">
              <option value="">Status (Todos)</option>
              <option value="PENDING">Pendentes</option>
              <option value="BILLED">Faturadas</option>
            </select>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
             <Button onClick={() => setLotModal(!lotModal)} variant="outline" className="flex-1 sm:flex-none border-dashed border-im-teal text-im-teal hover:bg-im-teal/10">
               Gerar Lote XML
             </Button>
             <Button onClick={() => setModalOpen(!modalOpen)} className="flex-1 sm:flex-none shadow-md">
               <Plus size={16} className="mr-2" /> Nova Guia
             </Button>
          </div>
       </div>

       <div className="bg-white border-[2px] border-black/5 rounded-[24px] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-im-mist/50 text-[11px] uppercase tracking-widest text-im-slate font-extrabold border-b border-black/5">
                <tr>
                  <th className="px-6 py-4">Nº da Guia</th>
                  <th className="px-6 py-4">Paciente</th>
                  <th className="px-6 py-4">Convênio</th>
                  <th className="px-6 py-4">Tipo</th>
                  <th className="px-6 py-4">Valor (R$)</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {mockGuides.map(g => (
                  <tr key={g.id} className="hover:bg-im-teal/[0.02] transition-colors group">
                     <td className="px-6 py-4 font-mono font-bold text-im-navy">{g.number}</td>
                     <td className="px-6 py-4 font-bold text-im-navy">{g.patient}</td>
                     <td className="px-6 py-4 font-medium text-im-slate">{g.plan}</td>
                     <td className="px-6 py-4 font-bold text-im-slate text-[12px]">{g.type}</td>
                     <td className="px-6 py-4 font-bold text-im-navy">R$ {g.value.toFixed(2)}</td>
                     <td className="px-6 py-4">{getStatus(g.status)}</td>
                     <td className="px-6 py-4 flex gap-2">
                        <button className="text-[12px] font-bold text-im-teal hover:underline py-1">Ver/Editar</button>
                     </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
       </div>

       {/* SIMULAÇÃO DE MODAL MOCK inline para GuideForm (exigência do prompt) */}
       {modalOpen && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-6">Cadastrar Guia Manual</h3>
             <div className="flex flex-col gap-4">
               <FormField label="Tipo de Guia"><select className="h-12 w-full rounded-xl border-black/10 bg-im-mist px-3"><option>Consulta</option><option>SADT</option></select></FormField>
               <FormField label="Paciente"><Input placeholder="Nome do paciente" /></FormField>
               <FormField label="Cód. Procedimento TUSS"><Input placeholder="Ex: 10101012" /></FormField>
               <FormField label="Valor Sugerido"><Input type="number" placeholder="R$ 0,00" /></FormField>
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
                 <Button onClick={() => setModalOpen(false)}>Salvar Guia</Button>
               </div>
             </div>
           </div>
         </div>
       )}

       {lotModal && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-2">Gerar Lote TISS (XML)</h3>
             <p className="text-[13px] text-im-slate mb-6">Selecione o convênio e o período para empacotar as guias pendentes em um Lote ANS.</p>
             <div className="flex flex-col gap-4">
               <FormField label="Convênio"><select className="h-12 w-full rounded-xl border-black/10 bg-im-mist px-3"><option>Bradesco Saúde</option><option>SulAmérica</option></select></FormField>
               <FormField label="Período Final"><Input type="date" /></FormField>
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setLotModal(false)}>Cancelar</Button>
                 <Button onClick={() => setLotModal(false)}>Gerar XML</Button>
               </div>
             </div>
           </div>
         </div>
       )}
    </div>
  )
}

// --- TAB 2: CONVENIOS ---
function ConveniosTab() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
     <div className="flex flex-col gap-6 animate-[fadeInUp_0.4s]">
        <div className="flex justify-end mb-2">
           <Button onClick={() => setModalOpen(true)} className="shadow-md">
             <Plus size={16} className="mr-2" /> Adicionar Convênio
           </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div className="bg-white border-2 border-black/5 p-6 rounded-[24px] shadow-sm flex flex-col gap-4 hover:border-im-teal/30 transition-colors">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-im-mist text-im-navy font-bold font-serif text-xl flex items-center justify-center rounded-2xl shrink-0">B</div>
                 <div className="flex flex-col">
                   <span className="font-bold text-im-navy text-lg leading-tight">Bradesco Saúde</span>
                   <span className="text-xs font-bold text-im-slate uppercase tracking-widest mt-0.5">CÓD: 12345-00</span>
                 </div>
              </div>
              <div className="flex items-center justify-between mt-2 pt-4 border-t border-black/5">
                 <Badge variant="success">Ativo</Badge>
                 <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-[42px] h-6 bg-im-mist border border-black/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-im-teal peer-checked:border-im-teal"></div>
                 </label>
              </div>
           </div>
        </div>

        {modalOpen && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-6">Vincular Convênio ANS</h3>
             <div className="flex flex-col gap-4">
               <FormField label="Buscar operadora (Tabela Padrão)"><Input placeholder="Nome ou Registro ANS" /></FormField>
               <FormField label="Código Prestador / Contrato"><Input placeholder="Seu código neste convênio" /></FormField>
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
                 <Button onClick={() => setModalOpen(false)}>Vincular</Button>
               </div>
             </div>
           </div>
         </div>
       )}
     </div>
  )
}

// --- TAB 3: GLOSAS ---
function GlosasTab() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="flex flex-col gap-6 animate-[fadeInUp_0.4s]">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
          <div className="bg-white border-2 border-im-danger/20 p-6 rounded-[24px] shadow-sm flex flex-col relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-im-danger/5 rounded-bl-[100px] pointer-events-none" />
             <span className="text-[11px] font-extrabold text-im-danger tracking-widest uppercase mb-2">Total Glosado (Mês)</span>
             <span className="font-serif text-3xl text-im-navy tracking-tight">R$ 1.250,00</span>
          </div>
          <div className="md:col-span-2 flex items-center justify-end">
             <Button variant="outline" className="border-im-teal border text-im-teal hover:bg-im-teal/10 shadow-sm"><Download size={16} className="mr-2" /> Exportar Relatório (XLSX)</Button>
          </div>
       </div>

       <div className="bg-white border-[2px] border-black/5 rounded-[24px] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-im-mist/50 text-[11px] uppercase tracking-widest text-im-slate font-extrabold border-b border-black/5">
                <tr>
                  <th className="px-6 py-4">Guia Raiz</th>
                  <th className="px-6 py-4">Convênio</th>
                  <th className="px-6 py-4">Motivo (Cód. Glosa)</th>
                  <th className="px-6 py-4">Valor Original</th>
                  <th className="px-6 py-4">Abatimento Glosa</th>
                  <th className="px-6 py-4">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                <tr className="hover:bg-im-danger/[0.02] transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-im-navy">4431221</td>
                  <td className="px-6 py-4 font-medium text-im-slate">Bradesco Saúde</td>
                  <td className="px-6 py-4 font-bold text-im-danger">1003 - Paciente não validado</td>
                  <td className="px-6 py-4 font-medium text-im-slate">R$ 350,00</td>
                  <td className="px-6 py-4 font-bold text-im-danger">R$ 350,00 (Total)</td>
                  <td className="px-6 py-4">
                     <button onClick={() => setModalOpen(true)} className="text-[12px] font-bold text-im-teal hover:underline bg-im-teal/5 px-3 py-1.5 rounded-lg">Gerenciar / Recorrer</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
       </div>

       {modalOpen && (
         <div className="fixed inset-0 bg-im-navy/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-[32px] w-full max-w-md p-8 shadow-2xl animate-[fadeInUp_0.3s]">
             <h3 className="font-serif text-2xl text-im-navy mb-6">Auditoria de Glosa</h3>
             <div className="flex flex-col gap-4">
               <FormField label="Classificação da Perda"><select className="h-12 w-full rounded-xl border-black/10 bg-im-mist px-3"><option>Glosa Técnica</option><option>Glosa Administrativa</option></select></FormField>
               <FormField label="Valor a ser recorrido / justificado"><Input type="number" defaultValue="350.00" /></FormField>
               
               <label className="flex items-center gap-3 mt-2 bg-im-mist/50 p-3 rounded-xl border border-black/5 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded text-im-teal focus:ring-im-teal" />
                  <span className="text-sm font-bold text-im-navy">Aplicar Recurso (Defesa TISS)</span>
               </label>
               
               <div className="flex justify-end gap-2 mt-4">
                 <Button variant="outline" onClick={() => setModalOpen(false)}>Fechar</Button>
                 <Button onClick={() => setModalOpen(false)} className="bg-im-danger border-im-danger text-white hover:bg-[#c44031]">Registrar Perda/Recurso</Button>
               </div>
             </div>
           </div>
         </div>
       )}
    </div>
  )
}
