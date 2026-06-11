import { aboutOrigin } from '@/data/about'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils/cn'
import { lightSection } from '@/lib/theme/sectionTheme'

const containerBase = 'mx-auto max-w-6xl px-6 py-24 lg:px-8'

const valueNumberColors = ['text-gray-300', 'text-brand-mint/40', 'text-brand-amber-warm/40']

export function AboutOriginStory() {
  const { ref, className } = useReveal()

  return (
    <section className={containerBase}>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`grid grid-cols-1 items-start gap-20 lg:grid-cols-2 ${className}`}
      >
        <div>
          <SectionEyebrow tone="teal">{aboutOrigin.label}</SectionEyebrow>
          <h2 className={`mt-4 text-3xl ${lightSection.heading}`}>{aboutOrigin.title}</h2>
          <div className={`mt-8 max-w-prose space-y-5 leading-[1.85] ${lightSection.muted}`}>
            {aboutOrigin.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          {aboutOrigin.values.map((value, i) => (
            <div key={value.number} className="border-b border-gray-200 py-6">
              <p className={cn(`text-4xl font-light`, valueNumberColors[i] ?? 'text-gray-300')}>
                {value.number}
              </p>
              <h3 className={`mt-2 text-xl ${lightSection.heading}`}>{value.name}</h3>
              <p className={`mt-1 text-sm ${lightSection.muted}`}>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
