import type { Product } from '@/data/products'
import { DeviceMockup } from '@/components/ui/DeviceMockup'
import { lightSection } from '@/lib/theme/sectionTheme'

const cardBase = `flex flex-col justify-between rounded-3xl border p-6 transition-colors duration-300 ${lightSection.sandCard} ${lightSection.cardHover}`

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`relative ${cardBase}`}>
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 transition-colors hover:border-gray-300 hover:text-brand-ink"
        aria-label={`Visit ${product.name}`}
      >
        ↗
      </a>

      <div>
        <span
          className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white"
          style={{ backgroundColor: product.categoryColor }}
        >
          {product.category}
        </span>
        <h3 className={`mt-3 text-2xl ${lightSection.heading}`}>{product.name}</h3>
        <p className="font-mono text-xs text-brand-ink-muted">{product.domain}</p>
        <p className={`mt-3 text-sm leading-relaxed ${lightSection.muted}`}>{product.description}</p>
      </div>

      <div className="mt-4">
        <DeviceMockup
          desktopSrc={product.screenshots.desktop}
          mobileSrc={product.screenshots.mobile}
          alt={product.name}
          size="compact"
        />
      </div>
    </article>
  )
}
