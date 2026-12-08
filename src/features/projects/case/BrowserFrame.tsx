import { useId } from 'react'
import { useTranslation } from 'react-i18next'

interface BrowserFrameProps {
  src: string
  alt: string
  url?: string
}

/**
 * Shows a tall full-page screenshot inside a browser window. With a mouse, hovering
 * (or focusing) slowly scrolls the page; on touch screens the page scrolls by swiping.
 */
export function BrowserFrame({ src, alt, url }: BrowserFrameProps) {
  const { t } = useTranslation()
  const hintId = useId()

  return (
    <div
      data-testid="browser-frame"
      tabIndex={0}
      aria-describedby={hintId}
      className="group mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 shadow-ink/10 ring-ink/10 outline-none focus-visible:ring-2 focus-visible:ring-lavender"
    >
      <div className="flex items-center gap-2 border-b border-ink/10 bg-cream px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        {url && (
          <span className="ml-4 truncate rounded-full bg-white px-4 py-1 text-xs text-ink/50">
            {url}
          </span>
        )}
      </div>
      {/* Mouse users scroll the page by hovering; touch users swipe inside the frame. */}
      <div
        data-testid="browser-frame-viewport"
        data-lenis-prevent
        className="aspect-[3/4] overflow-y-auto overscroll-contain pointer-fine:aspect-[16/10] pointer-fine:overflow-hidden"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full pointer-fine:h-full pointer-fine:object-cover pointer-fine:object-top pointer-fine:transition-[object-position] pointer-fine:duration-[8000ms] pointer-fine:ease-in-out pointer-fine:group-hover:object-bottom pointer-fine:group-focus-visible:object-bottom"
        />
      </div>
      <p id={hintId} className="sr-only">
        {t('project.scrollHint')}
      </p>
    </div>
  )
}
