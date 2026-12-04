import { lazy, Suspense, useEffect, useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import { HERO_BOOKS, HERO_LETTER, HERO_SOCIAL_LINKS, PROFILE } from '@/src/data/portfolio'

const ProjectsSection = lazy(() =>
  import('@/src/components/ProjectsSection').then(m => ({ default: m.ProjectsSection }))
)
const AboutSection = lazy(() =>
  import('@/src/components/AboutSection').then(m => ({ default: m.AboutSection }))
)
const StackSection = lazy(() =>
  import('@/src/components/StackSection').then(m => ({ default: m.StackSection }))
)
const ContactFooter = lazy(() =>
  import('@/src/components/ContactFooter').then(m => ({ default: m.ContactFooter }))
)

const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function App() {
  const [capture] = useState(isCapture)

  useEffect(() => {
    const url = window.location.origin + window.location.pathname
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', url)
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', url)
  }, [])

  return (
    <div className='min-h-screen bg-[#f6f4f0] text-[#171412]'>
      <Elias
        skipSplash
        reducedMotion={capture ? true : undefined}
        motion={{
          delays: { nav: 0, first: 0.02, last: 0.06, portrait: 0, book: 0.08, pad: 0.1, intro: 0.06, socials: 0.14 },
          letterStagger: 0.028,
          spotlight: { radius: 145, readyAfter: 0.45 }
        }}
        brand={{ name: 'Faxad', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'About', href: '#about' }
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Stack', href: '#stack' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'BS CS · NFC IET', detail: 'Open to build' }}
        name={{ first: PROFILE.firstName, last: PROFILE.lastName }}
        intro={{
          roles: ['AI & ML', 'Frontend', 'Vision'],
          headline: ['Interfaces and vision', 'systems built for real', 'everyday use.'],
          description:
            'Computer Science undergraduate in Multan building practical web apps, computer vision tools, and AI-powered software.'
        }}
        portrait={{
          src: '/assets/fahad-cutout.webp',
          width: 900,
          height: 1122,
          alt: 'Fahad Akhtar in a dark coat and black turtleneck, looking up and away'
        }}
        books={HERO_BOOKS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and view next project', folio: '1' }}
        letter={HERO_LETTER}
        socialLinks={HERO_SOCIAL_LINKS}
      />

      <Suspense fallback={null}>
        <ProjectsSection />
        <AboutSection />
        <StackSection />
        <ContactFooter />
      </Suspense>
    </div>
  )
}
