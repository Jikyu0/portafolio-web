import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { useFancyPointer } from '../lib/useMediaQuery'

type CursorState = 'default' | 'hover' | 'label'

const INTERACTIVE = 'a, button, [role="button"], label, select, summary'

/**
 * Brand cursor: a small dot plus a trailing ring. The ring grows over interactive
 * elements and turns into a labelled bubble over elements with `data-cursor-label`.
 * Only rendered for mouse users without reduced-motion preference.
 */
export function CustomCursor() {
  const enabled = useFancyPointer()
  if (!enabled) return null
  return <Cursor />
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<CursorState>('default')
  const [label, setLabel] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.15, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.15, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      setIsVisible(true)
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]')
      if (labelled) {
        setLabel(labelled.dataset.cursorLabel ?? '')
        setState('label')
      } else if (target?.closest(INTERACTIVE)) {
        setState('hover')
      } else {
        setState('default')
      }
    }

    const onLeaveWindow = () => setIsVisible(false)

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeaveWindow)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
    }
  }, [])

  return (
    <div
      data-testid="custom-cursor"
      data-state={state}
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div ref={ring} className="absolute top-0 left-0">
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300 ease-out ${
            state === 'label'
              ? 'size-24 bg-lavender text-cream'
              : state === 'hover'
                ? 'size-16 border border-lavender bg-lavender/15'
                : 'size-10 border border-ink/40'
          }`}
        >
          <span
            className={`text-xs font-medium transition-opacity duration-200 ${
              state === 'label' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {state === 'label' ? label : null}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute top-0 left-0">
        <div
          className={`size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender transition-transform duration-300 ${
            state === 'default' ? 'scale-100' : 'scale-0'
          }`}
        />
      </div>
    </div>
  )
}
