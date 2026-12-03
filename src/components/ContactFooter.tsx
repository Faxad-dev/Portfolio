import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon, SendIcon, XIcon } from 'lucide-react'
import { PROFILE } from '@/src/data/portfolio'

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error'

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [statusNote, setStatusNote] = useState('')

  useEffect(() => {
    if (!composerOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setComposerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [composerOpen])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const openComposer = () => {
    if (status === 'sent' || status === 'error') {
      setStatus('idle')
      setStatusNote('')
    }
    setComposerOpen(true)
  }

  const buildMailLinks = () => {
    const cleanSubject = subject.trim() || `Portfolio Inquiry${senderName.trim() ? ` from ${senderName.trim()}` : ''}`
    const bodyLines = [
      message.trim(),
      '',
      senderName.trim() || senderEmail.trim() ? `— ${[senderName.trim(), senderEmail.trim()].filter(Boolean).join(' · ')}` : ''
    ]
      .filter((line, index, arr) => !(line === '' && arr[index - 1] === ''))
      .join('\n')

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`

    return { gmailUrl, mailtoUrl }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return

    setStatus('sending')
    setStatusNote('')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          _replyto: senderEmail.trim(),
          _subject: subject.trim() || `Portfolio message from ${senderName.trim()}`,
          message: message.trim()
        })
      })

      const data = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null
      const ok = response.ok && (data?.success === true || data?.success === 'true')

      if (!ok) {
        setStatus('error')
        setStatusNote(
          data?.message ||
            'Direct delivery could not complete automatically. Use Send via Gmail below with your message pre-filled.'
        )
        return
      }

      setStatus('sent')
      setStatusNote(
        typeof data?.message === 'string' && data.message.toLowerCase().includes('confirm')
          ? 'Message queued. Please confirm the one-time activation email sent to your inbox so future messages arrive automatically.'
          : `Your message has been delivered to ${PROFILE.email}.`
      )
      setSenderName('')
      setSenderEmail('')
      setSubject('')
      setMessage('')
    } catch {
      setStatus('error')
      setStatusNote(
        'Could not reach the mail relay from this browser. Use Send via Gmail below with your message already filled in.'
      )
    }
  }

  const { gmailUrl, mailtoUrl } = buildMailLinks()

  const links = [
    { label: 'GitHub · Faxad-dev', href: PROFILE.githubUrl },
    { label: 'LinkedIn · Fahad Akhtar', href: PROFILE.linkedinUrl },
    { label: 'Instagram · @m_fahd.938', href: PROFILE.instagramUrl },
    { label: 'ORCID · 0009-0003-8349-7787', href: PROFILE.orcidUrl }
  ]

  return (
    <footer id='contact' className='border-t border-[#171412]/12 bg-[#171412] py-20 text-[#f6f4f0] lg:py-24'>
      <div className='portfolio-wrap'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end'>
          <div className='lg:col-span-7'>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#f6f4f0]/60 uppercase'>
              Direct Inquiry · Open to Collaborations
            </p>
            <h2 className='font-editorial-display mt-4 text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.94] font-black tracking-[-0.03em] uppercase'>
              Let&apos;s Build <span className='text-[#ff4829]'>Together.</span>
            </h2>
            <p className='mt-5 max-w-xl text-[16px] leading-[1.65] font-light text-[#f6f4f0]/75'>
              Interested in collaborating on React and TypeScript interfaces, computer vision prototypes, or developer tooling? Send a message directly to my inbox or connect across GitHub and LinkedIn.
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-3'>
              <button
                type='button'
                onClick={openComposer}
                aria-label={`Send a message to ${PROFILE.email}`}
                className='inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-[#ff4829] px-6 py-3 text-[12.5px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]'
              >
                {PROFILE.email}
                <ArrowUpRightIcon className='h-4 w-4' strokeWidth={2} />
              </button>

              <button
                type='button'
                onClick={handleCopyEmail}
                className='inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#f6f4f0]/30 px-5 py-3 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-colors hover:border-[#f6f4f0] hover:bg-[#f6f4f0] hover:text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]'
              >
                {copied ? (
                  <>
                    <CheckIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className='lg:col-span-5'>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.2em] text-[#f6f4f0]/55 uppercase'>
              Profiles &amp; Records
            </p>
            <ul className='mt-4 divide-y divide-[#f6f4f0]/12 border-t border-[#f6f4f0]/12'>
              {links.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target='_blank'
                    rel='noreferrer'
                    className='flex items-center justify-between py-3.5 text-[14.5px] text-[#f6f4f0]/85 transition-colors hover:text-[#ff4829]'
                  >
                    <span>{link.label}</span>
                    <ArrowUpRightIcon className='h-4 w-4 shrink-0' strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='font-editorial-mono mt-16 flex flex-col gap-4 border-t border-[#f6f4f0]/12 pt-8 text-[11px] tracking-[0.16em] text-[#f6f4f0]/50 uppercase sm:flex-row sm:items-center sm:justify-between'>
          <span>
            Fahad Akhtar ({PROFILE.handle}) · {PROFILE.location}
          </span>
          <a href='#top' className='text-[#f6f4f0]/75 transition-colors hover:text-[#ff4829]'>
            Back to top ↑
          </a>
        </div>
      </div>

      {composerOpen && (
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='contact-modal-title'
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4 backdrop-blur-[2px]'
          onClick={() => setComposerOpen(false)}
        >
          <div
            className='relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-[12px] border border-[#171412]/15 bg-[#f6f4f0] p-6 text-[#171412] shadow-2xl sm:p-8'
            onClick={event => event.stopPropagation()}
          >
            <div className='flex items-start justify-between gap-4 border-b border-[#171412]/12 pb-5'>
              <div>
                <p className='font-editorial-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  To · {PROFILE.email}
                </p>
                <h3
                  id='contact-modal-title'
                  className='font-editorial-display mt-2 text-[clamp(1.5rem,3vw,2.1rem)] leading-none font-black tracking-[-0.025em] text-[#171412] uppercase'
                >
                  Send a <span className='text-[#ff4829]'>Message</span>
                </h3>
              </div>

              <button
                type='button'
                aria-label='Close contact form'
                onClick={() => setComposerOpen(false)}
                className='grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
              >
                <XIcon className='h-4 w-4' strokeWidth={2} />
              </button>
            </div>

            {status === 'sent' ? (
              <div className='mt-6 space-y-5'>
                <div className='rounded-[8px] border border-[#171412]/12 bg-[#efe9df] p-5'>
                  <p className='font-editorial-display text-[1.15rem] font-black tracking-[-0.015em] text-[#171412] uppercase'>
                    Message Sent
                  </p>
                  <p className='mt-2 text-[14.5px] leading-[1.6] text-[#171412]/80'>{statusNote}</p>
                </div>

                <div className='flex flex-wrap items-center justify-end gap-3'>
                  <button
                    type='button'
                    onClick={() => setStatus('idle')}
                    className='cursor-pointer rounded-full border border-[#171412]/25 px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#171412]'
                  >
                    Send Another
                  </button>
                  <button
                    type='button'
                    onClick={() => setComposerOpen(false)}
                    className='cursor-pointer rounded-full bg-[#171412] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-opacity hover:opacity-90'
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='mt-6 space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <div>
                    <label
                      htmlFor='contact-name'
                      className='font-editorial-mono block text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase'
                    >
                      Your Name
                    </label>
                    <input
                      id='contact-name'
                      type='text'
                      required
                      value={senderName}
                      onChange={event => setSenderName(event.target.value)}
                      placeholder='Alex Morgan'
                      className='mt-1.5 w-full rounded-[6px] border border-[#171412]/20 bg-[#fbf9f5] px-3.5 py-2.5 text-[14.5px] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none'
                    />
                  </div>

                  <div>
                    <label
                      htmlFor='contact-email'
                      className='font-editorial-mono block text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase'
                    >
                      Your Email
                    </label>
                    <input
                      id='contact-email'
                      type='email'
                      required
                      value={senderEmail}
                      onChange={event => setSenderEmail(event.target.value)}
                      placeholder='alex@example.com'
                      className='mt-1.5 w-full rounded-[6px] border border-[#171412]/20 bg-[#fbf9f5] px-3.5 py-2.5 text-[14.5px] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none'
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor='contact-subject'
                    className='font-editorial-mono block text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase'
                  >
                    Subject
                  </label>
                  <input
                    id='contact-subject'
                    type='text'
                    value={subject}
                    onChange={event => setSubject(event.target.value)}
                    placeholder='Project collaboration or internship inquiry'
                    className='mt-1.5 w-full rounded-[6px] border border-[#171412]/20 bg-[#fbf9f5] px-3.5 py-2.5 text-[14.5px] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none'
                  />
                </div>

                <div>
                  <label
                    htmlFor='contact-message'
                    className='font-editorial-mono block text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase'
                  >
                    Message
                  </label>
                  <textarea
                    id='contact-message'
                    rows={4}
                    required
                    value={message}
                    onChange={event => setMessage(event.target.value)}
                    placeholder='Tell me about what you are building or how we can work together...'
                    className='mt-1.5 w-full resize-y rounded-[6px] border border-[#171412]/20 bg-[#fbf9f5] px-3.5 py-2.5 text-[14.5px] leading-[1.6] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none'
                  />
                </div>

                {status === 'error' && (
                  <p className='rounded-[6px] border border-[#ff4829]/35 bg-[#ff4829]/8 px-3.5 py-2.5 text-[13px] leading-relaxed text-[#171412]'>
                    {statusNote}
                  </p>
                )}

                <div className='flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/12 pt-5'>
                  <div className='flex flex-wrap items-center gap-3'>
                    <a
                      href={gmailUrl}
                      target='_blank'
                      rel='noreferrer'
                      className='inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap text-[#171412] uppercase underline decoration-[#ff4829] decoration-2 underline-offset-4 transition-colors hover:text-[#ff4829]'
                    >
                      <MailIcon className='h-3.5 w-3.5' strokeWidth={2} />
                      Send via Gmail
                    </a>
                    <a
                      href={mailtoUrl}
                      className='inline-flex shrink-0 items-center gap-1 text-[12px] font-medium tracking-[0.06em] whitespace-nowrap text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                    >
                      Mail App
                      <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    </a>
                  </div>

                  <button
                    type='submit'
                    disabled={status === 'sending'}
                    className='inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#ff4829] px-6 py-3 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
                  >
                    <SendIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
