'use client'

import * as React from 'react'
import Link from 'next/link'
import { Calendar, FileText, FlaskConical, Pill, Bell, ChevronRight, Clock } from 'lucide-react'

// Mocking some data
const MOCK_USER = { name: 'João' }
const NEXT_APPOINTMENT = {
  date: '2026-03-25T14:30:00Z',
  professional: 'Dra. Maria Silva',
  specialty: 'Cardiologia',
}

const DASHBOARD_ITEMS = [
  { href: '/app/patient/consultas', label: 'Minhas Consultas', icon: Calendar, color: 'text-im-teal', bg: 'bg-im-teal/10' },
  { href: '/app/patient/exames', label: 'Meus Exames', icon: FlaskConical, color: 'text-im-purple', bg: 'bg-im-purple/10' },
  { href: '/app/patient/documentos', label: 'Documentos', icon: FileText, color: 'text-im-gold', bg: 'bg-im-gold/10' },
  { href: '/app/patient/prescricoes', label: 'Receitas', icon: Pill, color: 'text-[#E84E4E]', bg: 'bg-[#E84E4E]/10' },
]

export default function PatientDashboard() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 lg:gap-8 pb-10 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      
      <div className="flex items-center justify-between">
         <h1 className="font-serif text-3xl text-im-navy">Olá, {MOCK_USER.name}!</h1>
         <Link href="/app/patient/perfil" className="w-10 h-10 rounded-full bg-im-mist border border-black/5 flex items-center justify-center font-bold text-im-navy text-[15px] shadow-sm hover:bg-im-teal/10 hover:text-im-teal transition-all">
           {MOCK_USER.name.charAt(0)}
         </Link>
      </div>

      {/* Próxima Consulta Destaque */}
      {NEXT_APPOINTMENT && (
        <div className="bg-gradient-to-br from-[#11243E] to-[#1A3355] rounded-[24px] p-6 lg:p-8 text-white shadow-lg relative overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
           <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl z-0" />
           <p className="text-white/70 text-[11px] font-bold tracking-widest uppercase mb-4 flex items-center gap-2 relative z-10">
             <Clock size={16} /> Próxima Consulta
           </p>
           <h2 className="font-serif text-3xl md:text-4xl mb-1.5 relative z-10 tracking-tight">
             {new Date(NEXT_APPOINTMENT.date).toLocaleDateString('pt-BR')} às {new Date(NEXT_APPOINTMENT.date).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
           </h2>
           <p className="text-white/90 text-sm font-medium relative z-10 opacity-90">{NEXT_APPOINTMENT.professional} • {NEXT_APPOINTMENT.specialty}</p>
        </div>
      )}

      <h3 className="font-bold text-im-slate uppercase tracking-widest text-[11px] mt-2 px-1">Acesso Rápido</h3>
      
      {/* Grid 2x2 */}
      <div className="grid grid-cols-2 gap-4">
        {DASHBOARD_ITEMS.map(item => (
          <Link 
            key={item.href} 
            href={item.href}
            className="flex flex-col items-center justify-center gap-3 p-6 sm:p-8 bg-white rounded-[20px] border border-black/5 shadow-sm hover:shadow-md transition-all active:scale-95 group"
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
              <item.icon size={26} />
            </div>
            <span className="font-bold text-im-navy text-sm text-center tracking-tight">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Notificações Recentes */}
      <div className="mt-4 flex flex-col gap-4">
         <div className="flex items-center justify-between px-1">
            <h3 className="font-bold text-im-slate uppercase tracking-widest text-[11px]">Notificações</h3>
            <span className="w-5 h-5 bg-im-danger text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm">2</span>
         </div>
         
         <div className="flex flex-col gap-3">
            {[
              { id: 1, title: 'Resultado Liberado', desc: 'Seu laudo de Hemograma já está disponível para download.', time: 'Há 2 horas' },
              { id: 2, title: 'Lembrete de Consulta', desc: 'Sua consulta de avaliação amanhã às 14:30 está confirmada.', time: 'Há 1 dia' }
            ].map(notif => (
              <div key={notif.id} className="bg-white p-4 sm:p-5 rounded-2xl border border-black/5 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-im-mist flex shrink-0 items-center justify-center text-im-navy">
                   <Bell size={18} />
                </div>
                <div className="flex flex-col flex-1 gap-1 mt-0.5">
                  <div className="flex justify-between items-start gap-4">
                    <span className="font-bold text-sm text-im-navy leading-tight">{notif.title}</span>
                    <span className="text-[10px] uppercase font-bold text-im-slate/70 whitespace-nowrap">{notif.time}</span>
                  </div>
                  <span className="text-[13px] text-im-slate font-medium leading-snug">{notif.desc}</span>
                </div>
              </div>
            ))}
         </div>
      </div>

    </div>
  )
}
