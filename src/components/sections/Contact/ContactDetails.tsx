import { SocialIcon } from '@/components/layout/SocialIcon'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { contactDetails } from '@/data/contact'
import { siteConfig, socialLinks } from '@/data/site'

export function ContactDetails() {
  return (
    <aside className="contact-details-card flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-8 lg:p-10">
      <h2 className="font-display text-heading-sm mb-2 font-bold text-brand-black">
        {contactDetails.title}
      </h2>
      <p className="text-body-md mb-8 text-gray-600">{contactDetails.subtext}</p>

      <ul className="mb-8 flex flex-col gap-4 text-body-md">
        <li>
          <span className="font-display mb-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gray-500">
            Email
          </span>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-brand-sky transition-colors hover:text-brand-sky-dark"
          >
            {siteConfig.email}
          </a>
        </li>
        <li>
          <span className="font-display mb-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gray-500">
            Phone
          </span>
          <a
            href={`tel:${siteConfig.phone}`}
            className="text-brand-black transition-colors hover:text-brand-sky"
          >
            {siteConfig.phoneDisplay}
          </a>
        </li>
        <li>
          <span className="font-display mb-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gray-500">
            Location
          </span>
          <span className="text-gray-600">{siteConfig.location}</span>
        </li>
      </ul>

      <WhatsAppButton href={siteConfig.whatsapp} size="lg" className="mb-8 w-full">
        Chat on WhatsApp
      </WhatsAppButton>

      <div className="mt-auto border-t border-gray-200 pt-6">
        <p className="font-display mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gray-500">
          Follow Us
        </p>
        <div className="flex gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:border-brand-sky/40 hover:text-brand-sky"
              aria-label={link.label}
            >
              <SocialIcon icon={link.icon} />
            </a>
          ))}
        </div>
      </div>
    </aside>
  )
}
