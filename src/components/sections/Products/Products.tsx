import { productsHomeSection } from '@/data/home'
import { products } from '@/data/products'
import { ProductCard } from '@/components/ui/ProductCard/ProductCard'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { headingLg, lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `py-24 lg:py-32 ${lightSection.bg}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'

export function Products() {
  const { ref, className } = useReveal()

  return (
    <section id="products" className={sectionBase}>
      <div className={containerBase}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow tone="sky">{productsHomeSection.eyebrow}</SectionEyebrow>
          <h2 className={`mt-4 ${headingLg} ${lightSection.heading}`}>
            {productsHomeSection.title}
          </h2>
          <p className={`mt-4 max-w-xl ${lightSection.muted}`}>{productsHomeSection.subtext}</p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
