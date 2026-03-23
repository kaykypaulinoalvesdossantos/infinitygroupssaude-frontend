'use client'
import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from './constants'

export default function WhatsappFloat() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      title="Fale conosco agora"
      className={`fixed bottom-6 right-6 z-[100] w-14 h-14 bg-im-teal text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(10,123,108,0.5)] transition-all duration-500 hover:scale-110 hover:bg-[#085E53] group ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
    >
      <MessageCircle size={28} />
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-im-navy text-xs font-bold px-3 py-2 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:-right-1 before:border-y-4 before:border-y-transparent before:border-l-4 before:border-l-white">
        Fale conosco agora
      </div>
    </a>
  )
}
