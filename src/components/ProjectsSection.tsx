import { useEffect, useState } from 'react'
import { ArrowUpRightIcon, XIcon } from 'lucide-react'
import { PROJECT_FILTERS, PROJECT_THEMES, PROJECTS } from '@/src/data/portfolio'
import type { PortfolioProject, ProjectCategory } from '@/src/data/portfolio'

const ProjectCoverThumb = ({ project }: { project: PortfolioProject }) => {
  return (
    <div
      className='relative aspect-[16/9] w-full overflow-hidden rounded-[8px] border border-[#171412]/10'
      style={{ backgroundColor: project.accentBg }}
    >
      {project.coverImage ? (
        <>
          <img
            src={project.coverImage}
            alt={project.coverAlt ?? `${project.title} preview`}
            referrerPolicy='no-referrer'
            loading='lazy'
            className='h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]'
          />
          <div
            aria-hidden
            className='pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#171412]/65 via-[#171412]/20 to-transparent'
          />
        </>
      ) : (
        <div aria-hidden className='h-full w-full' style={{ backgroundColor: project.accentBg }} />
      )}
      <span className='font-editorial-mono absolute bottom-3 left-3.5 text-[11px] font-medium tracking-[0.18em] text-[#f6f4f0] uppercase'>
        {project.index} / {project.language}
      </span>
    </div>
  )
}

