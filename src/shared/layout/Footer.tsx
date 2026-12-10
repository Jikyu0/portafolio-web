import { useTranslation } from 'react-i18next'
import { contact } from '../config/contact'
import { Magnetic } from '../cursor/Magnetic'

const external = { target: '_blank', rel: 'noreferrer' } as const

export function Footer() {
  const { t } = useTranslation()

  const profiles = [
    { label: 'GitHub', href: contact.github },
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'WhatsApp', href: `https://wa.me/${contact.whatsapp}` },
  ]

  return (
    <footer id="contact" className="px-6 py-24 text-center md:px-12">
      <p className="font-display text-[clamp(3rem,13vw,6rem)] leading-tight text-lavender">
        {t('footer.thanks')}
      </p>
      <p className="mx-auto mt-6 max-w-md text-ink/70">{t('footer.invite')}</p>

      <Magnetic strength={0.15}>
        <a
          href={`mailto:${contact.email}`}
          className="mt-8 inline-block text-[clamp(1.125rem,4vw,1.75rem)] font-medium break-all underline decoration-lavender decoration-1 underline-offset-8 hover:text-lavender"
        >
          {contact.email}
        </a>
      </Magnetic>

      <ul className="mt-10 flex flex-wrap justify-center gap-3">
        {profiles.map((profile) => (
          <li key={profile.label}>
            <Magnetic>
              <a
                href={profile.href}
                {...external}
                className="inline-block rounded-full border border-ink px-6 py-3 text-sm hover:border-lavender hover:bg-lavender hover:text-cream"
              >
                {profile.label} ↗
              </a>
            </Magnetic>
          </li>
        ))}
      </ul>

      <p className="mt-16 text-sm text-ink/60">{t('footer.madeBy')}</p>
    </footer>
  )
}
