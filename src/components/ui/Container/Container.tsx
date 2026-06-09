import { forwardRef, type HTMLAttributes, type Ref } from 'react'
import { cn } from '@/lib/utils/cn'
import type { WithChildren, WithClassName } from '@/types'

type ContainerElement = 'div' | 'section' | 'main'

type ContainerProps = WithChildren &
  WithClassName &
  HTMLAttributes<HTMLElement> & {
    as?: ContainerElement
  }

export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ as: Component = 'div', className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref as Ref<HTMLDivElement>}
        className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Container.displayName = 'Container'
