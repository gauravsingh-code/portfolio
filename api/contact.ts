// POST /api/contact — validates the contact form, renders the HTML template and sends it over SMTP.
// Runs on the server only (Vercel Function in production, Vite middleware in `npm run dev`),
// so the SMTP password in the environment is never sent to the browser.
//
// Environment variables (put them in .env.local locally, and in Vercel -> Settings -> Environment Variables):
//   SMTP_HOST  e.g. smtp.gmail.com
//   SMTP_PORT  465 (SSL) or 587 (STARTTLS)
//   SMTP_USER  your full email address
//   SMTP_PASS  for Gmail: a 16-character App Password, not your normal password
//   MAIL_TO    where messages go (optional, defaults to SMTP_USER)

import nodemailer from 'nodemailer'
import { renderContactHtml, renderContactSubject, renderContactText, type ContactMessage } from './_contactTemplate.js'

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return json(400, { error: 'Invalid request.' })
  }

  // Honeypot: real visitors never see or fill the "company" field; bots usually do.
  if (clean(body.company, 200)) return json(200, { ok: true })

  // Strip line breaks from single-line fields so they can't inject email headers.
  const name = clean(body.name, 100).replace(/[\r\n]+/g, ' ')
  const email = clean(body.email, 200).replace(/[\r\n]+/g, '')
  const message = clean(body.message, 5000)
  const page = clean(body.page, 500)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { error: 'Please fill in your name, a valid email and a message.' })
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[contact] SMTP_HOST, SMTP_USER and SMTP_PASS must be set')
    return json(500, { error: 'Email is not configured yet.' })
  }

  const port = Number(SMTP_PORT) || 465
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })

  const data: ContactMessage = {
    name,
    email,
    message,
    page,
    time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }),
  }

  try {
    await transporter.sendMail({
      from: { name: 'Portfolio Contact', address: SMTP_USER },
      to: MAIL_TO || SMTP_USER,
      replyTo: { name, address: email },
      subject: renderContactSubject(data),
      text: renderContactText(data),
      html: renderContactHtml(data),
    })
    return json(200, { ok: true })
  } catch (err) {
    console.error('[contact] sending failed:', err)
    return json(502, { error: 'Could not send your message right now.' })
  }
}
