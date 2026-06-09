export const siteConfig = {
  name: 'Mo-Omnitech Hub',
  // Talent recruitment removed — tagline reflects active service lines only
  tagline: 'Design | Develop | Automate',
  footerTagline: 'Design, Development, Automation',
  purpose:
    'Empowering organizations to achieve more through innovative and value-driven technology solutions.',
  location: 'Lagos, Nigeria',
  email: 'projects@moomnitech.com',
  phone: '+2349013353029',
  phoneDisplay: '+234-9013353029',
  whatsapp: 'https://wa.me/2349013353029',
  website: 'https://www.moomnitech.com',
  ctaLabel: 'Start a Project',
  ctaPath: '/contact',
  coreValues: ['Integrity', 'Innovation', 'Excellence', 'Collaboration'],
} as const

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
] as const

export const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/moomnitech',
    icon: 'linkedin' as const,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/moomnitech',
    icon: 'facebook' as const,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/moomnitech',
    icon: 'instagram' as const,
  },
  {
    label: 'WhatsApp',
    href: siteConfig.whatsapp,
    icon: 'whatsapp' as const,
  },
] as const
