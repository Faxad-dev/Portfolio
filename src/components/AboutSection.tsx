import { useEffect, useState } from 'react'
import { ArrowUpRightIcon } from 'lucide-react'
import { PROFILE } from '@/src/data/portfolio'

interface GitHubSummary {
  publicRepos: number
  followers: number
}

export function AboutSection() {
  const [github, setGithub] = useState<GitHubSummary>({
    publicRepos: 6,
    followers: 12
  })

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/Faxad-dev', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && typeof data.public_repos === 'number' && typeof data.followers === 'number') {
          setGithub({ publicRepos: data.public_repos, followers: data.followers })
        }
      })
      .catch(() => {
        // Keep verified baseline snapshot if offline or rate-limited
      })
    return () => controller.abort()
  }, [])

  const metrics = [
    { value: String(github.publicRepos).padStart(2, '0'), label: 'Public GitHub Repositories' },
    { value: String(github.followers).padStart(2, '0'), label: 'GitHub Followers' },
    { value: '83', label: 'Stackscope Tech Signatures' },
    { value: '07', label: 'Core Languages Explored' }
  ]

  return (
    <section id='about' aria-labelledby='about-heading' className='border-t border-[#171412]/12 bg-[#efe9df]/55 py-20 lg:py-28'>
      <div className='portfolio-wrap'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14'>
          <div className='lg:col-span-5'>
            <div className='relative mx-auto max-w-[400px] overflow-hidden rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-3 shadow-[0_24px_54px_-28px_rgba(23,20,18,0.35)]'>
              <div className='overflow-hidden rounded-[8px]'>
                <img
                  src={PROFILE.avatarUrl}
                  alt='Fahad Akhtar studio portrait'
                  width={460}
                  height={460}
                  loading='lazy'
                  className='aspect-[4/4.5] w-full object-cover object-[50%_16%]'
                />
              </div>
              <div className='font-editorial-mono mt-3 flex items-center justify-between px-1 text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
                <span>@{PROFILE.handle}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className='lg:col-span-7'>
            <p className='font-editorial-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
              About · Academic &amp; Engineering Profile
            </p>
            <h2
              id='about-heading'
              className='font-editorial-display mt-3 text-[clamp(2rem,4vw,3.4rem)] leading-[0.96] font-black tracking-[-0.03em] text-[#171412] uppercase'
            >
              Systems Curiosity. <span className='text-[#ff4829]'>Practical Software.</span>
            </h2>

            <p className='mt-6 text-[19px] leading-[1.55] font-medium text-[#171412]'>{PROFILE.bioLead}</p>
            <p className='mt-4 text-[15.5px] leading-[1.7] font-light text-[#77716e]'>{PROFILE.bioBody}</p>

            <div className='mt-8 grid grid-cols-1 gap-4 border-y border-[#171412]/12 py-6 sm:grid-cols-3'>
              <div>
                <p className='font-editorial-mono text-[10.5px] tracking-[0.2em] text-[#77716e] uppercase'>Institution</p>
                <p className='mt-1.5 text-[14px] font-semibold text-[#171412]'>NFC IET, Multan</p>
              </div>
              <div>
                <p className='font-editorial-mono text-[10.5px] tracking-[0.2em] text-[#77716e] uppercase'>Program</p>
                <p className='mt-1.5 text-[14px] font-semibold text-[#171412]'>{PROFILE.degree}</p>
              </div>
              <div>
                <p className='font-editorial-mono text-[10.5px] tracking-[0.2em] text-[#77716e] uppercase'>Research ID</p>
                <a
                  href={PROFILE.orcidUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='mt-1.5 inline-flex items-center gap-1 text-[14px] font-semibold text-[#ff4829] hover:underline'
                >
                  ORCID Record
                  <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                </a>
              </div>
            </div>

            <div className='mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4'>
              {metrics.map(metric => (
                <div key={metric.label}>
                  <p className='font-editorial-display text-[2.25rem] leading-none font-black tracking-[-0.03em] text-[#171412] tabular-nums'>
                    {metric.value}
                  </p>
                  <p className='mt-2 text-[12.5px] leading-[1.4] text-[#77716e]'>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
