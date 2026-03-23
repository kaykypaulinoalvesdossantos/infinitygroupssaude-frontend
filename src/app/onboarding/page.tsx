'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Stethoscope, User, Clock, Palette } from 'lucide-react'
import { useOnboardingStore } from '@/stores/onboarding.store'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'
import { FormField } from '@/components/molecules/form/form-field'

const SPECIALTIES = [
  'Cardiologia', 'Clínica Médica', 'Dermatologia', 'Endocrinologia', 'Gastroenterologia',
  'Geriatria', 'Ginecologia', 'Neurologia', 'Oftalmologia', 'Ortopedia', 'Otorrinolaringologia',
  'Pediatria', 'Psiquiatria', 'Urologia', 'Odontologia', 'Fisioterapia', 'Psicologia'
]

const DAYS = [
  { id: 'SEG', label: 'Segunda' },
  { id: 'TER', label: 'Terça' },
  { id: 'QUA', label: 'Quarta' },
  { id: 'QUI', label: 'Quinta' },
  { id: 'SEX', label: 'Sexta' },
  { id: 'SAB', label: 'Sábado' },
  { id: 'DOM', label: 'Domingo' }
]

const COLORS = ['#0A7B6C', '#11243E', '#8E44AD', '#D35400', '#2C3E50', '#27AE60']

