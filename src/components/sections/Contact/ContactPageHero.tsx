import { contactMethods, contactPageHero } from '@/data/contactPage'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { headingXl, lightSection } from '@/lib/theme/sectionTheme'

const containerBase = 'mx-auto max-w-6xl px-6 pb-16 pt-32 lg:px-8'
const rowBase =
  'group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 transition-colors hover:border-gray-300'

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#48c0d8" strokeWidth="2" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#48c0d8" strokeWidth="2" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

const iconMap = { email: EmailIcon, whatsapp: WhatsAppIcon, location: LocationIcon }

export function ContactPageHero() {
  return (
    <section className={`${containerBase} ${lightSection.bg}`}>
      <div className="grid grid-cols-1 items-end gap-16 lg:grid-cols-2">
        <div>
          <SectionEyebrow tone="teal">{contactPageHero.eyebrow}</SectionEyebrow>
          <h1 className={`mt-6 ${headingXl} ${lightSection.heading}`}>
            {contactPageHero.titleLine1}
            <br />
            {contactPageHero.titleLine2}
            <span className="text-brand-ink">.</span>
          </h1>
          <p className={`mt-6 max-w-sm ${lightSection.muted}`}>{contactPageHero.body}</p>
        </div>

        <div className="space-y-4">
          {contactMethods.map((method) => {
            const Icon = iconMap[method.icon]
            const inner = (
              <>
                <div className="flex items-center gap-3">
                  <Icon />
                  <div>
                    <p className="text-xs text-brand-ink-muted">{method.label}</p>
                    <p className={`text-sm ${lightSection.heading}`}>{method.value}</p>
                  </div>
                </div>
                {method.href && (
                  <span className="text-gray-300 transition-colors group-hover:text-brand-ink">↗</span>
                )}
              </>
            )
            return method.href ? (
              <a key={method.id} href={method.href} className={rowBase} target={method.icon === 'whatsapp' ? '_blank' : undefined} rel={method.icon === 'whatsapp' ? 'noopener noreferrer' : undefined}>
                {inner}
              </a>
            ) : (
              <div key={method.id} className={rowBase}>{inner}</div>
            )
          })}
          <p className="mt-4 text-xs text-brand-ink-muted">{contactPageHero.responseNote}</p>
        </div>
      </div>
      <div className="mt-16 border-b border-gray-200" />
    </section>
  )
}
