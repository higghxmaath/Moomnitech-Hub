import { useState } from 'react'
import type { Client } from '@/data/clients'
import { cn } from '@/lib/utils/cn'

type ClientLogoProps = {
  client: Client
  className?: string
}

export function ClientLogo({ client, className }: ClientLogoProps) {
  const [failed, setFailed] = useState(false)

  if (!client.logo || failed) {
    return (
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-brand-sky-vivid',
          className,
        )}
        style={{ background: `linear-gradient(135deg, #050a12 0%, ${client.monogramColor} 100%)` }}
        aria-label={client.name}
        role="img"
      >
        {client.initial}
      </div>
    )
  }

  return (
    <img
      src={client.logo}
      alt={client.name}
      className={cn('h-10 max-w-[140px] object-contain object-left', className)}
      onError={() => setFailed(true)}
    />
  )
}
