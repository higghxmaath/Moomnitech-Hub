import { motion } from 'framer-motion'
import { solutionDetails } from '@/data/solutions'

type HubNode = {
  id: string
  label: string
  x: number
  y: number
  bg: string
  icon: 'audit' | 'iso' | 'automation' | 'governance' | 'compliance' | 'reporting'
  clickable?: boolean
  floatDelay?: number
}

const nodes: HubNode[] = [
  { id: 'it-audit', label: 'IT Audit', x: 14, y: 22, bg: '#e8f6fc', icon: 'audit', clickable: true, floatDelay: 0 },
  { id: 'insights', label: 'Insights', x: 8, y: 50, bg: '#fef3e2', icon: 'governance', clickable: false, floatDelay: 0.4 },
  { id: 'iso-advisory', label: 'ISO', x: 18, y: 76, bg: '#e8f8f1', icon: 'iso', clickable: true, floatDelay: 0.8 },
  { id: 'automation', label: 'Automation', x: 86, y: 24, bg: '#fef3e2', icon: 'automation', clickable: true, floatDelay: 0.2 },
  { id: 'compliance', label: 'Compliance', x: 92, y: 52, bg: '#e8f8f1', icon: 'compliance', clickable: false, floatDelay: 0.6 },
  { id: 'reporting', label: 'Reporting', x: 82, y: 78, bg: '#e8f6fc', icon: 'reporting', clickable: false, floatDelay: 1 },
]

const iconColor: Record<HubNode['icon'], string> = {
  audit: '#0ea5e9',
  iso: '#10b981',
  automation: '#f59e0b',
  governance: '#f59e0b',
  compliance: '#10b981',
  reporting: '#0ea5e9',
}

function HubIcon({ type }: { type: HubNode['icon'] }) {
  const color = iconColor[type]
  const className = 'h-6 w-6'

  switch (type) {
    case 'audit':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    case 'iso':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <path d="M9 12l2 2 4-4" />
          <rect x="3" y="4" width="18" height="16" rx="2" />
        </svg>
      )
    case 'automation':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
        </svg>
      )
    case 'governance':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <path d="M9 18h6M10 22h4M12 2a7 7 0 017 7c0 2.5-1.5 4.5-3 6H8c-1.5-1.5-3-3.5-3-6a7 7 0 017-7z" />
        </svg>
      )
    case 'compliance':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      )
    case 'reporting':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden>
          <path d="M3 3v18h18" />
          <path d="M7 16l4-4 3 3 5-6" />
        </svg>
      )
  }
}

function scrollToSolution(id: string) {
  if (solutionDetails.some((s) => s.id === id)) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}

export function SolutionHeroHub() {
  return (
    <div className="solution-hero-hub relative mx-auto w-full min-h-[280px] max-w-md sm:min-h-[320px]">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-teal/10 blur-2xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      <motion.div
        className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-lg sm:h-24 sm:w-24"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -4, 0] }}
        transition={{
          scale: { type: 'spring', stiffness: 260, damping: 18, delay: 0.1 },
          opacity: { duration: 0.4, delay: 0.1 },
          y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
        }}
      >
        <motion.div
          className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-teal-dim sm:h-16 sm:w-16"
          animate={{ rotate: [0, 2, 0, -2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img src="/brand/moomnitech-mark.png" alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
        </motion.div>
      </motion.div>

      {nodes.map((node, i) => {
        const Tag = node.clickable ? 'button' : 'div'
        const floatDuration = 2.8 + (node.floatDelay ?? 0)

        return (
          <motion.div
            key={node.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            initial={{ scale: 0.5, opacity: 0, y: 12 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: [0, -7, 0],
            }}
            transition={{
              scale: { type: 'spring', stiffness: 280, damping: 20, delay: 0.35 + i * 0.08 },
              opacity: { duration: 0.35, delay: 0.35 + i * 0.08 },
              y: {
                duration: floatDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8 + (node.floatDelay ?? 0),
              },
            }}
          >
            <Tag
              type={node.clickable ? 'button' : undefined}
              onClick={node.clickable ? () => scrollToSolution(node.id) : undefined}
              className={`flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-2xl border border-gray-200 bg-white shadow-md sm:h-16 sm:w-16 ${
                node.clickable
                  ? 'cursor-pointer transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal'
                  : ''
              }`}
              style={{ backgroundColor: node.bg }}
              aria-label={node.clickable ? `Go to ${node.label}` : node.label}
            >
              <HubIcon type={node.icon} />
              <span className="text-[9px] font-semibold text-brand-ink-muted sm:text-[10px]">{node.label}</span>
            </Tag>
          </motion.div>
        )
      })}
    </div>
  )
}
