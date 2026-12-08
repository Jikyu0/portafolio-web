import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { lazy, Suspense, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useIdle } from '../../../shared/lib/useIdle'
import { StaticSparkles } from './StaticSparkles'
import { useCanRender3D } from './useCanRender3D'

const SparkleField = lazy(() => import('./SparkleField'))

export function Hero() {
  const { t } = useTranslation()
  const canRender3D = useCanRender3D()
  // Download three.js only after the page is interactive, so it never delays first paint.
  const isIdle = useIdle()
  const [isLowPerformance, setIsLowPerformance] = useState(false)
  const root = useRef<HTMLElement>(null)
  const title = t('hero.title')
  const roles = t('hero.roles', { returnObjects: true }) as string[]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('[data-hero-char]', { yPercent: 110, opacity: 0, duration: 1.2, stagger: 0.04 })
          .from('[data-hero-fade]', { y: 20, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.8')
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12 text-center"
    >
      <div className="absolute inset-0">
        {canRender3D && isIdle && !isLowPerformance ? (
          <Suspense fallback={<StaticSparkles />}>
            <SparkleField onLowPerformance={() => setIsLowPerformance(true)} />
          </Suspense>
        ) : (
          <StaticSparkles />
        )}
      </div>

      <div className="pointer-events-none relative">
        <p data-hero-fade className="text-sm uppercase tracking-[0.3em] text-ink/60">
          {t('hero.eyebrow')}
        </p>
        <h1
          aria-label={title}
          className="mt-4 overflow-hidden font-display text-[clamp(3.5rem,20vw,6rem)] leading-[0.95] text-lavender sm:text-[clamp(5rem,13vw,10rem)]"
        >
          {title.split(' ').map((word, wordIndex) => (
            <span key={wordIndex} aria-hidden>
              {wordIndex > 0 && ' '}
              {/* Words never break internally; the line may only wrap between them. */}
              <span data-hero-word className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, charIndex) => (
                  <span key={charIndex} data-hero-char className="inline-block">
                    {char}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {roles.map((role) => (
            <li
              key={role}
              data-hero-fade
              className="rounded-full border border-ink bg-cream/60 px-5 py-1.5 font-display text-xl backdrop-blur-sm"
            >
              {role}
            </li>
          ))}
        </ul>
        <p data-hero-fade className="mx-auto mt-8 max-w-md text-ink/70">
          {t('hero.description')}
        </p>
      </div>
    </section>
  )
}
