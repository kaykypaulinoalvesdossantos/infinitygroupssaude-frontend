'use client'

import * as React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'
import { Textarea } from '@/components/atoms/form/textarea'
import { useCreatePatient } from '@/hooks/patients/use-create-patient'
import { useUpdatePatient } from '@/hooks/patients/use-update-patient'
import { X, Plus } from 'lucide-react'

// Simple CPF validation
const cpfSchema = z.string().optional().refine(val => !val || val.length === 11 || val.length === 14, 'CPF inválido')

const patientSchema = z.object({
  fullName: z.string().min(3, 'Nome precisa ter no mínimo 3 caracteres'),
  email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  phone: z.string().min(10, 'Telefone inválido').optional().or(z.literal('')),
  whatsapp: z.boolean().default(true),
  cpf: cpfSchema,
  birthDate: z.string().optional().or(z.literal('')),
  gender: z.enum(['M', 'F', 'OTHER', 'PREFER_NOT_TO_SAY']).optional(),
  
  bloodType: z.string().optional().or(z.literal('')),
  allergies: z.array(z.string()).default([]),
  chronicConditions: z.string().optional().or(z.literal('')),

  address: z.object({
    zipCode: z.string().optional().or(z.literal('')),
    street: z.string().optional().or(z.literal('')),
    number: z.string().optional().or(z.literal('')),
    complement: z.string().optional().or(z.literal('')),
    city: z.string().optional().or(z.literal('')),
    state: z.string().optional().or(z.literal('')),
  }).optional(),

  emergencyContactName: z.string().optional().or(z.literal('')),
  emergencyContactPhone: z.string().optional().or(z.literal('')),
  emergencyContactRelation: z.string().optional().or(z.literal('')),

  lgpdConsent: z.boolean().refine(val => val === true, 'O consentimento é obrigatório para cadastro'),
})

type PatientFormValues = z.infer<typeof patientSchema>

export interface PatientFormProps {
  initialData?: any
  patientId?: string
}

