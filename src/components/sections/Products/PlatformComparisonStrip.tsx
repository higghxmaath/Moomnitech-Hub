import { platformComparison, products } from '@/data/products'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `border-y border-gray-200 py-20 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'
const cardBase = 'rounded-3xl border border-gray-200 bg-brand-card p-5'

export function PlatformComparisonStrip() {
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`${containerBase} ${className}`}>
        <SectionEyebrow tone="sky">{platformComparison.eyebrow}</SectionEyebrow>
        <h2 className={`mt-4 text-3xl lg:text-4xl ${lightSection.heading}`}>
          {platformComparison.title}
        </h2>
        <p className={`mt-4 max-w-xl ${lightSection.muted}`}>{platformComparison.subtext}</p>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className={cardBase}>
              <p className={`text-sm font-medium ${lightSection.heading}`}>{product.name}</p>
              <p className="mt-2 text-xs text-brand-ink-muted">Connects with →</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.connectsWith.map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-gray-200 px-2 py-0.5 text-[10px] text-brand-ink-muted"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
