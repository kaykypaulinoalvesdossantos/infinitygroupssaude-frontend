'use client'

import * as React from 'react'
import { MessageCircle, Bell } from 'lucide-react'

export default function NotificationsSettings() {
  return (
    <div className="flex flex-col gap-8 flex-1 animate-[fadeIn_0.3s]">
      <div className="border-b border-black/5 pb-6">
        <h2 className="text-3xl font-serif text-im-navy mb-2">Notificações Inteligentes (Wpp)</h2>
        <p className="text-[15px] text-im-slate font-medium max-w-xl">Seu robô de mensageria ativo 24h. Nós usaremos o WhatsApp oficial da Infinity para despachar avisos em nome da sua marca.</p>
      </div>

      <div className="bg-white border-[2px] border-[#25D366]/20 rounded-[32px] p-8 shadow-sm flex flex-col gap-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#25D366]/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110" />
        
        <div className="flex items-start justify-between border-b border-black/5 pb-6 z-10">
           <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3">
                <MessageCircle size={28} />
             </div>
             <div className="flex flex-col">
               <h3 className="font-bold text-xl text-im-navy">Lembrete de Véspera (Consulta)</h3>
               <p className="text-[13px] text-im-slate font-medium max-w-sm mt-0.5">Enviado sempre 24h e 2h antes de eventos agendados, buscando conformar ausências na agenda.</p>
             </div>
           </div>
           
           <label className="relative inline-flex items-center cursor-pointer mt-2">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-[52px] h-7 bg-im-mist border border-black/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:shadow-sm after:border-gray-300 after:border after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-[#25D366] peer-checked:border-[#25D366]"></div>
           </label>
        </div>

        <div className="flex flex-col gap-3 z-10">
           <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#25D366] px-1">Template Matriz (Draft)</span>
           <div className="p-6 bg-im-mist/30 rounded-2xl text-[15px] text-im-navy font-bold font-sans border-[2px] border-black/5 whitespace-pre-wrap leading-relaxed">
              👋 Olá, paciente! Tudo bem com você?
              {'\n\n'}
              A clínica passando aqui para lembrar do seu compromisso agendado.
              {'\n\n'}
              🗓 Data: confirmada
              {'\n'}
              🩺 Com quem: Dr João
              {'\n\n'}
              Por favor, confirme respondendo a esta mensagem com 1 (Sim) ou 2 (Não). O cancelamento prévio permite antecipar sua recuperação amanhã! 💙
           </div>
        </div>
      </div>
      
      <div className="bg-white border-2 border-black/5 rounded-[32px] p-8 shadow-sm flex flex-col gap-6 opacity-60 hover:opacity-100 transition-opacity">
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-im-slate text-white rounded-full flex items-center justify-center border-4 border-im-mist shadow-sm">
                <Bell size={24} />
             </div>
             <div className="flex flex-col">
               <h3 className="font-bold text-xl text-im-navy">Disparo de Exame Liberado</h3>
               <p className="text-[13px] text-im-slate font-medium max-w-sm mt-0.5">Dispara um aviso contendo link criptografado para o seu app sempre que um PDF for assinado no módulo de Exames.</p>
             </div>
           </div>
           
           <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-[52px] h-7 bg-im-mist border border-black/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:shadow-sm after:border-gray-300 after:border after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-im-teal peer-checked:border-im-teal"></div>
           </label>
        </div>
      </div>

    </div>
  )
}
