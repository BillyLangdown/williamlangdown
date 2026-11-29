'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { ChevronDown } from 'lucide-react'
import { submitContactForm } from '@/app/actions/contact'
import { toolkitSurfaceClass } from '@/components/home/toolkitSurface'
import { primaryButtonClass, textLinkClass } from '@/components/system/styles'
import { gtagEvent } from '@/lib/gtag'
import { SERVICE_OPTIONS, enquiryAnalytics, isServiceValue, type EnquiryLink } from '@/lib/enquiry'
import { LIMITS, validateEnquiry, type EnquiryErrors, type EnquiryFields } from '@/lib/enquiryValidation'

const ORDER: (keyof EnquiryFields)[] = ['name', 'email', 'company', 'service', 'message']

// The calculator's inputs, with the softer button border for a clearer edge.
const controlClass =
  'w-full rounded-control border bg-navy/[0.04] px-3 text-base text-ink placeholder:text-secondary focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30'

function Field({
  id,
  label,
  optional,
  hint,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  optional?: boolean
  hint?: string
  error?: string
  className?: string
  children: (a11y: Record<string, string | boolean | undefined>, border: string) => React.ReactNode
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-support font-semibold text-ink">
        {label} <span className="font-normal text-secondary">{optional ? '(optional)' : '(required)'}</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-meta text-secondary">
          {hint}
        </p>
      )}
      <div className="mt-2">
        {children(
          { id, name: id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, 'aria-required': optional ? undefined : true },
          error ? 'border-terracotta-deep' : 'border-navy/35',
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-meta font-medium text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  )
}

function Form({ link }: { link: EnquiryLink }) {
  const { executeRecaptcha } = useGoogleReCaptcha()
  const empty: EnquiryFields = { name: '', email: '', company: '', service: link.service, message: '' }
  const [fields, setFields] = useState<EnquiryFields>(empty)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [failure, setFailure] = useState('')
  // A ref, so a second press cannot slip in before the state has updated.
  const sending = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const isAudit = link.source === 'website-audit'

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const set = (key: keyof EnquiryFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((x) => ({ ...x, [key]: undefined }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending.current) return
    setFailure('')

    const found = validateEnquiry(fields)
    setErrors(found)
    const first = ORDER.find((k) => found[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    if (!executeRecaptcha) {
      setFailure('The spam check has not loaded yet. Please try again in a moment, or email hello@williamlangdown.com.')
      return
    }

    sending.current = true
    setStatus('submitting')
    try {
      const recaptchaToken = await executeRecaptcha('contact_form')
      const result = await submitContactForm({ ...fields, topic: link.topic, source: link.source, recaptchaToken })

      if (result.success && isServiceValue(fields.service)) {
        // Only after the server confirms. No form contents are sent: only the
        // listed service, enquiry type and originating topic.
        const { enquiry_type, event, topic } = enquiryAnalytics(fields.service, link.topic, link.source)
        gtagEvent('generate_lead', { service: fields.service, enquiry_type, ...(topic && { topic }) })
        gtagEvent(event, { ...(topic && { topic }) })
        gtagEvent('conversion', { send_to: 'AW-11171125987/ImpVCJzmqdccEOO1584p' })
        setStatus('success')
        return
      }
      if (result.fieldErrors) setErrors(result.fieldErrors)
      setFailure(result.error ?? 'Something went wrong. Please try again.')
    } catch {
      setFailure('Something went wrong. Please try again, or email hello@williamlangdown.com.')
    } finally {
      sending.current = false
    }
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <h2 className="font-sans text-panel-title font-semibold text-ink">Message sent.</h2>
        <p className="mt-2 text-body text-secondary">
          Thanks for getting in touch. I&apos;ll come back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setFields(empty)
            setStatus('idle')
          }}
          className={`mt-4 min-h-11 text-support text-ink ${textLinkClass}`}
        >
          Send another message
        </button>
      </div>
    )
  }

  const busy = status === 'submitting'

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-labelledby="form-heading" aria-busy={busy}>
      <h2 id="form-heading" className="font-sans text-panel-title font-semibold text-ink">
        Send a written enquiry
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          {(a11y, border) => (
            <input {...a11y} type="text" autoComplete="name" maxLength={LIMITS.name} value={fields.name} onChange={set('name')} className={`h-11 ${controlClass} ${border}`} />
          )}
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          {(a11y, border) => (
            <input {...a11y} type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} value={fields.email} onChange={set('email')} className={`h-11 ${controlClass} ${border}`} />
          )}
        </Field>
        <Field id="company" label="Business or organisation name" optional error={errors.company} className="sm:col-span-2">
          {(a11y, border) => (
            <input {...a11y} type="text" autoComplete="organization" maxLength={LIMITS.company} value={fields.company} onChange={set('company')} className={`h-11 ${controlClass} ${border}`} />
          )}
        </Field>
        <Field id="service" label="What can I help you with?" error={errors.service} className="sm:col-span-2">
          {(a11y, border) => (
            <div className="relative">
              <select {...a11y} value={fields.service} onChange={set('service')} className={`h-11 appearance-none pr-10 ${controlClass} ${border}`}>
                <option value="" disabled>
                  Select an option
                </option>
                {SERVICE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink" />
            </div>
          )}
        </Field>
        <Field
          id="message"
          label="Tell me a little about your business and what you need"
          hint={isAudit ? 'You came from the UX & Conversion Audit, so please include your website address.' : undefined}
          error={errors.message}
          className="sm:col-span-2"
        >
          {(a11y, border) => (
            <textarea
              {...a11y}
              rows={5}
              maxLength={LIMITS.message}
              value={fields.message}
              onChange={set('message')}
              placeholder="Tell me about the problem you're experiencing, what you'd like to improve or the project you have in mind."
              className={`block py-2 leading-normal ${controlClass} ${border}`}
            />
          )}
        </Field>
      </div>

      {failure && (
        <p role="alert" className="mt-4 rounded-control border border-terracotta-deep bg-terracotta/[0.08] px-3 py-2 text-support text-ink">
          {failure}
        </p>
      )}

      <button type="submit" disabled={busy} className={`mt-6 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto ${primaryButtonClass}`}>
        {busy ? 'Sending…' : 'Send enquiry'}
      </button>

      <p className="mt-4 text-support text-secondary">
        I use what you send to reply to your enquiry. The{' '}
        <Link href="/privacy-policy" className="text-ink underline underline-offset-2 hover:text-terracotta">
          privacy policy
        </Link>{' '}
        explains how it is handled.
      </p>
      {/* Required by reCAPTCHA. These are Google's policies. */}
      <p className="mt-4 text-caption text-secondary">
        This form is protected by reCAPTCHA. Google&apos;s{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
          Privacy Policy
        </a>{' '}
        and{' '}
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
          Terms of Service
        </a>{' '}
        apply.
      </p>
    </form>
  )
}

export default function ContactForm({ link }: { link: EnquiryLink }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ''
  return (
    <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
      <div className={`${toolkitSurfaceClass} p-6 md:p-8`}>
        {/* Keyed so a new link into this page resets the preselection. */}
        <Form key={`${link.service}|${link.topic}|${link.source}`} link={link} />
      </div>
    </GoogleReCaptchaProvider>
  )
}
