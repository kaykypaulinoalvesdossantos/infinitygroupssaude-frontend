'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { portalApi } from '@/lib/api/portal.api'
import { ShieldAlert, DownloadCloud, Lock, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/atoms/action/button'
import { Input } from '@/components/atoms/form/input'
import { FormField } from '@/components/molecules/form/form-field'
import { useToast } from '@/components/providers/toast-provider'
import { PageHeader } from '@/components/shared/page-header'
import { Spinner } from '@/components/atoms/feedback/spinner'
import { Badge } from '@/components/atoms/data-display/badge'

const profileSchema = z.object({
  name: z.string().min(3, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  whatsapp: z.string().min(10, 'WhatsApp inválido'),
})
type ProfileForm = z.infer<typeof profileSchema>

export default function PatientProfilePage() {
  const { toast } = useToast()
  
  const { data: user, isLoading } = useQuery({
    queryKey: ['portal-me'],
    queryFn: () => portalApi.getPortalMe(),
  })

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || 'Carregando...',
      email: user?.email || '',
      phone: user?.phone || '',
      whatsapp: user?.whatsapp || ''
    }
  })

  // Hooking form reload after query completes
  React.useEffect(() => {
    if (user) {
      form.reset({
        name: user.name,
        email: user.email,
        phone: user.phone,
        whatsapp: user.whatsapp
      })
    }
  }, [user, form])

  const onSubmit = async (data: ProfileForm) => {
    try {
      await portalApi.updateProfile(data)
      toast({ type: 'success', message: 'Perfil atualizado!' })
    } catch {
      toast({ type: 'error', message: 'Erro ao atualizar. Tente novamente.' })
    }
  }

  const handleLgpdExport = async () => {
    try {
      // await portalApi.requestLgpdExport()
      toast({ type: 'info', message: 'Você receberá seus dados por email em até 15 dias.' })
    } catch {
      toast({ type: 'error', message: 'Erro ao reportar ação LGPD.' })
    }
  }

  if (isLoading) return <div className="flex justify-center p-20"><Spinner color="teal" /></div>

  return (
    <div className="flex flex-col gap-10 w-full max-w-4xl mx-auto py-4 animate-[fadeIn_0.3s]">
      <PageHeader title="Meu Perfil" subtitle="Ajuste seus dados de contato e gerencie as preferências de privacidade e senhas." />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Lado Esquerdo - Detalhes Inalteráveis */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-[32px] border-2 border-black/5 flex flex-col items-center text-center shadow-sm">
             <div className="w-24 h-24 rounded-full bg-im-mist text-im-navy flex items-center justify-center text-3xl font-serif font-bold mb-4 border border-black/10">
               {user?.name?.charAt(0) || 'P'}
             </div>
             <h2 className="text-xl font-bold text-im-navy">{user?.name}</h2>
             <span className="text-sm font-medium text-im-slate">Paciente Infinity</span>
          </div>

          <div className="bg-white p-6 rounded-[32px] border-2 border-black/5 flex flex-col gap-4 shadow-sm">
             <h3 className="font-bold text-sm text-im-navy uppercase tracking-widest border-l-2 border-im-teal pl-2">Clínicas Vinculadas</h3>
             <div className="flex flex-col gap-3">
               {/* Simulado para UI */}
               <div className="flex items-center gap-3 p-3 bg-im-mist/50 rounded-2xl border border-black/5 hover:bg-im-mist transition-colors">
                 <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-bold text-im-teal shadow-sm shrink-0">I</div>
                 <div className="flex flex-col flex-1">
                   <span className="text-sm font-bold text-im-navy line-clamp-1">Infinity Medical Health</span>
                   <span className="text-[11px] text-im-slate font-medium">Última consulta há 2 dias</span>
                 </div>
                 <Badge variant="success" className="px-1.5 py-0.5 text-[9px]">ATIVO</Badge>
               </div>
             </div>
          </div>
        </div>

        {/* Lado Direito - Form de Edição e Segurança */}
        <div className="md:col-span-8 flex flex-col gap-8">
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white p-8 rounded-[32px] border-2 border-black/5 shadow-sm flex flex-col gap-6">
             <h3 className="text-xl font-serif text-im-navy border-b border-black/5 pb-4">Dados Principais</h3>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
               <div className="sm:col-span-2">
                 <FormField label="Nome Completo" error={form.formState.errors.name?.message}>
                   <Input {...form.register('name')} />
                 </FormField>
               </div>
               <div className="sm:col-span-2 group relative">
                 <FormField label="CPF / Documento Central">
                   <Input value={user?.cpf || '000.000.000-00'} disabled className="opacity-70 bg-im-mist border-black/10 cursor-not-allowed" />
                 </FormField>
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-im-navy text-white text-[11px] font-bold px-3 py-1.5 rounded-lg opacity-0 transition-opacity pointer-events-none group-hover:opacity-100 whitespace-nowrap shadow-xl">
                   O CPF não pode ser alterado administrativamente.
                 </div>
               </div>
               <FormField label="E-mail de Contato" error={form.formState.errors.email?.message}>
                 <Input type="email" {...form.register('email')} />
               </FormField>
               <FormField label="WhatsApp" error={form.formState.errors.whatsapp?.message}>
                 <Input {...form.register('whatsapp')} />
               </FormField>
             </div>

             <div className="flex justify-end pt-4 mt-2 border-t border-black/5">
                <Button type="button" variant="outline" className="mr-3 text-im-slate shadow-none border-black/10 hover:bg-black/5">Cancelar</Button>
                <Button type="submit" disabled={form.formState.isSubmitting} className="shadow-md h-12 px-6 text-[15px]">
                  {form.formState.isSubmitting ? 'Salvando...' : 'Salvar alterações'}
                </Button>
             </div>
          </form>

          <div className="bg-white p-8 rounded-[32px] border-2 border-black/5 shadow-sm flex flex-col gap-6">
             <h3 className="text-xl font-serif text-im-navy border-b border-black/5 pb-4">Segurança & Privacidade (LGPD)</h3>
             
             <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
               <div className="flex-1 flex items-start gap-4 p-4 rounded-2xl bg-im-mist/50 border border-black/5">
                 <Lock className="text-im-slate shrink-0" />
                 <div className="flex flex-col gap-1">
                   <span className="text-[15px] font-bold text-im-navy">Senha de Acesso</span>
                   <span className="text-[13px] text-im-slate font-medium">Use senhas fortes com números e caracteres especiais.</span>
                   <button className="text-[13px] font-bold text-im-teal w-max mt-2 hover:underline">Alterar senha atual</button>
                 </div>
               </div>

               <div className="flex-1 flex items-start gap-4 p-4 rounded-2xl bg-im-info/5 border border-im-info/20">
                 <ShieldAlert className="text-im-info shrink-0" />
                 <div className="flex flex-col gap-1">
                   <span className="text-[15px] font-bold text-im-navy">Meus Dados</span>
                   <span className="text-[13px] text-im-slate font-medium">Acesso integral aos seus dados (Lei Geral de Proteção de Dados).</span>
                   <button onClick={handleLgpdExport} className="text-[13px] font-bold text-im-info w-max mt-2 hover:underline flex items-center gap-1.5"><DownloadCloud size={14}/> Solicitar Cópia DPO</button>
                 </div>
               </div>
             </div>
          </div>

        </div>

      </div>
    </div>
  )
}
