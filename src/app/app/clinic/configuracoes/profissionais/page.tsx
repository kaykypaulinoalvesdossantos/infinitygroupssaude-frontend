'use client'

import * as React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Users, UserPlus, Stethoscope, MoreVertical, X,
  CheckCircle2, XCircle, Edit2, ShieldOff,
} from 'lucide-react'
import { professionalsApi, type Professional } from '@/lib/api/professionals.api'
import { Button } from '@/components/atoms/action/button'
import { Input } from '@/components/atoms/form/input'
import { Badge } from '@/components/atoms/data-display/badge'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { FormField } from '@/components/molecules/form/form-field'

/* ─── Invite Schema ─── */
const inviteSchema = z.object({
  name:          z.string().min(2, 'Nome obrigatório'),
  email:         z.string().email('E-mail inválido'),
  role:          z.enum(['DOCTOR', 'PROFESSIONAL', 'RECEPTIONIST', 'FINANCIAL']),
  specialty:     z.string().optional(),
  councilType:   z.string().optional(),
  councilNumber: z.string().optional(),
  councilState:  z.string().optional(),
})
type InviteForm = z.infer<typeof inviteSchema>

const COUNCIL_TYPES = ['CRM', 'CRO', 'CRP', 'CREFITO', 'CREF', 'CRN', 'CRF', 'COREN', 'CFF']
const STATES = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']

const ROLE_LABELS: Record<string, string> = {
  OWNER:        'Proprietário',
  ADMIN:        'Administrador',
  DOCTOR:       'Médico / Profissional',
  PROFESSIONAL: 'Profissional de Saúde',
  RECEPTIONIST: 'Recepcionista',
  FINANCIAL:    'Financeiro',
}

const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: '1', name: 'Dr. Carlos Eduardo Mendes', email: 'carlos@clinica.com',
    role: 'DOCTOR', specialty: 'Cardiologia', councilType: 'CRM',
    councilNumber: '12345', councilState: 'SP', isActive: true, createdAt: '2024-01-15',
  },
  {
    id: '2', name: 'Dra. Ana Lima Ferreira', email: 'ana@clinica.com',
    role: 'DOCTOR', specialty: 'Dermatologia', councilType: 'CRM',
    councilNumber: '67890', councilState: 'RJ', isActive: true, createdAt: '2024-02-20',
  },
  {
    id: '3', name: 'Patricia Souza', email: 'patricia@clinica.com',
    role: 'RECEPTIONIST', isActive: true, createdAt: '2024-03-10',
  },
]

