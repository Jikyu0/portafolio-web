import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

gsap.registerPlugin(ScrollTrigger)

/**
 * Row of phone screens. On large screens the section pins and vertical scroll
 * moves the row horizontally; elsewhere it is a regular horizontal scroller.
 */
export function PhoneStrip({ phones }: { phones: string[] }) {
  const { t } = useTranslation()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const element = track.current
        if (!element) return
        const distance = () => element.scrollWidth - window.innerWidth

        gsap.to(element, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            pin: true,
            scrub: 1,
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
          },
        })
      })
    },
    { scope: section },
  )

  return (
    <section ref={section} className="flex items-center overflow-hidden bg-lavender/15 md:min-h-svh">
      <ul
        ref={track}
        aria-label={t('project.screens')}
        className="flex gap-8 overflow-x-auto px-6 py-16 md:overflow-visible md:px-12"
        data-lenis-prevent-touch
      >
        {phones.map((src) => (
          <li key={src} className="shrink-0">
            <img src={src} alt="" loading="lazy" className="aspect-[1/2] h-[55svh] w-auto md:h-[70svh]" />
          </li>
        ))}
      </ul>
    </section>
  )
}
