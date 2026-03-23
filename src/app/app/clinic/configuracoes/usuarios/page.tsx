'use client'

import * as React from 'react'
import { UserPlus, MoreVertical, ShieldCheck, Stethoscope, Headset } from 'lucide-react'
import { Badge } from '@/components/atoms/data-display/badge'
import { Button } from '@/components/atoms/action/button'

const MOCK_USERS = [
  { id: 1, name: 'Dr. Usuário Admin (Você)', email: 'admin@infinitys.com', role: 'ADMIN', status: 'ACTIVE' },
  { id: 2, name: 'Dra. Maria Silva Carvalho', email: 'maria.c@infinitys.com', role: 'DOCTOR', status: 'ACTIVE' },
  { id: 3, name: 'Ana Souza', email: 'recepcao@infinitys.com', role: 'RECEPTIONIST', status: 'ACTIVE' },
]

export default function UsersSettings() {
  const getRoleInfo = (role: string) => {
    switch(role) {
      case 'ADMIN': return { label: 'Titular Master', icon: ShieldCheck, color: 'text-[#E84E4E]' }
      case 'DOCTOR': return { label: 'Médico/Profissional', icon: Stethoscope, color: 'text-im-teal' }
      default: return { label: 'Assessor/Recepção', icon: Headset, color: 'text-im-slate' }
    }
  }

  return (
    <div className="flex flex-col gap-8 flex-1 animate-[fadeIn_0.4s_ease-out]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/5 pb-6">
        <div>
          <h2 className="text-3xl font-serif text-im-navy mb-2">Usuários e Permissões</h2>
          <p className="text-[15px] text-im-slate font-medium max-w-xl">Gerencie ou convide novos médicos, secretárias ou assessores que co-gerenciarão a plataforma com você.</p>
        </div>
        <Button size="lg" className="h-14 px-8 shadow-md">
          <UserPlus size={18} className="mr-2" /> Adicionar Membro
        </Button>
      </div>

      <div className="flex flex-col border-[2px] border-black/5 rounded-[32px] overflow-hidden shadow-sm bg-white">
        
        {/* Header Tabela */}
        <div className="bg-im-mist/50 px-8 py-5 flex items-center justify-between border-b border-black/5">
           <span className="text-[11px] uppercase font-extrabold tracking-widest text-im-slate">Colaborador Matriculado</span>
           <span className="text-[11px] uppercase font-extrabold tracking-widest text-im-slate hidden sm:block">Acesso e Papel na Clínica</span>
        </div>
        
        <div className="divide-y divide-black/5 flex flex-col">
          {MOCK_USERS.map(u => {
            const roleInfo = getRoleInfo(u.role)
            return (
              <div key={u.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 sm:p-8 hover:bg-im-teal/[0.02] transition-colors group">
                
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 rounded-full bg-im-mist border border-black/10 flex items-center justify-center font-bold text-im-navy shrink-0 shadow-sm">
                      {u.name.charAt(0)}
                   </div>
                   <div className="flex flex-col gap-1">
                     <span className="font-bold text-im-navy text-lg group-hover:text-im-teal transition-colors">{u.name}</span>
                     <span className="text-[13px] text-im-slate font-medium">{u.email}</span>
                   </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto mt-4 sm:mt-0 gap-6">
                  
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-im-mist/50 border border-black/5">
                    <roleInfo.icon size={16} className={roleInfo.color} />
                    <span className="text-sm font-bold text-im-navy">{roleInfo.label}</span>
                  </div>

                  <button className="w-10 h-10 rounded-full hover:bg-black/5 text-im-slate hover:text-im-navy flex items-center justify-center transition-all cursor-pointer">
                    <MoreVertical size={20} />
                  </button>

                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
