'use client'

import React, { Component, ReactNode } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/atoms/action/button'

interface Props {
  children?: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] w-full bg-im-mist/30 rounded-3xl border border-black/5 p-8 text-center animate-[fadeIn_0.5s]">
          <div className="w-16 h-16 bg-im-danger/10 text-im-danger rounded-2xl flex items-center justify-center mb-6">
            <AlertTriangle size={32} />
          </div>
          <h2 className="font-serif text-2xl text-im-navy mb-2">Ops, algo deu errado.</h2>
          <p className="text-[15px] font-medium text-im-slate max-w-sm mb-6">
            Ocorreu um erro inesperado ao carregar este conteúdo. Nossos engenheiros já foram notificados.
          </p>
          <Button onClick={this.handleReset} size="lg" className="min-w-[44px] min-h-[44px] font-bold shadow-md">
            <RotateCcw size={18} className="mr-2" /> Tentar novamente
          </Button>

          {process.env.NODE_ENV === 'development' && this.state.error && (
            <pre className="mt-8 p-4 bg-white border border-black/10 rounded-xl text-xs text-left text-[#E84E4E] overflow-auto max-w-full font-mono font-medium shadow-inner">
              {this.state.error.message}
            </pre>
          )}
        </div>
      )
    }

    return this.props.children
  }
}
