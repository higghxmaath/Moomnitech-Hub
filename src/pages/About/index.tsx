import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { AboutPageHero } from '@/components/sections/About/AboutPageHero'
import { AboutOriginStory } from '@/components/sections/About/AboutOriginStory'
import { AboutDisciplines } from '@/components/sections/About/AboutDisciplines'
import { AboutTeamPhilosophy } from '@/components/sections/About/AboutTeamPhilosophy'
import { TrustedBy } from '@/components/sections/TrustedBy/TrustedBy'
import { Testimonials } from '@/components/sections/Testimonials/Testimonials'
import { CTABand } from '@/components/sections/CTABand/CTABand'

export function AboutPage() {
  return (
    <>
      <PageMeta {...pageSeo.about} path="/about" />
      <AboutPageHero />
      <AboutOriginStory />
      <AboutDisciplines />
      <AboutTeamPhilosophy />
      <TrustedBy />
      <Testimonials />
      <CTABand />
    </>
  )
}
