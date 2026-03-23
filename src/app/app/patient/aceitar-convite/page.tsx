'use client'

import * as React from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Building2, ShieldCheck, Infinity } from 'lucide-react'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'

export default function AcceptInvitePage() {
  const search = useSearchParams()
  const token = search.get('token')

  const [accepted, setAccepted] = React.useState(false)

  // Em um ambiente real faria dispatch para desabiliar layout global
  // Mas como a rota app/patient/aceitar-convite será acessada diretamente pelo link,
  // Vamos sobrepor a página se necessário.

  if (!token && process.env.NODE_ENV !== 'development') { // force for styling in dev without query via mock
    return (
      <div className="min-h-screen flex items-center justify-center bg-im-mist p-4 fixed inset-0 z-50">
        <div className="bg-white p-8 rounded-[32px] max-w-sm w-full text-center shadow-lg border border-black/5">
           <h1 className="text-xl font-serif text-im-navy mb-4">Acesso Expirado</h1>
           <p className="text-im-slate text-sm mb-6">Link de segurança para adesão expirou. Requisite um novo SMS na recepção.</p>
           <Link href="/">
             <Button className="w-full">Voltar</Button>
           </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 min-h-screen flex flex-col md:flex-row bg-[#11243E] text-white z-50">
      
      {/* Esquerda / Topo Artístico */}
      <div className="flex-1 p-8 md:p-16 flex items-center justify-center relative overflow-hidden">
         <div className="absolute inset-x-0 inset-y-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-im-teal/30 via-transparent to-transparent pointer-events-none" />
         
         <div className="z-10 max-w-lg w-full text-center md:text-left animate-[fadeInUp_0.6s_ease-out]">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0 backdrop-blur-md border border-white/20">
               <Infinity size={40} className="text-im-teal-lt" />
             </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6">O seu app de saúde.</h1>
            <p className="text-lg md:text-xl text-white/70 font-medium leading-relaxed">Sua clínica preparou esta esteira. Conclua a liberação criptográfica de sua senha para ter todo ecossistema Infinity à mão.</p>
         </div>
      </div>

      {/* Direita / Fomulário Branco */}
      <div className="flex-[0.8] max-w-[600px] bg-white p-6 sm:p-10 md:p-16 flex flex-col justify-center animate-[slideInRight_0.4s_ease-out_both] shadow-2xl relative z-20 overflow-y-auto">
         <div className="max-w-[400px] w-full mx-auto flex flex-col gap-6 text-im-navy pt-8 md:pt-0">
            <div>
               <h2 className="text-3xl font-serif text-im-navy mb-2">Configure sua Senha</h2>
               <p className="text-im-slate text-[15px] font-medium leading-relaxed">Já conhecemos seus dados vitais. Informe sua senha estrita e concorde com o modelo HIPAA e LGPD.</p>
            </div>

            <form className="flex flex-col gap-6 mt-6">
               
               <FormField label="E-mail principal registrado">
                 <Input defaultValue="joao.silva@infinitys.com" readOnly className="bg-im-mist/80 text-im-slate font-bold shadow-inner cursor-not-allowed h-12" />
               </FormField>

               <FormField label="Crie sua Senha Forte">
                 <Input type="password" placeholder="Mínimo 8 caracteres e um símbolo" className="h-12" />
               </FormField>

               <FormField label="Dupla Conferência">
                 <Input type="password" placeholder="Repita exatamente a nova senha" className="h-12" />
               </FormField>

               <label className="flex items-start gap-4 p-5 rounded-2xl border-[2px] border-black/5 bg-white hover:border-im-teal/30 mt-4 cursor-pointer group transition-colors shadow-sm">
                 <input 
                   type="checkbox" 
                   className="mt-1 w-[22px] h-[22px] rounded border-black/10 text-im-teal focus:ring-im-teal checked:bg-im-teal transition-all cursor-pointer shadow-inner"
                   checked={accepted}
                   onChange={e => setAccepted(e.target.checked)}
                 />
                 <div className="flex flex-col">
                   <span className="text-sm font-extrabold text-[#11243E] group-hover:text-im-teal transition-colors">Termos do App e LGPD</span>
                   <span className="text-[12.5px] text-im-slate mt-1.5 leading-[1.6] font-medium">Você assina embaixo do nosso pacto de zelo e armazenamento criptografado dos seus dados de prontuário, receitas e exames.</span>
                 </div>
               </label>

               <Link href="/app/patient/inicio" className="mt-4">
                 <Button className="w-full h-14 text-[15px] font-extrabold shadow-lg hover:shadow-xl hover:-translate-y-[1px] transition-all flex items-center justify-center disable-outline" disabled={!accepted}>
                   <ShieldCheck size={20} className="mr-2" /> Habilitar Meu Acesso
                 </Button>
               </Link>

            </form>
         </div>
      </div>

    </div>
  )
}
