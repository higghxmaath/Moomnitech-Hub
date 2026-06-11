export const solutionsHero = {
  badge: 'OUR SOLUTIONS',
  title: 'Strategic services that embed standards.',
  subtext:
    'Where products are not the right fit, our advisory team steps in, strengthening governance and automating critical workflows directly inside your organization.',
  primaryCta: 'Start a project',
  secondaryCta: 'Explore services',
} as const

export const solutionsMethodology = {
  eyebrow: 'OUR METHODOLOGY',
  title: 'Standards-led. Engineer-delivered.',
  items: [
    {
      number: '01',
      title: 'Assess first, build second',
      body: 'We run a gap assessment before writing a single line of code or policy. No surprises mid-engagement.',
    },
    {
      number: '02',
      title: 'Findings with owners',
      body: "Every deliverable names the person responsible for each action. Boards and auditors don't get vague recommendations.",
    },
    {
      number: '03',
      title: 'Board-ready output',
      body: 'Dashboards, reports, and registers your board actually opens, not PDFs that collect dust.',
    },
  ],
} as const

export const homeSolutions = [
  {
    id: 'it-audit',
    eyebrow: 'IT AUDIT',
    title: 'IT general controls, mapped and tested',
    description:
      'Independent IT audits across access management, change control, and infrastructure, delivered with findings your engineering team can actually action.',
    tags: [
      'Access & identity reviews',
      'Change management testing',
      'Infrastructure & cloud controls',
    ],
    reverse: false,
  },
  {
    id: 'iso-advisory',
    eyebrow: 'ISO ADVISORY',
    title: 'Organizational ISO audit & advisory',
    description:
      'Internal audits, gap assessments, and implementation support across ISO 9001, 27001, 22301, 42001, 14001, and 45001, from first gap assessment to certification.',
    tags: ['ISO 9001, 27001, 22301', 'ISO 42001, 14001, 45001', 'Gap assessments & internal audits'],
    reverse: true,
  },
  {
    id: 'automation',
    eyebrow: 'AUTOMATION',
    title: 'Workflows that run themselves',
    description:
      'We map your manual processes, approvals, reporting, vendor reviews, and rebuild them as automated workflows with full audit trails.',
    tags: ['Process mapping & redesign', 'Workflow automation', 'Reporting & dashboards'],
    reverse: false,
  },
] as const

export const solutionDetails = [
  {
    id: 'it-audit',
    eyebrow: 'IT AUDIT',
    title: 'IT general controls, mapped and tested',
    body: 'Independent IT audits across access management, change control, and infrastructure, delivered with findings your engineering team can actually action.',
    capabilities: [
      'Access & identity reviews',
      'Change management testing',
      'Infrastructure & cloud controls',
    ],
    engagement: {
      label: 'TYPICAL ENGAGEMENT',
      rows: [
        '4–6 weeks',
        'Deliverable: audit report + remediation roadmap',
        'Standards: ISO 27001, SOC 2, NDPR',
      ],
    },
    bg: 'bg-brand-bg' as const,
    reverse: false,
  },
  {
    id: 'iso-advisory',
    eyebrow: 'ISO ADVISORY',
    title: 'Organizational ISO audit & advisory',
    body: 'Internal audits, gap assessments, and implementation support across ISO 9001, 27001, 22301, 42001, 14001, and 45001, from first gap assessment to certification.',
    tagGroups: [
      'ISO 9001, 27001, 22301',
      'ISO 42001, 14001, 45001',
      'Gap assessments & internal audits',
    ],
    engagement: {
      label: 'STANDARDS COVERED',
      rows: ['ISO 9001 / ISO 27001 / ISO 22301 / ISO 42001 / ISO 14001 / ISO 45001'],
    },
    bg: 'bg-brand-surface' as const,
    reverse: true,
  },
  {
    id: 'automation',
    eyebrow: 'AUTOMATION',
    title: 'Workflows that run themselves',
    body: 'We map your manual processes, approvals, reporting, vendor reviews, and rebuild them as automated workflows with full audit trails.',
    capabilities: [
      'Process mapping & redesign',
      'Workflow automation',
      'Reporting & dashboards',
    ],
    engagement: {
      label: 'WHAT WE AUTOMATE',
      rows: [
        'Approval flows / Vendor onboarding / Compliance reporting / Board pack generation',
      ],
    },
    bg: 'bg-brand-bg' as const,
    reverse: false,
  },
] as const

export type SolutionDetail = (typeof solutionDetails)[number]
