import { useCallback, useEffect } from 'react'
import { useLocation } from 'react-router'
import { useLenis } from '../../app/lenis'

const HEADER_OFFSET = -80

/**
 * Scroll behaviour for route changes:
 * - a new page starts at the top once the transition curtain covers the screen,
 * - hash links (/#work) scroll smoothly to their section.
 */
export function useRouteScroll() {
  const { hash } = useLocation()
  const lenisRef = useLenis()

  const scrollToHash = useCallback(
    (targetHash: string) => {
      const target = targetHash ? document.querySelector<HTMLElement>(targetHash) : null
      if (!target) return
      const lenis = lenisRef.current
      if (lenis) lenis.scrollTo(target, { offset: HEADER_OFFSET })
      else target.scrollIntoView({ behavior: 'smooth' })
    },
    [lenisRef],
  )

  // Same-page hash navigation (clicking "Work" on the home page) and first load of /#work.
  // Deferred one frame: child effects run before the parent creates the Lenis instance.
  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollToHash(hash))
    return () => cancelAnimationFrame(frame)
  }, [hash, scrollToHash])

  /** Call when the previous page finished leaving and the next one is about to enter. */
  const onPageExitComplete = useCallback(() => {
    const lenis = lenisRef.current
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    requestAnimationFrame(() => scrollToHash(window.location.hash))
  }, [lenisRef, scrollToHash])

  return { onPageExitComplete }
}