function ProjectCard({
  project,
  onSelect,
  featured = false
}: {
  project: PortfolioProject
  onSelect: (project: PortfolioProject) => void
  featured?: boolean
}) {
  if (featured) {
    return (
      <article className='group grid grid-cols-1 gap-8 rounded-[12px] border border-[#171412]/10 bg-[#fbf9f5] p-6 transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-12 lg:items-center lg:p-8'>
        <div className='lg:col-span-7'>
          <ProjectCoverThumb project={project} />
        </div>

        <div className='flex flex-col justify-between lg:col-span-5'>
          <div>
            <div className='flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.18em] text-[#77716e] uppercase'>
              <span>{project.categoryLabel}</span>
              <span className='font-editorial-mono tabular-nums'>{project.year}</span>
            </div>

            <h3 className='font-editorial-display mt-3 text-[clamp(1.65rem,2.6vw,2.2rem)] leading-[1.04] font-black tracking-[-0.025em] text-[#171412] uppercase'>
              {project.title}
            </h3>

            <p className='mt-3.5 text-[15.5px] leading-[1.65] font-light text-[#77716e]'>{project.summary}</p>

            <ul className='mt-5 space-y-2 border-t border-[#171412]/10 pt-4'>
              {project.highlights.map(point => (
                <li key={point} className='flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#171412]/90'>
                  <span aria-hidden className='mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className='font-editorial-mono mt-5 text-[12px] leading-relaxed text-[#171412]/75'>
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/10 pt-4'>
            <button
              type='button'
              onClick={() => onSelect(project)}
              className='shrink-0 cursor-pointer text-[12px] font-semibold tracking-[0.1em] whitespace-nowrap text-[#171412] uppercase underline decoration-[#ff4829] decoration-2 underline-offset-4 transition-colors hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
            >
              Case Notes
            </button>

            <div className='flex items-center gap-4'>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#ff4829] uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
                >
                  Live App
                  <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noreferrer'
                className='inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#171412] uppercase transition-colors hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
              >
                Source
                <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className='group flex flex-col justify-between rounded-[12px] border border-[#171412]/10 bg-[#fbf9f5] p-6 transition-transform duration-300 hover:-translate-y-1'>
      <div>
        <ProjectCoverThumb project={project} />

        <div className='mt-5 flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.18em] text-[#77716e] uppercase'>
          <span>{project.categoryLabel}</span>
          <span className='font-editorial-mono tabular-nums'>{project.year}</span>
        </div>

        <h3 className='font-editorial-display mt-2.5 text-[1.6rem] leading-[1.06] font-black tracking-[-0.025em] text-[#171412] uppercase'>
          {project.title}
        </h3>

        <p className='mt-3 text-[15px] leading-[1.65] font-light text-[#77716e]'>{project.summary}</p>

        <p className='font-editorial-mono mt-4 text-[12px] leading-relaxed text-[#171412]/75'>
          {project.stack.join(' · ')}
        </p>
      </div>

      <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/10 pt-4'>
        <button
          type='button'
          onClick={() => onSelect(project)}
          className='shrink-0 cursor-pointer text-[12px] font-semibold tracking-[0.1em] whitespace-nowrap text-[#171412] uppercase underline decoration-[#ff4829] decoration-2 underline-offset-4 transition-colors hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
        >
          Case Notes
        </button>

        <div className='flex items-center gap-4'>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#ff4829] uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
            >
              Live App
              <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
            </a>
          )}
          <a
            href={project.githubUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#171412] uppercase transition-colors hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4829]'
          >
            Source
            <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
          </a>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all')
  const [selected, setSelected] = useState<PortfolioProject | null>(null)

  const visibleThemes = filter === 'all' ? PROJECT_THEMES : PROJECT_THEMES.filter(theme => theme.id === filter)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id='projects' aria-labelledby='projects-heading' className='border-t border-[#171412]/12 py-20 lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='flex flex-col gap-8 border-b border-[#171412]/12 pb-10 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
              Selected Works · Thematic Showcase
            </p>
            <h2
              id='projects-heading'
              className='font-editorial-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.95] font-black tracking-[-0.03em] text-[#171412] uppercase'
            >
              Built &amp; <span className='text-[#ff4829]'>Shipped</span>
            </h2>
          </div>

          <div role='tablist' aria-label='Filter projects by discipline' className='flex flex-wrap gap-2'>
            {PROJECT_FILTERS.map(tab => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={
                    active
                      ? 'font-editorial-sans shrink-0 cursor-pointer rounded-full border border-[#171412] bg-[#171412] px-4 py-2 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
                      : 'font-editorial-sans shrink-0 cursor-pointer rounded-full border border-[#171412]/25 bg-transparent px-4 py-2 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#171412] uppercase transition-colors hover:border-[#171412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
                  }
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className='mt-14 space-y-16 lg:space-y-20'>
          {visibleThemes.map(theme => {
            const items = PROJECTS.filter(item => item.category === theme.id)
            const single = items.length === 1
            return (
              <div key={theme.id} className='space-y-7'>
                <div className='flex flex-col gap-2 border-b border-[#171412]/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between'>
                  <div className='flex items-baseline gap-4'>
                    <span className='font-editorial-mono text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase'>
                      {theme.code}
                    </span>
                    <h3 className='font-editorial-display text-[1.3rem] font-black tracking-[-0.02em] text-[#171412] uppercase sm:text-[1.5rem]'>
                      {theme.title}
                    </h3>
                  </div>
                  <p className='max-w-lg text-[14px] leading-relaxed font-light text-[#77716e]'>{theme.subtitle}</p>
                </div>

                {single ? (
                  <ProjectCard project={items[0]} onSelect={setSelected} featured />
                ) : (
                  <div className='grid grid-cols-1 gap-8 lg:grid-cols-2'>
                    {items.map(project => (
                      <ProjectCard key={project.id} project={project} onSelect={setSelected} />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {selected && (
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='modal-project-title'
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/65 p-4 backdrop-blur-[2px]'
          onClick={() => setSelected(null)}
        >
          <div
            className='relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[10px] border border-[#171412]/15 bg-[#f6f4f0] p-6 shadow-2xl sm:p-8'
            onClick={event => event.stopPropagation()}
          >
            <div className='flex items-start justify-between gap-4 border-b border-[#171412]/12 pb-5'>
              <div>
                <p className='font-editorial-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  {selected.index} · {selected.categoryLabel} · {selected.language}
                </p>
                <h3
                  id='modal-project-title'
                  className='font-editorial-display mt-2 text-[clamp(1.6rem,3vw,2.25rem)] leading-none font-black tracking-[-0.025em] text-[#171412] uppercase'
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type='button'
                aria-label='Close project details'
                onClick={() => setSelected(null)}
                className='grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
              >
                <XIcon className='h-4 w-4' strokeWidth={2} />
              </button>
            </div>

            <div className='mt-6 space-y-6'>
              <ProjectCoverThumb project={selected} />

              <div>
                <h4 className='font-editorial-mono text-[11px] font-semibold tracking-[0.2em] text-[#77716e] uppercase'>
                  Overview
                </h4>
                <p className='mt-2 text-[16px] leading-[1.65] font-normal text-[#171412]'>{selected.summary}</p>
                <p className='mt-3 text-[15px] leading-[1.65] font-light text-[#77716e]'>{selected.architecture}</p>
              </div>

              <div>
                <h4 className='font-editorial-mono text-[11px] font-semibold tracking-[0.2em] text-[#77716e] uppercase'>
                  Implementation Highlights
                </h4>
                <ul className='mt-3 space-y-2.5 border-t border-[#171412]/10 pt-3'>
                  {selected.highlights.map(point => (
                    <li key={point} className='flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#171412]'>
                      <span aria-hidden className='mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='flex flex-wrap items-center justify-between gap-4 border-t border-[#171412]/12 pt-5'>
                <span className='font-editorial-mono text-[12px] text-[#77716e]'>{selected.stack.join(' · ')}</span>

                <div className='flex flex-wrap items-center gap-3'>
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target='_blank'
                      rel='noreferrer'
                      className='inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff4829] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#f6f4f0] uppercase transition-opacity hover:opacity-90'
                    >
                      Open Live Demo
                      <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                    </a>
                  )}
                  <a
                    href={selected.githubUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex shrink-0 items-center gap-2 rounded-full border border-[#171412]/35 px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#171412] uppercase transition-colors hover:bg-[#171412] hover:text-[#f6f4f0]'
                  >
                    View Repository
                    <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
