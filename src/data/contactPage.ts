export const contactPageHero = {
  eyebrow: 'READY TO BEGIN?',
  titleLine1: 'Start a',
  titleLine2: 'project.',
  body: "Tell us your challenge, we'll respond within one business day with a scoping call or a direct proposal.",
  responseNote: 'Typical response time: within 1 business day.',
} as const

export const contactMethods = [
  {
    id: 'email',
    label: 'Email us',
    value: 'projects@moomnitech.com',
    href: 'mailto:projects@moomnitech.com',
    icon: 'email' as const,
  },
  {
    id: 'whatsapp',
    label: 'Chat on WhatsApp',
    value: 'Open WhatsApp →',
    href: 'https://wa.me/2349013353029',
    icon: 'whatsapp' as const,
  },
  {
    id: 'location',
    label: 'Based in',
    value: 'Lagos, Nigeria',
    href: undefined,
    icon: 'location' as const,
  },
] as const

export const contactSteps = [
  {
    number: '1',
    title: 'You submit',
    description: "Tell us about the project, your timeline, and what you've tried already.",
  },
  {
    number: '2',
    title: 'We scope',
    description:
      'We review your submission and respond with a scoping call or direct proposal, usually within 24 hours.',
  },
  {
    number: '3',
    title: 'We build',
    description:
      "From kickoff to delivery, you'll have one point of contact and a clear project plan.",
  },
] as const

export const contactNeedOptions = [
  'Digital Product',
  'Audit & Governance',
  'ISO Advisory',
  'Automation',
  'BizBooks',
  'Other',
] as const

export const contactFaqs = [
  {
    question: 'How quickly can you start?',
    answer:
      'Most projects kick off within two weeks of scope sign-off. Urgent engagements can start sooner, mention your timeline in the brief.',
  },
  {
    question: 'Do you work with organizations outside Nigeria?',
    answer:
      'Yes. We work with organizations across Africa and have delivered remote engagements for clients in the UK and UAE.',
  },
  {
    question: 'Can we start with just one product or service?',
    answer:
      'Absolutely. Many clients start with a single engagement, an ISO gap assessment or BizBooks rollout, and expand from there.',
  },
  {
    question: "What's your pricing model?",
    answer:
      "Engagements are scoped and priced per project. Products are subscription-based. We'll outline costs clearly in the proposal after the scoping call.",
  },
  {
    question: 'Do you offer ongoing support after delivery?',
    answer:
      'Yes. We offer retainer-based support for all products and post-engagement maintenance for custom builds. Ask us about this in your brief.',
  },
] as const
