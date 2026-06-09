import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { AboutCoreValuesSection } from '@/components/sections/About/AboutCoreValuesSection'
import { AboutMissionVisionSection } from '@/components/sections/About/AboutMissionVisionSection'
import { AboutPageHero } from '@/components/sections/About/AboutPageHero'
import { AboutStorySection } from '@/components/sections/About/AboutStorySection'

export function AboutPage() {
  return (
    <>
      <PageMeta {...pageSeo.about} path="/about" />
      <AboutPageHero />
      <AboutStorySection />
      <AboutMissionVisionSection />
      <AboutCoreValuesSection />
    </>
  )
}
