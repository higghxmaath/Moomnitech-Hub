export const inquiryTypes = [
  { id: 'it-audit', label: 'IT Audit Engagement' },
  { id: 'iso-advisory', label: 'ISO Audit & Advisory' },
  { id: 'process-automation', label: 'Business Process Automation' },
  { id: 'product-demo', label: 'Product Demo' },
  { id: 'general', label: 'General Inquiry' },
] as const

export type InquiryTypeId = (typeof inquiryTypes)[number]['id']

export const pageSeo = {
  home: {
    title: 'Mo-Omnitech Hub | Design, Develop, Automate',
    description:
      'Digital innovation and audit-tech solutions, intelligent platforms for governance, compliance, and business automation.',
  },
  solutions: {
    title: 'Our Solutions | Mo-Omnitech Hub',
    description:
      'IT audit, ISO advisory, and business process automation services that strengthen governance and compliance.',
  },
  products: {
    title: 'Our Products | Mo-Omnitech Hub',
    description:
      'Explore Certifyr, CertumPro GRC, BizBooks, and Lynq, live platforms built for competence, governance, and growth.',
  },
  about: {
    title: 'About Us | Mo-Omnitech Hub',
    description:
      'Empowering organizations through innovative technology, our story, mission, vision, and core values.',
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
