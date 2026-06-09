export const contactHero = {
  overline: 'Start a Project',
  title: 'Get In Touch',
  titleAccent: "Let's Build Together",
  subtext:
    "Share your governance, audit, or automation goals — we'll map the right solution and next steps.",
} as const

export const contactIntentSubtext: Record<string, string> = {
  'it-audit': 'Tell us about your IT audit and technology governance needs.',
  'iso-advisory': 'Tell us about your ISO alignment, gap assessment, or advisory goals.',
  'process-automation': 'Tell us which workflows you want to automate and streamline.',
  'product-demo': 'Tell us which platform you are interested in exploring.',
  general: contactHero.subtext,
}

export const inquiryTypes = [
  { id: 'it-audit', label: 'IT Audit Engagement' },
  { id: 'iso-advisory', label: 'ISO Audit & Advisory' },
  { id: 'process-automation', label: 'Business Process Automation' },
  { id: 'product-demo', label: 'Product Demo' },
  { id: 'general', label: 'General Inquiry' },
] as const

export type InquiryTypeId = (typeof inquiryTypes)[number]['id']

export const contactForm = {
  step1Title: 'Your Details',
  step2Title: 'Project Details',
  fields: {
    name: { label: 'Full Name', placeholder: 'Jane Doe' },
    organization: { label: 'Organization', placeholder: 'Your company name' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    phone: { label: 'Phone', placeholder: '+234 901 335 3029' },
    inquiryType: { label: 'Inquiry Type' },
    message: {
      label: 'Project Goals',
      placeholder: 'Describe your project, timeline, and what success looks like…',
    },
  },
  submitLabel: 'Send Inquiry',
  continueLabel: 'Continue',
  backLabel: 'Back',
  whatsappLabel: 'Prefer WhatsApp?',
  successTitle: 'Inquiry Sent',
  successMessage:
    "Thank you — we've received your message and will respond within 1–2 business days.",
  errorTitle: 'Something Went Wrong',
  errorMessage:
    'We could not send your inquiry. Please try WhatsApp or email us directly at projects@moomnitech.com.',
  pendingSetupMessage:
    'Form delivery is being configured. Use WhatsApp or email below to reach us now.',
} as const

export const contactDetails = {
  title: 'Contact Details',
  subtext: 'Prefer a direct line? Reach us anytime.',
} as const

export const pageSeo = {
  home: {
    title: 'Mo-Omnitech Hub | Design, Develop, Automate',
    description:
      'Digital innovation and audit-tech solutions — intelligent platforms for governance, compliance, and business automation.',
  },
  solutions: {
    title: 'Our Solutions | Mo-Omnitech Hub',
    description:
      'IT audit, ISO advisory, and business process automation services that strengthen governance and compliance.',
  },
  products: {
    title: 'Our Products | Mo-Omnitech Hub',
    description:
      'Explore Certifyr, CertumPro GRC, BizBooks, and Lynq — live platforms built for competence, governance, and growth.',
  },
  about: {
    title: 'About Us | Mo-Omnitech Hub',
    description:
      'Empowering organizations through innovative technology — our story, mission, vision, and core values.',
  },
  contact: {
    title: 'Start a Project | Mo-Omnitech Hub',
    description:
      'Book a consultation for IT audit, ISO advisory, automation, or product demos. Lagos, Nigeria.',
  },
  notFound: {
    title: 'Page Not Found | Mo-Omnitech Hub',
    description: 'The page you are looking for does not exist.',
  },
} as const
