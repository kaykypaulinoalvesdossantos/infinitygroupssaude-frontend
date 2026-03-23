import { create } from 'zustand'

interface AgendaStore {
  selectedDate: string
  selectedProfessionalId: string | null
  setDate: (date: string) => void
  setProfessional: (id: string | null) => void
}

const getTodayString = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const useAgendaStore = create<AgendaStore>((set) => ({
  selectedDate: getTodayString(),
  selectedProfessionalId: null,
  setDate: (date) => set({ selectedDate: date }),
  setProfessional: (id) => set({ selectedProfessionalId: id }),
}))
