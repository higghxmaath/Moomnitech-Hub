export const productsHero = {
  badge: 'OUR PRODUCTS',
  title: 'One team, four platforms.',
  subtext:
    'Intelligent products engineered for governance, finance, competence, and digital identity, each built on the same standard of design and engineering.',
} as const

export const platformComparison = {
  eyebrow: 'HOW THEY FIT TOGETHER',
  title: 'Built to work alone. Designed to work together.',
  subtext:
    'Each platform solves a distinct problem, but they share identity, data, and governance standards when deployed together.',
} as const

export const products = [
  {
    id: 'certumgrc',
    name: 'CertumPro GRC',
    domain: 'certumgrc.com',
    category: 'Enterprise Risk & Audit Management',
    categoryColor: '#22c55e',
    tagline:
      'Unifies risk management, internal audit, and compliance into one intelligent, board-ready platform.',
    description:
      'Unifies risk management, internal audit, and compliance into one intelligent platform, replacing spreadsheets and disconnected tools with board-ready governance.',
    detailHeadline: "Everything your audit committee needs. Nothing it doesn't.",
    detailBody:
      'CertumPro GRC is the platform of record for risk, audit, and compliance, built for boards that need clarity, not complexity.',
    url: 'https://certumgrc.com',
    logo: '/products/certumgrc-logo.png',
    screenshots: {
      desktop: '/products/certumgrc-desktop.png',
      mobile: '/products/certumgrc-mobile.png',
    },
    features: [
      { name: 'Risk Register', desc: 'Live risk tracking with owners, deadlines, and board views.' },
      { name: 'Internal Audit Tracker', desc: 'Plan, execute, and report audits in one workflow.' },
      { name: 'Compliance Heatmap', desc: 'Visual control coverage across frameworks and business units.' },
      { name: 'Board Report Builder', desc: 'Auto-generated governance packs your board will actually read.' },
      { name: 'ISO Control Mapping', desc: 'Map controls to ISO 27001, 9001, and custom frameworks.' },
    ],
    connectsWith: ['BizBooks', 'Certifyr', 'Lynq'],
  },
  {
    id: 'getbizbooks',
    name: 'BizBooks',
    domain: 'getbizbooks.app',
    category: 'Business Finance for SMBs',
    categoryColor: '#00bfff',
    tagline:
      'Invoicing, payments, transactions, reports, and staff management, run your business finances like a pro from day one.',
    description:
      'Invoicing, payments, transactions, reports, and staff management in one platform, helping growing businesses run finances professionally from day one.',
    detailHeadline: 'The finance layer your growing business actually needs.',
    detailBody:
      'BizBooks gives finance teams real-time visibility without the complexity of enterprise ERP, built for SMEs that are scaling fast.',
    url: 'https://getbizbooks.app',
    logo: '/products/getbizbooks-logo.png',
    screenshots: {
      desktop: '/products/getbizbooks-desktop.png',
      mobile: '/products/getbizbooks-mobile.png',
    },
    features: [
      { name: 'Invoicing & Payments', desc: 'Send invoices, track payments, and reconcile in real time.' },
      { name: 'Expense Tracking', desc: 'Categorize and approve expenses with full audit trails.' },
      { name: 'Staff Payroll', desc: 'Manage payroll, deductions, and payslips in one place.' },
      { name: 'Financial Reports', desc: 'P&L, cash flow, and custom reports on demand.' },
      { name: 'Multi-currency Support', desc: 'Operate across currencies with automatic conversion.' },
    ],
    connectsWith: ['CertumPro GRC', 'Lynq'],
  },
  {
    id: 'certifyr',
    name: 'Certifyr',
    domain: 'certifyr.online',
    category: 'Skills, Credentials & Competence Tracking',
    categoryColor: '#f59e0b',
    tagline:
      'Issue, verify, and track certifications and competence records, built for organizations with audit obligations.',
    description:
      'Take expert-designed, timed assessments and earn verifiable Certificates of Competence, built for professionals and corporate workforce certification at scale.',
    detailHeadline: "Your team's competence, visible and verifiable.",
    detailBody:
      'Certifyr turns competence tracking from a spreadsheet exercise into an audit-ready system with expiry alerts and QR verification.',
    url: 'https://certifyr.online/',
    logo: '/products/certifyr-logo.png',
    screenshots: {
      desktop: '/products/certifyr-desktop.png',
      mobile: '/products/certifyr-mobile.png',
    },
    features: [
      { name: 'Certificate Issuance', desc: 'Issue verifiable certificates with unique IDs and QR codes.' },
      { name: 'Expiry Tracking & Alerts', desc: 'Automated reminders before certifications lapse.' },
      { name: 'Competence Frameworks', desc: 'Map skills to roles, standards, and training requirements.' },
      { name: 'Audit-ready Export', desc: 'Export competence records for internal and external audits.' },
      { name: 'QR Verification', desc: 'Instant verification of any certificate via QR scan.' },
    ],
    connectsWith: ['CertumPro GRC', 'Lynq'],
  },
  {
    id: 'lynq',
    name: 'Lynq',
    domain: 'lynq.app',
    category: 'Digital Identity & Access',
    categoryColor: '#ec4899',
    tagline:
      'A unified digital identity layer that connects people, permissions, and platforms across your organization.',
    description:
      'Create a stunning digital profile in minutes with a permanent QR code, one scan saves your full contact card, no app required.',
    detailHeadline: 'One identity. Every platform. Zero permission sprawl.',
    detailBody:
      'Lynq connects your people to the platforms they need, with role-based access, audit logs, and automated offboarding.',
    url: 'https://lynq.app',
    logo: '/products/lynq-logo.png',
    screenshots: {
      desktop: '/products/lynq-desktop.png',
      mobile: '/products/lynq-mobile.png',
    },
    features: [
      { name: 'Unified SSO', desc: 'Single sign-on across all connected platforms.' },
      { name: 'Role-based Access Control', desc: 'Granular permissions mapped to organizational roles.' },
      { name: 'Platform Integrations', desc: 'Connect CertumPro, BizBooks, Certifyr, and custom apps.' },
      { name: 'Access Audit Logs', desc: 'Full trail of who accessed what and when.' },
      { name: 'Offboarding Automation', desc: 'Revoke access across all platforms in one action.' },
    ],
    connectsWith: ['CertumPro GRC', 'BizBooks', 'Certifyr'],
  },
] as const

export type Product = (typeof products)[number]