export function PatientForm({ initialData, patientId }: PatientFormProps) {
  const router = useRouter()
  const createMutation = useCreatePatient()
  const updateMutation = useUpdatePatient()
  
  const isEditing = !!patientId

  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: initialData || {
      lgpdConsent: false,
      whatsapp: true,
      allergies: [],
      address: {},
    }
  })

  // ViaCEP integration
  const zipCode = watch('address.zipCode')
  React.useEffect(() => {
    const cleanZip = zipCode?.replace(/\D/g, '')
    if (cleanZip?.length === 8) {
      axios.get(`https://viacep.com.br/ws/${cleanZip}/json/`)
        .then(res => {
          if (!res.data.erro) {
            setValue('address.street', res.data.logradouro)
            setValue('address.city', res.data.localidade)
            setValue('address.state', res.data.uf)
          }
        })
        .catch(() => {})
    }
  }, [zipCode, setValue])

  const onSubmit = async (data: PatientFormValues) => {
    if (!data.email) delete data.email
    if (!data.phone) delete data.phone
    if (!data.cpf) delete data.cpf
    if (!data.birthDate) delete data.birthDate

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: patientId, data })
      } else {
        const res = await createMutation.mutateAsync(data)
        router.push(`/app/clinic/pacientes/${res.id}`)
      }
    } catch (e) {
      // Error handled by mutation hook
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8 pb-12">
      
      {/* Dados Básicos */}
      <section className="bg-white p-6 md:p-8 rounded-2xl border border-black/5 shadow-sm">
        <h3 className="font-serif text-xl text-im-navy mb-6">Dados Pessoais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <FormField label="Nome completo" required error={errors.fullName?.message}>
              <Input {...register('fullName')} placeholder="Ex: Maria Clara Souza" state={errors.fullName ? 'error' : 'default'} />
            </FormField>
          </div>
          
          <FormField label="CPF" error={errors.cpf?.message}>
            <Input {...register('cpf')} placeholder="000.000.000-00" state={errors.cpf ? 'error' : 'default'} />
          </FormField>

          <FormField label="Data de Nascimento" error={errors.birthDate?.message}>
            <Input {...register('birthDate')} type="date" state={errors.birthDate ? 'error' : 'default'} />
          </FormField>

          <FormField label="Gênero" error={errors.gender?.message}>
            <select 
              {...register('gender')}
              className="flex w-full rounded-[8px] border border-im-border bg-white px-4 py-3 text-sm focus-visible:outline-none focus-visible:border-im-teal focus-visible:ring-2 focus-visible:ring-im-teal/20 transition-colors cursor-pointer"
            >
              <option value="">Selecione...</option>
              <option value="F">Feminino</option>
              <option value="M">Masculino</option>
              <option value="OTHER">Outro</option>
              <option value="PREFER_NOT_TO_SAY">Prefiro não informar</option>
            </select>
          </FormField>
          
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Telefone" error={errors.phone?.message}>
              <Input {...register('phone')} placeholder="(00) 00000-0000" state={errors.phone ? 'error' : 'default'} />
            </FormField>
            <FormField label="E-mail" error={errors.email?.message}>
              <Input {...register('email')} type="email" placeholder="email@exemplo.com" state={errors.email ? 'error' : 'default'} />
            </FormField>
            
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer mt-1 w-max">
                <input type="checkbox" {...register('whatsapp')} className="w-4 h-4 text-im-teal rounded border-im-border focus:ring-im-teal" />
                <span className="text-sm font-medium text-im-navy">Este número possui WhatsApp (usado para notificações e portal)</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Informações de Saúde */}
      <section className="bg-white p-6 md:p-8 rounded-2xl border border-black/5 shadow-sm">
        <h3 className="font-serif text-xl text-im-navy mb-6">Informações de Saúde</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Tipo Sanguíneo">
            <select 
              {...register('bloodType')}
              className="flex w-full rounded-[8px] border border-im-border bg-white px-4 py-3 text-sm focus-visible:outline-none focus-visible:border-im-teal focus-visible:ring-2 focus-visible:ring-im-teal/20 transition-colors cursor-pointer"
            >
              <option value="">Selecione...</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bt => <option key={bt} value={bt}>{bt}</option>)}
            </select>
          </FormField>
          
          <div className="md:col-span-2">
            <Controller
              name="allergies"
              control={control}
              render={({ field }) => {
                const addAllergy = (e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    const val = e.currentTarget.value.trim()
                    if (val && !field.value.includes(val)) {
                      field.onChange([...field.value, val])
                      e.currentTarget.value = ''
                    }
                  }
                }
                const removeAllergy = (al: string) => {
                  field.onChange(field.value.filter(a => a !== al))
                }
                return (
                  <FormField label="Alergias (pressione Enter para adicionar)">
                    <div className="flex flex-col gap-3">
                      <div className="flex rounded-[8px] border border-im-border bg-white px-3 py-2.5 focus-within:border-im-teal focus-within:ring-2 focus-within:ring-im-teal/20 transition-all items-center">
                        <Plus size={16} className="text-im-slate/50 mr-2" />
                        <input
                          type="text"
                          placeholder="Adicionar alergia..."
                          onKeyDown={addAllergy}
                          className="flex-1 bg-transparent text-sm focus:outline-none"
                        />
                      </div>
                      {field.value.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-1">
                          {field.value.map(al => (
                            <span key={al} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-im-danger/10 text-im-danger text-xs font-bold shadow-sm border border-im-danger/10">
                              {al}
                              <button type="button" onClick={() => removeAllergy(al)} className="hover:bg-im-danger/20 rounded-full p-0.5 transition-colors"><X size={12}/></button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </FormField>
                )
              }}
            />
          </div>

          <div className="md:col-span-2">
            <FormField label="Condições Crônicas / Histórico" error={errors.chronicConditions?.message}>
              <Textarea {...register('chronicConditions')} placeholder="Detalhes importantes de saúde..." rows={3} />
            </FormField>
          </div>
        </div>
      </section>

      {/* Endereço */}
      <section className="bg-white p-6 md:p-8 rounded-2xl border border-black/5 shadow-sm">
        <h3 className="font-serif text-xl text-im-navy mb-6">Endereço</h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-4">
            <FormField label="CEP">
              <Input {...register('address.zipCode')} placeholder="00000-000" />
            </FormField>
          </div>
          <div className="md:col-span-8">
            <FormField label="Rua">
              <Input {...register('address.street')} placeholder="Rua / Avenida" />
            </FormField>
          </div>
          
          <div className="md:col-span-3">
            <FormField label="Número">
              <Input {...register('address.number')} placeholder="123" />
            </FormField>
          </div>
          <div className="md:col-span-4 lg:md:col-span-3">
            <FormField label="Complemento">
              <Input {...register('address.complement')} placeholder="Apto, Sala..." />
            </FormField>
          </div>
          <div className="md:col-span-5 lg:col-span-4">
            <FormField label="Cidade">
              <Input {...register('address.city')} placeholder="Cidade" />
            </FormField>
          </div>
          <div className="md:col-span-12 lg:col-span-2">
            <FormField label="UF">
              <Input {...register('address.state')} placeholder="UF" />
            </FormField>
          </div>
        </div>
      </section>

      {/* Contato de Emergência */}
      <section className="bg-white p-6 md:p-8 rounded-2xl border border-black/5 shadow-sm">
        <h3 className="font-serif text-xl text-im-navy mb-6">Contato de Emergência</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FormField label="Nome">
            <Input {...register('emergencyContactName')} placeholder="Nome do contato" />
          </FormField>
          <FormField label="Telefone">
            <Input {...register('emergencyContactPhone')} placeholder="(00) 00000-0000" />
          </FormField>
          <FormField label="Parentesco">
            <Input {...register('emergencyContactRelation')} placeholder="Pai, Mãe, Irmão..." />
          </FormField>
        </div>
      </section>

      {/* LGPD Consent */}
      <section className="bg-im-mist p-6 md:p-8 rounded-2xl border border-im-teal/30 flex flex-col gap-4">
        <label className="flex items-start gap-4 cursor-pointer group">
          <input 
            type="checkbox" 
            {...register('lgpdConsent')} 
            className="w-5 h-5 mt-0.5 text-im-teal rounded border-im-border focus:ring-im-teal shrink-0 cursor-pointer" 
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-bold text-im-navy group-hover:text-im-teal transition-colors">
              Declaro que o paciente autorizou o armazenamento de seus dados clínicos e pessoais.
            </span>
            <span className="text-xs font-medium text-im-slate/80 leading-relaxed max-w-3xl">
              Ao marcar esta opção, você atesta conformidade com a LGPD. Os dados coletados serão usados unicamente para fins de atendimento e gestão em saúde pela clínica. <Link href="#" className="text-im-teal hover:underline">Ler termos de uso</Link>.
            </span>
          </div>
        </label>
        {errors.lgpdConsent && <span className="text-xs font-bold text-im-danger ml-9 bg-im-danger/10 px-3 py-1 rounded-md w-max">{errors.lgpdConsent.message}</span>}
      </section>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 mt-2">
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          Cancelar
        </Button>
        <Button type="submit" size="lg" loading={createMutation.isPending || updateMutation.isPending} leftIcon={<Plus size={18} />}>
          {isEditing ? 'Salvar Alterações' : 'Cadastrar Paciente'}
        </Button>
      </div>

    </form>
  )
}
