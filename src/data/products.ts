export const productsSection = {
  title: 'Our Products',
  subtext:
    'Intelligent platforms engineered for competence, governance, finance, and digital identity.',
} as const

export const productsHero = {
  title: 'Our Products',
  titleAccent: 'Engineered to Scale',
  subtext: productsSection.subtext,
} as const

export const productsCatalogSection = {
  title: 'Explore Every Product',
  subtext: 'Live platforms you can visit today — each built for a distinct business need.',
} as const

export const PRODUCT_ROTATE_DURATION_MS = 8000

export const products = [
  {
    id: 'certifyr',
    name: 'Certifyr',
    domain: 'certifyr.online',
    tagline: 'Prove Your Competence',
    description:
      'Take expert-designed, timed assessments and earn verifiable Certificates of Competence — built for professionals and corporate workforce certification at scale.',
    url: 'https://certifyr.online',
    accent: '#00bfff',
    screenshots: {
      desktop: '/products/certifyr-desktop.png',
      mobile: '/products/certifyr-mobile.png',
    },
  },
  {
    id: 'certumgrc',
    name: 'CertumPro GRC',
    domain: 'certumgrc.com',
    tagline: 'Enterprise Risk & Audit Management',
    description:
      'Unifies risk management, internal audit, and compliance into one intelligent platform — replacing spreadsheets and disconnected tools with board-ready governance.',
    url: 'https://certumgrc.com',
    accent: '#0ea5e9',
    screenshots: {
      desktop: '/products/certumgrc-desktop.png',
      mobile: '/products/certumgrc-mobile.png',
    },
  },
  {
    id: 'getbizbooks',
    name: 'BizBooks',
    domain: 'getbizbooks.app',
    tagline: 'Business Finance for SMEs',
    description:
      'Invoicing, payments, transactions, reports, and staff management in one platform — helping growing businesses run finances professionally from day one.',
    url: 'https://getbizbooks.app',
    accent: '#38bdf8',
    screenshots: {
      desktop: '/products/getbizbooks-desktop.png',
      mobile: '/products/getbizbooks-mobile.png',
    },
  },
  {
    id: 'lynq',
    name: 'lynq',
    domain: 'lynq.virtualspro.com',
    tagline: 'Digital Business Cards',
    description:
      'Create a stunning digital profile in minutes with a permanent QR code — one scan saves your full contact card, no app required.',
    url: 'https://lynq.virtualspro.com',
    accent: '#0284c7',
    screenshots: {
      desktop: '/products/lynq-desktop.png',
      mobile: '/products/lynq-mobile.png',
    },
  },
] as const

export type Product = (typeof products)[number]
