'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff } from 'lucide-react'
import { authApi } from '@/lib/api/auth.api'
import { toast } from '@/components/providers/toast-provider'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'

const schema = z.object({
  clinicSlug: z.string().min(1, 'Identificador da clínica obrigatório'),
  email:      z.string().email('E-mail inválido'),
  password:   z.string().min(6, 'Mínimo 6 caracteres'),
})
type Form = z.infer<typeof schema>

export default function MobileClinicLoginPage() {
  const router = useRouter()
  const [showPw, setShowPw] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: Form) => {
    setLoading(true)
    try {
      // Haptic feedback on submit attempt (Capacitor)
      const { Haptics, ImpactStyle } = await import('@capacitor/haptics').catch(() => ({ Haptics: null, ImpactStyle: null }))
      Haptics?.impact({ style: ImpactStyle?.Medium ?? 'MEDIUM' })

      await authApi.login(data.clinicSlug, data.email, data.password)

      Haptics?.notification({ type: 'SUCCESS' as any })
      router.push('/mobile/clinic/agenda')
    } catch (error: any) {
      const { Haptics } = await import('@capacitor/haptics').catch(() => ({ Haptics: null }))
      Haptics?.notification({ type: 'ERROR' as any })

      if (error?.status === 401) {
        toast.error('E-mail ou senha incorretos')
      } else {
        toast.error(error?.message ?? 'Erro ao fazer login')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] bg-im-navy flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-10">
        <div className="w-16 h-16 bg-im-teal rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          ∞
        </div>
        <h1 className="font-serif text-2xl text-white tracking-tight">Infinity Saúde</h1>
        <p className="text-white/50 text-sm">Acesso profissional</p>
      </div>

      {/* Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm bg-white rounded-3xl p-7 shadow-2xl flex flex-col gap-5"
      >
        <FormField label="Slug da clínica" error={errors.clinicSlug?.message}>
          <Input
            {...register('clinicSlug')}
            placeholder="minhaclinica"
            inputMode="text"
            autoCapitalize="none"
            autoComplete="organization"
            className="h-14 text-base"
            state={errors.clinicSlug ? 'error' : 'default'}
          />
        </FormField>

        <FormField label="E-mail" error={errors.email?.message}>
          <Input
            {...register('email')}
            type="email"
            inputMode="email"
            placeholder="seu@email.com"
            autoComplete="email"
            className="h-14 text-base"
            state={errors.email ? 'error' : 'default'}
          />
        </FormField>

        <FormField label="Senha" error={errors.password?.message}>
          <div className="relative">
            <Input
              {...register('password')}
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              className="h-14 text-base pr-12"
              state={errors.password ? 'error' : 'default'}
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-im-slate"
            >
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </FormField>

        <Button type="submit" size="lg" className="h-14 text-base mt-1 w-full" loading={loading}>
          Entrar
        </Button>
      </form>

      <p className="text-white/30 text-xs mt-8 text-center">
        Infinity Saúde — Uso restrito a profissionais autorizados
      </p>
    </div>
  )
}
