'use client'

import Link from 'next/link'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { submitContactForm } from '@/app/actions/contact'
import { toolkitSurfaceClass } from '@/components/home/toolkitSurface'
import { primaryButtonClass, textLinkClass } from '@/components/system/styles'
import { gtagEvent } from '@/lib/gtag'
import { loadRecaptcha, recaptchaToken as getRecaptchaToken } from '@/lib/recaptcha'
import { SERVICE_OPTIONS, enquiryAnalytics, isServiceValue, type EnquiryLink } from '@/lib/enquiry'
import { LIMITS, validateEnquiry, type EnquiryErrors, type EnquiryFields } from '@/lib/enquiryValidation'

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ''

const ORDER: (keyof EnquiryFields)[] = ['name', 'email', 'company', 'service', 'message']

// The calculator's inputs, with the softer button border for a clearer edge.
const controlClass =
  'w-full rounded-control border bg-navy/[0.04] px-3 text-base text-ink placeholder:text-secondary focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30'

/* Counts failed attempts, so an error message shakes again each time the visitor
   presses send and it is still wrong. */
const AttemptContext = createContext(0)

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
  const attempt = useContext(AttemptContext)
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-support font-semibold text-ink">
        {label} {optional && <span className="font-normal text-secondary">(optional)</span>}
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
        <p key={attempt} id={`${id}-error`} className="form-shake mt-2 text-meta font-medium text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  )
}

function Form({ link }: { link: EnquiryLink }) {
  const empty: EnquiryFields = { name: '', email: '', company: '', service: link.service, message: '' }
  const [fields, setFields] = useState<EnquiryFields>(empty)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [attempt, setAttempt] = useState(0)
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
      setAttempt((n) => n + 1)
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    sending.current = true
    setStatus('submitting')
    try {
      let recaptchaToken: string
      try {
        recaptchaToken = await getRecaptchaToken(SITE_KEY, 'contact_form')
      } catch {
        setFailure('The spam check could not load. Please try again, or email hello@williamlangdown.com.')
        sending.current = false
        setStatus('idle')
        return
      }
      const result = await submitContactForm({ ...fields, topic: link.topic, source: link.source, recaptchaToken })

      if (result.success && isServiceValue(fields.service)) {
        // Only after the server confirms. No form contents are sent: only the
        // listed service, enquiry type and originating topic.
        const { enquiry_type, event, topic } = enquiryAnalytics(fields.service, link.topic, link.source)
        gtagEvent('generate_lead', { service: fields.service, enquiry_type, ...(topic && { topic }) })
        gtagEvent(event, { ...(topic && { topic }) })
        setStatus('success')
        return
      }
      setAttempt((n) => n + 1)
      if (result.fieldErrors) setErrors(result.fieldErrors)
      setFailure(result.error ?? 'Something went wrong. Please try again.')
    } catch {
      setAttempt((n) => n + 1)
      setFailure('Something went wrong. Please try again, or email hello@williamlangdown.com.')
    } finally {
      sending.current = false
    }
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" className="mb-3 text-navy">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" pathLength="1" className="success-draw" />
          <path d="M12 20.5 17.5 26 28 14.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" className="success-draw success-draw-tick" />
        </svg>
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
    <AttemptContext.Provider value={attempt}>
    <form ref={formRef} onSubmit={submit} onFocus={() => void loadRecaptcha(SITE_KEY).catch(() => {})} noValidate aria-labelledby="form-heading" aria-busy={busy}>
      {/* The tab above already names the form on screen. */}
      <h2 id="form-heading" className="sr-only">
        Send a written enquiry
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          hint={isAudit ? 'You came from the UX & Conversion Audit, so please include your website address.' : 'Please don’t include passwords.'}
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
        <p key={attempt} role="alert" className="form-shake mt-4 rounded-control border border-terracotta-deep bg-terracotta/[0.08] px-3 py-2 text-support text-ink">
          {failure}
        </p>
      )}

      <button type="submit" disabled={busy} className={`mt-6 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto ${primaryButtonClass}`}>
        {busy ? 'Sending…' : 'Send enquiry'}
      </button>

      <p className="mt-4 text-support text-secondary">
        I use what you send to reply to your enquiry. The{' '}
        <Link href="/privacy-policy" className="text-ink underline underline-offset-2 hover:decoration-2">
          privacy policy
        </Link>{' '}
        explains how it is handled.
      </p>
      {/* Stands in for the reCAPTCHA badge, which is hidden in globals.css. */}
      <p className="mt-4 text-caption text-secondary">
        This site is protected by reCAPTCHA, which loads when you start filling in this form.
      </p>
    </form>
    </AttemptContext.Provider>
  )
}

export default function ContactForm({ link }: { link: EnquiryLink }) {
  return (
    <div className={`${toolkitSurfaceClass} p-6 md:p-8`}>
      {/* Keyed so a new link into this page resets the preselection. */}
      <Form key={`${link.service}|${link.topic}|${link.source}`} link={link} />
    </div>
  )
}
