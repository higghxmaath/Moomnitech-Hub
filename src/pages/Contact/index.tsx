import { PageMeta } from '@/components/seo/PageMeta'
import { pageSeo } from '@/data/contact'
import { siteConfig } from '@/data/site'
import { ContactPageHero } from '@/components/sections/Contact/ContactPageHero'
import { ContactIntakeForm } from '@/components/sections/Contact/ContactIntakeForm'
import { ContactFaq } from '@/components/sections/Contact/ContactFaq'
import { CTABand } from '@/components/sections/CTABand/CTABand'

export function ContactPage() {
  return (
    <>
      <PageMeta {...pageSeo.contact} path="/contact" />
      <ContactPageHero />
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <ContactIntakeForm />
      </section>
      <ContactFaq />
      <CTABand
        headline="Still have questions?"
        subCopy="Chat with us on WhatsApp. We respond fast."
        primaryCTA={{ label: 'Chat on WhatsApp', href: siteConfig.whatsapp }}
        secondaryCTA={{ label: 'Start a project', href: siteConfig.ctaPath }}
      />
    </>
  )
}
