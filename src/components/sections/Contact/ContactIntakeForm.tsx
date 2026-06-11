import { useState } from 'react'
import { contactNeedOptions, contactSteps } from '@/data/contactPage'
import { clients } from '@/data/clients'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { submitInquiry } from '@/lib/contact/submitInquiry'
import { btnPrimary } from '@/lib/theme/buttons'

const FORM_ENDPOINT = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ''

type FormData = {
  name: string
  organization: string
  email: string
  need: string
  message: string
  referral: string
}

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const inputBase =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-gray-400 transition-colors focus:border-brand-teal/60 focus:outline-none'
const labelBase = 'mb-2 block text-xs font-medium uppercase tracking-wider text-brand-ink-muted'
const optionBase =
  'cursor-pointer rounded-xl border border-gray-200 px-4 py-3 text-center text-sm text-brand-ink-muted transition-colors'
const optionActive = 'border-brand-teal/50 bg-brand-teal-dim text-brand-ink'

const emptyForm: FormData = {
  name: '',
  organization: '',
  email: '',
  need: '',
  message: '',
  referral: '',
}

export function ContactIntakeForm() {
  const [form, setForm] = useState<FormData>(emptyForm)
  const [formState, setFormState] = useState<FormState>('idle')

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.need || !form.message) return
    setFormState('submitting')

    if (FORM_ENDPOINT) {
      try {
        await submitInquiry({
          name: form.name,
          organization: form.organization,
          email: form.email,
          phone: '',
          inquiryType: 'general',
          message: `Need: ${form.need}\nReferral: ${form.referral}\n\n${form.message}`,
        })
        setFormState('success')
      } catch {
        setFormState('error')
      }
    } else {
      setTimeout(() => setFormState('success'), 1500)
    }
  }

  if (formState === 'success') {
    return (
      <div className="py-16 text-center">
        <p className="text-6xl text-brand-mint">✓</p>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-brand-ink">We&apos;ve got it.</h2>
        <p className="mt-4 text-brand-ink-muted">Expect a response within one business day.</p>
        <button
          type="button"
          className="mt-8 text-sm text-brand-teal transition-colors hover:text-brand-ink"
          onClick={() => {
            setForm(emptyForm)
            setFormState('idle')
          }}
        >
          ← Submit another
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
      <aside className="lg:col-span-2">
        <SectionEyebrow>WHAT HAPPENS NEXT</SectionEyebrow>
        <div className="mt-6 space-y-8">
          {contactSteps.map((step) => (
            <div key={step.number} className="flex gap-4">
              <span className="text-5xl font-light leading-none text-brand-accent/20">
                {step.number}
              </span>
              <div>
                <p className="text-base font-semibold text-brand-ink">{step.title}</p>
                <p className="mt-1 text-sm text-brand-ink-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-gray-200 bg-white p-5">
          <SectionEyebrow className="mb-3">TRUSTED BY</SectionEyebrow>
          <div className="flex flex-wrap gap-2">
            {clients.map((c) => (
              <span
                key={c.id}
                className="rounded-full border border-gray-200 px-3 py-1 text-xs text-brand-ink-muted"
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </aside>

      <div className="lg:col-span-3">
        <div className="mb-6">
          <label className={labelBase} htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            className={inputBase}
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />
        </div>
        <div className="mb-6">
          <label className={labelBase} htmlFor="contact-org">Organization</label>
          <input
            id="contact-org"
            className={inputBase}
            placeholder="Company or org name"
            value={form.organization}
            onChange={(e) => update('organization', e.target.value)}
          />
        </div>
        <div className="mb-6">
          <label className={labelBase} htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            className={inputBase}
            placeholder="you@organization.com"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
          />
        </div>
        <div className="mb-6">
          <p className={labelBase}>What do you need?</p>
          <div className="grid grid-cols-2 gap-3">
            {contactNeedOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={`${optionBase} ${form.need === option ? optionActive : ''}`}
                onClick={() => update('need', option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6">
          <label className={labelBase} htmlFor="contact-message">Tell us about the project</label>
          <textarea
            id="contact-message"
            rows={5}
            className={inputBase}
            placeholder="Describe the challenge, your timeline, and any context that helps us scope accurately."
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
          />
        </div>
        <div className="mb-6">
          <label className={labelBase} htmlFor="contact-referral">How did you hear about us?</label>
          <input
            id="contact-referral"
            className={inputBase}
            placeholder="Referral, LinkedIn, search..."
            value={form.referral}
            onChange={(e) => update('referral', e.target.value)}
          />
        </div>
        <button
          type="button"
          className={`mt-2 w-full py-4 disabled:opacity-50 ${btnPrimary}`}
          disabled={formState === 'submitting'}
          onClick={handleSubmit}
        >
          {formState === 'submitting' ? (
            <span className="inline-flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Sending...
            </span>
          ) : (
            'Send project brief →'
          )}
        </button>
      </div>
    </div>
  )
}
