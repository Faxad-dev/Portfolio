import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '@/src/data/portfolio'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#080a10] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-200">
            © 2026 {PROFILE.fullName} ({PROFILE.handle})
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            Built with React, TypeScript &amp; Tailwind CSS · {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111622] text-slate-300 transition-colors hover:border-sky-400/45 hover:text-sky-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111622] text-slate-300 transition-colors hover:border-sky-400/45 hover:text-sky-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111622] text-slate-300 transition-colors hover:border-sky-400/45 hover:text-sky-300"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Fahad Akhtar"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111622] text-slate-300 transition-colors hover:border-sky-400/45 hover:text-sky-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-400/20 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
