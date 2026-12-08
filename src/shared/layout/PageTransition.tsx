import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

const ease = [0.76, 0, 0.24, 1] as const

/**
 * Wraps a page with a lavender curtain: it covers the screen when the page
 * leaves and uncovers the next page when it arrives.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <m.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] origin-bottom bg-lavender"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease }}
      />
      <m.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] origin-top bg-lavender"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      />
    </>
  )
}
