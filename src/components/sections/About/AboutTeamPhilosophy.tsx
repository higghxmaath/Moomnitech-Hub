import { aboutPhilosophy } from '@/data/about'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

const containerBase = 'mx-auto max-w-6xl px-6 py-24 lg:px-8'

const itemStyles = [
  { iconBg: 'bg-brand-accent-dim', dot: 'text-brand-sky' },
  { iconBg: 'bg-brand-mint-dim', dot: 'text-brand-mint' },
  { iconBg: 'bg-brand-amber-dim', dot: 'text-brand-amber-warm' },
]

export function AboutTeamPhilosophy() {
  const { ref, className } = useReveal()

  return (
    <section className={containerBase}>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`mx-auto max-w-3xl text-center ${className}`}
      >
        <SectionEyebrow tone="teal">{aboutPhilosophy.eyebrow}</SectionEyebrow>
        <h2 className={`mt-4 text-4xl lg:text-5xl ${lightSection.heading}`}>{aboutPhilosophy.title}</h2>
        <p className={`mt-6 leading-[1.85] ${lightSection.muted}`}>{aboutPhilosophy.body}</p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {aboutPhilosophy.items.map((item, i) => {
          const style = itemStyles[i] ?? itemStyles[0]
          return (
            <div key={item.title} className="text-center">
              <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${style.iconBg}`}>
                <span className={style.dot}>●</span>
              </div>
              <h3 className={`mt-4 text-lg ${lightSection.heading}`}>{item.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${lightSection.muted}`}>{item.body}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
