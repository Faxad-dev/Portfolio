import 'dotenv/config'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nodemailer from 'nodemailer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT) || 3000
const RECIPIENT_EMAIL = (process.env.CONTACT_TO_EMAIL || 'faadaali.98@gmail.com').trim()

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX_REQUESTS = 6
const rateHits = new Map<string, number[]>()

const stripHeaderBreaks = (value: string) => value.replace(/[\r\n]+/g, ' ').trim()

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254

const hasResend = () => Boolean(process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim())
const hasSmtp = () =>
  Boolean(process.env.SMTP_USER && process.env.SMTP_USER.trim() && process.env.SMTP_PASS && process.env.SMTP_PASS.trim())

const isRateLimited = (ip: string): boolean => {
  const now = Date.now()
  const recent = (rateHits.get(ip) || []).filter(ts => now - ts < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateHits.set(ip, recent)
    return true
  }
  recent.push(now)
  rateHits.set(ip, recent)
  return false
}

async function startServer() {
  const app = express()
  app.set('trust proxy', 1)
  app.use(express.json({ limit: '32kb' }))

  app.get('/api/contact/status', (_req, res) => {
    res.json({ directDeliveryReady: hasResend() || hasSmtp() })
  })

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown'
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, message: 'Too many messages sent recently. Please wait a few minutes or use Gmail below.' })
      return
    }

    const body = req.body as Record<string, unknown> | undefined
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid request payload.' })
      return
    }

    // Honeypot check to quietly absorb automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.json({ ok: true })
      return
    }

    const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : ''
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : ''
    const subject = typeof body.subject === 'string' ? stripHeaderBreaks(body.subject) : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ ok: false, message: 'Please enter your name (2–100 characters).' })
      return
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, message: 'Please enter a valid email address.' })
      return
    }
    if (subject.length > 160) {
      res.status(400).json({ ok: false, message: 'Subject must be 160 characters or fewer.' })
      return
    }
    if (message.length < 5 || message.length > 4000) {
      res.status(400).json({ ok: false, message: 'Please enter a message between 5 and 4000 characters.' })
      return
    }

    const cleanSubject = subject || `Portfolio message from ${name}`
    const textBody = `New message from your portfolio\n\nFrom: ${name} <${email}>\nSubject: ${cleanSubject}\n\n${message}\n`
    const htmlBody = `
      <div style="font-family: system-ui, -apple-system, sans-serif; color: #171412; max-width: 600px; line-height: 1.6;">
        <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #77716e;">Portfolio Contact Inquiry</p>
        <h2 style="margin: 8px 0 16px;">${escapeHtml(cleanSubject)}</h2>
        <p style="margin: 0 0 12px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <div style="padding: 16px; background: #f6f4f0; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `

    if (hasResend()) {
      try {
        const fromAddress = (process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>').trim()
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [RECIPIENT_EMAIL],
            reply_to: email,
            subject: cleanSubject,
            text: textBody,
            html: htmlBody
          })
        })

        if (!response.ok) {
          res.status(502).json({
            ok: false,
            configured: true,
            message: 'Email relay rejected the request. Please verify your Resend domain or use Send via Gmail below.'
          })
          return
        }

        res.json({ ok: true, message: `Delivered directly to ${RECIPIENT_EMAIL}.` })
        return
      } catch {
        res.status(502).json({
          ok: false,
          configured: true,
          message: 'Network issue contacting email provider. Please use Send via Gmail below.'
        })
        return
      }
    }

    if (hasSmtp()) {
      try {
        const user = process.env.SMTP_USER!.trim()
        const pass = process.env.SMTP_PASS!.trim()
        const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim()
        const port = Number(process.env.SMTP_PORT) || 465
        const fromAddress = (process.env.CONTACT_FROM_EMAIL || user).trim()

        const transporter = nodemailer.createTransport({
          host,
          port,
          secure: port === 465,
          auth: { user, pass }
        })

        await transporter.sendMail({
          from: `"${name.replace(/"/g, '')} via Portfolio" <${fromAddress}>`,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject: cleanSubject,
          text: textBody,
          html: htmlBody
        })

        res.json({ ok: true, message: `Delivered directly to ${RECIPIENT_EMAIL}.` })
        return
      } catch {
        res.status(502).json({
          ok: false,
          configured: true,
          message: 'SMTP delivery failed. Check your App Password in Secrets or use Send via Gmail below.'
        })
        return
      }
    }

    res.status(503).json({
      ok: false,
      configured: false,
      message: 'Direct server email is not configured yet. Use Send via Gmail below to send immediately.'
    })
  })

  const distDir = path.resolve(__dirname, 'dist')
  const isProdRuntime =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' && fs.existsSync(path.join(distDir, 'index.html')))

  if (!isProdRuntime) {
    const { createServer: createViteServer } = await import('vite')
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    })
    app.use(vite.middlewares)
  } else {
    app.use(express.static(distDir))
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'))
    })
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`)
  })
}

startServer().catch(err => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
