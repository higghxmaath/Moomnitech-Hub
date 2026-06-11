type DeviceMockupProps = {
  desktopSrc: string
  mobileSrc: string
  alt: string
  size?: 'compact' | 'full' | 'showcase'
}

const sizeMap = {
  compact: {
    wrap: 'gap-3',
    laptop: 'flex-[3] min-w-0',
    laptopScreen: 'h-[120px] sm:h-[140px]',
    phone: 'flex-[1] min-w-0 max-w-[72px] sm:max-w-[88px]',
    phoneScreen: 'h-[120px] sm:h-[140px]',
  },
  full: {
    wrap: 'gap-4 sm:gap-6',
    laptop: 'flex-[3] min-w-0',
    laptopScreen: 'h-[200px] sm:h-[260px] lg:h-[300px]',
    phone: 'flex-[1] min-w-0 max-w-[100px] sm:max-w-[120px]',
    phoneScreen: 'h-[200px] sm:h-[260px] lg:h-[300px]',
  },
}

function TrafficLights({ className = 'h-1.5 w-1.5' }: { className?: string }) {
  return (
    <span className="flex gap-1">
      <span className={`rounded-full bg-red-400 ${className}`} />
      <span className={`rounded-full bg-amber-400 ${className}`} />
      <span className={`rounded-full bg-brand-mint ${className}`} />
    </span>
  )
}

function ShowcaseMockup({
  desktopSrc,
  mobileSrc,
  alt,
}: Pick<DeviceMockupProps, 'desktopSrc' | 'mobileSrc' | 'alt'>) {
  return (
    <div className="relative flex items-end justify-center py-4">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent-dim/40 blur-3xl"
        aria-hidden
      />

      <div className="relative flex items-end">
        <div className="relative z-0 w-full max-w-[480px] lg:max-w-[520px]">
          <div className="overflow-hidden rounded-t-xl border border-gray-200 bg-gray-100 shadow-lg">
            <div className="flex items-center gap-1.5 border-b border-gray-200 bg-white px-3 py-1.5">
              <TrafficLights className="h-2 w-2" />
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-gray-50">
              <img
                src={desktopSrc}
                alt={`${alt} desktop`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
          <div className="mx-auto h-2 w-[92%] rounded-b-lg border border-t-0 border-gray-200 bg-gray-300 shadow-sm" />
        </div>

        <div className="relative z-10 -ml-6 w-[112px] shrink-0 sm:-ml-8 sm:w-[120px] lg:-ml-10 lg:w-[130px]">
          <div className="overflow-hidden rounded-[1.25rem] border-[3px] border-gray-800 bg-gray-900 p-[3px] shadow-xl">
            <div className="mx-auto mb-1 h-[3px] w-[28%] rounded-full bg-gray-700" />
            <div className="aspect-[390/844] overflow-hidden rounded-[10px] bg-gray-50">
              <img
                src={mobileSrc}
                alt={`${alt} mobile`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="mx-auto mb-0.5 mt-1 h-[3px] w-[22%] rounded-full bg-gray-700" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function DeviceMockup({
  desktopSrc,
  mobileSrc,
  alt,
  size = 'compact',
}: DeviceMockupProps) {
  if (size === 'showcase') {
    return <ShowcaseMockup desktopSrc={desktopSrc} mobileSrc={mobileSrc} alt={alt} />
  }

  const s = sizeMap[size]

  return (
    <div className={`flex items-end ${s.wrap}`}>
      <div className={s.laptop}>
        <div className="overflow-hidden rounded-t-lg border border-gray-200 bg-gray-100 shadow-sm transition-colors hover:border-gray-300">
          <div className="flex items-center gap-1 border-b border-gray-200 bg-white px-2 py-1">
            <TrafficLights />
          </div>
          <div className={`overflow-hidden bg-gray-50 ${s.laptopScreen}`}>
            <img
              src={desktopSrc}
              alt={`${alt} desktop`}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
        <div className="mx-auto h-2 w-[90%] rounded-b-md border border-t-0 border-gray-200 bg-gray-200" />
      </div>

      <div className={s.phone}>
        <div className="overflow-hidden rounded-[14px] border-2 border-gray-300 bg-gray-900 shadow-sm transition-colors hover:border-gray-300">
          <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-gray-700" />
          <div className={`mt-1 overflow-hidden ${s.phoneScreen}`}>
            <img
              src={mobileSrc}
              alt={`${alt} mobile`}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="mx-auto my-1 h-1 w-6 rounded-full bg-gray-700" />
        </div>
      </div>
    </div>
  )
}
