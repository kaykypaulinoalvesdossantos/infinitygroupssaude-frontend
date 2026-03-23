import * as React from 'react'

export interface ClinicDashboardTemplateProps {
  sidebar: React.ReactNode
  topBar: React.ReactNode
  children: React.ReactNode
}

export function ClinicDashboardTemplate({ sidebar, topBar, children }: ClinicDashboardTemplateProps) {
  return (
    <>
      <a href="#main" className="skip-link sr-only focus:not-sr-only focus:absolute focus:p-4 focus:bg-im-teal focus:text-white focus:z-50 focus:rounded-br-xl">
        Ir para conteúdo principal
      </a>
      <div className="flex h-screen w-full bg-im-mist overflow-hidden">
        {sidebar}
        <div className="flex flex-col flex-1 min-w-0">
          {topBar}
          <main id="main" tabIndex={-1} className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar relative focus:outline-none">
            {children}
          </main>
        </div>
      </div>
    </>
  )
}
