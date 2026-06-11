import { whyHomeSection } from '@/data/home'
import { whyHighlights } from '@/data/services'
import { siteConfig } from '@/data/site'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { headingLg, lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${lightSection.bg}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const valuePill =
  'rounded-full border border-gray-200 px-4 py-2 text-sm text-brand-ink-muted'

const highlightStyles = [
  { iconBg: 'bg-brand-accent-dim', stroke: '#0ea5e9', number: 'text-brand-sky' },
  { iconBg: 'bg-brand-mint-dim', stroke: '#10b981', number: 'text-brand-mint' },
  { iconBg: 'bg-brand-amber-dim', stroke: '#f59e0b', number: 'text-brand-amber-warm' },
]

function HighlightIcon({ stroke }: { stroke: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}

export function WhyMoOmnitech() {
  const { ref, className } = useReveal()

  return (
    <section id="why-us" className={sectionBase}>
      <div className={`${containerBase} grid grid-cols-1 gap-16 lg:grid-cols-2`}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="sky">{whyHomeSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {whyHomeSection.title}
          </h2>
          <p className={`mt-6 ${lightSection.muted}`}>{whyHomeSection.body}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {siteConfig.coreValues.map((value) => (
              <span key={value} className={valuePill}>
                {value}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {whyHighlights.map((item, i) => {
            const style = highlightStyles[i] ?? highlightStyles[0]
            return (
              <div key={item.id} className="flex gap-4 border-b border-gray-200 pb-6">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.iconBg}`}>
                  <HighlightIcon stroke={style.stroke} />
                </div>
                <div>
                  <p className={`text-xs font-semibold ${style.number}`}>{item.number}</p>
                  <h3 className={`mt-1 text-lg ${lightSection.heading}`}>{item.title}</h3>
                  <p className={`mt-1 text-sm ${lightSection.muted}`}>{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
