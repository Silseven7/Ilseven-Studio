import { site } from '../config/site.config'
import type { Copy } from '../i18n/en'

export interface Enquiry {
  name: string
  business: string
  email: string
  service: string
  budget: string
  description: string
}

export type EnquiryErrors = Partial<Record<'name' | 'email' | 'description', string>>

export function validate(enquiry: Enquiry, copy: Copy): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (!enquiry.name.trim()) errors.name = copy.form.errors.name
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) errors.email = copy.form.errors.email
  if (!enquiry.description.trim()) errors.description = copy.form.errors.description
  return errors
}

/** The plain-text message the customer sends. Empty fields are left out. */
export function enquiryText(enquiry: Enquiry, copy: Copy) {
  const { form } = copy
  const details = [
    [form.messageName, enquiry.name],
    [form.business, enquiry.business],
    [form.email, enquiry.email],
    [form.messageInterest, enquiry.service],
    [form.budget, enquiry.budget],
  ] as const
  const lines = details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`)
  return [`${form.messageTitle}, ${site.name}`, '', ...lines, '', enquiry.description.trim()].join('\n')
}

export const whatsappLink = (number: string, message?: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const emailLink = (address: string, subject?: string, message?: string) =>
  `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent((message ?? '').replace(/\n/g, '\r\n'))}` : ''}`
