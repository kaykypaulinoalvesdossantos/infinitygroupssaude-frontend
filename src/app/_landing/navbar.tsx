'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { WHATSAPP_URL } from './constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-200 h-[68px] ${
          scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-im-teal text-2xl leading-none tracking-tighter shrink-0 font-sans">∞</span>
            <span className={`font-serif text-[20px] ${scrolled ? 'text-im-navy' : 'text-white'}`}>
              Infinity Saúde
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#funcionalidades" className={`text-sm font-medium transition-colors ${scrolled ? 'text-im-slate hover:text-im-teal' : 'text-white/80 hover:text-white'}`}>Funcionalidades</Link>
            <Link href="#especialidades" className={`text-sm font-medium transition-colors ${scrolled ? 'text-im-slate hover:text-im-teal' : 'text-white/80 hover:text-white'}`}>Especialidades</Link>
            <Link href="#como-funciona" className={`text-sm font-medium transition-colors ${scrolled ? 'text-im-slate hover:text-im-teal' : 'text-white/80 hover:text-white'}`}>Como funciona</Link>
            <Link href="#planos" className={`text-sm font-medium transition-colors ${scrolled ? 'text-im-slate hover:text-im-teal' : 'text-white/80 hover:text-white'}`}>Planos</Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative group">
              <button className={`text-sm font-medium px-3 py-2 rounded-md transition-colors ${scrolled ? 'text-im-slate hover:bg-im-mist' : 'text-white hover:bg-white/10'}`}>
                Acessar sistema
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-im-border overflow-hidden">
                <Link href="/app/clinic/login" className="block px-4 py-3 text-sm text-im-navy hover:bg-im-mist">Login da Clínica</Link>
                <div className="h-[1px] bg-im-border" />
                <Link href="/app/patient/login" className="block px-4 py-3 text-sm text-im-navy hover:bg-im-mist">Portal do Paciente</Link>
              </div>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-im-teal text-white text-sm font-medium px-5 py-2.5 rounded-[8px] hover:bg-[#085E53] transition-colors"
            >
              Falar com consultor
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={scrolled ? 'text-im-navy' : 'text-white'} size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-[60] flex transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
        <div className={`absolute top-0 right-0 w-[280px] h-full bg-im-navy shadow-2xl transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          <div className="p-4 flex justify-end">
            <button onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white p-2">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 flex flex-col px-6 gap-6">
            <Link onClick={() => setMobileMenuOpen(false)} href="#funcionalidades" className="text-white font-medium text-lg">Funcionalidades</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="#especialidades" className="text-white font-medium text-lg">Especialidades</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="#como-funciona" className="text-white font-medium text-lg">Como funciona</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="#planos" className="text-white font-medium text-lg">Planos</Link>
            <div className="h-[1px] bg-white/10 my-2" />
            <Link onClick={() => setMobileMenuOpen(false)} href="/app/clinic/login" className="text-white/80">Login da Clínica</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/app/patient/login" className="text-white/80">Portal do Paciente</Link>
          </div>
          <div className="p-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center w-full bg-im-teal text-white font-medium py-3 rounded-md"
            >
              Falar com consultor
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
