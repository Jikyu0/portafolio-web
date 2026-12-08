import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Language } from '../../shared/i18n'
import type { Project } from './projects'

export function ProjectCard({ project }: { project: Project }) {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'es') as Language

  return (
    <Link
      to={`/work/${project.slug}`}
      data-card
      data-cursor-label={t('work.viewCase')}
      className="group block rounded-3xl bg-white/60 p-6 ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-lavender/20 md:p-8"
    >
      <div
        className="aspect-video overflow-hidden rounded-2xl"
        style={{ background: `linear-gradient(135deg, ${project.accent}, #a78bea)` }}
      >
        {project.cover && (
          <div data-card-image className="h-full w-full scale-[1.15]">
            <img
              src={project.cover}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        )}
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-4xl">{project.name}</h3>
        <span className="text-sm text-ink/50">{project.year}</span>
      </div>
      <p className="mt-1 text-sm font-medium text-lavender">{project.role[lang]}</p>
      <p className="mt-3 text-ink/70">{project.summary[lang]}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
        {t('work.viewCase')}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  )
}
