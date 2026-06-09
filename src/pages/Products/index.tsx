import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { ProductsPageCatalog } from '@/components/sections/ProductsShowcase/ProductsPageCatalog'
import { ProductsPageShowcase } from '@/components/sections/ProductsShowcase/ProductsPageShowcase'

export function ProductsPage() {
  return (
    <>
      <PageMeta {...pageSeo.products} path="/products" />
      <ProductsPageShowcase />
      <ProductsPageCatalog />
    </>
  )
}
