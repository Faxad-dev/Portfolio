import { Code2, Database, Server, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { SKILL_CATEGORIES, type SkillCategory } from '@/src/data/portfolio'

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Code2> = {
  frontend: Code2,
  backend: Server,
  vision: Database,
  tools: Wrench
}

export function Skills() {
  return (
    <section id="skills" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">Skills</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-stack capability backed by computer vision and systems study.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Grouped across frontend engineering, backend APIs, vision pipelines, and deployment tooling.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-4">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-slate-100">{item.name}</span>
                        <span className="font-mono text-xs text-sky-300 tabular-nums">
                          {item.level}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
