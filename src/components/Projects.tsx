import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Github, Layers, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import {
  PROJECT_FILTERS,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory
} from '@/src/data/portfolio'

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <section id="projects" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">Projects</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected engineering work.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isSelected
                      ? 'border border-sky-400/50 bg-sky-400/15 text-sky-200 shadow-[0_0_18px_-6px_rgba(56,189,248,0.65)]'
                      : 'border border-white/10 bg-[#111622]/75 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-surface glass-surface-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-video w-full overflow-hidden bg-slate-950 text-left"
                aria-label={`Open details for ${project.title}`}
              >
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0d14]/85 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#0a0d14]/80 px-2.5 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
                  {project.index} · {project.categoryLabel}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">{project.year}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-sky-400/20 bg-sky-400/8 px-2.5 py-1 font-mono text-[11px] text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/15 px-3 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-400/25 hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-2 font-mono text-xs text-slate-400 transition-colors hover:text-sky-300"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Notes</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sky-400/25 bg-[#0f1522] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0a0d14]/85 text-slate-200 hover:border-sky-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={selectedProject.coverImage}
                  alt={selectedProject.coverAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
                  {selectedProject.index} · {selectedProject.categoryLabel} · {selectedProject.year}
                </p>
                <h3 id="project-modal-title" className="mt-2 text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.architecture}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-300">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:border-sky-400/45"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-[#0a0d14] hover:bg-sky-300"
                    >
                      <span>Open Live Deployment</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
