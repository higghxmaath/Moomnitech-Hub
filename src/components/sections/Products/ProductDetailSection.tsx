import type { Product } from '@/data/products'
import { DeviceMockup } from '@/components/ui/DeviceMockup'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'

type ProductDetailSectionProps = {
  product: Product
  index: number
}

export function ProductDetailSection({ product, index }: ProductDetailSectionProps) {
  const { ref, className } = useReveal()
  const bg = index % 2 === 0 ? lightSection.bg : lightSection.bgMuted

  return (
    <section id={product.id} className={`border-b border-gray-200 py-28 ${bg}`}>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`${containerBase} ${className}`}>
        <div className="mb-16 flex items-start justify-between border-b border-gray-200 pb-8">
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white"
              style={{ backgroundColor: product.categoryColor }}
            >
              {product.category}
            </span>
            <h2 className={`mt-4 text-5xl ${lightSection.heading}`}>{product.name}</h2>
            <p className={`mt-2 ${lightSection.muted}`}>{product.tagline}</p>
          </div>
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-mono text-xs text-brand-ink-muted transition-colors hover:text-brand-ink"
          >
            {product.domain} ↗
          </a>
        </div>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <h3 className={`text-2xl ${lightSection.heading}`}>{product.detailHeadline}</h3>
            <p className={`mt-4 ${lightSection.muted}`}>{product.detailBody}</p>
            <ul className="mt-8">
              {product.features.map((feature) => (
                <li key={feature.name} className="border-b border-gray-200 py-3">
                  <div className="flex items-start gap-3">
                    <span className="text-brand-mint">✓</span>
                    <div>
                      <p className={`text-sm font-medium ${lightSection.heading}`}>{feature.name}</p>
                      <p className="text-xs text-brand-ink-muted">{feature.desc}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <DeviceMockup
            desktopSrc={product.screenshots.desktop}
            mobileSrc={product.screenshots.mobile}
            alt={product.name}
            size="showcase"
          />
        </div>
      </div>
    </section>
  )
}
