const SUBJECTS = new Set(['', 'Job opportunity', 'Internship', 'Freelance', 'Collaboration', 'Just saying hi'])
const EMAIL = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/
const MAX_BODY = 12_000

async function readJson(request) {
  const reader = request.body?.getReader()
  if (!reader) throw new Error('empty')
  const chunks = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY) {
      await reader.cancel()
      throw new Error('too-large')
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length }
  return JSON.parse(new TextDecoder().decode(bytes))
}

/** Web-standard handler: secrets and the fixed recipient stay on the Worker. */
export async function handleContact(request, env, fetchEmail = fetch) {
  const origin = request.headers.get('Origin')
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((value) => value.trim()).filter(Boolean)
  const trusted = origin && allowed.includes(origin)
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
    ...(trusted ? { 'Access-Control-Allow-Origin': origin } : {}),
  }
  const reply = (status, error, extra = {}) => new Response(JSON.stringify(error ? { ok: false, error } : { ok: true }), { status, headers: { ...headers, ...extra } })
  if (new URL(request.url).pathname !== '/contact') return reply(404, 'Not found.')
  if (!trusted) return reply(403, 'This website is not allowed to submit messages.')
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600' } })
  }
  if (request.method !== 'POST') return reply(405, 'Use POST to send a message.', { Allow: 'POST, OPTIONS' })
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return reply(415, 'Send a JSON message.')
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_TO || !env.CONTACT_RATE_LIMITER) return reply(503, 'The message service is unavailable. Please email me directly.')
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return reply(413, 'This message is too large.')

  try {
    // CF-Connecting-IP is supplied by Cloudflare, rather than trusted from the payload.
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' })
    if (!success) return reply(429, 'Too many messages. Please wait a minute and try again.', { 'Retry-After': '60' })
    let data
    try { data = await readJson(request) } catch (error) {
      return reply(error.message === 'too-large' ? 413 : 400, 'The message could not be read. Please try again.')
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(422, 'Please check the message fields.')
    if (typeof data.website !== 'string' || data.website !== '') return reply(422, 'The message could not be verified.')
    const elapsed = Date.now() - data.startedAt
    if (!Number.isFinite(data.startedAt) || elapsed < 2000 || elapsed > 86_400_000) return reply(422, 'Please take a moment, then try again. Refresh if this page has been open all day.')
    const strings = ['name', 'email', 'subject', 'message', 'requestId']
    if (strings.some((field) => typeof data[field] !== 'string')) return reply(422, 'Please check the message fields.')
    const { name, email, subject, message, requestId } = Object.fromEntries(strings.map((key) => [key, data[key].trim()]))
    if (name.length < 2 || name.length > 60 || /[\r\n\x00-\x1f\x7f]/.test(name)) return reply(422, 'Please enter a name between 2 and 60 characters.')
    if (email.length > 254 || !EMAIL.test(email)) return reply(422, 'Please enter a valid reply email address.')
    if (!SUBJECTS.has(subject)) return reply(422, 'Please choose one of the listed subjects.')
    if (message.length < 10 || message.length > 1500 || message.includes('\0')) return reply(422, 'Please enter a message between 10 and 1500 characters.')
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)) return reply(422, 'Please refresh the page and try again.')
    const payload = {
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `Moon Station · ${subject || 'New message'}`,
      text: [`From: ${name}`, `Reply to: ${email}`, `About: ${subject || 'Hello'}`, '', message].join('\n'),
    }
    // Retrying identical content keeps the key; edited content gets a fresh hash.
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(requestId + JSON.stringify(payload)))
    const key = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
    const result = await fetchEmail('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `contact/${key}` },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12_000),
    })
    const sent = await result.json()
    if (!result.ok || typeof sent.id !== 'string' || !sent.id) return reply(502, 'The email service could not send your message. Please retry or email me directly.')
    return reply(200)
  } catch {
    // Do not log message content, email addresses or credentials.
    return reply(503, 'The message service is unavailable. Please retry or email me directly.')
  }
}

export default { fetch: (request, env) => handleContact(request, env) }