/* ─── Invite Modal ─── */
function InviteModal({ onClose }: { onClose: () => void }) {
  const qc = useQueryClient()
  const { register, handleSubmit, watch, formState: { errors } } = useForm<InviteForm>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { role: 'DOCTOR' },
  })
  const role = watch('role')
  const isDoctor = role === 'DOCTOR' || role === 'PROFESSIONAL'

  const invite = useMutation({
    mutationFn: professionalsApi.invite,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['professionals'] })
      onClose()
    },
  })

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-[fadeInUp_0.3s_cubic-bezier(0.16,1,0.3,1)_both]">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-black/5">
          <div>
            <h3 className="text-xl font-serif text-im-navy font-bold">Convidar Profissional</h3>
            <p className="text-sm text-im-slate mt-0.5">Um e-mail de convite será enviado.</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center transition-colors">
            <X size={18} className="text-im-slate" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(d => invite.mutate(d))}
          className="p-8 flex flex-col gap-5"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <FormField label="Nome completo" error={errors.name?.message}>
                <Input {...register('name')} placeholder="Dr. João da Silva" />
              </FormField>
            </div>
            <div className="col-span-2">
              <FormField label="E-mail" error={errors.email?.message}>
                <Input {...register('email')} type="email" placeholder="joao@clinica.com" />
              </FormField>
            </div>

            <div className="col-span-2">
              <FormField label="Papel na clínica">
                <select
                  {...register('role')}
                  className="w-full h-11 rounded-xl border border-im-border bg-white px-3 text-sm text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal/30"
                >
                  <option value="DOCTOR">Médico / Profissional de Saúde</option>
                  <option value="PROFESSIONAL">Profissional (não-médico)</option>
                  <option value="RECEPTIONIST">Recepcionista</option>
                  <option value="FINANCIAL">Financeiro</option>
                </select>
              </FormField>
            </div>

            {isDoctor && (
              <>
                <div className="col-span-2">
                  <FormField label="Especialidade">
                    <Input {...register('specialty')} placeholder="ex: Cardiologia" />
                  </FormField>
                </div>
                <FormField label="Conselho">
                  <select
                    {...register('councilType')}
                    className="w-full h-11 rounded-xl border border-im-border bg-white px-3 text-sm text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal/30"
                  >
                    <option value="">Selecione</option>
                    {COUNCIL_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </FormField>
                <FormField label="Número do conselho">
                  <Input {...register('councilNumber')} placeholder="12345" />
                </FormField>
                <FormField label="Estado do conselho">
                  <select
                    {...register('councilState')}
                    className="w-full h-11 rounded-xl border border-im-border bg-white px-3 text-sm text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal/30"
                  >
                    <option value="">UF</option>
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </FormField>
              </>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" intent="secondary" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" loading={invite.isPending}>
              Enviar convite
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

/* ─── Professional Row ─── */
function ProfessionalRow({ pro }: { pro: Professional }) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const qc = useQueryClient()

  const deactivate = useMutation({
    mutationFn: () => professionalsApi.deactivate(pro.id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['professionals'] }),
  })

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 hover:bg-im-teal/[0.02] transition-colors group relative">

      {/* Left — identity */}
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 shadow-sm ${
          pro.isActive ? 'bg-im-teal/10 text-im-teal' : 'bg-black/5 text-im-slate/50'
        }`}>
          {pro.name.charAt(0)}
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-bold text-im-navy group-hover:text-im-teal transition-colors">
            {pro.name}
          </span>
          <span className="text-xs text-im-slate">{pro.email}</span>
          {pro.specialty && (
            <span className="text-xs text-im-teal font-semibold mt-0.5">{pro.specialty}</span>
          )}
        </div>
      </div>

      {/* Right — status + council + menu */}
      <div className="flex items-center gap-3 mt-4 sm:mt-0">
        {pro.councilType && pro.councilNumber && (
          <span className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-im-slate bg-im-mist px-3 py-1.5 rounded-lg border border-black/5">
            <Stethoscope size={12} className="text-im-teal" />
            {pro.councilType} {pro.councilNumber}/{pro.councilState}
          </span>
        )}

        <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
          pro.isActive
            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
            : 'bg-black/5 text-im-slate/60 border border-black/5'
        }`}>
          {ROLE_LABELS[pro.role] ?? pro.role}
        </span>

        {/* menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center text-im-slate hover:text-im-navy transition-colors"
          >
            <MoreVertical size={18} />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-10 z-20 bg-white border border-black/5 rounded-2xl shadow-xl py-2 w-48">
                <button
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-im-navy hover:bg-im-mist transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  <Edit2 size={15} className="text-im-teal" /> Editar dados
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-im-danger hover:bg-red-50 transition-colors"
                  onClick={() => { deactivate.mutate(); setMenuOpen(false) }}
                >
                  <ShieldOff size={15} /> {pro.isActive ? 'Desativar acesso' : 'Reativar acesso'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Page ─── */
export default function ProfissionaisPage() {
  const [showModal, setShowModal] = React.useState(false)

  const { data: professionals, isLoading } = useQuery({
    queryKey: ['professionals'],
    queryFn: () => professionalsApi.list().catch(() => MOCK_PROFESSIONALS),
  })

  const active   = professionals?.filter(p => p.isActive)  ?? []
  const inactive = professionals?.filter(p => !p.isActive) ?? []

  return (
    <>
      {showModal && <InviteModal onClose={() => setShowModal(false)} />}

      <div className="flex flex-col gap-8 flex-1 animate-[fadeIn_0.4s_ease-out]">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/5 pb-6">
          <div>
            <h2 className="text-3xl font-serif text-im-navy mb-2 flex items-center gap-3">
              <Users size={26} className="text-im-teal" /> Equipe de Profissionais
            </h2>
            <p className="text-[15px] text-im-slate font-medium max-w-xl">
              Cadastre e gerencie os profissionais de saúde da sua clínica. O número de conselho
              é utilizado em prontuários, atestados e prescrições.
            </p>
          </div>
          <Button size="lg" className="h-14 px-8 shadow-md shrink-0" onClick={() => setShowModal(true)}>
            <UserPlus size={18} className="mr-2" /> Convidar profissional
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Profissionais ativos',   value: active.length,                color: 'text-im-teal',    icon: CheckCircle2 },
            { label: 'Inativos / suspensos',   value: inactive.length,              color: 'text-im-danger',  icon: XCircle },
            { label: 'Total cadastrados',       value: professionals?.length ?? 0,   color: 'text-im-navy',    icon: Users },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl border border-black/5 p-5 flex items-center gap-4 shadow-sm">
              <div className={`w-10 h-10 rounded-xl bg-im-mist flex items-center justify-center ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-2xl font-serif font-bold text-im-navy">{stat.value}</p>
                <p className="text-xs text-im-slate font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Spinner size="md" color="teal" />
          </div>
        ) : (
          <div className="bg-white rounded-[28px] border-2 border-black/5 overflow-hidden shadow-sm">
            {/* Table header */}
            <div className="bg-im-mist/60 px-6 py-4 grid grid-cols-2 border-b border-black/5">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-im-slate">Profissional</span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-im-slate text-right pr-12 hidden sm:block">Papel / Conselho</span>
            </div>

            <div className="divide-y divide-black/5">
              {(professionals ?? MOCK_PROFESSIONALS).map(pro => (
                <ProfessionalRow key={pro.id} pro={pro} />
              ))}
            </div>

            {(professionals?.length ?? 0) === 0 && !isLoading && (
              <div className="flex flex-col items-center gap-3 py-16 text-im-slate">
                <Users size={40} className="opacity-20" />
                <p className="font-serif text-lg">Nenhum profissional cadastrado</p>
                <p className="text-sm">Convide seus colegas para colaborar na clínica.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
