'use client'
import { WHATSAPP_URL } from './constants'
import { MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-im-navy py-16 md:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-2 md:col-span-1 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-im-teal text-xl leading-none font-sans">∞</span>
              <span className="font-serif text-[18px] text-white">Infinity Saúde</span>
            </div>
            <p className="text-[12px] text-white/50 mb-6 font-medium tracking-wide">
              Gestão em saúde · Cuidado inteligente
            </p>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Parte do ecossistema Infinity Groups. Desenvolvido para transformar o cuidado na saúde.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-2">Produto</h4>
            <a href="#funcionalidades" className="text-sm text-white/70 hover:text-white transition-colors">Funcionalidades</a>
            <a href="#especialidades" className="text-sm text-white/70 hover:text-white transition-colors">Especialidades</a>
            <a href="#planos" className="text-sm text-white/70 hover:text-white transition-colors">Planos</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Novidades</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Roadmap</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-2">Empresa</h4>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Sobre nós</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Infinity Groups</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Blog</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Carreiras</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Imprensa</a>
          </div>
          
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-2">Suporte</h4>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Central de ajuda</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Documentação</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Status do sistema</a>
            <div className="mt-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white font-medium bg-white/10 px-4 py-2.5 rounded-lg hover:bg-white/20 transition-colors">
                <MessageCircle size={16} /> Falar com suporte
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
          <p className="text-xs text-white/40 text-center md:text-left font-medium">
            © 2025 Infinity Saúde — Infinity Groups. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-white/40 font-medium">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <span className="opacity-30">•</span>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <span className="opacity-30">•</span>
            <a href="#" className="hover:text-white transition-colors">Política de Cookies</a>
          </div>
          <div className="flex gap-2">
            <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white/5 text-white/50 border border-white/10">LGPD Compliant</span>
            <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-white/5 text-white/50 border border-white/10">CFM Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
