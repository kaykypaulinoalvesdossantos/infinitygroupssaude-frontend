'use client'

import { useState, useEffect } from 'react'

export function useCapacitor() {
  const [capacitorReady, setCapacitorReady] = useState(false)
  const [platform, setPlatform] = useState<'web' | 'ios' | 'android'>('web')
  const [isNative, setIsNative] = useState(false)

  useEffect(() => {
    // Dynamic import to avoid Next.js SSR crashes with native Capacitor code
    const initCapacitor = async () => {
      try {
        const { Capacitor } = await import('@capacitor/core')
        const currentPlatform = Capacitor.getPlatform()

        setPlatform(currentPlatform as 'web' | 'ios' | 'android')
        setIsNative(Capacitor.isNativePlatform())
        setCapacitorReady(true)
      } catch (err) {
        // Fallback for standard web execution not bundled with Capacitor
        setPlatform('web')
        setIsNative(false)
        setCapacitorReady(true)
      }
    }

    initCapacitor()
  }, [])

  return { isNative, platform, isReady: capacitorReady }
}
