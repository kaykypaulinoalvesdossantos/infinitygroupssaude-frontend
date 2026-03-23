'use client'

import * as React from 'react'
import { UploadCloud, Building2 } from 'lucide-react'
import { FormField } from '@/components/molecules/form/form-field'
import { Input } from '@/components/atoms/form/input'
import { Button } from '@/components/atoms/action/button'

export default function ClinicSettings() {
  return (
    <div className="flex flex-col gap-10 flex-1 animate-[fadeIn_0.4s_ease-out]">
      <div className="border-b border-black/5 pb-6">
        <h2 className="text-3xl font-serif text-im-navy mb-2 flex items-center gap-3"><Building2 size={28} className="text-im-teal" /> Dados da Instituição</h2>
        <p className="text-[15px] text-im-slate font-medium">As informações abaixo fundamentam atestados, faturas e o cabeçalho do seu Portal de Paciente.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-im-mist/50 p-6 rounded-3xl border border-black/5">
         <div className="w-28 h-28 rounded-[24px] border-2 border-dashed border-im-teal/40 flex flex-col items-center justify-center bg-im-teal/5 text-im-teal cursor-pointer hover:bg-im-teal/10 hover:border-im-teal transition-all group shadow-sm">
            <UploadCloud size={28} className="mb-2 opacity-80 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase tracking-widest font-extrabold">Upload Logo</span>
         </div>
         <div className="flex flex-col gap-2">
            <span className="font-bold text-lg text-im-navy">Marca e Logotipo</span>
            <span className="text-[13px] text-im-slate font-medium max-w-sm">Recomendamos arquvos PNG transparentes em proporção 1:1, tamanho máximo 2MB, para melhor apresentação nos impressos médicos.</span>
         </div>
      </div>

      <form className="flex flex-col gap-8 w-full max-w-3xl">
        
        <div className="flex flex-col gap-6">
           <h3 className="text-xs font-bold uppercase tracking-widest text-[#11243E] px-1 border-l-2 border-im-teal ml-1 pl-2">Informações Fiscais</h3>
           
           <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <FormField label="Razão Social ou Nome Físico Registrado">
                  <Input defaultValue="Clínica Infinity Alpha Prime SS LTDA" className="h-14 font-bold" />
                </FormField>
              </div>
              <FormField label="CNPJ / CPF do Titular">
                <Input defaultValue="00.000.000/0001-00" className="h-14" />
              </FormField>
              <FormField label="Inscrição Estadual/Municipal (Opcional)">
                <Input placeholder="Isento" className="h-14" />
              </FormField>
           </div>
        </div>

        <div className="w-full h-px bg-black/5 my-2" />

        <div className="flex flex-col gap-6">
           <h3 className="text-xs font-bold uppercase tracking-widest text-[#11243E] px-1 border-l-2 border-im-teal ml-1 pl-2">Contatos da Recepção</h3>
           
           <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Telefone Base / WhatsApp">
                <Input defaultValue="(11) 9999-9999" className="h-14 font-bold" />
              </FormField>
              <FormField label="E-mail Administrativo/Contabilidade">
                <Input defaultValue="contato@infinitymed.com.br" className="h-14 font-bold" />
              </FormField>
           </div>
        </div>

        <Button size="lg" type="button" className="w-[200px] h-14 mt-4 shadow-lg text-[15px] font-extrabold items-center flex justify-center">
          Atualizar Dados Básicos
        </Button>
      </form>
    </div>
  )
}
