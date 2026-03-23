'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePatients } from '@/hooks/patients/use-patients'
import { useDebounce } from '@/hooks/use-debounce'
import { Avatar } from '@/components/atoms/data-display/avatar'
import { Badge } from '@/components/atoms/data-display/badge'
import { Skeleton } from '@/components/atoms/feedback/skeleton'
import { SearchField } from '@/components/molecules/form/search-field'
import { Pagination } from '@/components/molecules/navigation/pagination'
import { EmptyState } from '@/components/molecules/feedback/empty-state'
import { Users, Phone, Calendar } from 'lucide-react'

export function PatientList() {
  const [page, setPage] = React.useState(1)
  const [searchTerm, setSearchTerm] = React.useState('')
  const debouncedSearch = useDebounce(searchTerm, 300)

  const { data, isLoading } = usePatients({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
  })

  const resetPage = () => setPage(1)

  React.useEffect(() => {
    resetPage()
  }, [debouncedSearch])

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full max-w-sm">
        <SearchField 
          placeholder="Buscar por nome, CPF ou telefone..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onClear={() => setSearchTerm('')}
        />
      </div>

      <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col p-4 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 border border-black/5 rounded-xl">
                <Skeleton className="w-12 h-12 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : !data || data.data.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <EmptyState 
              icon={<Users size={32} />}
              title="Nenhum paciente encontrado"
              description={debouncedSearch ? "Tente buscar por outros termos." : "Você ainda não tem pacientes cadastrados."}
              className="border-none bg-transparent"
            />
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-black/5 flex-1">
            {data.data.map((patient: any) => (
              <Link 
                key={patient.id} 
                href={`/app/clinic/pacientes/${patient.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 hover:bg-im-mist transition-all duration-300 hover:-translate-y-[1px] hover:shadow-md relative z-0 hover:z-10 group gap-4 sm:gap-0"
              >
                <div className="flex items-center gap-4">
                  <Avatar name={patient.fullName} size="lg" />
                  <div className="flex flex-col">
                    <span className="font-bold text-im-navy text-[15px] group-hover:text-im-teal transition-colors">
                      {patient.fullName}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-im-slate mt-1 font-medium">
                      {patient.phone && (
                        <span className="flex items-center gap-1"><Phone size={12} /> {patient.phone}</span>
                      )}
                      <span>CPF: {patient.cpf || 'Não informado'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/3">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-[10px] uppercase font-bold text-im-slate/70 tracking-widest mb-1 flex items-center gap-1">
                      <Calendar size={10} /> Última visita
                    </span>
                    <span className="text-xs font-bold text-im-navy">
                      {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString('pt-BR') : 'Nunca'}
                    </span>
                  </div>
                  
                  <Badge variant={patient.isActive ? 'green' : 'slate'}>
                    {patient.isActive ? 'Ativo' : 'Inativo'}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        )}

        {data && data.meta && (
          <div className="mt-auto p-4 bg-white">
            <Pagination 
              page={data.meta.page}
              total={data.meta.total}
              pageSize={data.meta.limit}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  )
}
