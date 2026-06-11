import { useState } from 'react'
import { contactFaqs } from '@/data/contactPage'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow/SectionEyebrow'
import { useReveal } from '@/hooks/useReveal'
import { lightSection } from '@/lib/theme/sectionTheme'

const sectionBase = `border-y border-gray-200 py-20 ${lightSection.bgMuted}`
const containerBase = 'mx-auto max-w-6xl px-6 lg:px-8'

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, className } = useReveal()

  return (
    <section className={sectionBase}>
      <div className={`${containerBase} grid grid-cols-1 gap-16 lg:grid-cols-2`}>
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          <SectionEyebrow>COMMON QUESTIONS</SectionEyebrow>
          <h2 className={`mt-4 text-3xl ${lightSection.heading}`}>Things people ask before starting.</h2>
        </div>

        <div>
          {contactFaqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="border-b border-gray-200 py-5">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm font-medium ${lightSection.heading}`}>{faq.question}</span>
                  <span className="text-lg text-brand-teal">{isOpen ? '−' : '+'}</span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? '200px' : '0' }}
                >
                  <p className={`mt-3 pb-2 text-sm leading-relaxed ${lightSection.muted}`}>{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
