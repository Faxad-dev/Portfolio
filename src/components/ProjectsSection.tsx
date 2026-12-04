import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRightIcon, GithubIcon, LayersIcon, XIcon } from 'lucide-react'
import {
  PROJECT_FILTERS,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory
} from '@/src/data/portfolio'

export function ProjectsSection() {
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
    <section id='projects' className='border-t border-[#171412]/12 bg-[#f6f4f0] py-20 text-[#171412] lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='flex flex-col gap-6 border-b border-[#171412]/12 pb-10 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
              01 · Selected Builds
            </p>
            <h2 className='font-editorial-display mt-3 text-[clamp(2rem,4.5vw,3.6rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase'>
              Featured <span className='text-[#ff4829]'>Projects.</span>
            </h2>
          </div>

          <div
            role='tablist'
            aria-label='Filter projects by category'
            className='flex flex-wrap gap-2'
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type='button'
                  role='tab'
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829] ${
                    isSelected
                      ? 'bg-[#171412] text-[#f6f4f0]'
                      : 'border border-[#171412]/20 bg-transparent text-[#171412] hover:border-[#171412]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className='group flex flex-col overflow-hidden rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] transition-colors hover:border-[#171412]/35'
            >
              <button
                type='button'
                onClick={() => setSelectedProject(project)}
                aria-label={`Open architecture notes for ${project.title}`}
                className='relative aspect-video w-full cursor-pointer overflow-hidden bg-[#efe9df] text-left'
              >
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  loading='lazy'
                  className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                />
                <span className='font-editorial-mono absolute top-3 left-3 rounded-full bg-[#171412]/90 px-3 py-1 text-[10.5px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase'>
                  {project.index} · {project.categoryLabel}
                </span>
              </button>

              <div className='flex flex-1 flex-col p-6'>
                <div className='flex items-baseline justify-between gap-3'>
                  <h3 className='font-editorial-display text-[1.35rem] leading-tight font-black tracking-[-0.02em] text-[#171412] uppercase'>
                    {project.title}
                  </h3>
                  <span className='font-editorial-mono shrink-0 text-[11px] text-[#77716e]'>
                    {project.year}
                  </span>
                </div>

                <p className='mt-3 text-[14.5px] leading-[1.6] text-[#171412]/80'>
                  {project.summary}
                </p>

                <div className='mt-5 flex flex-wrap gap-1.5'>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className='font-editorial-mono rounded-[4px] border border-[#171412]/12 bg-[#efe9df] px-2.5 py-1 text-[11px] text-[#171412]'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className='mt-6 flex flex-wrap items-center gap-3 border-t border-[#171412]/10 pt-4'>
                  <a
                    href={project.githubUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex items-center gap-1.5 rounded-full border border-[#171412]/20 px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
                  >
                    <GithubIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    GitHub
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target='_blank'
                      rel='noreferrer'
                      className='inline-flex items-center gap-1 rounded-full bg-[#ff4829] px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#f6f4f0] uppercase transition-opacity hover:opacity-90'
                    >
                      Live
                      <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    </a>
                  )}

                  <button
                    type='button'
                    onClick={() => setSelectedProject(project)}
                    className='font-editorial-mono ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#77716e] uppercase transition-colors hover:text-[#ff4829]'
                  >
                    <LayersIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    Notes
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='project-modal-title'
          onClick={() => setSelectedProject(null)}
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4 backdrop-blur-[2px]'
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className='relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[12px] border border-[#171412]/15 bg-[#f6f4f0] text-[#171412] shadow-2xl'
          >
            <button
              type='button'
              onClick={() => setSelectedProject(null)}
              aria-label='Close project details'
              className='absolute top-4 right-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#171412]/25 bg-[#f6f4f0]/95 text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
            >
              <XIcon className='h-4 w-4' strokeWidth={2} />
            </button>

            <div className='aspect-video w-full overflow-hidden bg-[#efe9df]'>
              <img
                src={selectedProject.coverImage}
                alt={selectedProject.coverAlt}
                className='h-full w-full object-cover'
              />
            </div>

            <div className='p-6 sm:p-8'>
              <p className='font-editorial-mono text-[11px] font-medium tracking-[0.18em] text-[#ff4829] uppercase'>
                {selectedProject.index} · {selectedProject.categoryLabel} · {selectedProject.year}
              </p>
              <h3
                id='project-modal-title'
                className='font-editorial-display mt-2 text-[clamp(1.6rem,3vw,2.2rem)] leading-none font-black tracking-[-0.025em] uppercase'
              >
                {selectedProject.title}
              </h3>

              <p className='mt-4 text-[15px] leading-[1.65] text-[#171412]/85'>
                {selectedProject.architecture}
              </p>

              <ul className='mt-6 space-y-2.5 border-t border-[#171412]/12 pt-5 text-[14px] text-[#171412]/85'>
                {selectedProject.highlights.map((point) => (
                  <li key={point} className='flex items-start gap-2.5'>
                    <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className='mt-7 flex flex-wrap gap-3 border-t border-[#171412]/12 pt-5'>
                <a
                  href={selectedProject.githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-2 rounded-full border border-[#171412]/25 px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
                >
                  <GithubIcon className='h-4 w-4' strokeWidth={2} />
                  View Repository
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex items-center gap-2 rounded-full bg-[#ff4829] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-opacity hover:opacity-90'
                  >
                    Open Live Deployment
                    <ArrowUpRightIcon className='h-4 w-4' strokeWidth={2} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
