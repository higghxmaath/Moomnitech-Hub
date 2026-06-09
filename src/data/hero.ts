import { siteConfig } from '@/data/site'

export const heroContent = {
  headline: {
    line1: 'Empowering Organizations',
    line2: 'to Succeed',
  },
  subheadline: siteConfig.purpose,
  supporting:
    'Digital innovation, audit-tech, and intelligent automation — engineered for organizations that demand governance, efficiency, and measurable growth.',
} as const

export const heroCtas = [
  { label: 'Explore Solutions', path: '/solutions' },
  { label: 'Explore Products', path: '/products' },
] as const

export const HERO_SLIDE_DURATION_MS = 6000
