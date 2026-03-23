'use client'
import { useContext } from 'react'
import { AuthContext } from '@/components/providers/auth-provider'

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined || Object.keys(context).length === 0) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
