import type { Product } from '@/data/products'
import { cn } from '@/lib/utils/cn'

type DeviceMockupProps = {
  product: Product
  className?: string
}

export function DeviceMockup({ product, className }: DeviceMockupProps) {
  return (
    <div className={cn('product-mockup-bg relative mx-auto w-full max-w-xl lg:max-w-none', className)}>
      <div className="product-mockup-orb product-mockup-orb--1" aria-hidden />
      <div className="product-mockup-orb product-mockup-orb--2" aria-hidden />
      <div className="product-mockup-orb product-mockup-orb--3" aria-hidden />

      <div className="relative flex items-end justify-center px-4 pb-2 pt-8 sm:px-8 sm:pt-10">
        {/* Laptop */}
        <div className="product-device-laptop relative z-10 w-[72%] max-w-md shrink-0">
          <div className="product-device-laptop-bezel overflow-hidden rounded-t-xl border border-gray-200 bg-gray-900 shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-gray-800 bg-gray-950 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-red-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-white">
              <img
                src={product.screenshots.desktop}
                alt={`${product.name} desktop preview`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
          <div className="product-device-laptop-base mx-auto h-3 w-[108%] -translate-x-[4%] rounded-b-lg bg-gradient-to-b from-gray-300 to-gray-400 shadow-md" />
        </div>

        {/* Phone */}
        <div className="product-device-phone absolute -right-1 bottom-0 z-20 w-[28%] max-w-[120px] sm:-right-2 sm:max-w-[140px] lg:-right-4">
          <div className="overflow-hidden rounded-[1.25rem] border-[3px] border-gray-800 bg-gray-900 p-1 shadow-[0_20px_50px_rgba(0,0,0,0.25)] sm:rounded-[1.5rem] sm:border-4">
            <div className="aspect-[9/19] overflow-hidden rounded-[1rem] bg-white sm:rounded-[1.15rem]">
              <img
                src={product.screenshots.mobile}
                alt={`${product.name} mobile preview`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
