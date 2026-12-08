import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Project } from '../projects'

export function NextProject({ project }: { project: Project }) {
  const { t } = useTranslation()

  return (
    <Link
      to={`/work/${project.slug}`}
      data-cursor-label={t('work.viewCase')}
      className="group relative mt-16 block overflow-hidden bg-ink px-6 py-24 text-cream md:px-12 md:py-32"
    >
      {project.cover && (
        <img
          src={project.cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
      )}
      <span className="relative block text-sm uppercase tracking-[0.3em] text-cream/70">
        {t('project.next')}
      </span>
      <span className="relative mt-4 block font-display text-[clamp(2.75rem,11vw,8rem)] leading-none">
        {project.name}
        <span aria-hidden className="ml-4 inline-block transition-transform duration-500 group-hover:translate-x-4">
          →
        </span>
      </span>
    </Link>
  )
}
