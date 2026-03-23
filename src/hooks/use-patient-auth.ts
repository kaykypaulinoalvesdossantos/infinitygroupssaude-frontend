'use client'
import { useContext } from 'react'
import { PatientAuthContext } from '@/components/providers/patient-auth-provider'

export function usePatientAuth() {
  const context = useContext(PatientAuthContext)
  if (context === undefined || Object.keys(context).length === 0) {
    throw new Error('usePatientAuth must be used within a PatientAuthProvider')
  }
  return context
}
