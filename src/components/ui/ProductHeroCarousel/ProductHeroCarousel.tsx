import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '@/data/products'

const ROTATE_MS = 4000

const offsetStyles: Record<
  number,
  { x: number; y: number; scale: number; opacity: number; zIndex: number }
> = {
  [-2]: { x: -148, y: 18, scale: 0.75, opacity: 0.35, zIndex: 1 },
  [-1]: { x: -74, y: 8, scale: 0.88, opacity: 0.7, zIndex: 5 },
  0: { x: 0, y: 0, scale: 1, opacity: 1, zIndex: 10 },
  1: { x: 74, y: 8, scale: 0.88, opacity: 0.7, zIndex: 5 },
  2: { x: 148, y: 18, scale: 0.75, opacity: 0.35, zIndex: 1 },
}

function wrappedOffset(index: number, active: number, len: number) {
  let diff = (index - active) % len
  if (diff > len / 2) diff -= len
  if (diff < -len / 2) diff += len
  return diff
}

function scrollToProduct(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function productMonogram(name: string) {
  const words = name.split(/\s+/).filter(Boolean)
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
}

type CarouselCardProps = {
  product: Product
  offset: number
  style: (typeof offsetStyles)[number]
  onSelect: () => void
  onActivate: () => void
}

function CarouselCard({ product, offset, style, onSelect, onActivate }: CarouselCardProps) {
  const [failed, setFailed] = useState(false)
  const isActive = offset === 0

  return (
    <motion.button
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-label={product.name}
      className={`absolute bottom-0 flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal sm:h-20 sm:w-20 ${
        isActive ? 'shadow-lg' : 'shadow-md'
      }`}
      style={{ zIndex: style.zIndex }}
      initial={false}
      animate={{
        x: style.x,
        y: style.y,
        scale: style.scale,
        opacity: style.opacity,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      onClick={() => {
        if (isActive) {
          onActivate()
        } else {
          onSelect()
        }
      }}
    >
      {failed ? (
        <span className="text-base font-bold sm:text-lg" style={{ color: product.categoryColor }}>
          {productMonogram(product.name)}
        </span>
      ) : (
        <img
          src={product.logo}
          alt=""
          className="h-10 w-10 object-contain sm:h-11 sm:w-11"
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </motion.button>
  )
}

type ProductHeroCarouselProps = {
  products: readonly Product[]
}

export function ProductHeroCarousel({ products }: ProductHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (paused) return
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % products.length)
    }, ROTATE_MS)
  }, [paused, products.length])

  useEffect(() => {
    resetTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [resetTimer])

  const selectIndex = (index: number) => {
    setActiveIndex(index)
    resetTimer()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + products.length) % products.length)
      resetTimer()
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % products.length)
      resetTimer()
    }
  }

  const active = products[activeIndex]

  return (
    <div
      className="product-hero-carousel w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div
        className="relative mx-auto flex h-[148px] max-w-sm items-end justify-center sm:h-[160px] sm:max-w-md"
        role="tablist"
        aria-label="Product platforms"
      >
        {products.map((product, index) => {
          const offset = wrappedOffset(index, activeIndex, products.length)
          const style = offsetStyles[offset] ?? offsetStyles[0]

          return (
            <CarouselCard
              key={product.id}
              product={product}
              offset={offset}
              style={style}
              onSelect={() => selectIndex(index)}
              onActivate={() => scrollToProduct(product.id)}
            />
          )
        })}
      </div>

      <div className="mt-5 text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="text-base font-semibold text-brand-ink sm:text-lg">{active.name}</h3>
            <p className="mx-auto mt-1 max-w-xs text-xs text-brand-ink-muted sm:max-w-sm sm:text-sm">{active.tagline}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
