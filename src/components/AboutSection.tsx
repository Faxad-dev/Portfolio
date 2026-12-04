import { DownloadIcon, GraduationCapIcon, MapPinIcon } from 'lucide-react'
import { PROFILE, QUICK_STATS } from '@/src/data/portfolio'

export function AboutSection() {
  return (
    <section id='about' className='border-t border-[#171412]/12 bg-[#efe9df] py-20 text-[#171412] lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='max-w-3xl'>
          <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
            02 · Background
          </p>
          <h2 className='font-editorial-display mt-3 text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.96] font-black tracking-[-0.03em] uppercase'>
            Grounded in systems, <span className='text-[#ff4829]'>focused on shipping.</span>
          </h2>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12'>
          <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-7 sm:p-9 lg:col-span-7'>
            <p className='text-[17px] leading-[1.65] font-medium text-[#171412]'>
              {PROFILE.bioLead}
            </p>
            <p className='mt-5 text-[15px] leading-[1.7] text-[#77716e]'>
              {PROFILE.bioBody}
            </p>

            <div className='mt-8 grid grid-cols-1 gap-6 border-t border-[#171412]/12 pt-6 sm:grid-cols-2'>
              <div className='flex items-start gap-3.5'>
                <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#ff4829]'>
                  <GraduationCapIcon className='h-4 w-4' strokeWidth={2} />
                </span>
                <div>
                  <p className='font-editorial-mono text-[10.5px] font-medium tracking-[0.18em] text-[#77716e] uppercase'>
                    Education
                  </p>
                  <p className='mt-1 text-[14.5px] font-semibold text-[#171412]'>{PROFILE.degree}</p>
                  <p className='text-[13px] text-[#77716e]'>{PROFILE.university}</p>
                </div>
              </div>

              <div className='flex items-start gap-3.5'>
                <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#ff4829]'>
                  <MapPinIcon className='h-4 w-4' strokeWidth={2} />
                </span>
                <div>
                  <p className='font-editorial-mono text-[10.5px] font-medium tracking-[0.18em] text-[#77716e] uppercase'>
                    Location &amp; Focus
                  </p>
                  <p className='mt-1 text-[14.5px] font-semibold text-[#171412]'>{PROFILE.location}</p>
                  <p className='text-[13px] text-[#77716e]'>Web Apps · Computer Vision · Security</p>
                </div>
              </div>
            </div>

            <div className='mt-8 flex flex-wrap items-center gap-4 border-t border-[#171412]/12 pt-6'>
              <a
                href={PROFILE.cvUrl}
                download='Fahad-Akhtar-CV.pdf'
                className='inline-flex items-center gap-2 rounded-full bg-[#171412] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#ff4829]'
              >
                <DownloadIcon className='h-3.5 w-3.5' strokeWidth={2} />
                Download CV (PDF)
              </a>
              <span className='font-editorial-mono text-[11px] tracking-[0.14em] text-[#77716e] uppercase'>
                Handle · fatherindigogugul · {PROFILE.handle}
              </span>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4 lg:col-span-5'>
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.label}
                className='flex flex-col justify-between rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6'
              >
                <span className='font-editorial-display text-[clamp(2.2rem,4vw,3rem)] leading-none font-black tracking-[-0.03em] text-[#ff4829] tabular-nums'>
                  {stat.value}
                </span>
                <div className='mt-6'>
                  <p className='text-[14.5px] font-semibold text-[#171412]'>{stat.label}</p>
                  <p className='mt-1 text-[12.5px] leading-[1.5] text-[#77716e]'>{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
