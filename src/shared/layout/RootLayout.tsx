import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useOutlet } from 'react-router'
import { CustomCursor } from '../cursor/CustomCursor'
import { Magnetic } from '../cursor/Magnetic'
import { LanguageSwitch } from '../ui/LanguageSwitch'
import { MobileMenu } from './MobileMenu'
import { PageTransition } from './PageTransition'
import { useRouteScroll } from './useRouteScroll'

const loadMotionFeatures = () => import('./motionFeatures').then((module) => module.default)

export function RootLayout() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const { onPageExitComplete } = useRouteScroll()

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <CustomCursor />
        <header className="fixed inset-x-0 top-0 z-50 bg-cream/80 px-6 py-5 backdrop-blur-md md:px-12">
          <nav className="flex items-center justify-between">
            <Magnetic strength={0.2}>
              <Link to="/" className="font-display text-xl tracking-wide whitespace-nowrap sm:text-2xl">
                Juliana Mejia
              </Link>
            </Magnetic>
            <div className="flex items-center gap-3 text-sm sm:gap-6">
              <div className="hidden items-center gap-6 md:flex">
                <Magnetic>
                  <Link to="/#work" className="inline-block p-2 hover:text-lavender">
                    {t('nav.work')}
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/#contact" className="inline-block p-2 hover:text-lavender">
                    {t('nav.contact')}
                  </Link>
                </Magnetic>
              </div>
              <Magnetic strength={0.2}>
                <LanguageSwitch />
              </Magnetic>
              <MobileMenu />
            </div>
          </nav>
        </header>

        <AnimatePresence mode="wait" initial={false} onExitComplete={onPageExitComplete}>
          <PageTransition key={pathname}>
            <main>{outlet}</main>
            <footer id="contact" className="px-6 py-24 text-center md:px-12">
              <p className="font-display text-[clamp(3rem,13vw,6rem)] leading-tight text-lavender">
                {t('footer.thanks')}
              </p>
              <p className="mt-6 text-sm text-ink/60">{t('footer.madeBy')}</p>
            </footer>
          </PageTransition>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
