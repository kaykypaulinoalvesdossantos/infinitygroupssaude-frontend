import { create } from 'zustand'

export interface OnboardingData {
  type: string
  name: string
  specialties: string[]
  professionalName: string
  councilType: string
  councilNumber: string
  councilState: string
  isOnlyProfessional: boolean
  workingDays: string[]
  startTime: string
  endTime: string
  slotDuration: string
  logo: string | null
  primaryColor: string
  subdomain: string
}

interface OnboardingStore {
  step: number
  data: OnboardingData
  setStep: (step: number) => void
  updateData: (partial: Partial<OnboardingData>) => void
  reset: () => void
}

const initialState: OnboardingData = {
  type: '',
  name: '',
  specialties: [],
  professionalName: '',
  councilType: 'CRM',
  councilNumber: '',
  councilState: 'SP',
  isOnlyProfessional: false,
  workingDays: ['SEG', 'TER', 'QUA', 'QUI', 'SEX'],
  startTime: '08:00',
  endTime: '18:00',
  slotDuration: '30',
  logo: null,
  primaryColor: '#0A7B6C',
  subdomain: '',
}

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  step: 1,
  data: initialState,
  setStep: (step) => set({ step }),
  updateData: (partial) => set((state) => ({ data: { ...state.data, ...partial } })),
  reset: () => set({ step: 1, data: initialState }),
}))
