import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { User } from 'firebase/auth'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, LogOutIcon, MailIcon, SendIcon, XIcon } from 'lucide-react'
import { PROFILE } from '@/src/data/portfolio'

const loadGmailAuth = () => import('@/src/lib/gmailAuth')

type SubmitStep = 'compose' | 'confirm' | 'sending' | 'sent' | 'error'

function GoogleSignInButton({
  onClick,
  disabled,
  label = 'Sign in with Google'
}: {
  onClick: () => void
  disabled?: boolean
  label?: string
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      className='inline-flex h-10 shrink-0 cursor-pointer items-center gap-3 rounded-[4px] border border-[#747775] bg-white px-3.5 text-[14px] font-medium tracking-[0.01em] whitespace-nowrap text-[#1f1f1f] transition-colors hover:bg-[#f7f8f8] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
    >
      <svg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' className='h-[18px] w-[18px] shrink-0'>
        <path
          fill='#EA4335'
          d='M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'
        />
        <path
          fill='#4285F4'
          d='M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'
        />
        <path
          fill='#FBBC05'
          d='M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z'
        />
        <path
          fill='#34A853'
          d='M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'
        />
        <path fill='none' d='M0 0h48v48H0z' />
      </svg>
      <span>{label}</span>
    </button>
  )
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)

  const [authUser, setAuthUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [needsAuth, setNeedsAuth] = useState(true)
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [step, setStep] = useState<SubmitStep>('compose')
  const [statusNote, setStatusNote] = useState('')

  useEffect(() => {
    if (!composerOpen) return
    let active = true
    let unsubscribe: (() => void) | undefined

    loadGmailAuth().then(({ initAuth }) => {
      if (!active) return
      unsubscribe = initAuth(
        (user, token) => {
          setAuthUser(user)
          setAccessToken(token)
          setNeedsAuth(false)
        },
        user => {
          setAuthUser(user)
          setAccessToken(null)
          setNeedsAuth(true)
        }
      )
    })

    return () => {
      active = false
      unsubscribe?.()
    }
  }, [composerOpen])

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
    if (step === 'sent' || step === 'error') {
      setStep('compose')
      setStatusNote('')
    }
    setComposerOpen(true)
  }

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true)
    setStatusNote('')
    try {
      const { googleSignIn } = await loadGmailAuth()
      const result = await googleSignIn()
      setAuthUser(result.user)
      setAccessToken(result.accessToken)
      setNeedsAuth(false)
      if (!senderName.trim() && result.user.displayName) {
        setSenderName(result.user.displayName)
      }
      if (!senderEmail.trim() && result.user.email) {
        setSenderEmail(result.user.email)
      }
      if (step === 'error') {
        setStep('compose')
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in with Google.'
      if (!msg.includes('popup-closed-by-user')) {
        setStatusNote(msg)
      }
    } finally {
      setIsLoggingIn(false)
    }
  }

  const handleLogout = async () => {
    const { logout } = await loadGmailAuth()
    await logout()
    setAuthUser(null)
    setAccessToken(null)
    setNeedsAuth(true)
    setStep('compose')
    setStatusNote('')
  }

  const buildMailLinks = () => {
    const cleanSubject = subject.trim() || `Portfolio Inquiry${senderName.trim() ? ` from ${senderName.trim()}` : ''}`
    const bodyLines = [
      message.trim(),
      '',
      senderName.trim() || senderEmail.trim()
        ? `— ${[senderName.trim(), senderEmail.trim()].filter(Boolean).join(' · ')}`
        : ''
    ]
      .filter((line, index, arr) => !(line === '' && arr[index - 1] === ''))
      .join('\n')

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`

    return { cleanSubject, bodyLines, gmailUrl, mailtoUrl }
  }

  const handleCopyDraft = async () => {
    const { cleanSubject, bodyLines } = buildMailLinks()
    const formatted = `To: ${PROFILE.email}\nSubject: ${cleanSubject}\n\n${bodyLines}`
    try {
      await navigator.clipboard.writeText(formatted)
      setCopiedMessage(true)
      window.setTimeout(() => setCopiedMessage(false), 2200)
    } catch {
      setCopiedMessage(false)
    }
  }

  const handlePrepareConfirm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { getAccessToken } = await loadGmailAuth()
    const token = accessToken || getAccessToken()
    if (!authUser?.email || !token || needsAuth) {
      setStep('error')
      setStatusNote('Please sign in with Google above first so your message can be sent directly from your email.')
      return
    }
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setStep('error')
      setStatusNote('Please fill in your name, email address, and message.')
      return
    }
    setStatusNote('')
    setStep('confirm')
  }

  const handleConfirmedSend = async () => {
    const { getAccessToken, sendGmailMessage } = await loadGmailAuth()
    const token = accessToken || getAccessToken()
    if (!authUser?.email || !token) {
      setNeedsAuth(true)
      setStep('error')
      setStatusNote('Your Google sign-in session expired. Please sign in with Google again to send.')
      return
    }

    setStep('sending')
    setStatusNote('')

    try {
      await sendGmailMessage({
        accessToken: token,
        to: PROFILE.email,
        fromEmail: authUser.email,
        senderName: senderName.trim(),
        contactEmail: senderEmail.trim(),
        subject: subject.trim() || `Portfolio Collaboration from ${senderName.trim()}`,
        message: message.trim()
      })

      setStep('sent')
      setStatusNote(`Sent directly from ${authUser.email} to ${PROFILE.email}.`)
      setSubject('')
      setMessage('')
    } catch (error) {
      const status = (error as { status?: number })?.status
      if (status === 401 || status === 403) {
        setNeedsAuth(true)
        setAccessToken(null)
        setStep('error')
        setStatusNote('Gmail permission is required or expired. Please click Sign in with Google again and allow sending.')
        return
      }
      setStep('error')
      setStatusNote(error instanceof Error ? error.message : 'Unable to send email right now. Please try again.')
    }
  }

  const { cleanSubject, gmailUrl, mailtoUrl } = buildMailLinks()

  const links = [
    { label: 'GitHub · Faxad-dev', href: PROFILE.githubUrl },
    { label: 'LinkedIn · Fahad Akhtar', href: PROFILE.linkedinUrl },
    { label: 'Instagram · @fz_0.0', href: PROFILE.instagramUrl },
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
              Interested in collaborating on React and TypeScript interfaces, computer vision prototypes, or developer
              tooling? Click my email to sign in and send your collaboration message directly inside this page.
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-3'>
              <button
                type='button'
                onClick={openComposer}
                aria-label={`Send an email to ${PROFILE.email}`}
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
            Fahad Akhtar (fatherindigogugul · {PROFILE.handle}) · {PROFILE.location}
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
                  Send To · {PROFILE.email}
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

            {step === 'sent' ? (
              <div className='mt-6 space-y-5'>
                <div className='rounded-[8px] border border-[#171412]/12 bg-[#efe9df] p-5'>
                  <p className='font-editorial-display text-[1.15rem] font-black tracking-[-0.015em] text-[#171412] uppercase'>
                    Email Sent
                  </p>
                  <p className='mt-2 text-[14.5px] leading-[1.6] text-[#171412]/80'>{statusNote}</p>
                </div>

                <div className='flex flex-wrap items-center justify-end gap-3'>
                  <button
                    type='button'
                    onClick={() => {
                      setStep('compose')
                      setStatusNote('')
                    }}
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
            ) : step === 'confirm' || step === 'sending' ? (
              <div className='mt-6 space-y-5'>
                <div className='rounded-[10px] border border-[#171412]/15 bg-[#fbf9f5] p-5'>
                  <p className='font-editorial-mono text-[11px] font-semibold tracking-[0.16em] text-[#ff4829] uppercase'>
                    Confirm Email Before Sending
                  </p>
                  <dl className='mt-3 space-y-2 text-[13.5px]'>
                    <div className='flex flex-wrap justify-between gap-2 border-b border-[#171412]/8 pb-2'>
                      <dt className='text-[#77716e]'>From (Signed-in Gmail)</dt>
                      <dd className='font-medium text-[#171412]'>{authUser?.email}</dd>
                    </div>
                    <div className='flex flex-wrap justify-between gap-2 border-b border-[#171412]/8 pb-2'>
                      <dt className='text-[#77716e]'>Reply-To (Entered Email)</dt>
                      <dd className='font-medium text-[#171412]'>{senderEmail}</dd>
                    </div>
                    <div className='flex flex-wrap justify-between gap-2 border-b border-[#171412]/8 pb-2'>
                      <dt className='text-[#77716e]'>To</dt>
                      <dd className='font-medium text-[#171412]'>{PROFILE.email}</dd>
                    </div>
                    <div className='flex flex-wrap justify-between gap-2 border-b border-[#171412]/8 pb-2'>
                      <dt className='text-[#77716e]'>Subject</dt>
                      <dd className='font-medium text-[#171412]'>{cleanSubject}</dd>
                    </div>
                  </dl>
                  <p className='mt-3 text-[13.5px] leading-[1.6] whitespace-pre-wrap text-[#171412]/80'>{message}</p>
                </div>

                <div className='flex flex-wrap items-center justify-end gap-3'>
                  <button
                    type='button'
                    disabled={step === 'sending'}
                    onClick={() => setStep('compose')}
                    className='cursor-pointer rounded-full border border-[#171412]/25 px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:border-[#171412] disabled:opacity-50'
                  >
                    Cancel / Edit
                  </button>
                  <button
                    type='button'
                    disabled={step === 'sending'}
                    onClick={handleConfirmedSend}
                    className='inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ff4829] px-6 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-opacity hover:opacity-90 disabled:opacity-55'
                  >
                    <SendIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    {step === 'sending' ? 'Sending Email...' : 'Confirm & Send Email'}
                  </button>
                </div>
              </div>
            ) : (
              <div className='mt-6 space-y-5'>
                {/* Google Sender Sign-In Bar */}
                <div className='rounded-[8px] border border-[#171412]/12 bg-[#fbf9f5] p-4'>
                  {needsAuth || !authUser?.email ? (
                    <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                      <div>
                        <p className='font-editorial-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#ff4829] uppercase'>
                          Step 1 · Sign in to Send From Your Gmail
                        </p>
                        <p className='mt-1 text-[13px] text-[#171412]/75'>
                          Sign in with Google so the email sends directly from your account inside this page.
                        </p>
                      </div>
                      <GoogleSignInButton
                        onClick={handleGoogleLogin}
                        disabled={isLoggingIn}
                        label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                      />
                    </div>
                  ) : (
                    <div className='flex flex-wrap items-center justify-between gap-3'>
                      <div>
                        <p className='font-editorial-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#77716e] uppercase'>
                          Sending From Your Signed-In Gmail
                        </p>
                        <p className='mt-0.5 text-[14px] font-semibold text-[#171412]'>{authUser.email}</p>
                      </div>
                      <button
                        type='button'
                        onClick={handleLogout}
                        className='inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#171412]/20 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
                      >
                        <LogOutIcon className='h-3 w-3' strokeWidth={2} />
                        Switch Account
                      </button>
                    </div>
                  )}
                </div>

                <form onSubmit={handlePrepareConfirm} className='space-y-4'>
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

                  {(step === 'error' || statusNote) && (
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
                        className='inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                      >
                        <MailIcon className='h-3.5 w-3.5' strokeWidth={2} />
                        Gmail Tab
                      </a>

                      <a
                        href={mailtoUrl}
                        className='inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                      >
                        Mail App
                      </a>

                      <button
                        type='button'
                        onClick={handleCopyDraft}
                        className='inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11.5px] font-medium tracking-[0.06em] whitespace-nowrap text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                      >
                        {copiedMessage ? (
                          <>
                            <CheckIcon className='h-3.5 w-3.5 text-[#ff4829]' strokeWidth={2} />
                            Copied
                          </>
                        ) : (
                          <>
                            <CopyIcon className='h-3.5 w-3.5' strokeWidth={2} />
                            Copy Draft
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type='submit'
                      className='inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#ff4829] px-6 py-3 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
                    >
                      <SendIcon className='h-3.5 w-3.5' strokeWidth={2} />
                      Review &amp; Send
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
