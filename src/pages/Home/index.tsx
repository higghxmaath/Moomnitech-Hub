import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { HeroSection } from '@/components/sections/Hero'
import { ValuePillarsSection } from '@/components/sections/ValuePillars'
import { ProductsShowcaseSection } from '@/components/sections/ProductsShowcase'
import { SolutionsSection } from '@/components/sections/Solutions'
import { WhyMoOmnitechSection } from '@/components/sections/WhyMoOmnitech'
import { ClientsSection } from '@/components/sections/Clients'
import { CtaSection } from '@/components/sections/Cta'

export function HomePage() {
  return (
    <>
      <PageMeta {...pageSeo.home} path="/" />
      <HeroSection />
      <ValuePillarsSection />
      <ProductsShowcaseSection />
      <SolutionsSection />
      <WhyMoOmnitechSection />
      <ClientsSection />
      <CtaSection />
    </>
  )
}
