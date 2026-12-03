import { STACK_GROUPS } from '@/src/data/portfolio'

export function StackSection() {
  return (
    <section id='stack' aria-labelledby='stack-heading' className='border-t border-[#171412]/12 py-20 lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='flex flex-col gap-6 border-b border-[#171412]/12 pb-10 lg:flex-row lg:items-end lg:justify-between'>
          <div>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
              Technical Index · Capabilities
            </p>
            <h2
              id='stack-heading'
              className='font-editorial-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.95] font-black tracking-[-0.03em] text-[#171412] uppercase'
            >
              Languages &amp; <span className='text-[#ff4829]'>Craft</span>
            </h2>
          </div>

          <p className='max-w-md text-[15px] leading-[1.6] font-light text-[#77716e]'>
            Combining responsive TypeScript frontends with Python computer vision, security analysis, and foundational systems coursework.
          </p>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-8 md:grid-cols-2'>
          {STACK_GROUPS.map(group => (
            <div key={group.number} className='rounded-[10px] border border-[#171412]/10 bg-[#fbf9f5] p-6 sm:p-8'>
              <div className='flex items-baseline justify-between gap-4 border-b border-[#171412]/10 pb-4'>
                <h3 className='font-editorial-display text-[1.45rem] font-black tracking-[-0.02em] text-[#171412] uppercase'>
                  {group.title}
                </h3>
                <span className='font-editorial-mono text-[12px] font-medium tracking-[0.18em] text-[#ff4829] tabular-nums'>
                  {group.number}
                </span>
              </div>

              <p className='mt-3 text-[14px] leading-[1.55] font-light text-[#77716e]'>{group.focus}</p>

              <dl className='mt-6 divide-y divide-[#171412]/8'>
                {group.items.map(item => (
                  <div key={item.name} className='flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6'>
                    <dt className='shrink-0 text-[14.5px] font-semibold text-[#171412]'>{item.name}</dt>
                    <dd className='text-[13.5px] text-[#77716e] sm:text-right'>{item.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
