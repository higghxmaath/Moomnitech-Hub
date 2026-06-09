import type { ReactNode } from 'react'
import { SocialIcon } from '@/components/layout/SocialIcon'
import { cn } from '@/lib/utils/cn'

type WhatsAppButtonProps = {
  href: string
  children?: ReactNode
  className?: string
  size?: 'md' | 'lg'
}

export function WhatsAppButton({
  href,
  children = 'Chat on WhatsApp',
  className,
  size = 'md',
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'whatsapp-cta font-display inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/60 focus-visible:ring-offset-2',
        size === 'lg' ? 'px-8 py-3 text-sm' : 'px-6 py-2.5 text-xs sm:text-sm',
        className,
      )}
    >
      <SocialIcon icon="whatsapp" className="h-5 w-5 shrink-0" />
      <span>{children}</span>
    </a>
  )
}
