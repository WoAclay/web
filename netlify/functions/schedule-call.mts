import type { Context, Config } from '@netlify/functions'

// The phone number that should receive a text message whenever someone
// books / applies for a free intro call.
const NOTIFY_NUMBER = '+17029065769'

type Field = { label: string; value: string }

export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  let payload: { fields?: Field[] }
  try {
    payload = await req.json()
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 })
  }

  const fields = Array.isArray(payload.fields) ? payload.fields : []

  // Build a readable text message from the submitted answers.
  const lines = fields
    .filter((f) => f && f.label && String(f.value).trim() !== '')
    .map((f) => `${f.label}: ${f.value}`)

  const message = ['New intro call request — Clay Fitness', '', ...lines].join('\n')

  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const fromNumber = process.env.TWILIO_FROM_NUMBER || process.env.TWILIO_PHONE_NUMBER

  // Without an SMS provider configured we can't deliver the text. Surface a
  // clear, non-fatal signal so the front-end can still confirm the application
  // and the site owner knows what to configure.
  if (!accountSid || !authToken || !fromNumber) {
    console.error(
      'SMS not sent: missing Twilio configuration (TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER).',
    )
    return Response.json(
      { ok: false, delivered: false, reason: 'sms_not_configured' },
      { status: 200 },
    )
  }

  // Send the SMS through Twilio's REST API (no SDK needed).
  const body = new URLSearchParams({
    To: NOTIFY_NUMBER,
    From: fromNumber,
    Body: message,
  })

  const twilioRes = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    },
  )

  if (!twilioRes.ok) {
    const detail = await twilioRes.text()
    console.error('Twilio send failed:', twilioRes.status, detail)
    return Response.json({ ok: false, delivered: false, reason: 'send_failed' }, { status: 502 })
  }

  return Response.json({ ok: true, delivered: true })
}

export const config: Config = {
  path: '/api/schedule-call',
  method: 'POST',
}
