import test from 'node:test'
import assert from 'node:assert/strict'
import worker, { handleContact } from './worker.mjs'

const env = {
  ALLOWED_ORIGINS: 'https://ruby9264.github.io',
  RESEND_API_KEY: 'test-only-key',
  CONTACT_FROM: 'Moon Station <contact@example.com>',
  CONTACT_TO: 'ruby@example.com',
  CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
}
const valid = () => ({ name: 'Test Visitor', email: 'visitor@example.com', subject: 'Internship', message: 'A test message about an internship.', website: '', startedAt: Date.now() - 5000, requestId: crypto.randomUUID() })
function request(body = valid(), options = {}) {
  return new Request('https://contact.example.com/contact', {
    method: 'POST',
    headers: { Origin: env.ALLOWED_ORIGINS, 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.1', ...options.headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}
const accepted = async () => Response.json({ id: 'test-message-id' })
const forbiddenSend = () => { throw new Error('The provider must not be called') }

test('sends to the fixed inbox, uses reply_to, keeps untrusted content plain text', async () => {
  const message = valid()
  message.message = '<script>alert("test")</script> A message.'
  let sent
  const response = await handleContact(request(message), env, async (url, init) => {
    assert.equal(url, 'https://api.resend.com/emails')
    sent = JSON.parse(init.body)
    return accepted()
  })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.deepEqual(sent.to, [env.CONTACT_TO])
  assert.equal(sent.reply_to, message.email)
  assert.ok(sent.text.includes(message.message))
  assert.equal(sent.html, undefined)
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), env.ALLOWED_ORIGINS)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
})

test('provider failures never report success or expose provider details', async () => {
  for (const send of [async () => Response.json({ error: 'private-provider-detail' }, { status: 500 }), async () => Response.json({}), async () => { throw new Error('secret') }]) {
    const response = await handleContact(request(), env, send)
    assert.ok(response.status >= 500)
    const body = await response.text()
    assert.ok(!body.includes('private-provider-detail') && !body.includes('secret'))
    assert.equal(JSON.parse(body).ok, false)
  }
})

test('identical retries reuse the provider idempotency key; edited messages change it', async () => {
  const keys = []
  const send = async (_, init) => { keys.push(init.headers['Idempotency-Key']); return accepted() }
  const message = valid()
  await handleContact(request(message), env, send)
  await handleContact(request(message), env, send)
  await handleContact(request({ ...message, message: 'An edited message with different content.' }), env, send)
  assert.equal(keys[0], keys[1])
  assert.notEqual(keys[1], keys[2])
})

test('rejects missing, foreign and suffix-spoofed origins', async () => {
  for (const origin of ['', 'https://attacker.example', 'https://ruby9264.github.io.attacker.example']) {
    const response = await handleContact(request(valid(), { headers: { Origin: origin } }), env, forbiddenSend)
    assert.equal(response.status, 403)
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), null)
  }
})

test('CORS preflight and unsupported methods', async () => {
  for (const [method, status] of [['OPTIONS', 204], ['GET', 405]]) {
    const response = await handleContact(new Request('https://example.com/contact', { method, headers: { Origin: env.ALLOWED_ORIGINS } }), env, forbiddenSend)
    assert.equal(response.status, status)
  }
})

test('rate limit responds with Retry-After and does not send', async () => {
  const response = await handleContact(request(), { ...env, CONTACT_RATE_LIMITER: { limit: async () => ({ success: false }) } }, forbiddenSend)
  assert.equal(response.status, 429)
  assert.equal(response.headers.get('Retry-After'), '60')
})

test('missing credentials or rate binding fail closed', async () => {
  for (const field of ['RESEND_API_KEY', 'CONTACT_FROM', 'CONTACT_TO', 'CONTACT_RATE_LIMITER']) {
    assert.equal((await handleContact(request(), { ...env, [field]: undefined }, forbiddenSend)).status, 503)
  }
})

test('rejects malformed JSON, wrong content types and oversized bodies', async () => {
  assert.equal((await handleContact(request('{'), env, forbiddenSend)).status, 400)
  assert.equal((await handleContact(request(valid(), { headers: { 'Content-Type': 'text/plain' } }), env, forbiddenSend)).status, 415)
  assert.equal((await handleContact(request('x'.repeat(12001)), env, forbiddenSend)).status, 413)
})

test('validates all fields and rejects honeypot, fast submissions and injection', async () => {
  const invalid = [
    { name: '' }, { name: 'x'.repeat(61) }, { name: 'Ruby\r\nBcc: someone' },
    { email: 'bad-email' }, { email: 'a@b.com\r\nBcc: someone' },
    { subject: 'arbitrary subject' }, { message: 'short' }, { message: 'x'.repeat(1501) },
    { website: 'https://spam.example' }, { startedAt: Date.now() }, { startedAt: 1 },
    { startedAt: 'yesterday' }, { requestId: 'invalid' }, { email: 123 },
  ]
  for (const fields of invalid) {
    assert.equal((await handleContact(request({ ...valid(), ...fields }), env, forbiddenSend)).status, 422, JSON.stringify(fields))
  }
  assert.equal((await handleContact(request('null'), env, forbiddenSend)).status, 422)
})

test('Cloudflare entrypoint does not mistake ExecutionContext for the fetch function', async () => {
  const original = globalThis.fetch
  globalThis.fetch = accepted
  try {
    assert.equal((await worker.fetch(request(), env, { waitUntil() {} })).status, 200)
  } finally { globalThis.fetch = original }
})
