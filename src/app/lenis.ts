import type Lenis from 'lenis'
import { createContext, useContext, type RefObject } from 'react'

export const LenisContext = createContext<RefObject<Lenis | null>>({ current: null })

/**
 * Returns a ref to the smooth scroll instance. Read `.current` inside callbacks:
 * it is null when smooth scroll is disabled (e.g. reduced motion).
 */
export function useLenis() {
  return useContext(LenisContext)
}
