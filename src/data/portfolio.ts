import type { EliasBook, EliasProps } from '@/components/ui/elias-author-hero'

export type ProjectCategory = 'all' | 'web' | 'vision' | 'security'

export interface PortfolioProject {
  id: string
  index: string
  title: string
  repoName: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  year: string
  language: string
  stack: string[]
  summary: string
  architecture: string
  highlights: string[]
  githubUrl: string
  liveUrl?: string
  accentBg: string
  accentInk: string
  accentHighlight: string
  bookArt: EliasBook['art']
  coverImage?: string
  coverAlt?: string
}

export interface StackGroup {
  number: string
  title: string
  focus: string
  items: { name: string; note: string }[]
}

export const PROFILE = {
  firstName: 'Fahad',
  lastName: 'Akhtar',
  fullName: 'Fahad Akhtar',
  handle: 'Faxad-dev',
  location: 'Multan, Pakistan',
  university: 'NFC Institute of Engineering and Technology',
  degree: 'BS Computer Science',
  email: 'faadaali.98@gmail.com',
  avatarUrl: '/assets/fahad-avatar.jpg',
  githubUrl: 'https://github.com/Faxad-dev',
  linkedinUrl: 'https://www.linkedin.com/in/fahad-ali-82a2043bb/',
  instagramUrl: 'https://www.instagram.com/m_fahd.938/',
  orcidUrl: 'https://orcid.org/0009-0003-8349-7787',
  bioLead:
    'Computer Science undergraduate at NFC Institute of Engineering and Technology in Multan, building interactive web software, real-time computer vision tools, and practical security utilities.',
  bioBody:
    'My work spans TypeScript frontends designed for clarity under daily use, browser and desktop computer vision pipelines powered by MediaPipe and OpenCV, and deterministic Python fingerprinting software. Alongside web engineering, I study low-level foundations in C, C++, Java, and Assembly to understand how high-level abstractions map onto real machines.'
}

export const HERO_SOCIAL_LINKS: NonNullable<EliasProps['socialLinks']> = [
  { label: 'GitHub', href: PROFILE.githubUrl },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl },
  { label: 'Instagram', href: PROFILE.instagramUrl },
  { label: 'ORCID', href: PROFILE.orcidUrl }
]

