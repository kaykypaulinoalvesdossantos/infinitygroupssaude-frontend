'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { patientAuthApi } from '@/lib/api/patient-auth.api'
import { toast } from '@/components/providers/toast-provider'
import { Button } from '@/components/atoms/action/button'
import { Input } from '@/components/atoms/form/input'
import { Eye, EyeOff, Smartphone, Lock } from 'lucide-react'

export default function MobilePatientLoginPage() {
  const router = useRouter()
  const [tab, setTab] = React.useState<'otp' | 'password'>('otp')
  const [loading, setLoading] = React.useState(false)

  // Step 1: Phone
  const [phone, setPhone] = React.useState('')
  const [otpId, setOtpId] = React.useState<string | null>(null)

  // Step 2: Code (6 inputs)
  const [code, setCode] = React.useState<string[]>(Array(6).fill(''))
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

  // Password Login state
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)

  /* ─── Haptic triggers ─── */
  const triggerHaptic = async (type: 'SUCCESS' | 'ERROR' | 'MEDIUM') => {
    try {
      const { Haptics, ImpactStyle, NotificationType } = await import('@capacitor/haptics')
      if (type === 'SUCCESS') {
        await Haptics.notification({ type: NotificationType.Success })
      } else if (type === 'ERROR') {
        await Haptics.notification({ type: NotificationType.Error })
      } else {
        await Haptics.impact({ style: ImpactStyle.Medium })
      }
    } catch { /* Fail silently if not on device */ }
  }

  /* ─── Step 1: Request OTP ─── */
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone.trim()) return toast.error('Informe o celular')
    setLoading(true)
    try {
      const resp = await patientAuthApi.requestOtp(phone.replace(/\D/g, ''))
      setOtpId(resp.otpId || resp)
      toast.success('Código enviado!')
      triggerHaptic('SUCCESS')
      // focus first input on next tick
      setTimeout(() => inputRefs.current[0]?.focus(), 100)
    } catch (error: any) {
      toast.error(error.message || 'Erro ao enviar código')
      triggerHaptic('ERROR')
    } finally {
      setLoading(false)
    }
  }

  /* ─── Step 2: Auto advanced code inputs ─── */
  const handleCodeChange = (index: number, value: string) => {
    const numValue = value.replace(/\D/g, '').slice(-1)
    if (!numValue) return

    const newCode = [...code]
    newCode[index] = numValue
    setCode(newCode)

    if (index < 5 && numValue) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto submission
    if (newCode.every(v => v !== '') && index === 5) {
      handleVerifyOtp(newCode.join(''))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!code[index] && index > 0) {
        const newCode = [...code]
        newCode[index - 1] = ''
        setCode(newCode)
        inputRefs.current[index - 1]?.focus()
      } else {
        const newCode = [...code]
        newCode[index] = ''
        setCode(newCode)
      }
    }
  }

  /* ─── Step 2: Verify OTP ─── */
  const handleVerifyOtp = async (fullCode: string) => {
    if (!otpId) return
    setLoading(true)
    try {
      await patientAuthApi.verifyOtp(otpId, fullCode)
      triggerHaptic('SUCCESS')
      router.push('/mobile/patient/inicio')
    } catch (error: any) {
      toast.error(error.message || 'Código inválido')
      triggerHaptic('ERROR')
      setCode(Array(6).fill(''))
      inputRefs.current[0]?.focus()
    } finally {
      setLoading(false)
    }
  }

  /* ─── Password Mode ─── */
  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return
    setLoading(true)
    try {
      await patientAuthApi.loginPatient(email, password)
      triggerHaptic('SUCCESS')
      router.push('/mobile/patient/inicio')
    } catch (error: any) {
      toast.error(error.message || 'E-mail ou senha incorretos')
      triggerHaptic('ERROR')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] bg-im-warm flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <div className="w-16 h-16 bg-im-teal rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          ∞
        </div>
        <h1 className="font-serif text-2xl text-im-navy tracking-tight">Infinity Saúde</h1>
        <p className="text-im-slate text-sm">Portal do Paciente</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/50 backdrop-blur-md rounded-2xl p-1 mb-6 w-full max-w-sm border border-black/5">
        <button
          onClick={() => { setTab('otp'); setOtpId(null); setCode(Array(6).fill('')) }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
            tab === 'otp' ? 'bg-white text-im-teal shadow-sm' : 'text-im-slate'
          }`}
        >
          <Smartphone size={16} /> Sem Senha
        </button>
        <button
          onClick={() => setTab('password')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
            tab === 'password' ? 'bg-white text-im-teal shadow-sm' : 'text-im-slate'
          }`}
        >
          <Lock size={16} /> Com Senha
        </button>
      </div>

      <div className="w-full max-w-sm bg-white rounded-3xl p-7 shadow-xl border border-black/5 flex flex-col gap-5">
        {tab === 'otp' ? (
          !otpId ? (
            /* OTP Step 1: Phone */
            <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
              <h2 className="text-xl font-serif font-bold text-im-navy">Entrar sem senha</h2>
              <p className="text-xs text-im-slate -mt-2">Enviaremos um código por SMS para confirmar o seu acesso.</p>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-im-navy">Celular</label>
                <Input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  inputMode="tel"
                  className="h-14 text-base"
                />
              </div>

              <Button type="submit" loading={loading} size="lg" className="h-14 mt-2">
                Enviar Código
              </Button>
            </form>
          ) : (
            /* OTP Step 2: Code */
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-serif font-bold text-im-navy text-center">Digite o código</h2>
              <p className="text-xs text-center text-im-slate -mt-2">Enviado para o celular final {phone.slice(-4)}</p>

              <div className="flex justify-between gap-1.5 py-4">
                {code.map((val, i) => (
                  <input
                    key={i}
                    ref={el => { inputRefs.current[i] = el }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={val}
                    onChange={e => handleCodeChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    className="w-11 h-14 border border-im-border rounded-xl text-center text-2xl font-mono font-bold text-im-navy focus:border-im-teal focus:ring-4 focus:ring-im-teal/10 outline-none"
                  />
                ))}
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => { setOtpId(null); setCode(Array(6).fill('')) }}
                className="self-center font-bold text-xs"
              >
                Voltar / Trocar número
              </Button>
            </div>
          )
        ) : (
          /* Password login */
          <form onSubmit={handlePasswordLogin} className="flex flex-col gap-4">
            <h2 className="text-xl font-serif font-bold text-im-navy">Acesse sua conta</h2>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-im-navy">E-mail</label>
              <Input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="seu@email.com"
                inputMode="email"
                className="h-14 text-base"
              />
            </div>

            <div className="flex flex-col gap-1 relative">
              <label className="text-xs font-bold text-im-navy">Senha</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-14 text-base pr-12"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-im-slate w-10 h-10 flex items-center justify-center"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" loading={loading} size="lg" className="h-14 mt-2">
              Entrar
            </Button>
          </form>
        )}
      </div>

      <p className="text-im-slate/60 text-xs mt-8 text-center px-6">
        Se é a sua primeira vez, daremos as boas-vindas logo após a validação do celular.
      </p>
    </div>
  )
}
