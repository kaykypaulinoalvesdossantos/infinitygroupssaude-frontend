'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Infinity, Smartphone, Mail, ArrowRight } from 'lucide-react'

import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'
import { useToast } from '@/components/providers/toast-provider'
import { usePatientAuth } from '@/hooks/use-patient-auth'
import { patientAuthApi } from '@/lib/api/patient-auth.api'

const emailSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type EmailFormData = z.infer<typeof emailSchema>

export function PatientLoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const { loginWithCredentials, completeOtpLogin } = usePatientAuth()

  const [activeTab, setActiveTab] = React.useState<'EMAIL' | 'WHATSAPP'>('EMAIL')
  const [isLoading, setIsLoading] = React.useState(false)

  // -- ABA EMAIL --
  const { register, handleSubmit, formState: { errors } } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema)
  })

  const onSubmitEmail = async (data: EmailFormData) => {
    try {
      setIsLoading(true)
      await loginWithCredentials(data.email, data.password)
      router.push('/app/patient/inicio')
    } catch (error: any) {
      toast({ type: 'error', message: 'E-mail ou senha incorretos' })
    } finally {
      setIsLoading(false)
    }
  }

  // -- ABA WHATSAPP --
  const [phone, setPhone] = React.useState('')
  const [otpId, setOtpId] = React.useState<string | null>(null)
  
  const [otpPhase, setOtpPhase] = React.useState<1 | 2>(1)
  const [otpCode, setOtpCode] = React.useState(['', '', '', '', '', ''])
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])
  const [timeLeft, setTimeLeft] = React.useState(600) // 10 min

  React.useEffect(() => {
    if (otpPhase === 2 && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [otpPhase, timeLeft])

  const requestOtp = async () => {
    if (phone.length < 14) {
      toast({ type: 'error', message: 'Telefone inválido' })
      return
    }
    try {
      setIsLoading(true)
      const res = await patientAuthApi.requestOtp({ phone: phone.replace(/\D/g, '') })
      setOtpId(res.otpId)
      setTimeLeft(600)
      setOtpPhase(2)
      setTimeout(() => inputRefs.current[0]?.focus(), 100)
      toast({ type: 'success', message: 'Código enviado para seu WhatsApp!' })
    } catch (error: any) {
      if (error?.response?.status === 429) {
        toast({ type: 'error', message: 'Muitas tentativas. Aguarde.' })
      } else {
        toast({ type: 'error', message: 'Telefone não encontrado no sistema.' })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const verifyOtp = async (codeStr: string) => {
    if (!otpId) return
    try {
      setIsLoading(true)
      await completeOtpLogin(otpId, codeStr)
      router.push('/app/patient/inicio')
    } catch (error: any) {
      toast({ type: 'error', message: 'Código inválido ou expirado' })
      setOtpCode(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  const handleOtpChange = (index: number, val: string) => {
    const digit = val.slice(-1)
    if (!/^\d*$/.test(digit)) return

    const newCode = [...otpCode]
    newCode[index] = digit
    setOtpCode(newCode)

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    const fullCode = newCode.join('')
    if (fullCode.length === 6) {
      verifyOtp(fullCode)
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // Máscara ultra básica de telefone (XX) XXXXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, '')
    if (v.length > 11) v = v.substring(0, 11)
    if (v.length > 2) v = `(${v.substring(0, 2)}) ` + v.substring(2)
    if (v.length > 10) v = v.substring(0, 10) + '-' + v.substring(10)
    setPhone(v)
  }

  return (
    <div className="w-full max-w-[380px] bg-white rounded-[24px] shadow-2xl p-8 flex flex-col gap-8 animate-[fadeInUp_0.4s_ease-out]">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-im-teal/10 rounded-2xl flex items-center justify-center text-im-teal mb-4">
          <Infinity size={24} />
        </div>
        <h1 className="font-serif text-3xl text-im-navy mb-1 tracking-tight">Seu portal de saúde</h1>
        <p className="text-sm font-medium text-im-slate">Acesse consultas, exames e documentos.</p>
      </div>

      <div className="flex w-full border-b border-black/10">
        <button 
          onClick={() => setActiveTab('EMAIL')} 
          className={`flex-1 pb-3 text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'EMAIL' ? 'text-im-teal border-b-2 border-im-teal' : 'text-im-slate opacity-60 hover:opacity-100'}`}
        >
          <Mail size={16} /> E-mail e senha
        </button>
        <button 
          onClick={() => setActiveTab('WHATSAPP')} 
          className={`flex-1 pb-3 text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'WHATSAPP' ? 'text-im-teal border-b-2 border-im-teal' : 'text-im-slate opacity-60 hover:opacity-100'}`}
        >
          <Smartphone size={16} /> WhatsApp
        </button>
      </div>

      <div className="min-h-[220px]">
        {activeTab === 'EMAIL' && (
          <form onSubmit={handleSubmit(onSubmitEmail)} className="flex flex-col gap-5 animate-[fadeIn_0.3s_ease]">
            <FormField label="E-mail Pessoal" error={errors.email?.message}>
              <Input type="email" placeholder="seu@email.com" {...register('email')} disabled={isLoading} />
            </FormField>
            <FormField label="Senha" error={errors.password?.message}>
              <Input type="password" placeholder="••••••••" {...register('password')} disabled={isLoading} />
            </FormField>
            <Button type="submit" disabled={isLoading} className="w-full mt-2 h-12 text-[15px] shadow-md font-extrabold flex items-center justify-center">
              {isLoading ? 'Entrando...' : <><ArrowRight size={18} className="mr-2"/> Acessar Portal</>}
            </Button>
          </form>
        )}

        {activeTab === 'WHATSAPP' && (
          <div className="flex flex-col animate-[fadeIn_0.3s_ease]">
            {otpPhase === 1 ? (
              <div className="flex flex-col gap-5">
                <FormField label="Telefone Cadastrado (Celular)">
                  <Input 
                    placeholder="(11) 90000-0000" 
                    value={phone} 
                    onChange={handlePhoneChange} 
                    disabled={isLoading}
                    className="font-bold tracking-wide"
                  />
                </FormField>
                <Button onClick={requestOtp} disabled={isLoading || phone.length < 14} className="w-full h-12 text-[15px] shadow-md mt-2 flex items-center justify-center text-white font-extrabold bg-[#25D366] hover:bg-[#20bd5a] border-transparent">
                  <Smartphone size={18} className="mr-2"/> {isLoading ? 'Verificando...' : 'Enviar código via WhatsApp'}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center gap-6">
                <div>
                  <h3 className="text-[15px] font-bold text-im-navy">Digite o código de 6 dígitos</h3>
                  <p className="text-xs text-im-slate font-medium mt-1">Enviamos via WhatsApp para {phone}</p>
                </div>
                
                <div className="flex gap-2 justify-center">
                  {otpCode.map((digit, i) => (
                    <input
                      key={i}
                      ref={el => inputRefs.current[i] = el}
                      value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      onKeyDown={e => handleOtpKeyDown(i, e)}
                      disabled={isLoading}
                      className="w-10 h-12 rounded-xl border border-black/10 bg-im-mist text-center text-xl font-extrabold text-im-navy focus:outline-none focus:ring-2 focus:ring-im-teal focus:bg-white transition-all shadow-inner"
                      maxLength={1}
                      autoComplete="off"
                    />
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-im-slate tracking-widest uppercase">
                    Código expira em {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                  </span>
                  
                  <button 
                    onClick={requestOtp}
                    disabled={timeLeft > 540 || isLoading} // Habilita após 60s
                    className="text-xs font-bold text-im-teal hover:underline disabled:text-im-slate/50 disabled:no-underline transition-colors"
                  >
                    Não recebeu? Reenviar código
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center pt-6 border-t border-black/5 mt-auto">
        <span className="text-[13px] text-im-slate mb-2">É profissional de saúde ou staff?</span>
        <Link href="/app/clinic/login" className="text-sm font-bold text-im-navy hover:text-im-teal transition-colors flex items-center gap-1 group">
          Acessar como clínica <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  )
}
