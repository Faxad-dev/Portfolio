import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send
} from 'lucide-react'
import { motion } from 'motion/react'
import { PROFILE } from '@/src/data/portfolio'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

interface FieldErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: ''
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)
  const [copied, setCopied] = useState(false)

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    const cleanSubject = form.subject.trim()
    const cleanMessage = form.message.trim()

    if (cleanName.length < 2) {
      next.name = 'Please enter at least 2 characters for your name.'
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      next.email = 'Please enter a valid email address.'
    }
    if (cleanSubject.length < 2) {
      next.subject = 'Please add a short subject line.'
    }
    if (cleanMessage.length < 10) {
      next.message = 'Message must be at least 10 characters.'
    }

    return next
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatusMessage(null)

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website
        })
      })

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null

      if (!response.ok || !data?.ok) {
        setStatusMessage({
          type: 'error',
          text:
            data?.message ||
            'Could not send message right now. Please try again or email directly.'
        })
        return
      }

      setStatusMessage({
        type: 'success',
        text: data.message || 'Message sent!'
      })
      setForm(INITIAL_FORM)
      setErrors({})
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error while sending your message. Please try again shortly.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">Contact</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start a conversation.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Have a project, collaboration, or engineering role in mind? Send a message directly to my inbox.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <h3 className="text-lg font-semibold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Messages from the form arrive straight in my inbox with your email set as Reply-To for quick follow-up.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#0a0d14]/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Email
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-sky-200 break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0a0d14]/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Location
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-slate-200">
                    <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{PROFILE.location} · {PROFILE.university}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/45 hover:text-sky-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/45 hover:text-sky-300"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/45 hover:text-sky-300"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </motion.aside>

          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-surface rounded-2xl p-6 sm:p-8"
          >
            {/* Hidden honeypot field to catch automated bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#0a0d14]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#0a0d14]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                placeholder="Project inquiry, internship, or collaboration"
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }))
                }}
                aria-invalid={Boolean(errors.subject)}
                className="mt-2 w-full rounded-xl border border-white/12 bg-[#0a0d14]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={4000}
                placeholder="Tell me about your project, timeline, or question (min 10 characters)..."
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                }}
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-[#0a0d14]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  statusMessage.type === 'success'
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-slate-400">
                Delivered via Nodemailer SMTP
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-w-[168px] items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-[#0a0d14] shadow-[0_0_26px_-6px_rgba(56,189,248,0.75)] transition-all hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
