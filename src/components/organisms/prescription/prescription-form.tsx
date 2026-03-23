'use client'

import * as React from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { Plus, Trash2, FileSignature, Send, Eye, X } from 'lucide-react'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Textarea } from '@/components/atoms/form/textarea'
import { Button } from '@/components/atoms/action/button'

export interface PrescriptionFormProps {
  patientId: string
  onClose?: () => void
}

export function PrescriptionForm({ patientId, onClose }: PrescriptionFormProps) {
  const [step, setStep] = React.useState<'EDIT' | 'PREVIEW' | 'SIGNED'>('EDIT')
  
  const { register, control, handleSubmit, watch } = useForm({
    defaultValues: {
      type: 'SIMPLE',
      items: [
        { medication: '', dose: '', frequency: '', duration: '', instructions: '' }
      ]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items'
  })

  const formValues = watch()

  const handlePreview = () => setStep('PREVIEW')

  const handleSign = async () => setStep('SIGNED')

  const handleSendWhatsApp = async () => {
    alert('Receituário enviado com sucesso para o WhatsApp do paciente!')
    if (onClose) onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] bg-im-navy/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="flex flex-col bg-white rounded-[24px] overflow-hidden w-full max-w-3xl h-max max-h-[90vh] shadow-2xl border border-black/5 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
        
        <div className="p-6 md:p-8 border-b border-black/5 bg-white flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-serif text-3xl text-im-navy mb-1.5">
              {step === 'EDIT' ? 'Nova Prescrição' : step === 'PREVIEW' ? 'Revisar Prescrição' : 'Prescrição Assinada'}
            </h2>
            <p className="text-sm font-medium text-im-slate">
              {step === 'EDIT' ? 'Adicione os medicamentos, doses e durações no formulário.' : step === 'PREVIEW' ? 'Confira o layout do documento antes da assinatura digital ICPE-Brasil.' : 'Documento bloqueado criptograficamente pronto para disparo.'}
            </p>
          </div>
          {onClose && (
             <button onClick={onClose} className="w-10 h-10 bg-im-mist rounded-full flex items-center justify-center text-im-slate border border-transparent hover:border-black/5 transition-all">
                <X size={20} />
             </button>
          )}
        </div>

        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6 bg-im-mist/30">
          
          {step === 'EDIT' && (
            <form className="flex flex-col gap-8">
              <FormField label="Tipo de Receituário">
                <select {...register('type')} className="flex w-full rounded-[8px] border border-im-border bg-white px-4 py-3 text-sm focus-visible:outline-none focus-visible:border-im-teal focus-visible:ring-2 focus-visible:ring-im-teal/20 font-bold text-im-navy cursor-pointer">
                  <option value="SIMPLE">Receituário Simples (Receita Branca)</option>
                  <option value="SPECIAL">Controle Especial (Duas Vias - Branca)</option>
                  <option value="ANTIMICROBIAL">Antimicrobianos (Duas Vias - Branca)</option>
                  <option value="DIET">Prescrição Dietética</option>
                  <option value="EXERCISE">Prescrição de Exercícios</option>
                </select>
              </FormField>

              <div className="flex flex-col gap-6">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex flex-col gap-5 relative p-6 rounded-2xl border-2 border-dashed border-im-teal/20 bg-white">
                    <div className="flex items-center justify-between absolute -top-3.5 left-4 right-4">
                      <span className="bg-im-teal text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-md shadow-sm">Item {index + 1}</span>
                      {fields.length > 1 && (
                        <button type="button" onClick={() => remove(index)} className="w-7 h-7 bg-white border border-black/5 rounded-full flex items-center justify-center text-im-danger shadow-sm hover:bg-im-danger hover:text-white transition-colors" title="Remover item">
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-2">
                      <div className="md:col-span-12">
                        <FormField label="Medicamento / Princípio Ativo">
                          <Input {...register(`items.${index}.medication` as const)} placeholder="Ex: Amoxicilina 500mg" />
                        </FormField>
                      </div>
                      <div className="md:col-span-4">
                        <FormField label="Dose / Via">
                          <Input {...register(`items.${index}.dose` as const)} placeholder="Ex: 1 cápsula via oral" />
                        </FormField>
                      </div>
                      <div className="md:col-span-4">
                        <FormField label="Frequência">
                          <Input {...register(`items.${index}.frequency` as const)} placeholder="Ex: De 8 em 8 horas" />
                        </FormField>
                      </div>
                      <div className="md:col-span-4">
                        <FormField label="Duração">
                          <Input {...register(`items.${index}.duration` as const)} placeholder="Ex: Durante 7 dias" />
                        </FormField>
                      </div>
                      <div className="md:col-span-12">
                        <FormField label="Instruções Adicionais (Opcional)">
                          <Textarea {...register(`items.${index}.instructions` as const)} placeholder="Ex: Tomar preferencialmente após as refeições para evitar desconforto gástrico..." rows={2} />
                        </FormField>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center -mt-2">
                 <Button type="button" variant="secondary" onClick={() => append({ medication: '', dose: '', frequency: '', duration: '', instructions: '' })} className="w-max border border-im-teal/30 text-im-teal hover:border-im-teal hover:bg-im-teal/5 bg-white shadow-sm font-bold">
                   <Plus size={16} className="mr-2" /> Adicionar Medicamento
                 </Button>
              </div>
            </form>
          )}

          {(step === 'PREVIEW' || step === 'SIGNED') && (
            <div className="bg-white border rounded-2xl p-10 md:p-12 shadow-md font-serif text-im-navy flex flex-col min-h-[500px] relative max-w-lg mx-auto w-full">
              {step === 'SIGNED' && (
                <div className="absolute inset-0 bg-im-mist/10 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 pointer-events-none">
                  <div className="border-[6px] border-im-success text-im-success p-6 rounded-2xl rotate-[15deg] opacity-70 bg-white/60 shadow-lg">
                    <span className="text-4xl font-black tracking-widest uppercase">Assinado</span>
                  </div>
                </div>
              )}
              
              <div className="text-center border-b-[3px] border-im-navy pb-6 mb-8 mt-4">
                <h1 className="text-3xl font-bold mb-1 tracking-tight">RECEITUÁRIO</h1>
                <p className="text-sm font-sans font-bold text-im-slate uppercase tracking-widest">Uso {formValues.type === 'SPECIAL' ? 'Controlado' : 'Interno'}</p>
              </div>
              
              <div className="flex-1 flex flex-col gap-8 font-sans">
                {formValues.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <p className="font-bold text-[17px] text-[#11243E]"><span className="mr-2">{idx + 1}.</span>{item.medication || 'Medicamento'}</p>
                    <p className="pl-6 text-im-navy/80 text-[15px] font-medium leading-relaxed">
                      Tomar <span className="font-bold underline underline-offset-2 text-im-navy">{item.dose || '...'}</span>, <span className="font-bold">{item.frequency || '...'}</span>, durante <span className="font-bold">{item.duration || '...'}</span>.
                    </p>
                    {item.instructions && <p className="pl-6 text-sm text-im-slate italic mt-1 bg-im-mist p-2 rounded-lg">{item.instructions}</p>}
                  </div>
                ))}
              </div>

              <div className="mt-16 pt-8 flex justify-between items-end font-sans">
                 <div className="flex flex-col text-sm">
                   <span className="font-bold text-xs uppercase tracking-widest text-im-slate mb-1">Data de Emissão</span>
                   <span className="font-bold text-im-navy text-lg">{new Date().toLocaleDateString('pt-BR')}</span>
                 </div>
                 <div className="flex flex-col items-center gap-1.5 w-64 pt-6 relative">
                   <div className="w-full h-px bg-im-navy mb-1" />
                   {step === 'SIGNED' && (
                     <div className="absolute -top-8 text-im-teal text-[10px] font-mono whitespace-nowrap bg-white px-2">Assinatura Certificada ICP-Brasil<br/>MD5: a9b4c0x...</div>
                   )}
                   <span className="font-bold text-im-navy text-[15px]">Dr. Médico Responsável</span>
                   <span className="text-[11px] uppercase tracking-widest font-bold text-im-slate">CRM-SP 123456</span>
                 </div>
              </div>
            </div>
          )}

        </div>

        <div className="p-6 border-t border-black/5 bg-white flex justify-end gap-3 shrink-0 shadow-[0_-5px_30px_rgba(0,0,0,0.03)] z-10">
          {step === 'EDIT' && (
            <>
              {onClose && <Button variant="ghost" onClick={onClose}>Cancelar</Button>}
              <Button size="lg" onClick={handlePreview}><Eye size={18} className="mr-2" /> Visualizar Documento Final</Button>
            </>
          )}
          {step === 'PREVIEW' && (
            <>
              <Button variant="ghost" onClick={() => setStep('EDIT')}>Voltar e Editar</Button>
              <Button size="lg" onClick={handleSign}><FileSignature size={18} className="mr-2" /> Assinar Digitalmente</Button>
            </>
          )}
          {step === 'SIGNED' && (
            <>
               {onClose && <Button variant="ghost" onClick={onClose}>Fechar painel</Button>}
               <Button size="lg" onClick={handleSendWhatsApp} className="bg-[#25D366] hover:bg-[#1DA851] border-transparent text-white focus-visible:ring-[#25D366] font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                 <Send size={18} className="mr-2" /> Enviar p/ Paciente no WhatsApp
               </Button>
            </>
          )}
        </div>

      </div>
    </div>
  )
}
