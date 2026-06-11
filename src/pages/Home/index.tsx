import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { Hero } from '@/components/sections/Hero/Hero'
import { WhatWeDo } from '@/components/sections/WhatWeDo/WhatWeDo'
import { AuditGovernance } from '@/components/sections/AuditGovernance/AuditGovernance'
import { Products } from '@/components/sections/Products/Products'
import { Solutions } from '@/components/sections/Solutions/Solutions'
import { WhyMoOmnitech } from '@/components/sections/WhyMoOmnitech/WhyMoOmnitech'
import { Testimonials } from '@/components/sections/Testimonials/Testimonials'
import { TrustedBy } from '@/components/sections/TrustedBy/TrustedBy'
import { CTABand } from '@/components/sections/CTABand/CTABand'

export function HomePage() {
  return (
    <>
      <PageMeta {...pageSeo.home} path="/" />
      <Hero />
      <WhatWeDo />
      <AuditGovernance />
      <Products />
      <Solutions />
      <WhyMoOmnitech />
      <Testimonials />
      <TrustedBy />
      <CTABand />
    </>
  )
}
