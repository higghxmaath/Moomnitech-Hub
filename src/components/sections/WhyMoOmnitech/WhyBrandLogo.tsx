import logo from '@/assets/logo.png'

export function WhyBrandLogo() {
  return (
    <div className="why-logo-display relative flex h-full w-full items-center justify-center">
      <div className="why-logo-display__glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative z-10 flex w-full max-w-md items-center justify-center rounded-2xl bg-white px-8 py-6 shadow-lg ring-2 ring-brand-sky-vivid/35">
        <img
          src={logo}
          alt=""
          className="why-logo-display__img w-full object-contain"
          aria-hidden
        />
      </div>
    </div>
  )
}
