import gsap from 'gsap'
import { useEffect, useRef, type ReactNode } from 'react'
import { useFancyPointer } from '../lib/useMediaQuery'

interface MagneticProps {
  children: ReactNode
  /** How far the element follows the pointer, as a fraction of the distance. */
  strength?: number
}

/** Pulls its child slightly toward the pointer while hovered. Mouse users only. */
export function Magnetic({ children, strength = 0.35 }: MagneticProps) {
  const enabled = useFancyPointer()
  if (!enabled) return children
  return <MagneticArea strength={strength}>{children}</MagneticArea>
}

function MagneticArea({ children, strength }: Required<MagneticProps>) {
  const area = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = area.current
    if (!element) return

    const x = gsap.quickTo(element, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const y = gsap.quickTo(element, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      x((event.clientX - (rect.left + rect.width / 2)) * strength)
      y((event.clientY - (rect.top + rect.height / 2)) * strength)
    }
    const onLeave = () => {
      x(0)
      y(0)
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [strength])

  return (
    <span ref={area} data-magnetic className="inline-block">
      {children}
    </span>
  )
}
