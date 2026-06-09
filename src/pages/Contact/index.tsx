import { ContactPageHero } from '@/components/sections/Contact/ContactPageHero'
import { ContactSection } from '@/components/sections/Contact/ContactSection'
import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'

export function ContactPage() {
  return (
    <>
      <PageMeta {...pageSeo.contact} path="/contact" />
      <ContactPageHero />
      <ContactSection />
    </>
  )
}
