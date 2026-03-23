'use client'

import { createContext, useEffect, useState, ReactNode } from 'react'
import { patientAuthApi } from '@/lib/api/patient-auth.api'

interface PatientAuthContextData {
  patientAccount: any | null
  isLoading: boolean
  isAuthenticated: boolean
  logoutPatient: () => void
}

export const PatientAuthContext = createContext<PatientAuthContextData>({} as PatientAuthContextData)

export function PatientAuthProvider({ children }: { children: ReactNode }) {
  const [patientAccount, setPatientAccount] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await patientAuthApi.getPatientMe()
        setPatientAccount(data)
      } catch (error) {
        setPatientAccount(null)
      } finally {
        setIsLoading(false)
      }
    }
    loadUser()
  }, [])

  return (
    <PatientAuthContext.Provider
      value={{
        patientAccount,
        isLoading,
        isAuthenticated: !!patientAccount,
        logoutPatient: patientAuthApi.logoutPatient,
      }}
    >
      {children}
    </PatientAuthContext.Provider>
  )
}
