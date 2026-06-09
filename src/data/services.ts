/**
 * Active service pillars for Mo-Omnitech Hub.
 * NOTE: Strategic Talent Recruitment is deprecated — do not add to new content.
 */
export const servicePillars = [
  {
    id: 'digital-innovation',
    title: 'Digital Innovation',
    shortLabel: 'Innovate',
    description:
      'Designing and deploying smart web and mobile applications that accelerate business growth and operational efficiency.',
    headline: 'Build What Moves You Forward',
    hook: 'Smart apps. Real velocity.',
    outcomes: ['Web & Mobile', 'Growth', 'Efficiency'],
    accent: '#00bfff',
  },
  {
    id: 'audit-governance',
    title: 'Audit & Governance Solutions',
    shortLabel: 'Govern',
    description:
      'Strengthening risk management, internal controls, and compliance through automation-driven audit and GRC tools.',
    headline: 'Control Without Chaos',
    hook: 'Audit-tech that scales trust.',
    outcomes: ['Risk', 'Compliance', 'GRC Tools'],
    accent: '#0ea5e9',
  },
  {
    id: 'automation-intelligence',
    title: 'Business Automation & Intelligence',
    shortLabel: 'Automate',
    description:
      'Leveraging AI, data analytics, and process automation to optimize workflows and improve decision-making.',
    headline: 'Work Smarter. Decide Faster.',
    hook: 'AI where it actually counts.',
    outcomes: ['Automation', 'Analytics', 'Workflows'],
    accent: '#38bdf8',
  },
] as const

export type ServicePillar = (typeof servicePillars)[number]

export const PILLAR_ROTATE_DURATION_MS = 8000

export const valuePillarsSection = {
  overline: 'Our Value Pillar',
  title: 'Three Forces. One Standard.',
  subtext:
    'Design. Govern. Automate — engineered for organizations that refuse to stand still.',
} as const
