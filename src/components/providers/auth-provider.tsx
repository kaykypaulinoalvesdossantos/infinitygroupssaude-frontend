'use client'

import { createContext, useEffect, useState, ReactNode } from 'react'
import { authApi } from '@/lib/api/auth.api'

interface AuthContextData {
  user: any | null
  clinicId: string | null
  isLoading: boolean
  isAuthenticated: boolean
  logout: () => void
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null)
  const [clinicId, setClinicId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await authApi.getMe()
        setUser(data.user || data)
        setClinicId(data.clinicId || null)
      } catch (error) {
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }
    loadUser()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        clinicId,
        isLoading,
        isAuthenticated: !!user,
        logout: authApi.logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
