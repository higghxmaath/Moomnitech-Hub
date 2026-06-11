import { testimonials, testimonialsSection } from '@/data/home'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { headingLg, lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase = `rounded-3xl border p-6 ${lightSection.whiteCard}`

export function Testimonials() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div className={containerBase}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="teal">{testimonialsSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {testimonialsSection.title}
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.id} className={cardBase}>
              <span className="text-4xl text-brand-teal/40">&ldquo;</span>
              <p className={`mt-2 text-sm leading-relaxed ${lightSection.muted}`}>{item.quote}</p>
              <div className="mt-4 border-t border-gray-200 pt-4">
                <p className={`text-sm font-medium ${lightSection.heading}`}>{item.role}</p>
                <p className="text-xs text-brand-ink-muted">{item.company}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
