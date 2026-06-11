import { Link } from 'react-router-dom'
import { BrandMark } from '@/components/layout/BrandMark/BrandMark'
import { SocialIcon } from '@/components/layout/SocialIcon'
import { footerQuickLinks, footerSocialLinks, siteConfig } from '@/data/site'

const columnHeading = 'text-sm font-semibold text-white'
const linkClass = 'text-sm text-gray-400 transition-colors hover:text-white'
const contactRow = 'flex items-center gap-2.5 text-sm text-gray-400 transition-colors hover:text-white'

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0b0e14] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <BrandMark variant="footer" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-400">
              {siteConfig.footerDescription}
            </p>
          </div>

          <div>
            <h2 className={columnHeading}>Quick Links</h2>
            <nav className="mt-4 flex flex-col gap-3" aria-label="Footer navigation">
              {footerQuickLinks.map((link) => (
                <Link key={link.path} to={link.path} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className={columnHeading}>Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={contactRow}>
                  <EmailIcon />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className={contactRow}>
                  <PhoneIcon />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <span className={`${contactRow} hover:text-gray-400`}>
                  <LocationIcon />
                  {siteConfig.location}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={columnHeading}>Connect</h2>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#064e3b] px-5 py-2.5 text-sm font-medium text-[#10b981] transition-colors hover:bg-[#065f46]"
            >
              Chat on WhatsApp
            </a>
            <div className="mt-5 flex items-center gap-3">
              {footerSocialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-gray-400 transition-colors hover:border-white/40 hover:text-white"
                >
                  <SocialIcon icon={link.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {currentYear} Mo-Omnitech Hub. All rights reserved.
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-gray-500">
            {siteConfig.coreValues.join(' · ')}
          </p>
        </div>
      </div>
    </footer>
  )
}
