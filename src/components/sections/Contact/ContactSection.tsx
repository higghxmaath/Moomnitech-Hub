import { Container } from '@/components/ui/Container'
import { ContactDetails } from './ContactDetails'
import { ContactForm } from './ContactForm'

export function ContactSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <ContactForm />
          <ContactDetails />
        </div>
      </Container>
    </section>
  )
}
