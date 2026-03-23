import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import '@/styles/globals.css'
import { QueryProvider }         from '@/components/providers/query-provider'
import { CapacitorProvider }     from '@/components/providers/capacitor-provider'
import { ToastProvider }         from '@/components/providers/toast-provider'

const dmSans = DM_Sans({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display:  'swap',
})

const dmSerif = DM_Serif_Display({
  subsets:  ['latin'],
  weight:   ['400'],
  style:    ['normal', 'italic'],
  variable: '--font-dm-serif',
  display:  'swap',
})

export const metadata: Metadata = {
  title:       'Infinity Saúde — Gestão em saúde · Cuidado inteligente',
  description: 'Sistema completo de gestão para clínicas de saúde',
  manifest:    '/manifest.json',
}

export const viewport: Viewport = {
  themeColor:   '#0B1F3A',
  width:        'device-width',
  initialScale: 1,
  viewportFit:  'cover',   // necessário para safe areas no iOS
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased">
        <QueryProvider>
          <CapacitorProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </CapacitorProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
