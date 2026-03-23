'use client'

import * as React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { Check, Loader2, Save, FileSignature, Clock, Syringe, AlertCircle, FileText } from 'lucide-react'
import { medicalRecordApi } from '@/lib/api/medical-record.api'
import { usePatient } from '@/hooks/patients/use-patient'
import { useDebounce } from '@/hooks/use-debounce'
import { toast } from '@/components/providers/toast-provider'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Textarea } from '@/components/atoms/form/textarea'
import { Button } from '@/components/atoms/action/button'
import { Avatar } from '@/components/atoms/data-display/avatar'
import { Badge } from '@/components/atoms/data-display/badge'

export interface RecordFormProps {
  patientId: string
  appointmentId?: string
  initialData?: any
  recordId?: string
  isReadOnly?: boolean
}

export function RecordForm({ patientId, appointmentId, initialData, recordId, isReadOnly }: RecordFormProps) {
  const router = useRouter()
  const { data: patient } = usePatient(patientId)
  
  const [saveStatus, setSaveStatus] = React.useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [lastSaved, setLastSaved] = React.useState<Date | null>(null)
  const [currentRecordId, setCurrentRecordId] = React.useState(recordId)

  const { register, watch, formState: { isDirty } } = useForm({
    defaultValues: initialData || {
      chiefComplaint: '',
      history: '',
      physicalExamination: '',
      diagnosis: '',
      icd10: '',
      treatmentPlan: '',
      evolution: '',
      returnDate: '',
    }
  })

  const formValues = watch()
  // Trigger auto-save using debounce
  const debouncedValues = useDebounce(formValues, 3000)
  const isFirstRender = React.useRef(true)

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (!isReadOnly && isDirty) {
      handleAutoSave(debouncedValues)
    }
  }, [debouncedValues])

  const handleAutoSave = async (data: any) => {
    setSaveStatus('saving')
    try {
      if (currentRecordId) {
        await medicalRecordApi.updateRecord(currentRecordId, data)
      } else {
        const payload = { ...data, patientId, appointmentId }
        const created = await medicalRecordApi.createRecord(payload)
        setCurrentRecordId(created.id)
      }
      setSaveStatus('saved')
      setLastSaved(new Date())
    } catch (e) {
      setSaveStatus('error')
    }
  }

  const handleSign = async () => {
    if (!currentRecordId) {
      toast.error('O prontuário precisa ser salvo primeiro.')
      return
    }
    try {
      if (!confirm('Deseja assinar e finalizar este prontuário? Ele não poderá mais ser alterado após a assinatura.')) return
      
      setSaveStatus('saving')
      await medicalRecordApi.updateRecord(currentRecordId, formValues)
      await medicalRecordApi.signRecord(currentRecordId)
      toast.success('Evolução clínica assinada com sucesso!')
      router.push(`/app/clinic/pacientes/${patientId}`)
    } catch (e: any) {
      toast.error('Erro ao assinar: ' + e?.message)
    } finally {
      setSaveStatus('idle')
    }
  }

  const calculateAge = (dobString: string) => {
    if (!dobString) return ''
    const diff = Date.now() - new Date(dobString).getTime()
    return Math.abs(new Date(diff).getUTCFullYear() - 1970) + ' anos'
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_240px] xl:grid-cols-[280px_1fr_260px] gap-6 xl:gap-8 min-h-[calc(100vh-8rem)]">
      
      {/* LEFT COLUMN: Patient Context */}
      <aside className="hidden lg:flex flex-col gap-6 sticky top-0 h-max max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar pr-2 pb-8">
        <div className="bg-white rounded-[24px] p-6 border border-black/5 shadow-sm flex flex-col items-center text-center">
          <Avatar name={patient?.fullName || 'Paciente'} size="xl" className="mb-4 w-20 h-20 text-2xl shadow-sm" />
          <h2 className="font-serif text-lg text-im-navy leading-tight mb-1">
            {patient?.fullName || 'Carregando...'}
          </h2>
          <span className="text-sm font-bold text-im-slate">
            {patient?.birthDate ? calculateAge(patient.birthDate) : 'Idade N/A'}
          </span>
          <span className="text-xs font-medium text-im-slate">
             {patient?.gender === 'M' ? 'Masculino' : patient?.gender === 'F' ? 'Feminino' : patient?.gender}
          </span>
          
          <div className="w-full h-px bg-black/5 my-5" />
          
          <div className="w-full flex flex-col items-start gap-5">
            <div className="flex flex-col w-full text-left gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-im-slate/70">Alergias</span>
              {patient?.allergies && patient.allergies.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {patient.allergies.map((a: string) => (
                    <Badge key={a} variant="red">{a}</Badge>
                  ))}
                </div>
              ) : (
                <span className="text-xs font-medium text-im-slate/70">Nenhuma registrada</span>
              )}
            </div>

            <div className="flex flex-col w-full text-left gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-im-slate/70">Medicamentos em uso</span>
              <span className="text-xs font-medium text-im-slate/70">Nenhum registrado</span>
            </div>
            
            <div className="flex flex-col w-full text-left gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-im-slate/70">Condições Crônicas</span>
              <span className="text-xs font-medium text-im-navy/90">{patient?.chronicConditions || 'Nenhuma registrada'}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[24px] border border-black/5 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-black/5 flex items-center gap-2">
             <Clock size={16} className="text-im-slate" />
             <h3 className="text-sm font-bold text-im-navy">Últimas Consultas</h3>
          </div>
          <div className="flex flex-col p-2 gap-1 bg-im-mist/30 h-max">
            {[1, 2, 3].map(i => (
              <button key={i} className="flex flex-col text-left p-3 rounded-xl hover:bg-white border border-transparent hover:border-black/5 transition-all w-full group">
                <span className="text-[13px] font-bold text-im-navy group-hover:text-im-teal transition-colors">Consulta de Retorno</span>
                <span className="text-[10px] text-im-slate mt-0.5">1{i}/03/2026</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* CENTER COLUMN: Medical Record Form */}
      <main className="flex flex-col gap-4 bg-white rounded-[24px] md:rounded-[32px] border border-black/5 shadow-sm overflow-hidden h-max">
        
        {/* Record Header & Auto-Save Indicator */}
        <div className="px-6 md:px-8 py-5 border-b border-black/5 bg-white sticky top-0 z-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 md:w-12 md:h-12 bg-im-teal/10 rounded-xl flex items-center justify-center text-im-teal shrink-0">
                <FileText size={20} />
             </div>
             <div>
                <h1 className="font-serif tracking-tight text-xl md:text-2xl text-im-navy leading-none mb-1.5">Evolução Clínica</h1>
                <p className="text-xs text-im-slate flex items-center gap-1.5 font-medium">
                  {saveStatus === 'saving' && <><Loader2 size={12} className="animate-spin text-im-teal" /> Salvando...</>}
                  {saveStatus === 'saved' && <><Check size={12} className="text-im-success" /> Salvo às {lastSaved?.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}</>}
                  {saveStatus === 'error' && <><AlertCircle size={12} className="text-im-danger" /> Erro ao salvar</>}
                  {saveStatus === 'idle' && isReadOnly && <span className="text-im-navy">Apenas Leitura (Assinado)</span>}
                  {saveStatus === 'idle' && !isReadOnly && <span>Em andamento</span>}
                </p>
             </div>
          </div>
          
          <div className="flex items-center gap-3 opacity-0 md:opacity-100">
             <Button variant="ghost" size="sm" onClick={() => handleAutoSave(formValues)} disabled={isReadOnly || saveStatus === 'saving'}>
                <Save size={16} className="mr-2" /> Rascunho
             </Button>
             {!isReadOnly && (
               <Button size="sm" onClick={handleSign} loading={saveStatus === 'saving'}>
                  <FileSignature size={16} className="mr-2" /> Assinar
               </Button>
             )}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 flex flex-col gap-8 custom-scrollbar">
          
          <FormField label="Queixa Principal">
            <Textarea 
              {...register('chiefComplaint')} 
              placeholder="O que trouxe o paciente à clínica hoje..." 
              rows={2} 
              disabled={isReadOnly}
            />
          </FormField>

          <FormField label="História da Doença Atual (Anamnese)">
            <Textarea 
              {...register('history')} 
              placeholder="Detalhes sobre o início e evolução dos sintomas..." 
              rows={4} 
              disabled={isReadOnly}
            />
          </FormField>

          <FormField label="Exame Físico">
            <Textarea 
              {...register('physicalExamination')} 
              placeholder="Sinais vitais, inspeção, palpação, etc..." 
              rows={4} 
              disabled={isReadOnly}
            />
          </FormField>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <FormField label="Hipótese Diagnóstica">
                <Input {...register('diagnosis')} placeholder="Descreva o diagnóstico..." disabled={isReadOnly} />
              </FormField>
            </div>
            <div>
              <FormField label="CID-10 (Opcional)">
                <Input {...register('icd10')} placeholder="Ex: J03.9" disabled={isReadOnly} />
              </FormField>
            </div>
          </div>

          <FormField label="Conduta / Plano Terapêutico">
            <Textarea 
              {...register('treatmentPlan')} 
              placeholder="Procedimentos realizados, medicamentos receitados, orientações..." 
              rows={4} 
              disabled={isReadOnly}
            />
          </FormField>

          <FormField label="Evolução Geral">
            <Textarea 
              {...register('evolution')} 
              placeholder="Anotações gerais de evolução e revaliações clínicas..." 
              rows={4} 
              disabled={isReadOnly}
            />
          </FormField>

          <FormField label="Data de Retorno Sugerida">
             <Input type="date" {...register('returnDate')} max="2099-12-31" className="max-w-xs" disabled={isReadOnly} />
          </FormField>

        </div>
        
        <div className="p-6 border-t border-black/5 bg-im-mist/60 md:hidden flex justify-end gap-3 sticky bottom-0 z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
             <Button variant="ghost" className="w-full" onClick={() => handleAutoSave(formValues)} disabled={isReadOnly || saveStatus === 'saving'}>
                Salvar Rascunho
             </Button>
             {!isReadOnly && (
               <Button className="w-full" onClick={handleSign} loading={saveStatus === 'saving'}>
                  <FileSignature size={16} className="mr-2" /> Assinar
               </Button>
             )}
        </div>
      </main>

      {/* RIGHT COLUMN: Actions */}
      <aside className="hidden lg:flex flex-col gap-6 sticky top-0 h-max max-h-[calc(100vh-8rem)]">
         <div className="bg-white rounded-[24px] p-5 border border-black/5 shadow-sm flex flex-col gap-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-im-slate mb-3 px-1">Ações Rápidas</h3>
            
            <button disabled={isReadOnly} className="flex items-center gap-3 p-3.5 rounded-xl border border-black/5 hover:bg-im-teal/5 hover:border-im-teal/20 text-im-navy transition-all group disabled:opacity-50 disabled:pointer-events-none hover:shadow-sm">
              <div className="w-8 h-8 rounded-full bg-im-mist flex items-center justify-center group-hover:bg-white group-hover:text-im-teal transition-colors">
                <Syringe size={16} />
              </div>
              <span className="text-sm font-bold group-hover:text-im-teal transition-colors">Emitir Prescrição</span>
            </button>

            <button disabled={isReadOnly} className="flex items-center gap-3 p-3.5 rounded-xl border border-black/5 hover:bg-im-teal/5 hover:border-im-teal/20 text-im-navy transition-all group disabled:opacity-50 disabled:pointer-events-none hover:shadow-sm">
              <div className="w-8 h-8 rounded-full bg-im-mist flex items-center justify-center group-hover:bg-white group-hover:text-im-teal transition-colors">
                <FileText size={16} />
              </div>
              <span className="text-sm font-bold group-hover:text-im-teal transition-colors">Solicitar Exame</span>
            </button>
            
            <button disabled={isReadOnly} className="flex items-center gap-3 p-3.5 rounded-xl border border-black/5 hover:bg-im-teal/5 hover:border-im-teal/20 text-im-navy transition-all group disabled:opacity-50 disabled:pointer-events-none hover:shadow-sm">
              <div className="w-8 h-8 rounded-full bg-im-mist flex items-center justify-center group-hover:bg-white group-hover:text-im-teal transition-colors">
                <FileSignature size={16} />
              </div>
              <span className="text-sm font-bold group-hover:text-im-teal transition-colors">Emitir Atestado</span>
            </button>

            <button className="flex items-center gap-3 p-3.5 rounded-xl border border-black/5 hover:bg-im-teal/5 hover:border-im-teal/20 text-im-navy transition-all group mt-2 hover:shadow-sm">
              <div className="w-8 h-8 rounded-full bg-im-mist flex items-center justify-center group-hover:bg-white group-hover:text-im-teal transition-colors shrink-0">
                <Clock size={16} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold group-hover:text-im-teal transition-colors leading-none mb-1 text-[#11243E]">Agendar Retorno</span>
                <span className="text-[10px] text-im-slate font-medium hidden xl:block">Vincular a esta evolução</span>
              </div>
            </button>
         </div>
      </aside>

    </div>
  )
}
