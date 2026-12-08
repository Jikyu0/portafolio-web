import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Magnetic } from '../../../shared/cursor/Magnetic'
import type { Language } from '../../../shared/i18n'
import type { Project } from '../projects'

export function CaseHero({ project }: { project: Project }) {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'es') as Language

  return (
    <header className="px-6 pt-32 md:px-12">
      <Link to="/#work" className="text-sm text-ink/60 hover:text-ink">
        ← {t('project.back')}
      </Link>

      <div className="overflow-hidden">
        <h1
          data-case-title
          className="mt-6 font-display text-[clamp(3.25rem,13vw,10rem)] leading-none"
          style={{ color: project.accent }}
        >
          {project.name}
        </h1>
      </div>

      <div className="mt-12 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-12">
        <p data-case-fade className="text-lg text-ink/80 md:col-span-6 md:text-xl">
          {project.summary[lang]}
        </p>

        <dl data-case-fade className="grid grid-cols-2 gap-6 text-sm md:col-span-5 md:col-start-8">
          <div>
            <dt className="text-ink/50">{t('project.role')}</dt>
            <dd className="mt-1 font-medium">{project.role[lang]}</dd>
          </div>
          <div>
            <dt className="text-ink/50">{t('project.year')}</dt>
            <dd className="mt-1 font-medium">{project.year}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink/50">{t('project.tools')}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li key={tool} className="rounded-full bg-lavender/20 px-3 py-1">
                    {tool}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {(project.liveUrl || project.repoUrl) && (
            <div className="col-span-2 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Magnetic>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block rounded-full bg-ink px-6 py-3 text-cream"
                  >
                    {t('project.live')} ↗
                  </a>
                </Magnetic>
              )}
              {project.repoUrl && (
                <Magnetic>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block rounded-full border border-ink px-6 py-3"
                  >
                    {t('project.code')} ↗
                  </a>
                </Magnetic>
              )}
            </div>
          )}
        </dl>
      </div>

      {project.cover && (
        <div data-case-cover className="mt-16 -mx-6 overflow-hidden md:mx-0 md:rounded-3xl">
          <img src={project.cover} alt="" fetchPriority="high" className="w-full" />
        </div>
      )}
    </header>
  )
}
