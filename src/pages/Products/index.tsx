import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { products } from '@/data/products'
import { ProductsPageHero } from '@/components/sections/Products/ProductsPageHero'
import { ProductDetailSection } from '@/components/sections/Products/ProductDetailSection'
import { PlatformComparisonStrip } from '@/components/sections/Products/PlatformComparisonStrip'
import { CTABand } from '@/components/sections/CTABand/CTABand'

export function ProductsPage() {
  return (
    <>
      <PageMeta {...pageSeo.products} path="/products" />
      <ProductsPageHero />
      {products.map((product, index) => (
        <ProductDetailSection key={product.id} product={product} index={index} />
      ))}
      <PlatformComparisonStrip />
      <CTABand />
    </>
  )
}
