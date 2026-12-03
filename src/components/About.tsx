import { GraduationCap, MapPin, Terminal } from 'lucide-react'
import { motion } from 'motion/react'
import { PROFILE, QUICK_STATS } from '@/src/data/portfolio'

export function About() {
  return (
    <section id="about" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">About</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Grounded in systems, focused on shipping useful software.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="glass-surface rounded-2xl p-6 sm:p-8"
          >
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {PROFILE.bioLead}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
              {PROFILE.bioBody}
            </p>

            <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Education
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{PROFILE.degree}</p>
                  <p className="text-xs text-slate-400">{PROFILE.university}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Location &amp; Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{PROFILE.location}</p>
                  <p className="text-xs text-slate-400">Web Apps · Computer Vision · Security</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="grid grid-cols-2 gap-4"
          >
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold tracking-tight text-sky-300 tabular-nums sm:text-4xl">
                    {stat.value}
                  </span>
                  <Terminal className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{stat.detail}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
