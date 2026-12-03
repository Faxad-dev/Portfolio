import nodemailer from 'nodemailer'

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX_REQUESTS = 3
const rateStore = globalThis.__portfolioRateStore ?? new Map()
globalThis.__portfolioRateStore = rateStore

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(ip) {
  const now = Date.now()
  const recentHits = (rateStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (recentHits.length >= RATE_MAX_REQUESTS) {
    rateStore.set(ip, recentHits)
    return true
  }
  recentHits.push(now)
  rateStore.set(ip, recentHits)
  return false
}

function stripHeaderBreaks(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim()
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseBody(req) {
  if (!req.body) return null
  if (typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body)
    } catch {
      return null
    }
  }
  return null
}

function buildAdminHtml({ name, email, subject, message, timestamp }) {
  return `
    <div style="background:#0a0d14;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e2e8f0;">
      <div style="max-width:600px;margin:0 auto;background:#111622;border:1px solid rgba(56,189,248,0.22);border-radius:14px;overflow:hidden;">
        <div style="padding:22px 26px;border-bottom:1px solid rgba(255,255,255,0.08);background:linear-gradient(135deg,rgba(56,189,248,0.12),rgba(17,22,34,0.9));">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#38bdf8;">Portfolio Inquiry · Faxad-dev</p>
          <h1 style="margin:0;font-size:20px;line-height:1.35;color:#f8fafc;">${escapeHtml(subject)}</h1>
        </div>
        <div style="padding:24px 26px;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:14px;">
            <tr>
              <td style="padding:6px 0;color:#94a3b8;width:96px;vertical-align:top;">From</td>
              <td style="padding:6px 0;color:#f8fafc;font-weight:600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#94a3b8;vertical-align:top;">Reply-To</td>
              <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#94a3b8;vertical-align:top;">Received</td>
              <td style="padding:6px 0;color:#cbd5e1;">${escapeHtml(timestamp)}</td>
            </tr>
          </table>
          <div style="padding:16px 18px;background:#0a0d14;border:1px solid rgba(255,255,255,0.08);border-radius:10px;white-space:pre-wrap;line-height:1.65;font-size:14px;color:#e2e8f0;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  `
}

function buildAutoReplyHtml({ name, subject }) {
  return `
    <div style="background:#0a0d14;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e2e8f0;">
      <div style="max-width:560px;margin:0 auto;background:#111622;border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:26px;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#38bdf8;">Confirmation · Fahad Akhtar</p>
        <h2 style="margin:0 0 14px;font-size:19px;color:#f8fafc;">Thanks for reaching out, ${escapeHtml(name)}.</h2>
        <p style="margin:0 0 12px;font-size:14px;line-height:1.65;color:#cbd5e1;">
          I received your portfolio message regarding <strong>${escapeHtml(subject)}</strong> and will reply directly as soon as possible.
        </p>
        <p style="margin:18px 0 0;font-size:13px;color:#94a3b8;">Best regards,<br />Fahad Akhtar (Faxad-dev)</p>
      </div>
    </div>
  `
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, message: 'Method not allowed. Use POST.' })
  }

  const clientIp = getClientIp(req)
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      message: 'Rate limit exceeded. Maximum 3 messages per 10 minutes. Please try again shortly.'
    })
  }

  const body = parseBody(req)
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON request body.' })
  }

  // Silently accept honeypot-triggered bot submissions without dispatching email
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, message: 'Message sent!' })
  }

  const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : ''
  const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : ''
  const subject = typeof body.subject === 'string' ? stripHeaderBreaks(body.subject) : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ ok: false, message: 'Please enter your name (2–100 characters).' })
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, message: 'Please enter a valid email address.' })
  }
  if (subject.length < 2 || subject.length > 150) {
    return res.status(400).json({ ok: false, message: 'Please enter a subject (2–150 characters).' })
  }
  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({ ok: false, message: 'Message must be between 10 and 4000 characters.' })
  }

  const emailUser = process.env.EMAIL_USER?.trim()
  const emailPass = process.env.EMAIL_PASS?.trim()
  const adminEmail = (process.env.ADMIN_EMAIL || emailUser || '').trim()

  if (!emailUser || !emailPass || !adminEmail) {
    return res.status(500).json({
      ok: false,
      message: 'Email service is not configured yet. Please set EMAIL_USER, EMAIL_PASS, and ADMIN_EMAIL.'
    })
  }

  const timestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC'
  }) + ' UTC'

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass
      }
    })

    const safeDisplayName = name.replace(/"/g, '')

    await transporter.sendMail({
      from: `"${safeDisplayName} via Portfolio" <${emailUser}>`,
      to: adminEmail,
      replyTo: email,
      subject: `New Portfolio Message: ${subject}`,
      text: `New Portfolio Message: ${subject}\n\nFrom: ${name} <${email}>\nReceived: ${timestamp}\n\n${message}`,
      html: buildAdminHtml({ name, email, subject, message, timestamp })
    })

    if (process.env.SEND_AUTO_REPLY === 'true') {
      try {
        await transporter.sendMail({
          from: `"Fahad Akhtar" <${emailUser}>`,
          to: email,
          subject: `Re: ${subject} — Message Received`,
          text: `Hi ${name},\n\nThanks for reaching out via my portfolio. I received your message regarding "${subject}" and will reply soon.\n\nBest,\nFahad Akhtar`,
          html: buildAutoReplyHtml({ name, subject })
        })
      } catch {
        // Non-fatal: admin delivery succeeded
      }
    }

    return res.status(200).json({ ok: true, message: 'Message sent!' })
  } catch (error) {
    console.error('Contact SMTP error:', error)
    return res.status(500).json({
      ok: false,
      message: 'Unable to send your message right now. Please try again or email directly.'
    })
  }
}
