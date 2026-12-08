import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { CaseHero } from './case/CaseHero'
import { GalleryChapter } from './case/GalleryChapter'
import { groupGallery } from './case/groupGallery'
import { NextProject } from './case/NextProject'
import { PhoneStrip } from './case/PhoneStrip'
import { getNextProject, getProjectBySlug } from './projects'

gsap.registerPlugin(ScrollTrigger)

export function ProjectPage() {
  const { slug = '' } = useParams()
  const { t } = useTranslation()
  const root = useRef<HTMLElement>(null)
  const project = getProjectBySlug(slug)

  useGSAP(
    () => {
      if (!project) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('[data-case-title]', { yPercent: 100, duration: 1.2 })
          .from('[data-case-fade]', { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, '-=0.8')
          .from(
            '[data-case-cover]',
            { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' },
            '-=1',
          )

        gsap.set('[data-reveal]', { y: 60, opacity: 0 })
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 90%',
          once: true,
          onEnter: (items) =>
            gsap.to(items, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.1 }),
        })

        // Images load lazily and change the page height: keep trigger positions in sync.
        const refresh = () => ScrollTrigger.refresh()
        const images = root.current?.querySelectorAll('img') ?? []
        images.forEach((img) => img.addEventListener('load', refresh, { once: true }))
        return () => images.forEach((img) => img.removeEventListener('load', refresh))
      })
    },
    { scope: root, dependencies: [slug] },
  )

  if (!project) {
    return (
      <section className="flex min-h-svh flex-col items-center justify-center gap-6 px-6">
        <p>{t('project.notFound')}</p>
        <Link to="/" className="underline">
          {t('project.back')}
        </Link>
      </section>
    )
  }

  const chapters = groupGallery(project.gallery)

  return (
    <article ref={root} className="pb-8">
      <CaseHero project={project} />
      {project.phones && <PhoneStrip phones={project.phones} />}
      {chapters.map((chapter, index) => (
        <GalleryChapter
          key={`${chapter.section}-${index}`}
          chapter={chapter}
          index={index}
          liveUrl={project.liveUrl}
        />
      ))}
      <NextProject project={getNextProject(project.slug)} />
    </article>
  )
}
