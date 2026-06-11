export const siteConfig = {
  name: 'Mo-Omnitech Hub',
  footerDescription:
    'Design, development & automation for organizations that build governance, finance, and digital identity systems they can stand behind.',
  location: 'Lagos, Nigeria',
  email: 'projects@moomnitech.com',
  phone: '+2349013353029',
  phoneDisplay: '+234 901 335 3029',
  whatsapp: 'https://wa.me/2349013353029',
  website: 'https://www.moomnitech.com',
  ctaLabel: 'Start a project',
  ctaPath: '/contact',
  coreValues: ['Integrity', 'Innovation', 'Excellence', 'Collaboration'],
} as const

export const footerQuickLinks = [
  { label: 'Home', path: '/' },
  { label: 'What We Do', path: '/#what-we-do' },
  { label: 'Products', path: '/products' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Why Us', path: '/#why-us' },
] as const

export const navLinks = [
  { label: 'What We Do', path: '/#what-we-do' },
  { label: 'Products', path: '/products' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Why Us', path: '/#why-us' },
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

export const footerSocialLinks = socialLinks.filter((link) => link.icon !== 'whatsapp')
