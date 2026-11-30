/* Google reCAPTCHA v3, loaded only when someone starts using the enquiry form.
   It stores data in the browser, so nothing from Google is requested just by
   opening the contact page (see the privacy policy). */

interface Grecaptcha {
  ready: (callback: () => void) => void
  execute: (siteKey: string, options: { action: string }) => Promise<string>
}

const grecaptcha = () => (window as unknown as { grecaptcha?: Grecaptcha }).grecaptcha

let loading: Promise<void> | null = null

export function loadRecaptcha(siteKey: string): Promise<void> {
  if (!siteKey) return Promise.reject(new Error('reCAPTCHA site key is missing'))
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`
    script.onload = () => grecaptcha()?.ready(() => resolve())
    script.onerror = () => {
      // Allow another try, for example after a dropped connection.
      script.remove()
      loading = null
      reject(new Error('reCAPTCHA did not load'))
    }
    document.head.appendChild(script)
  })
  return loading
}

export async function recaptchaToken(siteKey: string, action: string): Promise<string> {
  await loadRecaptcha(siteKey)
  return grecaptcha()!.execute(siteKey, { action })
}
