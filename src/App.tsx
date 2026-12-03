import { useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import { AboutSection } from '@/src/components/AboutSection'
import { ContactFooter } from '@/src/components/ContactFooter'
import { ProjectsSection } from '@/src/components/ProjectsSection'
import { StackSection } from '@/src/components/StackSection'
import { HERO_BOOKS, HERO_LETTER, HERO_SOCIAL_LINKS, PROFILE } from '@/src/data/portfolio'

const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function App() {
  const [capture] = useState(isCapture)

  return (
    <div className='min-h-screen bg-[#f6f4f0] text-[#171412]'>
      <Elias
        reducedMotion={capture ? true : undefined}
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
          src: '/assets/fahad-cutout.png',
          width: 1072,
          height: 1336,
          alt: 'Fahad Akhtar in a dark coat and black turtleneck, looking up and away'
        }}
        books={HERO_BOOKS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and view next project', folio: '1' }}
        letter={HERO_LETTER}
        socialLinks={HERO_SOCIAL_LINKS}
      />

      <ProjectsSection />
      <AboutSection />
      <StackSection />
      <ContactFooter />
    </div>
  )
}
