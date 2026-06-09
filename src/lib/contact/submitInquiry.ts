import { inquiryTypes, type InquiryTypeId } from '@/data/contact'
import { siteConfig } from '@/data/site'

export type InquiryFormData = {
  name: string
  organization: string
  email: string
  phone: string
  inquiryType: InquiryTypeId
  message: string
}

function getInquiryLabel(id: InquiryTypeId) {
  return inquiryTypes.find((t) => t.id === id)?.label ?? id
}

export function buildInquiryMailto(data: InquiryFormData) {
  const subject = encodeURIComponent(
    `Project Inquiry: ${getInquiryLabel(data.inquiryType)} — ${data.organization}`,
  )
  const body = encodeURIComponent(
    `Name: ${data.name}\nOrganization: ${data.organization}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nInquiry Type: ${getInquiryLabel(data.inquiryType)}\n\n${data.message}`,
  )
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
}

export function buildInquiryWhatsAppUrl(data: InquiryFormData) {
  const text = encodeURIComponent(
    `Hi Mo-Omnitech Hub,\n\nI'm ${data.name} from ${data.organization}.\nInquiry: ${getInquiryLabel(data.inquiryType)}\n\n${data.message}\n\nEmail: ${data.email}${data.phone ? `\nPhone: ${data.phone}` : ''}`,
  )
  return `${siteConfig.whatsapp}?text=${text}`
}

export async function submitInquiry(data: InquiryFormData): Promise<{ ok: boolean; usedFallback: boolean }> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined

  if (!accessKey) {
    window.location.href = buildInquiryMailto(data)
    return { ok: true, usedFallback: true }
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      name: data.name,
      email: data.email,
      phone: data.phone,
      organization: data.organization,
      subject: `Project Inquiry: ${getInquiryLabel(data.inquiryType)}`,
      inquiry_type: getInquiryLabel(data.inquiryType),
      message: data.message,
      from_name: 'Mo-Omnitech Hub Website',
    }),
  })

  const result = (await response.json()) as { success?: boolean }

  if (!response.ok || !result.success) {
    return { ok: false, usedFallback: false }
  }

  return { ok: true, usedFallback: false }
}
