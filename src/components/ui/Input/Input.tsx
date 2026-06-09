import {
  forwardRef,
  type InputHTMLAttributes,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react'
import { cn } from '@/lib/utils/cn'

type InputBaseProps = {
  label: string
  error?: string
  hint?: string
}

type TextInputProps = InputBaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    multiline?: false
  }

type TextareaProps = InputBaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    multiline: true
  }

export type InputProps = TextInputProps | TextareaProps

const fieldStyles =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-body-md text-brand-black transition-colors duration-200 placeholder:text-gray-400 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20 disabled:cursor-not-allowed disabled:opacity-60'

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ label, error, hint, className, id, multiline, ...props }, ref) => {
    const fieldId = id ?? props.name
    const errorId = error && fieldId ? `${fieldId}-error` : undefined
    const hintId = hint && fieldId ? `${fieldId}-hint` : undefined
    const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="font-display text-body-sm font-semibold text-brand-black">
          {label}
          {'required' in props && props.required && (
            <span className="ml-1 text-brand-sky" aria-hidden>
              *
            </span>
          )}
        </label>
        {hint && (
          <p id={hintId} className="text-body-sm text-gray-500">
            {hint}
          </p>
        )}
        {multiline ? (
          <textarea
            ref={ref as Ref<HTMLTextAreaElement>}
            id={fieldId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(fieldStyles, 'min-h-[140px] resize-y', error && 'border-red-400 focus:border-red-400 focus:ring-red-400/20', className)}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as Ref<HTMLInputElement>}
            id={fieldId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(fieldStyles, error && 'border-red-400 focus:border-red-400 focus:ring-red-400/20', className)}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && (
          <p id={errorId} className="text-body-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
