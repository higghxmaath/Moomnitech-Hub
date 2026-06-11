import { servicePillars } from '@/data/services'
import type { ServicePillar } from '@/data/services'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils/cn'
import { lightSection, pillarAccent } from '@/lib/theme/sectionTheme'

const sectionBase = `border-y border-gray-200 py-20 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase = 'rounded-3xl border p-6'

const pillarStyles = {
  cyan: { accent: pillarAccent.sky, surface: lightSection.sandCard, heading: lightSection.heading, muted: lightSection.muted },
  green: {
    accent: pillarAccent.mint,
    surface: 'bg-brand-navy-dark border-brand-border text-white',
    heading: 'text-white font-semibold tracking-tight',
    muted: 'text-brand-cream/60',
  },
  amber: { accent: pillarAccent.amber, surface: lightSection.peachCard, heading: lightSection.heading, muted: lightSection.muted },
} as const

function PillarCard({ pillar }: { pillar: ServicePillar }) {
  const style = pillarStyles[pillar.accent]

  return (
    <div className={cn(cardBase, style.surface)}>
      <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg p-1.5', style.accent.iconBg)}>
        <span className={cn('text-xs font-bold', style.accent.text)}>{pillar.number}</span>
      </div>
      <p className={cn('mt-4 text-xs font-semibold tracking-widest', style.accent.text)}>
        {pillar.number}, {pillar.eyebrow}
      </p>
      <h3 className={cn('mt-2 text-xl', style.heading)}>{pillar.title}</h3>
      <p className={cn('mt-2 text-sm leading-relaxed', style.muted)}>{pillar.aboutDescription}</p>
    </div>
  )
}

export function AboutDisciplines() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={containerBase}>
        <div className={className}>
          <SectionEyebrow tone="sky">WHAT WE DO</SectionEyebrow>
          <h2 className={`mt-4 text-3xl ${lightSection.heading}`}>Three disciplines. One delivery team.</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {servicePillars.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>
      </div>
    </section>
  )
}
