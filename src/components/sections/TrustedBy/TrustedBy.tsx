import { trustedBySection } from '@/data/home'
import { clients } from '@/data/clients'
import { ClientLogo } from '@/components/ui/ClientLogo'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { headingLg, lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `border-y border-gray-200 py-16 ${lightSection.bg}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase =
  'flex items-start justify-between rounded-3xl border border-gray-200 bg-brand-card p-5 transition-colors hover:border-gray-300'

export function TrustedBy() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div className={containerBase}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="teal">{trustedBySection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {trustedBySection.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {clients.map((client) => (
            <a
              key={client.id}
              href={client.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardBase}
            >
              <div>
                <ClientLogo client={client} />
                <p className="mt-2 font-mono text-xs text-brand-ink-muted">{client.domain}</p>
              </div>
              <span className="text-gray-300">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
