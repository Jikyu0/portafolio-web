import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGUAGES } from '../i18n'

export function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const current = i18n.resolvedLanguage

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className="flex items-center rounded-full border border-ink/80 p-0.5 text-xs font-medium"
    >
      {SUPPORTED_LANGUAGES.map((lng) => {
        const isActive = current === lng
        return (
          <button
            key={lng}
            type="button"
            aria-pressed={isActive}
            onClick={() => void i18n.changeLanguage(lng)}
            className={`rounded-full px-3 py-1 uppercase transition-colors ${
              isActive ? 'bg-ink text-cream' : 'text-ink hover:bg-lavender/30'
            }`}
          >
            {lng.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
