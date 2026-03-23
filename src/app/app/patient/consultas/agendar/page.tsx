'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, CheckCircle2, UserCircle2, CalendarDays, ClipboardList } from 'lucide-react'
import { Button } from '@/components/atoms/action/button'

export default function SchedulePage() {
  const router = useRouter()
  const [step, setStep] = React.useState(1)
  
  // States simplificados p/ MVP local state UI only
  const [specialty, setSpecialty] = React.useState('')
  const [professional, setProfessional] = React.useState('')
  const [date, setDate] = React.useState('')
  const [time, setTime] = React.useState('')

  const handleFinish = () => {
    alert('Consulta perfeitamente agendada no portal!')
    router.push('/app/patient/consultas')
  }

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-8 pb-10 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
      
      <div className="flex items-center gap-4">
        <button onClick={() => step > 1 ? setStep(step - 1) : router.back()} className="w-10 h-10 bg-white rounded-full border border-black/5 shadow-sm flex items-center justify-center text-im-navy hover:bg-im-mist transition-colors shrink-0">
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col">
          <h1 className="font-serif text-2xl text-im-navy leading-none">
            {step === 1 ? 'Especialidade' : step === 2 ? 'Data e Horário' : 'Confirmação'}
          </h1>
          <span className="text-[11px] uppercase tracking-widest font-bold text-im-slate/80 mt-1.5">Passo {step} de 3</span>
        </div>
      </div>

      {/* Timeline indicator visual */}
      <div className="flex items-center gap-2 mb-[-1rem]">
        {[1, 2, 3].map(s => (
          <div key={s} className={`h-1.5 flex-1 rounded-full bg-im-teal transition-all duration-300 ${step >= s ? 'opacity-100' : 'opacity-20'}`} />
        ))}
      </div>

      <div className="bg-white rounded-[24px] md:rounded-[32px] p-6 md:p-8 shadow-sm border border-black/5 relative overflow-hidden">
        
        {step === 1 && (
           <div className="flex flex-col gap-8">
             <div className="flex flex-col gap-3">
               <label className="text-sm font-bold text-im-navy flex items-center gap-2"><ClipboardList size={16} className="text-im-teal"/> Especialidade Médica</label>
               <select value={specialty} onChange={e => {setSpecialty(e.target.value); setProfessional('')}} className="w-full h-14 bg-im-mist/50 rounded-xl border border-black/10 px-4 text-[15px] font-medium text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal/30 focus:bg-white transition-colors cursor-pointer">
                 <option value="">Selecione...</option>
                 <option value="CARDIO">Cardiologia</option>
                 <option value="CLINICO">Clínica Médica / Geral</option>
                 <option value="DERMATO">Dermatologia</option>
               </select>
             </div>
             
             {specialty && (
               <div className="flex flex-col gap-3 animate-[fadeIn_0.3s_ease-out]">
                 <label className="text-sm font-bold text-im-navy flex items-center gap-2"><UserCircle2 size={16} className="text-im-teal"/> Profissional Clínico</label>
                 <div className="grid grid-cols-1 gap-3">
                   {['Dra. Maria Silva (CRMSP 123)', 'Dr. Carlos Mendes (CRMSP 456)'].map(p => (
                     <button
                       key={p}
                       onClick={() => setProfessional(p)}
                       className={`p-4 rounded-xl border text-left transition-all ${professional === p ? 'border-im-teal bg-im-teal/10 shadow-inner' : 'border-black/5 bg-white hover:border-black/20 hover:bg-im-mist'}`}
                     >
                       <span className={`text-[15px] font-bold ${professional === p ? 'text-im-teal' : 'text-im-navy'}`}>{p}</span>
                     </button>
                   ))}
                 </div>
               </div>
             )}
             
             <Button disabled={!specialty || !professional} onClick={() => setStep(2)} className="w-full mt-2" size="lg">Continuar</Button>
           </div>
        )}

        {step === 2 && (
           <div className="flex flex-col gap-8">
             <div className="flex flex-col gap-3">
               <label className="text-sm font-bold text-im-navy flex items-center gap-2"><CalendarDays size={16} className="text-im-teal"/> Dia da Consulta</label>
               <input 
                 type="date" 
                 value={date} 
                 onChange={e => {setDate(e.target.value); setTime('')}}
                 className="w-full h-14 bg-im-mist/50 rounded-xl border border-black/10 px-4 text-[15px] font-medium text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal/30 focus:bg-white transition-colors cursor-pointer" 
               />
             </div>
             
             {date && (
               <div className="flex flex-col gap-3 animate-[fadeIn_0.3s_ease-out]">
                 <label className="text-sm font-bold text-im-navy">Horários Disponíveis da Agenda</label>
                 <div className="grid grid-cols-3 gap-3">
                   {['08:00', '08:30', '09:00', '14:00', '15:30', '16:00'].map(t => (
                     <button
                       key={t}
                       onClick={() => setTime(t)}
                       className={`py-3.5 rounded-xl border text-center transition-all ${time === t ? 'border-im-teal bg-im-teal text-white shadow-md font-extrabold scale-[1.02]' : 'border-black/5 bg-im-mist/30 text-im-navy hover:bg-black/5 font-bold'}`}
                     >
                       <span className="text-base">{t}</span>
                     </button>
                   ))}
                 </div>
               </div>
             )}
             
             <Button disabled={!date || !time} onClick={() => setStep(3)} className="w-full mt-2" size="lg">Revisar e Finalizar</Button>
           </div>
        )}

        {step === 3 && (
           <div className="flex flex-col gap-8 text-center items-center py-4">
             <div className="w-20 h-20 bg-im-teal/10 text-im-teal rounded-full flex items-center justify-center mb-2 animate-[pulse_2s_ease-in-out_infinite]">
                <CheckCircle2 size={40} />
             </div>
             <div className="w-full">
               <h3 className="text-2xl font-serif text-im-navy mb-6">Resumo da Solicitação</h3>
               <div className="bg-im-mist/50 rounded-2xl p-6 text-left flex flex-col gap-5 border border-black/5 w-full">
                 <div className="flex flex-col border-b border-black/5 pb-5">
                   <span className="text-[11px] uppercase font-bold tracking-widest text-im-slate/80 mb-1">Profissional & Especialidade</span>
                   <span className="text-base font-bold text-im-navy">{professional}</span>
                   <span className="text-sm font-medium text-im-slate mt-0.5">{specialty}</span>
                 </div>
                 <div className="flex flex-col border-b border-black/5 pb-5">
                   <span className="text-[11px] uppercase font-bold tracking-widest text-im-slate/80 mb-1">Data e Horário</span>
                   <span className="text-[18px] font-black text-im-teal tracking-tight">{date.split('-').reverse().join('/')} às {time}</span>
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[11px] uppercase font-bold tracking-widest text-im-slate/80 mb-1">Pagamento/Convênio</span>
                   <span className="text-sm font-bold text-im-navy">Realizado presencialmente na clínica</span>
                 </div>
               </div>
             </div>
             
             <Button onClick={handleFinish} size="lg" className="w-full shadow-lg h-14 text-[15px]">Confirmar Agendamento Definitivo</Button>
           </div>
        )}

      </div>
    </div>
  )
}
