import { useTranslation } from 'react-i18next'
import type { Language } from '../../../shared/i18n'
import type { GridKind, ProjectImage } from '../projects'
import { BrowserFrame } from './BrowserFrame'
import type { GalleryChapter as Chapter } from './groupGallery'

const GRID_LAYOUT: Record<GridKind, { grid: string; image: string; caption: string }> = {
  tile: {
    grid: 'grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8',
    image: 'w-full rounded-2xl shadow-xl shadow-ink/5',
    caption: 'mt-3 text-sm text-ink/60',
  },
  screen: {
    grid: 'grid gap-8 md:grid-cols-2',
    image: 'w-full rounded-2xl shadow-xl shadow-ink/10 ring-1 ring-ink/5',
    caption: 'mt-3 text-sm text-ink/60',
  },
  thumb: {
    grid: 'grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5',
    // Compact grid (5 per row on large screens). Same frame for every thumbnail, so tall and wide sketches line up.
    image: 'aspect-[4/3] w-full rounded-xl object-cover object-top ring-1 ring-ink/10',
    caption: 'mt-2 text-xs text-ink/60',
  },
}

function GalleryImage({ image, lang, url }: { image: ProjectImage; lang: Language; url?: string }) {
  const alt = image.alt[lang]

  if (image.kind === 'page') {
    return (
      <figure data-reveal>
        <BrowserFrame src={image.src} alt={alt} url={url} />
        <figcaption className="mx-auto mt-4 max-w-5xl text-sm text-ink/60">{alt}</figcaption>
      </figure>
    )
  }

  if (image.kind === 'mockup') {
    return (
      <figure data-reveal>
        <img src={image.src} alt={alt} loading="lazy" className="mx-auto max-h-[85svh] w-auto max-w-full" />
        <figcaption className="mt-4 text-center text-sm text-ink/60">{alt}</figcaption>
      </figure>
    )
  }

  return (
    <figure data-reveal>
      <img src={image.src} alt={alt} loading="lazy" className="w-full rounded-3xl" />
      <figcaption className="mt-4 text-sm text-ink/60">{alt}</figcaption>
    </figure>
  )
}

interface GalleryChapterProps {
  chapter: Chapter
  index: number
  liveUrl?: string
}

export function GalleryChapter({ chapter, index, liveUrl }: GalleryChapterProps) {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'es') as Language
  const url = liveUrl?.replace('https://', '')

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
      <div data-reveal className="mb-12 flex items-baseline gap-6 border-b border-ink/10 pb-6">
        <span className="font-display text-2xl text-lavender">{String(index + 1).padStart(2, '0')}</span>
        <h2 className="font-display text-[clamp(2.25rem,9vw,4.5rem)] leading-tight">{t(`sections.${chapter.section}`)}</h2>
      </div>

      <div className="flex flex-col gap-16">
        {chapter.blocks.map((block) =>
          block.type === 'tiles' ? (
            <div key={block.images[0].src} className={GRID_LAYOUT[block.kind].grid}>
              {block.images.map((image) => (
                <figure key={image.src} data-reveal>
                  <img
                    src={image.src}
                    alt={image.alt[lang]}
                    loading="lazy"
                    className={GRID_LAYOUT[block.kind].image}
                  />
                  <figcaption className={GRID_LAYOUT[block.kind].caption}>{image.alt[lang]}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <GalleryImage key={block.image.src} image={block.image} lang={lang} url={url} />
          ),
        )}
      </div>
    </section>
  )
}
