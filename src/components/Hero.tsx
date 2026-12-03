import { useEffect, useState } from 'react'
import { ArrowDownRight, Download, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { PROFILE } from '@/src/data/portfolio'

function useTypingRole(roles: string[], disabled: boolean) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(disabled ? roles[0].length : 0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (disabled) return
    const current = roles[roleIndex]

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), 1700)
      return () => window.clearTimeout(pause)
    }

    if (deleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }, 280)
      return () => window.clearTimeout(next)
    }

    const step = window.setTimeout(
      () => setCharCount((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 34 : 58
    )
    return () => window.clearTimeout(step)
  }, [charCount, deleting, disabled, roleIndex, roles])

  if (disabled) return roles[0]
  return roles[roleIndex].slice(0, charCount)
}

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const typedRole = useTypingRole(PROFILE.roles, prefersReducedMotion)
  const [avatarLoaded, setAvatarLoaded] = useState(true)

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] rounded-full bg-cyan-400/8 blur-[110px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            {PROFILE.degree} · {PROFILE.university}
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.fullName}
          </h1>

          <div
            className="mt-4 flex min-h-[2.25rem] items-center font-mono text-base text-sky-300 sm:text-lg"
            aria-live="polite"
          >
            <span>{typedRole}</span>
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-sky-400"
              />
            )}
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-[#0a0d14] shadow-[0_0_28px_-6px_rgba(56,189,248,0.75)] transition-all hover:bg-sky-300"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.cvUrl}
              download="Fahad-Akhtar-CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111622]/80 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-400/50 hover:text-sky-200"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-200 transition-all hover:border-sky-300 hover:bg-sky-400/20"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111622]/80 text-slate-300 transition-all hover:border-sky-400/45 hover:text-sky-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111622]/80 text-slate-300 transition-all hover:border-sky-400/45 hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111622]/80 text-slate-300 transition-all hover:border-sky-400/45 hover:text-sky-300"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.orcidUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="ORCID academic profile"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 bg-[#111622]/80 px-3 font-mono text-xs font-medium text-slate-300 transition-all hover:border-sky-400/45 hover:text-sky-300"
            >
              ORCID
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-sky-400/20 blur-3xl"
            />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-sky-400/55 bg-[#111622] p-1.5 shadow-[0_0_52px_-10px_rgba(56,189,248,0.5)] sm:h-76 sm:w-76">
              {avatarLoaded ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt="Portrait of Fahad Akhtar"
                  width={480}
                  height={480}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarLoaded(false)}
                  className="h-full w-full rounded-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-900 font-mono text-4xl font-semibold text-sky-300">
                  FA
                </div>
              )}
            </div>

            <div className="glass-surface mt-5 rounded-xl px-4 py-2.5 text-center shadow-lg">
              <p className="font-mono text-xs text-slate-300">
                {PROFILE.location} · <span className="text-sky-300">{PROFILE.handle}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
