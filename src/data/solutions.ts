/**
 * Brochure services for Mo-Omnitech Hub (Our Services, page 11).
 * Excluded: Talent Sourcing, Professional Training & Capacity Building.
 */
export const solutionsSection = {
  title: 'Our Solutions',
  subtext:
    'Strategic services that strengthen governance, embed standards, and automate critical workflows.',
} as const

export const SOLUTION_ROTATE_DURATION_MS = 8000

export const solutions = [
  {
    id: 'it-audit',
    title: 'IT Audit Engagement',
    shortLabel: 'IT Audit',
    description:
      'Independent IT audit services covering IT General Controls (ITGC), application controls, cybersecurity assessments, and regulatory compliance reviews to strengthen technology governance and risk management.',
    image: '/solutions/it-audit.jpg',
    accent: '#00bfff',
  },
  {
    id: 'iso-advisory',
    title: 'Organizational ISO Audit & Advisory',
    shortLabel: 'ISO Advisory',
    description:
      'Internal audits, gap assessments, and implementation support across ISO standards including ISO 9001, ISO 27001, ISO 22301, ISO 42001, ISO 14001, and ISO 45001.',
    image: '/solutions/iso-advisory.jpg',
    accent: '#0ea5e9',
  },
  {
    id: 'process-automation',
    title: 'Business Process Automation',
    shortLabel: 'Automation',
    description:
      'Design and implementation of automation solutions that streamline critical organizational workflows, including:',
    bullets: [
      'Staff Exit Automation',
      'Approval Workflow Automation',
      'Financial and Operational Process Automation',
    ],
    image: '/solutions/process-automation.jpg',
    accent: '#38bdf8',
  },
] as const

export type Solution = (typeof solutions)[number]

export const solutionsHero = {
  overline: 'Strategic Services',
  title: 'Our Solutions',
  titleAccent: 'Built for Governance',
  subtext: solutionsSection.subtext,
} as const

export const solutionOutcomesSection = {
  overline: 'Outcomes',
  title: 'Benefits That Drive Real Impact',
  subtext:
    'Every engagement is designed to leave your organization stronger, more compliant, and better equipped to scale.',
} as const

export const solutionOutcomes = [
  {
    id: 'governance',
    title: 'Stronger IT governance',
    description: 'Clearer risk visibility and technology controls that leadership can trust.',
  },
  {
    id: 'audit-ready',
    title: 'Audit-ready controls',
    description: 'ISO alignment and evidence trails that stand up to internal and external scrutiny.',
  },
  {
    id: 'automation',
    title: 'Streamlined workflows',
    description: 'Fewer manual handoffs through intelligent process automation.',
  },
  {
    id: 'compliance',
    title: 'Compliance confidence',
    description: 'Stakeholder assurance through structured governance and repeatable standards.',
  },
] as const

export const solutionProcessSection = {
  overline: 'How We Work',
  title: 'Our Engagement Process',
  subtext: 'A structured path from first conversation to lasting results.',
} as const

export const solutionProcess = [
  {
    id: 'discover',
    step: '01',
    title: 'Discover',
    description: 'Scope the challenge, align stakeholders, and define clear objectives.',
  },
  {
    id: 'assess',
    step: '02',
    title: 'Assess',
    description: 'Gap analysis, controls review, and a prioritized roadmap.',
  },
  {
    id: 'deliver',
    step: '03',
    title: 'Deliver',
    description: 'Implementation, audits, or automation build — executed with precision.',
  },
  {
    id: 'support',
    step: '04',
    title: 'Support',
    description: 'Handover, training, and continuous improvement beyond go-live.',
  },
] as const

export const solutionsPageCta = {
  overline: 'Ready to Talk?',
  title: 'Book a Consultation',
  titleAccent: 'With Our Team',
  subtext:
    'Share your governance, audit, or automation goals — we will map the right solution and next steps.',
  primaryLabel: 'Book a Consultation',
  primaryPath: '/contact',
  secondaryLabel: 'Chat on WhatsApp',
} as const
