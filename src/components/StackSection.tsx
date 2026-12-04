import { Code2Icon, DatabaseIcon, ServerIcon, WrenchIcon } from 'lucide-react'
import { SKILL_CATEGORIES, type SkillCategory } from '@/src/data/portfolio'

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Code2Icon> = {
  frontend: Code2Icon,
  backend: ServerIcon,
  vision: DatabaseIcon,
  tools: WrenchIcon
}

export function StackSection() {
  return (
    <section id='stack' className='border-t border-[#171412]/12 bg-[#f6f4f0] py-20 text-[#171412] lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='max-w-3xl'>
          <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
            03 · Capabilities
          </p>
          <h2 className='font-editorial-display mt-3 text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.96] font-black tracking-[-0.03em] uppercase'>
            Technical <span className='text-[#ff4829]'>Stack.</span>
          </h2>
          <p className='mt-4 text-[15.5px] leading-[1.65] text-[#77716e]'>
            Grouped across frontend engineering, backend APIs, vision pipelines, and deployment tooling.
          </p>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2'>
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <article
                key={category.id}
                className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8'
              >
                <div className='flex items-start gap-3.5 border-b border-[#171412]/10 pb-5'>
                  <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#ff4829]'>
                    <Icon className='h-4 w-4' strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className='font-editorial-display text-[1.2rem] font-black tracking-[-0.015em] text-[#171412] uppercase'>
                      {category.title}
                    </h3>
                    <p className='mt-0.5 text-[13px] text-[#77716e]'>{category.subtitle}</p>
                  </div>
                </div>

                <ul className='mt-6 space-y-5'>
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className='flex items-baseline justify-between gap-2'>
                        <span className='text-[14.5px] font-semibold text-[#171412]'>{item.name}</span>
                        <span className='font-editorial-mono text-[11.5px] font-medium text-[#ff4829] tabular-nums'>
                          {item.level}%
                        </span>
                      </div>
                      <div className='mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#efe9df]'>
                        <div
                          className='h-full rounded-full bg-[#171412]'
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                      <p className='mt-1.5 text-[12.5px] text-[#77716e]'>{item.note}</p>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
