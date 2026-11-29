// The same rules run in the browser and on the server.
import { isServiceValue } from '@/lib/enquiry'

export const LIMITS = { name: 100, email: 254, company: 150, message: 5000 }

export interface EnquiryFields {
  name: string
  email: string
  company: string
  service: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/

export function validateEnquiry(f: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {}
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  if (!text(f.name)) errors.name = 'Enter your name.'
  if (!text(f.email)) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(text(f.email))) errors.email = 'Enter an email address like name@example.com.'
  if (!isServiceValue(text(f.service))) errors.service = 'Select what I can help you with.'
  if (!text(f.message)) errors.message = 'Tell me a little about what you need.'
  for (const key of ['name', 'email', 'company', 'message'] as const) {
    if (text(f[key]).length > LIMITS[key]) errors[key] = `Use ${LIMITS[key]} characters or fewer.`
  }
  return errors
}
