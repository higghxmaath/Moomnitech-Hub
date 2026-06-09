import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import {
  contactForm,
  inquiryTypes,
  type InquiryTypeId,
} from '@/data/contact'
import {
  buildInquiryWhatsAppUrl,
  submitInquiry,
  type InquiryFormData,
} from '@/lib/contact/submitInquiry'
import { cn } from '@/lib/utils/cn'

type FormErrors = Partial<Record<keyof InquiryFormData, string>>

function isValidInquiryType(value: string | null): value is InquiryTypeId {
  return inquiryTypes.some((t) => t.id === value)
}

function validateStep1(data: Pick<InquiryFormData, 'name' | 'organization' | 'email'>) {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Full name is required'
  if (!data.organization.trim()) errors.organization = 'Organization is required'
  if (!data.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email'
  return errors
}

function validateStep2(data: Pick<InquiryFormData, 'inquiryType' | 'message'>) {
  const errors: FormErrors = {}
  if (!data.inquiryType) errors.inquiryType = 'Select an inquiry type'
  if (!data.message.trim()) errors.message = 'Please describe your project goals'
  return errors
}

export function ContactForm() {
  const [searchParams] = useSearchParams()
  const intentParam = searchParams.get('intent')
  const initialInquiry: InquiryTypeId = isValidInquiryType(intentParam) ? intentParam : 'general'

  const [step, setStep] = useState<1 | 2>(1)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<FormErrors>({})
  const [form, setForm] = useState<InquiryFormData>(() => ({
    name: '',
    organization: '',
    email: '',
    phone: '',
    inquiryType: initialInquiry,
    message: '',
  }))

  const update = useCallback((field: keyof InquiryFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }, [])

  const handleContinue = () => {
    const stepErrors = validateStep1(form)
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      return
    }
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const stepErrors = { ...validateStep1(form), ...validateStep2(form) }
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      if (stepErrors.name || stepErrors.organization || stepErrors.email) setStep(1)
      return
    }

    setStatus('submitting')
    try {
      const result = await submitInquiry(form)
      if (result.ok && !result.usedFallback) {
        setStatus('success')
      } else if (result.ok && result.usedFallback) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const hasAccessKey = Boolean(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY)

  if (status === 'success') {
    return (
      <div className="contact-form-success rounded-2xl border border-brand-sky/30 bg-brand-sky/5 p-8 text-center lg:p-10" role="status">
        <h3 className="font-display text-heading-md mb-3 font-bold text-brand-black">
          {contactForm.successTitle}
        </h3>
        <p className="text-body-md mb-6 text-gray-600">{contactForm.successMessage}</p>
        {!hasAccessKey && (
          <p className="text-body-sm mb-6 text-gray-500">{contactForm.pendingSetupMessage}</p>
        )}
        <WhatsAppButton href={buildInquiryWhatsAppUrl(form)} size="lg">
          {contactForm.whatsappLabel}
        </WhatsAppButton>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="mb-8 flex gap-2" aria-label="Form progress">
        {[1, 2].map((s) => (
          <div
            key={s}
            className={cn(
              'h-1 flex-1 rounded-full transition-colors duration-300',
              step >= s ? 'bg-brand-sky' : 'bg-gray-200',
            )}
            aria-hidden
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Step {step} of 2
      </p>

      {status === 'error' && (
        <div
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-body-sm text-red-700"
          role="alert"
        >
          <p className="font-semibold">{contactForm.errorTitle}</p>
          <p className="mt-1">{contactForm.errorMessage}</p>
        </div>
      )}

      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />

      {step === 1 && (
        <div className="space-y-5">
          <h3 className="font-display text-heading-sm mb-2 font-bold text-brand-black">
            {contactForm.step1Title}
          </h3>
          <Input
            name="name"
            label={contactForm.fields.name.label}
            placeholder={contactForm.fields.name.placeholder}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            error={errors.name}
            required
            autoComplete="name"
          />
          <Input
            name="organization"
            label={contactForm.fields.organization.label}
            placeholder={contactForm.fields.organization.placeholder}
            value={form.organization}
            onChange={(e) => update('organization', e.target.value)}
            error={errors.organization}
            required
            autoComplete="organization"
          />
          <Input
            name="email"
            type="email"
            label={contactForm.fields.email.label}
            placeholder={contactForm.fields.email.placeholder}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            error={errors.email}
            required
            autoComplete="email"
          />
          <Input
            name="phone"
            type="tel"
            label={contactForm.fields.phone.label}
            placeholder={contactForm.fields.phone.placeholder}
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            hint="Optional"
            autoComplete="tel"
          />
          <Button type="button" variant="primary" size="lg" className="w-full sm:w-auto" onClick={handleContinue}>
            {contactForm.continueLabel}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h3 className="font-display text-heading-sm mb-2 font-bold text-brand-black">
            {contactForm.step2Title}
          </h3>
          <Select
            name="inquiryType"
            label={contactForm.fields.inquiryType.label}
            value={form.inquiryType}
            onChange={(e) => update('inquiryType', e.target.value)}
            error={errors.inquiryType}
            required
            options={inquiryTypes.map((t) => ({ value: t.id, label: t.label }))}
          />
          <Input
            name="message"
            multiline
            label={contactForm.fields.message.label}
            placeholder={contactForm.fields.message.placeholder}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            error={errors.message}
            required
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button type="button" variant="ghost" onClick={() => setStep(1)}>
              {contactForm.backLabel}
            </Button>
            <Button type="submit" variant="primary" size="lg" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : contactForm.submitLabel}
            </Button>
            <WhatsAppButton href={buildInquiryWhatsAppUrl(form)} size="lg">
              {contactForm.whatsappLabel}
            </WhatsAppButton>
          </div>
        </div>
      )}
    </form>
  )
}
