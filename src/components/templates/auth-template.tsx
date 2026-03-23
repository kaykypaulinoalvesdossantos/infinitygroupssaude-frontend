import * as React from 'react'

export function AuthTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-im-navy relative overflow-hidden p-4">
      {/* Padrão geométrico sutil (SVG inline) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '32px 32px' }}
      />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-im-teal rounded-full mix-blend-multiply filter blur-[128px] opacity-30" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#2D7DD2] rounded-full mix-blend-multiply filter blur-[128px] opacity-20" />

      <div className="relative z-10 w-full max-w-sm bg-white rounded-[16px] shadow-2xl p-8 animate-[fadeInUp_400ms_cubic-bezier(0.16,1,0.3,1)_both]">
        {children}
      </div>
    </div>
  )
}
