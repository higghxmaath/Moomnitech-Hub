import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

type SelectOption = {
  value: string
  label: string
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: readonly SelectOption[]
  error?: string
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, placeholder, className, id, name, ...props }, ref) => {
    const fieldId = id ?? name
    const errorId = error && fieldId ? `${fieldId}-error` : undefined

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="font-display text-body-sm font-semibold text-brand-black">
          {label}
          {props.required && (
            <span className="ml-1 text-brand-sky" aria-hidden>
              *
            </span>
          )}
        </label>
        <select
          ref={ref}
          id={fieldId}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            'w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-body-md text-brand-black transition-colors duration-200 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20 disabled:cursor-not-allowed disabled:opacity-60',
            error && 'border-red-400 focus:border-red-400 focus:ring-red-400/20',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={errorId} className="text-body-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Select.displayName = 'Select'
