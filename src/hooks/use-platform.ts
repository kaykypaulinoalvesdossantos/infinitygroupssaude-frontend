'use client'
import { useCapacitor } from './use-capacitor'

export function usePlatform() {
  const { platform, isNative } = useCapacitor()
  return {
    isNative,
    isWeb:     !isNative,
    isIOS:     platform === 'ios',
    isAndroid: platform === 'android',
    platform,
  }
}
