export const servicePillars = [
  {
    id: 'digital-innovation',
    number: '01',
    eyebrow: 'INNOVATE',
    title: 'Digital Innovation',
    description:
      'Designing and deploying smart web and mobile applications that accelerate business growth and operational efficiency.',
    aboutDescription:
      'We design and ship web and mobile products, from customer portals to internal tools, built on modern stacks and designed for the way your teams actually work.',
    linkLabel: 'Discuss a build',
    accent: 'cyan' as const,
  },
  {
    id: 'audit-governance',
    number: '02',
    eyebrow: 'GOVERN',
    title: 'Audit & Governance Solutions',
    description:
      'Strengthening risk management, internal controls, and compliance through automation-driven audit and GRC tools.',
    aboutDescription:
      'Risk registers, internal controls, and compliance programs, turned into board-ready platforms instead of spreadsheets.',
    linkLabel: 'Discuss a build',
    accent: 'green' as const,
    progressStats: [
      { label: 'Internal Audit', percent: 92 },
      { label: 'Risk Management', percent: 79 },
      { label: 'Compliance', percent: 88 },
    ],
  },
  {
    id: 'automation-intelligence',
    number: '03',
    eyebrow: 'AUTOMATE',
    title: 'Business Automation & Intelligence',
    description:
      'Leveraging AI, data analytics, and process automation to optimize workflows and improve decision-making.',
    aboutDescription:
      "AI, data analytics, and process automation that take manual workflows off your team's plate, and put the insight on your dashboard.",
    linkLabel: 'Discuss a build',
    accent: 'amber' as const,
    tags: ['Workflows', 'Reporting', 'Data Pipelines', 'AI Assist'],
  },
] as const

export type ServicePillar = (typeof servicePillars)[number]

export const whyHighlights = [
  {
    id: 'governance-first',
    number: '01',
    title: 'Governance-first design',
    description:
      'Every solution is architected with risk management, internal controls, and compliance at its core, not bolted on as an afterthought.',
  },
  {
    id: 'end-to-end',
    number: '02',
    title: 'End-to-end delivery',
    description:
      'From strategy and design through development, deployment, and ongoing support, one partner across your entire digital journey.',
  },
  {
    id: 'innovation',
    number: '03',
    title: 'Innovation with purpose',
    description:
      'AI, automation, and data analytics applied where they create real operational impact, not hype for its own sake.',
  },
] as const
