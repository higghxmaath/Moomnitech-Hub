export const lightSection = {
  bg: 'bg-brand-page',
  bgMuted: 'bg-brand-page-muted',
  text: 'text-brand-ink',
  muted: 'text-brand-ink-muted',
  heading: 'text-brand-ink font-semibold tracking-tight',
  border: 'border-gray-200',
  card: 'bg-brand-card border-gray-200',
  cardHover: 'hover:border-gray-300',
  sandCard: 'bg-brand-sand border-gray-200',
  peachCard: 'bg-brand-peach border-gray-200',
  whiteCard: 'bg-white border-gray-200',
} as const

export const darkSection = {
  bg: 'bg-brand-navy-dark',
  bgMuted: 'bg-brand-surface',
  text: 'text-brand-cream',
  muted: 'text-brand-cream/60',
  heading: 'text-white font-semibold tracking-tight',
  border: 'border-brand-border',
  card: 'bg-brand-surface border-brand-border',
  cardHover: 'hover:border-brand-muted',
} as const

/** Default accent — muted teal, not vivid sky */
export const accent = {
  text: 'text-brand-teal',
  border: 'border-brand-teal/40',
  borderMuted: 'border-gray-200',
  bgDim: 'bg-brand-teal-dim',
  pill: 'border-gray-200 bg-brand-page-muted text-brand-ink-muted',
  link: 'text-brand-teal hover:text-brand-ink',
  orange: 'text-brand-coral',
} as const

export const pillarAccent = {
  sky: {
    text: 'text-brand-sky',
    iconBg: 'bg-brand-accent-dim',
    link: 'text-brand-sky hover:text-brand-sky-dark',
    progress: 'bg-brand-sky',
  },
  mint: {
    text: 'text-brand-mint-light',
    iconBg: 'bg-brand-mint-dim',
    link: 'text-brand-mint-light hover:text-brand-mint',
    progress: 'bg-brand-mint',
  },
  amber: {
    text: 'text-brand-amber-warm',
    iconBg: 'bg-brand-amber-dim',
    link: 'text-brand-amber-warm hover:text-brand-orange',
    progress: 'bg-brand-amber-warm',
  },
} as const

export const solutionAccent = {
  'it-audit': {
    text: 'text-brand-sky',
    dot: 'bg-brand-sky',
    pill: 'border-brand-accent-dim bg-brand-accent-dim text-brand-sky-dark',
    iconBg: 'bg-brand-accent-dim',
  },
  'iso-advisory': {
    text: 'text-brand-mint',
    dot: 'bg-brand-mint',
    pill: 'border-brand-mint-dim bg-brand-mint-dim text-brand-mint',
    iconBg: 'bg-brand-mint-dim',
  },
  automation: {
    text: 'text-brand-amber-warm',
    dot: 'bg-brand-amber-warm',
    pill: 'border-brand-amber-dim bg-brand-amber-dim text-brand-amber-warm',
    iconBg: 'bg-brand-amber-dim',
  },
} as const

export const headingLg = 'font-sans text-4xl font-semibold tracking-tight lg:text-5xl'
export const headingXl = 'font-sans text-5xl font-semibold tracking-tight lg:text-7xl'
