'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Calendar } from 'lucide-react'
import Link from 'next/link'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'
import { Textarea } from '@/components/atoms/form/textarea'
import { useCreateAppointment } from '@/hooks/appointments/use-create-appointment'

const appointmentSchema = z.object({
  patientId: z.string().min(1, 'Paciente é obrigatório'),
  professionalId: z.string().min(1, 'Profissional é obrigatório'),
  date: z.string().min(1, 'Data é obrigatória'),
  startTime: z.string().min(1, 'Horário é obrigatório'),
  type: z.string().min(1, 'Tipo de agendamento é obrigatório'),
  notes: z.string().optional(),
})

type AppointmentFormValues = z.infer<typeof appointmentSchema>

export interface AppointmentFormProps {
  initialDate?: string
  initialTime?: string
  professionalId?: string | null
  onClose: () => void
}

export function AppointmentForm({ initialDate, initialTime, professionalId, onClose }: AppointmentFormProps) {
  const createMutation = useCreateAppointment()

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      date: initialDate || new Date().toISOString().split('T')[0],
      startTime: initialTime || '',
      professionalId: professionalId || '',
      type: 'Consulta Rotina',
    }
  })

  // Mock
  const [patientSearch, setPatientSearch] = React.useState('')
  const [selectedPatientName, setSelectedPatientName] = React.useState('')

  const onSubmit = async (data: AppointmentFormValues) => {
    const payload = {
      ...data,
      durationMinutes: 30,
    }
    await createMutation.mutateAsync(payload)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] bg-im-navy/40 backdrop-blur-sm flex justify-end animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-[slideInRight_0.3s_cubic-bezier(0.16,1,0.3,1)] overflow-hidden">
        
        <div className="flex items-center justify-between p-6 border-b border-black/5 bg-white">
          <h2 className="font-serif text-2xl text-im-navy">Novo Agendamento</h2>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 text-im-slate transition-colors focus:outline-none"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-im-mist/30">
          <form id="appointment-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            
            <FormField label="Paciente" error={errors.patientId?.message}>
              <div className="relative">
                {selectedPatientName ? (
                  <div className="flex items-center justify-between px-4 py-3.5 border-2 border-im-teal bg-white rounded-[8px] shadow-sm">
                    <span className="text-sm font-bold text-im-navy">{selectedPatientName}</span>
                    <button 
                      type="button" 
                      onClick={() => { setValue('patientId', ''); setSelectedPatientName('') }}
                      className="text-im-slate hover:text-im-danger transition-colors focus:outline-none"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <Input 
                    placeholder="Buscar paciente pelo nome ou CPF..." 
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                  />
                )}
                
                {patientSearch.length >= 2 && !selectedPatientName && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-black/5 shadow-xl overflow-hidden z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setValue('patientId', 'uuid-123')
                        setSelectedPatientName(patientSearch)
                        setPatientSearch('')
                      }}
                      className="w-full text-left px-5 py-4 hover:bg-im-mist transition-colors text-sm font-bold text-im-navy border-b border-black/5"
                    >
                      {patientSearch} <span className="text-xs text-im-slate ml-2 font-medium">(CPF: mock)</span>
                    </button>
                    <Link href="/app/clinic/pacientes/novo" className="block w-full text-center px-4 py-3 text-sm text-im-teal font-bold hover:bg-im-mist transition-colors">
                      + Cadastrar novo paciente
                    </Link>
                  </div>
                )}
              </div>
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Data" error={errors.date?.message}>
                <Input type="date" {...register('date')} state={errors.date ? 'error' : 'default'} />
              </FormField>
              
              <FormField label="Horário" error={errors.startTime?.message}>
                <Input type="time" {...register('startTime')} state={errors.startTime ? 'error' : 'default'} />
              </FormField>
            </div>

            <FormField label="Profissional" error={errors.professionalId?.message}>
              <select 
                {...register('professionalId')} 
                className="flex w-full rounded-[8px] border border-im-border bg-white px-4 py-3 text-sm font-medium text-im-navy focus-visible:outline-none focus-visible:border-im-teal focus-visible:ring-2 focus-visible:ring-im-teal/20 transition-colors"
              >
                <option value="">Selecione...</option>
                <option value="prof-1">Dr. Usuário Atual</option>
                <option value="prof-2">Dra. Maria Silva</option>
              </select>
            </FormField>

            <FormField label="Tipo de agendamento" error={errors.type?.message}>
              <select 
                {...register('type')} 
                className="flex w-full rounded-[8px] border border-im-border bg-white px-4 py-3 text-sm font-medium text-im-navy focus-visible:outline-none focus-visible:border-im-teal focus-visible:ring-2 focus-visible:ring-im-teal/20 transition-colors"
              >
                <option value="Consulta Rotina">Consulta de Rotina</option>
                <option value="Retorno">Retorno</option>
                <option value="Procedimento">Procedimento Específico</option>
                <option value="Urgencia">Urgência</option>
              </select>
            </FormField>

            <FormField label="Observações">
              <Textarea {...register('notes')} placeholder="Motivo detalhado ou observações internas..." rows={4} />
            </FormField>

          </form>
        </div>

        <div className="p-6 border-t border-black/5 bg-white flex justify-end gap-3 shadow-[0_-4px_24px_rgba(0,0,0,0.02)]">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="appointment-form" loading={createMutation.isPending}>
            Confirmar
          </Button>
        </div>

      </div>
    </div>
  )
}
