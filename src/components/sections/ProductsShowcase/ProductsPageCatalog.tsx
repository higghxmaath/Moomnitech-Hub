import { Container } from '@/components/ui/Container'
import { products, productsCatalogSection } from '@/data/products'
import { ScrollReveal, ScrollRevealItem } from '@/components/sections/shared/ScrollReveal'
import { DeviceMockup } from './DeviceMockup'
import { cn } from '@/lib/utils/cn'

export function ProductsPageCatalog() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <Container>
        <ScrollReveal className="mb-12 text-center lg:mb-16">
          <ScrollRevealItem>
            <h2 className="font-display text-heading-lg mb-4 font-bold text-brand-black md:text-display-lg">
              {productsCatalogSection.title}
            </h2>
            <p className="text-body-lg mx-auto max-w-2xl text-gray-600">
              {productsCatalogSection.subtext}
            </p>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="mx-auto flex max-w-6xl flex-col gap-16 lg:gap-24">
          {products.map((product, index) => (
            <ScrollReveal key={product.id}>
              <ScrollRevealItem>
                <article
                  className={cn(
                    'grid items-center gap-10 lg:grid-cols-2 lg:gap-16',
                    index % 2 === 1 && 'lg:[&>*:first-child]:order-2',
                  )}
                >
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block transition-transform duration-300 hover:scale-[1.01]"
                    aria-label={`Visit ${product.name} at ${product.domain}`}
                  >
                    <DeviceMockup product={product} />
                  </a>

                  <div className="flex flex-col">
                    <p
                      className="font-display text-overline mb-3 font-semibold uppercase tracking-[0.2em]"
                      style={{ color: product.accent }}
                    >
                      {product.domain}
                    </p>
                    <h3 className="font-display text-heading-md mb-2 font-bold text-brand-black md:text-heading-lg">
                      {product.name}
                    </h3>
                    <p className="font-display mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-gray-500">
                      {product.tagline}
                    </p>
                    <p className="text-body-md mb-8 leading-relaxed text-gray-600">
                      {product.description}
                    </p>
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex w-fit items-center gap-2 rounded-full border-2 border-brand-sky-vivid/35 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-brand-navy transition-all duration-300 hover:border-brand-sky-vivid/60 hover:bg-blue-50 hover:gap-3"
                    >
                      Visit site
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 1 2-2h6M15 3h6v6M10 14 20 4" />
                      </svg>
                    </a>
                  </div>
                </article>
              </ScrollRevealItem>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
