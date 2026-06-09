import { siteConfig } from '@/data/site'

export const whyMoOmnitech = {
  overline: 'Why Choose Us',
  title: 'Why Mo-Omnitech Hub',
  description:
    'We combine deep audit-tech expertise with modern software engineering — delivering solutions that strengthen governance, accelerate digital transformation, and drive measurable business outcomes.',
  highlights: [
    {
      id: 'governance-first',
      title: 'Governance-First Design',
      description:
        'Every solution is architected with risk management, internal controls, and compliance at its core — not bolted on as an afterthought.',
    },
    {
      id: 'end-to-end',
      title: 'End-to-End Delivery',
      description:
        'From strategy and design through development, deployment, and ongoing support — one partner across your entire digital journey.',
    },
    {
      id: 'innovation',
      title: 'Innovation with Purpose',
      description:
        'AI, automation, and data analytics applied where they create real operational impact — not hype for its own sake.',
    },
    {
      id: 'trusted',
      title: 'Trusted Across Sectors',
      description:
        'Organizations across agriculture, governance, education, and enterprise rely on us to power their most critical systems.',
    },
  ],
  values: siteConfig.coreValues,
} as const
