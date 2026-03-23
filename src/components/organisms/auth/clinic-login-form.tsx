'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { authApi } from '@/lib/api/auth.api'
import { toast } from '@/components/providers/toast-provider'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'

const loginSchema = z.object({
  clinicSlug: z.string().min(1, 'Informe o identificador da clínica'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export function ClinicLoginForm() {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true)
    try {
      await authApi.login(data.clinicSlug, data.email, data.password)
      toast.success('Login realizado com sucesso')
      window.location.href = '/app/clinic/agenda'
    } catch (error: any) {
      if (error.status === 401) {
        toast.error('E-mail ou senha incorretos')
      } else if (error.status === 403 && error.message === 'SUBSCRIPTION_BLOCKED') {
        toast.error('Assinatura inativa. Acesse as configurações.')
      } else {
        toast.error(error.message || 'Erro ao realizar login')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-10 h-10 bg-im-navy rounded-xl flex items-center justify-center text-im-teal text-xl font-bold shadow-sm">
            ∞
          </div>
          <span className="font-serif text-xl text-im-navy">Infinity Saúde</span>
        </div>
        <h1 className="font-serif text-[28px] text-im-navy leading-tight mb-2">Bem-vindo de volta</h1>
        <p className="text-sm text-im-slate">Acesse o painel da sua clínica</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Slug da Clínica" error={errors.clinicSlug?.message}>
          <Input 
            {...register('clinicSlug')} 
            placeholder="minhaclinica" 
            state={errors.clinicSlug ? 'error' : 'default'}
          />
        </FormField>

        <FormField label="E-mail principal" error={errors.email?.message}>
          <Input 
            {...register('email')} 
            type="email" 
            placeholder="seu@email.com" 
            state={errors.email ? 'error' : 'default'}
          />
        </FormField>

        <FormField label="Senha" error={errors.password?.message}>
          <Input 
            {...register('password')} 
            type="password" 
            placeholder="••••••••" 
            state={errors.password ? 'error' : 'default'}
          />
        </FormField>

        <div className="pt-2">
          <Button type="submit" className="w-full" loading={loading} size="lg">
            Entrar
          </Button>
        </div>
      </form>

      <div className="mt-8 flex flex-col items-center gap-3 text-sm">
        <Link href="#" className="text-im-slate hover:text-im-navy transition-colors font-medium">
          Esqueci minha senha
        </Link>
        <Link href="/app/patient/login" className="text-im-teal hover:underline font-bold mt-2">
          Entrar como paciente →
        </Link>
      </div>
    </div>
  )
}
