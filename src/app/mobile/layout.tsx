import React from 'react'
import { CapacitorProvider } from '@/components/providers/capacitor-provider'

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div 
      className="min-h-screen bg-im-mist overflow-hidden relative"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      <CapacitorProvider>
        {children}
      </CapacitorProvider>
    </div>
  )
}
