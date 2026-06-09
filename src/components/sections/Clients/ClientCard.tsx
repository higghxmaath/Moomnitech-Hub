import { useState, type CSSProperties } from 'react'
import type { Client } from '@/data/clients'
import { cn } from '@/lib/utils/cn'

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

type ClientCardProps = Client

function ClientLetterBadge({ letter }: { letter: string }) {
  return (
    <span className="client-card__letter-badge font-display" aria-hidden>
      {letter}
    </span>
  )
}

export function ClientCard({
  id,
  name,
  domain,
  href,
  logo,
  accent,
  logoStyle,
  logoMaxHeight,
  ...rest
}: ClientCardProps) {
  const brandLetter = 'brandLetter' in rest ? rest.brandLetter : undefined
  const [logoFailed, setLogoFailed] = useState(false)
  const initials = getInitials(name)
  const showMonogram = logoFailed
  const showLetter = logoStyle === 'letter' && brandLetter

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name} at ${domain}`}
      className={cn(
        'client-card group flex min-w-[260px] shrink-0 flex-col justify-between bg-transparent px-8 py-7 transition-all duration-500 hover:-translate-y-1 sm:min-w-[280px]',
        `client-card--${id}`,
        `client-card--${logoStyle}`,
      )}
      style={
        {
          '--client-accent': accent,
          '--client-logo-max-h': `${logoMaxHeight}px`,
        } as CSSProperties
      }
    >
      <div>
        <div className="client-card__logo-zone mb-4">
          {showLetter ? (
            <ClientLetterBadge letter={brandLetter} />
          ) : showMonogram ? (
            <span className="client-card__monogram font-display" aria-hidden>
              {initials}
            </span>
          ) : (
            <img
              src={logo}
              alt=""
              className="client-card__logo"
              onError={() => setLogoFailed(true)}
            />
          )}
        </div>

        <h3 className="font-display text-heading-sm mb-1 font-bold text-brand-black transition-colors duration-300 group-hover:text-brand-sky">
          {name}
        </h3>
        <p className="text-body-sm text-gray-500">{domain}</p>
      </div>

      <span className="font-display mt-6 inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-brand-sky opacity-0 transition-all duration-300 group-hover:opacity-100">
        Visit site
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
        </svg>
      </span>
    </a>
  )
}

type ClientLogoChipProps = Pick<
  Client,
  'id' | 'name' | 'domain' | 'href' | 'logo' | 'accent' | 'logoStyle'
> & {
  brandLetter?: string
}

export function ClientLogoChip({
  name,
  domain,
  href,
  logo,
  accent,
  logoStyle,
  brandLetter,
}: ClientLogoChipProps) {
  const [logoFailed, setLogoFailed] = useState(false)
  const initials = getInitials(name)
  const showLetter = logoStyle === 'letter' && brandLetter

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name} at ${domain}`}
      className="client-logo-chip group"
      style={{ '--client-accent': accent } as CSSProperties}
    >
      {showLetter ? (
        <ClientLetterBadge letter={brandLetter} />
      ) : logoFailed ? (
        <span className="client-logo-chip__monogram font-display" aria-hidden>
          {initials}
        </span>
      ) : (
        <img
          src={logo}
          alt=""
          className="client-logo-chip__img"
          onError={() => setLogoFailed(true)}
        />
      )}
    </a>
  )
}
