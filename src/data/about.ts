import { siteConfig } from '@/data/site'

/**
 * About page content from Mo-Omnitech Hub brochure (About us, pages 4–6; Contact, page 13).
 * Talent recruitment lines omitted per site convention.
 */
export const aboutHero = {
  overline: 'About Us',
  title: 'Empowering Organizations',
  titleAccent: 'to Succeed',
  subtext:
    'A digital innovation and audit-tech solutions company transforming how organizations operate, manage risk, and leverage technology.',
} as const

export const aboutStory = {
  title: 'Our Story',
  paragraphs: [
    'Mo-Omnitech Hub is a digital innovation and audit-tech solutions company transforming how organizations operate, manage risk, and leverage technology.',
    'We build intelligent systems, automation tools, and mobile and web applications that improve efficiency, governance, and performance.',
    'Through innovative technology, we help organizations streamline operations, strengthen controls, and thrive in a rapidly evolving digital landscape.',
  ],
  image: '/about/story.jpg',
  imageAlt: 'Black professionals collaborating at a team meeting on technology and business solutions',
} as const

export const aboutMission = {
  title: 'Our Mission',
  text: siteConfig.purpose,
} as const

export const aboutVision = {
  title: 'Our Vision',
  text: 'A future where organizations streamline operations, strengthen controls, and thrive in a rapidly evolving digital landscape through intelligent technology.',
} as const

export const aboutCoreValuesSection = {
  overline: 'What We Stand For',
  title: 'Our Core Values',
  subtext:
    'The principles that guide every engagement — from technology delivery to governance advisory.',
} as const

export const aboutCoreValues = [
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'We uphold the highest ethical standards in all our engagements. Whether delivering technology solutions or audit services, we operate with honesty, transparency, and accountability.',
    accent: '#00bfff',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description:
      'We embrace creativity and emerging technologies to design intelligent, future-ready solutions. We continuously evolve to help organizations stay competitive in a dynamic digital landscape.',
    accent: '#0ea5e9',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      'We are committed to delivering high-quality outcomes with precision and professionalism. From system development to governance advisory, we pursue measurable impact and continuous improvement.',
    accent: '#38bdf8',
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    description:
      'We believe sustainable success is built through strong partnerships. By working closely with our clients, we create solutions that drive long-term value.',
    accent: '#0284c7',
  },
] as const
