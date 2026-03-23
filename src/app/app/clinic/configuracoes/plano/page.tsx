'use client'

import * as React from 'react'
import { Rocket, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/atoms/action/button'
import { Badge } from '@/components/atoms/data-display/badge'

export default function PlanSettings() {
  return (
    <div className="flex flex-col gap-8 flex-1 animate-[fadeIn_0.3s]">
      <div className="border-b border-black/5 pb-6">
        <h2 className="text-3xl font-serif text-im-navy mb-2">Meu Plano & Assinatura</h2>
        <p className="text-[15px] text-im-slate font-medium">Controle as faturas vigentes e os super recursos do seu núcleo operacional.</p>
      </div>

      <div className="bg-gradient-to-br from-[#11243E] to-[#1A3355] text-white p-8 md:p-10 rounded-[32px] shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden group">
         <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
         
         <div className="flex flex-col z-10 max-w-md">
           <Badge variant="gold" className="w-max mb-5 shadow-sm px-3 py-1 text-[11px] font-extrabold tracking-widest uppercase items-center gap-2 flex">
              <Rocket size={14} /> TRIAL FULL ATIVO (7 dias)
           </Badge>
           <h3 className="text-4xl md:text-5xl font-serif mb-3 tracking-tight">Infinity Hub MAX</h3>
           <p className="text-white/80 font-medium text-[15px] leading-relaxed">Você e seus profissionais possuem passaporte ilimitado ao sistema de controle premium. Os recursos não serão bloqueados enquanto seu trial persistir.</p>
         </div>

         <div className="z-10 bg-white/10 p-6 md:p-8 rounded-[24px] border border-white/20 backdrop-blur-md w-full lg:w-[320px] shrink-0 shadow-lg relative">
           <div className="absolute inset-0 bg-white/5 rounded-[24px] z-0 blur-sm pointer-events-none" />
           <div className="relative z-10 flex flex-col">
             <span className="text-[11px] uppercase font-extrabold tracking-widest text-white/50 mb-4 pb-4 border-b border-white/10">Incluso no seu Hub</span>
             <ul className="flex flex-col gap-4 text-sm font-bold text-white/90">
               <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-im-teal-lt shrink-0" /> Agendas Multi Profissionais</li>
               <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-im-teal-lt shrink-0" /> Portal do Paciente White-Label</li>
               <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-im-teal-lt shrink-0" /> Assinador Digital Integrado ICP</li>
               <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-im-teal-lt shrink-0" /> Automações de WhatsApp Base</li>
             </ul>
             <Button className="w-full mt-8 bg-im-teal border-transparent hover:bg-im-teal-lt text-[15px] h-14 shadow-lg hover:shadow-xl transition-all">
               Efetivar por R$149/mês
             </Button>
           </div>
         </div>
      </div>
      
      <div className="mt-8 flex flex-col gap-4 opacity-50">
        <h3 className="text-sm font-extrabold uppercase tracking-widest text-[#11243E]">Histórico de Faturas Recentes</h3>
        <div className="p-6 bg-im-mist rounded-2xl border-2 border-dashed border-black/10 text-center font-bold text-im-slate">
           Sem faturas geradas no momento.
        </div>
      </div>

    </div>
  )
}
