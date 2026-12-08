import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useLenis } from '../../app/lenis'

/** Full-screen navigation for small screens, toggled from the header. */
export function MobileMenu() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const panel = useRef<HTMLDivElement>(null)
  const lenis = useLenis()

  // Freeze the page behind the menu and close it with Escape.
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    const scroller = lenis.current
    scroller?.stop()
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      scroller?.start()
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, lenis])

  useGSAP(
    () => {
      if (!isOpen) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(panel.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.6,
          ease: 'expo.inOut',
        })
        gsap.from('[data-menu-item]', {
          yPercent: 100,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.08,
          delay: 0.25,
        })
      })
    },
    { scope: panel, dependencies: [isOpen] },
  )

  const close = () => setIsOpen(false)
  const links = [
    { to: '/#work', label: t('nav.work') },
    { to: '/#contact', label: t('nav.contact') },
  ]

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? t('nav.closeMenu') : t('nav.menu')}
        onClick={() => setIsOpen((open) => !open)}
        className="relative z-10 flex size-11 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={`h-px w-6 bg-ink transition-transform duration-300 ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`}
        />
        <span
          className={`h-px w-6 bg-ink transition-transform duration-300 ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`}
        />
      </button>

      {/* Portal: the header's backdrop-filter would otherwise trap a fixed panel inside it. */}
      {isOpen &&
        createPortal(
          <div
            ref={panel}
            id={panelId}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-cream px-6 pt-32 pb-12"
          >
            <nav>
              <ul className="flex flex-col gap-4">
                {links.map((link) => (
                  <li key={link.to} className="overflow-hidden">
                    <Link
                      to={link.to}
                      onClick={close}
                      data-menu-item
                      className="block font-display text-[clamp(3rem,15vw,4.5rem)] text-ink active:text-lavender"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p data-menu-item className="text-sm text-ink/60">
              UX/UI · Frontend · Branding
            </p>
          </div>,
          document.body,
        )}
    </div>
  )
}