export default function OnboardingPage() {
  const router = useRouter()
  const { step, setStep, data, updateData } = useOnboardingStore()

  const handleNext = () => setStep(step + 1)
  const handlePrev = () => setStep(step - 1)
  
  const handleComplete = async () => {
    alert('Onboarding masterizado. Preparando seu dashboard!')
    router.push('/app/clinic/dashboard')
  }

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction < 0 ? 100 : -100, opacity: 0 })
  }

  const [[page, direction], setPage] = React.useState([1, 0])
  
  React.useEffect(() => {
    if (step > page) setPage([step, 1])
    else if (step < page) setPage([step, -1])
  }, [step, page])

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
           <div className="flex flex-col gap-8 w-full max-w-lg">
             <div className="flex flex-col mb-2">
               <div className="w-[72px] h-[72px] bg-im-mist rounded-2xl flex items-center justify-center text-im-navy mb-6 border border-black/5 shadow-sm">
                 <Building2 size={36} />
               </div>
               <h2 className="font-serif text-3xl md:text-4xl text-im-navy mb-2">A Tenda da Clínica</h2>
               <p className="text-sm font-medium text-im-slate">Para começar, nos conte a natureza do seu ambiente de saúde.</p>
             </div>
             
             <FormField label="Tipo de Negócio Operacional">
               <select 
                 value={data.type} 
                 onChange={e => updateData({ type: e.target.value })} 
                 className="flex w-full h-14 rounded-xl border border-black/10 bg-white px-4 text-im-navy font-bold focus:outline-none focus:ring-2 focus:ring-im-teal cursor-pointer shadow-sm transition-all hover:border-black/20"
               >
                 <option value="">Selecione...</option>
                 <option value="SOLO">Consultório Solo (CPF ou PJ Individual)</option>
                 <option value="CLINIC">Clínica Multidisciplinar / Policlínica</option>
                 <option value="LAB">Laboratório</option>
                 <option value="AESTHETIC">Clínica de Estética Médica</option>
                 <option value="OTHER">Outro modelo</option>
               </select>
             </FormField>
             
             <FormField label="Nome de Fachada / Fantasia da Clínica">
               <Input 
                 value={data.name} 
                 onChange={e => updateData({ name: e.target.value, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/\s+/g, '-') })} 
                 placeholder="Ex: Clínica Alpha Saúde Prime" 
                 className="h-14 font-bold text-lg"
               />
             </FormField>
           </div>
        )
      case 2:
        return (
           <div className="flex flex-col gap-6 w-full max-w-lg">
             <div className="flex flex-col mb-2">
               <div className="w-[72px] h-[72px] bg-im-mist rounded-2xl flex items-center justify-center text-im-navy mb-6 border border-black/5 shadow-sm">
                 <Stethoscope size={36} />
               </div>
               <h2 className="font-serif text-3xl md:text-4xl text-im-navy mb-2">Especialidades</h2>
               <p className="text-sm font-medium text-im-slate">O que os profissionais da clínica irão cobrir? Pode selecionar várias.</p>
             </div>
             
             <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2 pb-4">
               {SPECIALTIES.map(spec => (
                 <label key={spec} className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${data.specialties.includes(spec) ? 'border-im-teal bg-im-teal/5 shadow-inner' : 'border-black/5 bg-white hover:border-black/10 hover:bg-im-mist/50'}`}>
                   <input 
                     type="checkbox" 
                     className="w-5 h-5 mr-3 rounded border-black/20 accent-im-teal cursor-pointer" 
                     checked={data.specialties.includes(spec)}
                     onChange={(e) => {
                       const specs = e.target.checked 
                         ? [...data.specialties, spec]
                         : data.specialties.filter(s => s !== spec)
                       updateData({ specialties: specs })
                     }}
                   />
                   <span className={`text-[13px] font-extrabold ${data.specialties.includes(spec) ? 'text-im-teal' : 'text-im-navy'}`}>{spec}</span>
                 </label>
               ))}
             </div>
           </div>
        )
      case 3:
        return (
           <div className="flex flex-col gap-8 w-full max-w-lg">
             <div className="flex flex-col mb-2">
               <div className="w-[72px] h-[72px] bg-im-mist rounded-2xl flex items-center justify-center text-im-navy mb-6 border border-black/5 shadow-sm">
                 <User size={36} />
               </div>
               <h2 className="font-serif text-3xl md:text-4xl text-im-navy mb-2">Responsável Técnico (RT)</h2>
               <p className="text-sm font-medium text-im-slate">Insira os requisitos de emissor chefe. Isso preencherá os receituários automáticos.</p>
             </div>
             
             <FormField label="Nome do Profissional (Completo)">
               <Input value={data.professionalName} onChange={e => updateData({ professionalName: e.target.value })} placeholder="Ex: Dr. João Pedro da Silva" className="h-14 font-bold text-lg" />
             </FormField>
             
             <div className="grid grid-cols-3 gap-4">
               <FormField label="Conselho Classe">
                 <select value={data.councilType} onChange={e => updateData({ councilType: e.target.value })} className="flex w-full h-14 rounded-xl border border-black/10 bg-white px-4 text-im-navy font-bold focus:outline-none focus:ring-2 focus:ring-im-teal shadow-sm">
                   <option value="CRM">CRM</option>
                   <option value="CRO">CRO</option>
                   <option value="CRP">CRP</option>
                   <option value="COREN">COREN</option>
                 </select>
               </FormField>
               
               <div className="col-span-2">
                 <FormField label="Número do Registro">
                   <Input value={data.councilNumber} onChange={e => updateData({ councilNumber: e.target.value })} placeholder="123456-SP" className="h-14" />
                 </FormField>
               </div>
             </div>

             <label className="flex items-center gap-4 p-5 rounded-xl border border-black/10 bg-im-mist/80 mt-2 cursor-pointer group hover:bg-im-teal/5 transition-colors">
               <input 
                 type="checkbox" 
                 checked={data.isOnlyProfessional} 
                 onChange={e => updateData({ isOnlyProfessional: e.target.checked })} 
                 className="w-[22px] h-[22px] rounded border-black/20 accent-im-teal cursor-pointer"
               />
               <span className="text-[15px] font-bold text-im-navy group-hover:text-im-teal transition-colors">Sou o único profissional em atuação nesta clínica.</span>
             </label>
           </div>
        )
      case 4:
        return (
           <div className="flex flex-col gap-8 w-full max-w-lg">
             <div className="flex flex-col mb-2">
               <div className="w-[72px] h-[72px] bg-im-mist rounded-2xl flex items-center justify-center text-im-navy mb-6 border border-black/5 shadow-sm">
                 <Clock size={36} />
               </div>
               <h2 className="font-serif text-3xl md:text-4xl text-im-navy mb-2">Relógio & Funcionamento</h2>
               <p className="text-sm font-medium text-im-slate">Definições base do calendário online que o paciente irá visualizar e agendar.</p>
             </div>
             
             <div className="flex flex-col gap-4">
               <label className="text-[11px] font-bold uppercase tracking-widest text-im-slate">Dias de Operação Semanal</label>
               <div className="flex flex-wrap gap-2">
                 {DAYS.map(day => (
                   <button
                     key={day.id}
                     onClick={() => {
                        const arr = data.workingDays.includes(day.id)
                          ? data.workingDays.filter(d => d !== day.id)
                          : [...data.workingDays, day.id]
                        updateData({ workingDays: arr })
                     }}
                     className={`px-4 py-3 rounded-lg text-sm font-bold transition-all border-2 ${data.workingDays.includes(day.id) ? 'bg-im-teal text-white border-im-teal shadow-md' : 'bg-white text-im-navy border-black/5 hover:border-black/20 hover:bg-im-mist'}`}
                   >
                     {day.label}
                   </button>
                 ))}
               </div>
             </div>
             
             <div className="grid grid-cols-2 gap-6 mt-2">
               <FormField label="Abertura Geral">
                 <Input type="time" value={data.startTime} onChange={e => updateData({ startTime: e.target.value })} className="h-14 font-mono font-bold" />
               </FormField>
               <FormField label="Noite (Fechamento)">
                 <Input type="time" value={data.endTime} onChange={e => updateData({ endTime: e.target.value })} className="h-14 font-mono font-bold" />
               </FormField>
             </div>

             <FormField label="Duração Padrão das Consultas (Para Grid)">
                 <select value={data.slotDuration} onChange={e => updateData({ slotDuration: e.target.value })} className="flex w-full h-14 rounded-xl border border-black/10 bg-white px-4 text-im-navy font-bold focus:outline-none focus:ring-2 focus:ring-im-teal shadow-sm cursor-pointer">
                   <option value="15">Flash - 15 minutos</option>
                   <option value="20">Rápida - 20 minutos</option>
                   <option value="30">Padrão Regular - 30 minutos</option>
                   <option value="45">Estendida - 45 minutos</option>
                   <option value="60">Completa/Terapia - 1 hora</option>
                 </select>
             </FormField>

           </div>
        )
      case 5:
        return (
           <div className="flex flex-col gap-8 w-full max-w-lg">
             <div className="flex flex-col mb-2">
               <div className="w-[72px] h-[72px] bg-im-mist rounded-2xl flex items-center justify-center text-im-navy mb-6 border border-black/5 shadow-sm">
                 <Palette size={36} />
               </div>
               <h2 className="font-serif text-3xl md:text-4xl text-im-navy mb-2">Personalização White-Label</h2>
               <p className="text-sm font-medium text-im-slate">A grande mágica: crie uma vitrine espetacular para o app dos seus pacientes.</p>
             </div>

             <div className="flex flex-col gap-4">
               <label className="text-[11px] font-bold uppercase tracking-widest text-im-slate">Cor Principal da Instituição</label>
               <div className="flex gap-4 items-center flex-wrap">
                 {COLORS.map(c => (
                   <button 
                     key={c} 
                     onClick={() => updateData({ primaryColor: c })}
                     className={`w-12 h-12 rounded-full border-[3px] transition-all transform hover:scale-110 active:scale-95 ${data.primaryColor === c ? 'border-im-teal scale-110 shadow-lg ring-4 ring-im-teal/20' : 'border-white shadow-sm'}`}
                     style={{ backgroundColor: c }}
                   />
                 ))}
               </div>
             </div>
             
             <div className="mt-6">
               <FormField label="Endereço Definitivo do App">
                 <div className="flex items-center h-16 rounded-xl border-2 border-black/10 bg-im-mist overflow-hidden focus-within:border-im-teal focus-within:ring-4 focus-within:ring-im-teal/20 transition-all shadow-inner">
                   <input 
                     value={data.subdomain} 
                     onChange={e => updateData({ subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })} 
                     className="h-full px-5 flex-[0.8] bg-white outline-none text-im-navy font-bold text-lg text-right truncate" 
                     placeholder="clinicaprime"
                   />
                   <span className="px-4 text-[13px] text-im-slate font-extrabold flex-[1.2] tracking-wide">.infinitymed.com.br</span>
                 </div>
               </FormField>
             </div>

           </div>
        )
      default: return null
    }
  }

  const isNextDisabled = () => {
    if (step === 1) return !data.type || !data.name
    if (step === 2) return data.specialties.length === 0
    if (step === 3) return !data.professionalName || !data.councilNumber
    if (step === 4) return data.workingDays.length === 0 || !data.startTime || !data.endTime
    return !data.subdomain
  }

  return (
    <div className="min-h-screen bg-im-navy flex flex-col items-center py-6 px-4 md:py-10 md:justify-center overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-im-teal/20 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-3xl bg-white rounded-[32px] sm:rounded-[48px] shadow-2xl overflow-hidden min-h-[680px] flex flex-col relative z-10 animate-[fadeInUp_0.5s_ease-out]">
        
        {/* Header Indicator */}
        <div className="flex items-center justify-between p-8 md:p-10 border-b border-black/5 bg-white shrink-0">
           <div className="font-serif text-2xl md:text-3xl tracking-tighter text-im-teal flex items-center gap-2">
             <span className="text-3xl md:text-5xl -mt-1 font-sans">∞</span>
             Infinity
           </div>
           
           {/* Dots */}
           <div className="flex items-center gap-1.5 md:gap-2">
             {[1,2,3,4,5].map(i => (
               <div key={i} className={`w-8 md:w-12 h-1.5 md:h-2 rounded-full transition-all duration-500 ${step >= i ? 'bg-im-teal' : 'bg-im-mist'}`} />
             ))}
           </div>
        </div>

        {/* Content Box */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center p-6 md:p-12 bg-white/50 bg-[radial-gradient(#0A7B6C_1px,transparent_1px)] [background-size:24px_24px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.25 } }}
              className="absolute inset-x-0 w-full flex flex-col items-center justify-center px-4 md:px-6"
            >
              <div className="w-full max-w-lg bg-white p-6 md:p-10 rounded-[32px] shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-black/5">
                {renderStep()}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="p-8 md:p-10 border-t-[3px] border-im-mist bg-white flex flex-col-reverse sm:flex-row justify-between items-center gap-4 shrink-0 shadow-[0_-10px_40px_rgba(0,0,0,0.02)] z-20">
          <Button variant="ghost" onClick={handlePrev} className={`w-full sm:w-auto h-14 ${step === 1 ? 'invisible' : ''}`} size="lg">
             <span className="font-bold">Voltar atrás</span>
          </Button>
          
          {step < 5 ? (
            <Button onClick={handleNext} disabled={isNextDisabled()} size="lg" className="w-full sm:w-[240px] h-14 shadow-lg text-[15px]">
               Avançar para passo {step + 1}
            </Button>
          ) : (
            <Button onClick={handleComplete} disabled={isNextDisabled()} size="lg" className="bg-[#11243E] hover:bg-im-teal w-full sm:w-[260px] h-14 shadow-xl text-[15px] font-extrabold hover:-translate-y-1 transition-all">
               Finalizar e Gerar Dashboard
            </Button>
          )}
        </div>

      </div>
    </div>
  )
}