export const HERO_BOOKS: EliasBook[] = [
  {
    label: 'Featured App',
    title: 'Clinic Token',
    coverLines: ['Clinic', 'Token', 'Queue'],
    topics: ['React', 'TypeScript', 'Queues'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Case 01',
    chapterTitle: 'Live queue flow',
    text: 'Specialist discovery across clinic departments paired with deterministic token issuance and live waiting-room position tracking.'
  },
  {
    label: 'Language Platform',
    title: 'German Learner',
    coverLines: ['German', 'Learner', 'A1 - B1'],
    topics: ['CEFR', 'Vite', 'TypeScript'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Case 02',
    chapterTitle: 'Structured practice',
    text: 'CEFR A1 through B1 curriculum built around focused grammar units, rapid vocabulary revision, and exam-style readiness drills.'
  },
  {
    label: 'Computer Vision',
    title: 'DriveGuard AI',
    coverLines: ['Drive', 'Guard', 'Vision'],
    topics: ['Python', 'OpenCV', 'MediaPipe'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'Case 03',
    chapterTitle: 'Fatigue HUD telemetry',
    text: 'Real-time eye tracking and multi-stage drowsiness escalation combining facial landmark geometry with immediate voice warnings.'
  },
  {
    label: 'Security Tooling',
    title: 'Stackscope',
    coverLines: ['Stack', 'Scope', 'Fingerprinter'],
    topics: ['Python', 'TLS', '83 Signatures'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Case 04',
    chapterTitle: 'Evidence over guesswork',
    text: 'Desktop web technology fingerprinter inspecting TLS posture, security headers, and 83 technology signatures into clean JSON reports.'
  }
]

export const HERO_LETTER: NonNullable<EliasProps['letter']> = {
  eyebrow: 'Engineering Notes · Multan',
  greeting: 'Dear builder,',
  stamp: 'Ship & log',
  postmark: 'Faxad-dev',
  seal: 'F',
  sealing: 'Queued for release',
  counter: 'Note',
  messages: [
    'Ship software people can actually use: clear queues for clinics, honest tools for students.',
    'Keep computer vision fast enough for the browser and calm enough for a driver HUD.',
    'Read the headers, inspect the TLS chain, and back every detection claim with evidence.',
    'Write clean TypeScript on top while staying grounded in C, Assembly, and systems craft.'
  ]
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'clinic-token',
    index: '01',
    title: 'Clinic Token',
    repoName: 'Clinic-Token',
    category: 'web',
    categoryLabel: 'Web & TypeScript',
    year: '2026',
    language: 'TypeScript',
    coverImage: '/src/assets/images/clinic_token_showcase_1796302048639.jpg',
    coverAlt: 'Clinic Token laptop and mobile appointment booking interface showing Your Health Our Priority and Live Queue position #12',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Healthcare appointment booking system with specialist discovery across departments, token-based queues, and live queue position tracking.',
    architecture:
      'Built to reduce clinic waiting-room uncertainty by connecting department search, slot reservation, and transparent token progression in one responsive interface.',
    highlights: [
      'Department-indexed specialist browsing with instant specialty filtering',
      'Automated token assignment with real-time queue position feedback',
      'Clean mobile-first booking flow deployed live on Vercel'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Clinic-Token',
    liveUrl: 'https://appoint-mentor.vercel.app',
    accentBg: '#f8dccb',
    accentInk: '#171412',
    accentHighlight: '#ff9f80',
    bookArt: 'sunrise'
  },
  {
    id: 'german-learner',
    index: '02',
    title: 'German Learner',
    repoName: 'German-Learner',
    category: 'web',
    categoryLabel: 'Web & TypeScript',
    year: '2026',
    language: 'TypeScript',
    coverImage: '/src/assets/images/german_learner_scene_1796302531954.jpg',
    coverAlt: 'Sunlit European study table with linen-bound German A1-B1 grammar book, vermilion ribbon bookmark, fountain pen, and conjugation flashcards',
    stack: ['React', 'TypeScript', 'Vite', 'CEFR A1–B1'],
    summary:
      'Modern German learning web app covering CEFR A1–B1 through structured lessons, interactive grammar, vocabulary revision, and exam practice.',
    architecture:
      'Organizes foundational German into progressive CEFR levels so learners move cleanly from core articles and cases to full exam readiness.',
    highlights: [
      'Structured CEFR A1, A2, and B1 progression tracks',
      'Interactive grammar breakdowns paired with active vocabulary recall',
      'Exam practice modules engineered for fast browser study sessions'
    ],
    githubUrl: 'https://github.com/Faxad-dev/German-Learner',
    liveUrl: 'https://german-learner-theta.vercel.app',
    accentBg: '#d3e3d2',
    accentInk: '#171412',
    accentHighlight: '#8fb59a',
    bookArt: 'lamp'
  },
  {
    id: 'driveguard-ai',
    index: '03',
    title: 'DriveGuard AI',
    repoName: 'DriveGuard-AI',
    category: 'vision',
    categoryLabel: 'Computer Vision & AI',
    year: '2026',
    language: 'Python',
    coverImage: '/src/assets/images/driveguard_ai_scene_1796302532574.jpg',
    coverAlt: 'Nighttime driver cockpit view with a transparent windshield HUD projecting eye-tracking reticle, ocular blink waveform, and alertness gauge',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Voice Alerts'],
    summary:
      'Intelligent driver drowsiness detection system featuring real-time eye tracking, multi-stage fatigue warnings, voice alerts, and a futuristic HUD interface.',
    architecture:
      'Combines continuous facial landmark tracking with thresholded blink-duration windows to separate normal blinking from early fatigue onset.',
    highlights: [
      'Real-time ocular landmark tracking and closure duration measurement',
      'Graduated multi-stage fatigue escalation with spoken alerts',
      'High-contrast HUD overlay reporting live alertness telemetry'
    ],
    githubUrl: 'https://github.com/Faxad-dev/DriveGuard-AI',
    accentBg: '#e2daf0',
    accentInk: '#171412',
    accentHighlight: '#b4a6d8',
    bookArt: 'path'
  },
  {
    id: 'stackscope',
    index: '04',
    title: 'Stackscope',
    repoName: 'Stackscope-web-fingerprinter',
    category: 'security',
    categoryLabel: 'Security & Python',
    year: '2026',
    language: 'Python',
    coverImage: '/src/assets/images/stackscope_scene_1796302534276.jpg',
    coverAlt: 'Sculptural translucent obsidian and quartz network strata intersected by steel-blue and vermilion optical laser inspection beams',
    stack: ['Python', 'Tkinter', 'TLS Inspection', 'JSON Reports'],
    summary:
      'Python-based web technology fingerprinting tool featuring a Tkinter GUI, 83 technology signatures, evidence-based detection, TLS inspection, security configuration checks, and JSON reporting.',
    architecture:
      'Inspects live HTTP responses, headers, TLS handshake metadata, and DOM signatures to produce auditable, evidence-backed stack inventories.',
    highlights: [
      '83 curated technology signatures with traceable detection evidence',
      'Integrated TLS inspection and web security configuration checks',
      'Desktop Tkinter GUI with one-click structured JSON report export'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Stackscope-web-fingerprinter',
    accentBg: '#d3e6f1',
    accentInk: '#171412',
    accentHighlight: '#a3c8de',
    bookArt: 'days'
  },
  {
    id: 'face-mesh-pro',
    index: '05',
    title: 'Face Mesh Pro',
    repoName: 'Face-Mesh-',
    category: 'vision',
    categoryLabel: 'Computer Vision & AI',
    year: '2026',
    language: 'JavaScript',
    coverImage: '/src/assets/images/face_mesh_scene_1796302534368.jpg',
    coverAlt: 'Sculpted matte-graphite head bust transitioning into a 468-point glowing vermilion polygonal wireframe mesh with gaze and orientation rings',
    stack: ['JavaScript', 'MediaPipe Face Mesh', 'Canvas API', 'EAR / MAR'],
    summary:
      'Browser-based real-time face analysis dashboard using MediaPipe Face Mesh and JavaScript, with blink detection (EAR), mouth-open detection (MAR), gaze and head-pose estimation, and multiple visualization modes.',
    architecture:
      'Runs 3D facial landmark inference directly inside the browser client without server round-trips, rendering live geometric diagnostics on HTML5 Canvas.',
    highlights: [
      'Eye Aspect Ratio (EAR) blink counter and Mouth Aspect Ratio (MAR) tracking',
      'Real-time gaze vector and head-pose orientation estimation',
      'Switchable Canvas mesh and wireframe telemetry visualization modes'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Face-Mesh-',
    accentBg: '#efe9df',
    accentInk: '#171412',
    accentHighlight: '#ff4829',
    bookArt: 'path'
  }
]

export interface ProjectTheme {
  id: Exclude<ProjectCategory, 'all'>
  code: string
  title: string
  subtitle: string
}

export const PROJECT_THEMES: ProjectTheme[] = [
  {
    id: 'web',
    code: 'Theme 01',
    title: 'Web Platforms & Interactive Apps',
    subtitle: 'Responsive React and TypeScript systems engineered for clinics, queues, and structured language learning.'
  },
  {
    id: 'vision',
    code: 'Theme 02',
    title: 'Computer Vision & Real-Time AI',
    subtitle: 'Low-latency facial landmark pipelines in OpenCV, MediaPipe, and HTML5 Canvas for safety and telemetry.'
  },
  {
    id: 'security',
    code: 'Theme 03',
    title: 'Security & Systems Tooling',
    subtitle: 'Evidence-driven web stack fingerprinting, TLS inspection, and structured auditing utilities in Python.'
  }
]

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'web', label: 'Web & TypeScript' },
  { id: 'vision', label: 'Computer Vision & AI' },
  { id: 'security', label: 'Security & Python' }
]

export const STACK_GROUPS: StackGroup[] = [
  {
    number: '01',
    title: 'Core Languages',
    focus: 'From high-level application design down to memory-aware systems.',
    items: [
      { name: 'Python', note: 'Vision pipelines, Tkinter GUIs, security inspection' },
      { name: 'TypeScript', note: 'Type-safe React applications & domain state' },
      { name: 'JavaScript', note: 'Real-time Canvas rendering & browser APIs' },
      { name: 'C / C++', note: 'Data structures, algorithms & systems programming' },
      { name: 'Java', note: 'Object-oriented architecture & coursework' },
      { name: 'Assembly', note: 'Low-level instruction sets & registers' }
    ]
  },
  {
    number: '02',
    title: 'Frontend Systems',
    focus: 'Editorial clarity, responsive layout grids, and crisp motion.',
    items: [
      { name: 'React', note: 'Component architecture & interactive state flows' },
      { name: 'Tailwind CSS', note: 'Precision design tokens & responsive grids' },
      { name: 'Vite', note: 'Fast module bundling & production builds' },
      { name: 'HTML5 & CSS3', note: 'Semantic structure, Canvas & container queries' },
      { name: 'jQuery', note: 'DOM manipulation & legacy compatibility' }
    ]
  },
  {
    number: '03',
    title: 'Computer Vision & AI',
    focus: 'Low-latency perception running locally on desktop and browser.',
    items: [
      { name: 'MediaPipe Face Mesh', note: '468-point facial landmark geometry' },
      { name: 'OpenCV', note: 'Frame capture, HUD rendering & EAR analysis' },
      { name: 'Canvas API', note: 'Live wireframe, gaze & telemetry overlays' },
      { name: 'AI Workflows', note: 'Rapid prototyping & automated testing loops' }
    ]
  },
  {
    number: '04',
    title: 'Tooling & Delivery',
    focus: 'Versioned, inspected, and shipped cleanly to production.',
    items: [
      { name: 'Git & GitHub', note: 'Repository history, documentation & releases' },
      { name: 'Vercel', note: 'Zero-downtime frontend deployment' },
      { name: 'VS Code / Sublime', note: 'Daily editors tuned for Python & TS' },
      { name: 'TLS & HTTP Audits', note: 'Header fingerprinting & security verification' }
    ]
  }
]
