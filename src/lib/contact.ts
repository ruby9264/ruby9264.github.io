export const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim()

export async function sendContact(values: Record<string, string | number>) {
  if (!CONTACT_ENDPOINT) throw new Error('Please use the email link to get in touch while the form is being connected.')
  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(20_000),
  })
  const body = await response.json().catch(() => null)
  if (!response.ok || body?.ok !== true) {
    throw new Error(body?.error || 'Your message was not confirmed. Please retry or email me directly.')
  }
}
