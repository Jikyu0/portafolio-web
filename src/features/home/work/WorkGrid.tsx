import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ProjectCard } from '../../projects/ProjectCard'
import { projects } from '../../projects/projects'

gsap.registerPlugin(ScrollTrigger)

export function WorkGrid() {
  const { t } = useTranslation()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-work-title]', {
          yPercent: 100,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-work-title]', start: 'top 85%' },
        })

        // Cards enter in a cascade as they reach the viewport.
        gsap.set('[data-card]', { y: 80, opacity: 0 })
        ScrollTrigger.batch('[data-card]', {
          start: 'top 88%',
          once: true,
          onEnter: (cards) =>
            gsap.to(cards, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.12 }),
        })

        // Subtle parallax of each cover inside its frame.
        gsap.utils.toArray<HTMLElement>('[data-card-image]').forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="px-6 py-24 md:px-12">
      <div className="overflow-hidden">
        <h2 id="work-title" data-work-title className="font-display text-[clamp(2.25rem,10vw,4.5rem)] leading-tight">
          {t('work.title')}
        </h2>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
