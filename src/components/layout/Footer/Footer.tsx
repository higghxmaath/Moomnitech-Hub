import { Link } from 'react-router-dom'
import { BrandMark } from '@/components/layout/BrandMark'
import { SocialIcon } from '@/components/layout/SocialIcon'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { Container } from '@/components/ui/Container'
import { navLinks, siteConfig, socialLinks } from '@/data/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-brand-surface-light/30 bg-brand-navy text-gray-300">
      <Container className="section-padding">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <BrandMark variant="dark" size="md" />
            <p className="text-overline font-semibold uppercase tracking-widest text-brand-sky-vivid">
              {siteConfig.footerTagline}
            </p>
            <p className="text-body-sm leading-relaxed text-gray-400">{siteConfig.purpose}</p>
          </div>

          <div>
            <h3 className="text-heading-sm mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-body-sm text-gray-400 transition-colors hover:text-brand-sky-vivid"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-heading-sm mb-4 font-semibold text-white">Contact</h3>
            <ul className="flex flex-col gap-3 text-body-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-gray-400 transition-colors hover:text-brand-sky-vivid"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-gray-400 transition-colors hover:text-brand-sky-vivid"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="text-gray-400">{siteConfig.location}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-heading-sm mb-4 font-semibold text-white">Connect</h3>
            <WhatsAppButton href={siteConfig.whatsapp} className="mb-4" />
            <div className="flex gap-3">
              {socialLinks
                .filter((link) => link.icon !== 'whatsapp')
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-surface text-gray-400 transition-all hover:scale-110 hover:bg-brand-surface-light hover:text-brand-sky-vivid"
                  >
                    <SocialIcon icon={link.icon} />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-brand-surface-light/20">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-body-sm text-gray-500">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-body-sm text-gray-500">{siteConfig.coreValues.join(' · ')}</p>
        </Container>
      </div>
    </footer>
  )
}
