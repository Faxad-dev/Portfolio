import type { EliasBook, EliasLetter, EliasSocialLink } from '@/components/ui/elias-author-hero'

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
  accentBg: string
  coverImage: string
  coverAlt: string
  stack: string[]
  summary: string
  architecture: string
  highlights: string[]
  githubUrl: string
  liveUrl?: string
}

export interface ProjectTheme {
  id: Exclude<ProjectCategory, 'all'>
  code: string
  title: string
  subtitle: string
}

export interface StackGroup {
  number: string
  title: string
  focus: string
  items: { name: string; note: string }[]
}

export interface SkillItem {
  name: string
  level: number
  note: string
}

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'vision' | 'tools'
  title: string
  subtitle: string
  items: SkillItem[]
}

export interface ProfileStat {
  value: string
  label: string
  detail: string
}

export const PROFILE = {
  firstName: 'Fahad',
  lastName: 'Akhtar',
  fullName: 'Fahad Akhtar',
  handle: 'Faxad-dev',
  roleHeadline: 'Full-Stack & Computer Vision Developer',
  roles: [
    'Full-Stack Web Developer',
    'Computer Vision Engineer',
    'Security Tooling Builder',
    'CS Undergraduate · NFC IET'
  ],
  tagline:
    'Building responsive TypeScript applications, real-time facial landmark vision pipelines, and evidence-based security utilities.',
  location: 'Multan, Pakistan',
  university: 'NFC Institute of Engineering and Technology',
  degree: 'BS Computer Science',
  email: 'faadaali.98@gmail.com',
  avatarUrl: '/assets/fahad-avatar.jpg',
  cvUrl: '/Fahad-Akhtar-CV.pdf',
  githubUrl: 'https://github.com/Faxad-dev',
  linkedinUrl: 'https://www.linkedin.com/in/fahad-ali-82a2043bb/',
  instagramUrl: 'https://www.instagram.com/fz_0.0/',
  orcidUrl: 'https://orcid.org/0009-0003-8349-7787',
  bioLead:
    'I am a Computer Science undergraduate at NFC Institute of Engineering and Technology in Multan focused on shipping clean, reliable software across web interfaces, computer vision, and applied security.',
  bioBody:
    'My recent work pairs responsive React and TypeScript web applications with low-latency computer vision tools using OpenCV and MediaPipe, plus deterministic Python fingerprinting utilities. Grounded in C, C++, Java, and Assembly coursework, I care deeply about readable systems, fast client performance, and honest engineering.'
}

export const QUICK_STATS: ProfileStat[] = [
  {
    value: '05',
    label: 'Featured Builds',
    detail: 'Web apps, vision pipelines & security tools'
  },
  {
    value: '83',
    label: 'Stack Signatures',
    detail: 'Curated web fingerprinting rules in Stackscope'
  },
  {
    value: '468',
    label: 'Facial Landmarks',
    detail: 'Real-time EAR/MAR geometry tracked in browser'
  },
  {
    value: '04',
    label: 'Core Disciplines',
    detail: 'Frontend, Backend, Vision AI & Security Audits'
  }
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive interfaces, type-safe state & motion',
    items: [
      { name: 'React & TypeScript', level: 92, note: 'Modular SPAs & typed state architecture' },
      { name: 'JavaScript (ES2024+)', level: 90, note: 'Async flows, DOM & HTML5 Canvas telemetry' },
      { name: 'Tailwind CSS', level: 92, note: 'Design systems & mobile-first grids' },
      { name: 'Vite & Motion', level: 86, note: 'Fast builds & reduced-motion choreography' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Systems',
    subtitle: 'Server APIs, SMTP mailers & systems foundations',
    items: [
      { name: 'Node.js & Express', level: 85, note: 'REST routes, rate limiting & Nodemailer SMTP' },
      { name: 'Python', level: 90, note: 'Desktop GUIs, automation & inspection tooling' },
      { name: 'C / C++', level: 82, note: 'Data structures, algorithms & memory control' },
      { name: 'Java & Assembly', level: 78, note: 'OOP design & low-level architecture study' }
    ]
  },
  {
    id: 'vision',
    title: 'Database, Vision & AI',
    subtitle: 'Real-time perception & structured persistence',
    items: [
      { name: 'MediaPipe Face Mesh', level: 89, note: 'Blink (EAR), mouth (MAR) & head-pose tracking' },
      { name: 'OpenCV', level: 87, note: 'Frame analysis, driver HUD & fatigue alerts' },
      { name: 'SQL & Relational Data', level: 80, note: 'Schema modeling & transactional workflows' },
      { name: 'JSON & State Stores', level: 88, note: 'Auditable diagnostic exports & report formats' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Delivery',
    subtitle: 'Security checks, version control & cloud deploys',
    items: [
      { name: 'Git & GitHub', level: 90, note: 'Branching, releases & clean commit history' },
      { name: 'Vercel Serverless', level: 88, note: 'Zero-downtime edge & /api functions' },
      { name: 'TLS & HTTP Audits', level: 84, note: 'Header inspection & stack verification' },
      { name: 'Tkinter & VS Code', level: 85, note: 'Desktop utility packaging & daily workflow' }
    ]
  }
]

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web & TypeScript' },
  { id: 'vision', label: 'Computer Vision & AI' },
  { id: 'security', label: 'Security & Python' }
]

export const PROJECT_THEMES: ProjectTheme[] = [
  {
    id: 'web',
    code: '01 · Web Systems',
    title: 'Web & TypeScript Applications',
    subtitle: 'Responsive React interfaces engineered for clinic queues and structured language study.'
  },
  {
    id: 'vision',
    code: '02 · Perception',
    title: 'Computer Vision & Real-Time AI',
    subtitle: 'Low-latency OpenCV and MediaPipe pipelines for ocular tracking and 468-point facial geometry.'
  },
  {
    id: 'security',
    code: '03 · Inspection',
    title: 'Security & Fingerprinting Tools',
    subtitle: 'Evidence-backed HTTP, TLS, and technology stack auditing utilities in Python.'
  }
]

export const STACK_GROUPS: StackGroup[] = SKILL_CATEGORIES.map((category, idx) => ({
  number: `0${idx + 1}`,
  title: category.title,
  focus: category.subtitle,
  items: category.items.map(({ name, note }) => ({ name, note }))
}))

export const HERO_BOOKS: EliasBook[] = [
  {
    label: 'Featured Case Study · 01',
    title: 'Clinic Token',
    coverLines: ['Clinic', 'Token'],
    topics: ['React', 'TypeScript', 'Live Queues'],
    art: 'sunrise',
    colors: { cover: '#e8e0d5', type: '#171412', spine: '#ff4829' },
    chapter: 'Build 01',
    chapterTitle: 'Queue Clarity',
    text: 'Specialist discovery, instant slot booking, and live waiting-room token tracking shipped cleanly in React and TypeScript.'
  },
  {
    label: 'Featured Case Study · 02',
    title: 'DriveGuard AI',
    coverLines: ['Drive', 'Guard'],
    topics: ['OpenCV', 'MediaPipe', 'Safety HUD'],
    art: 'lamp',
    colors: { cover: '#232830', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'Build 02',
    chapterTitle: 'Ocular Telemetry',
    text: 'Continuous eye closure analysis and calibrated blink-duration windows designed to detect fatigue onset early.'
  },
  {
    label: 'Featured Case Study · 03',
    title: 'Stackscope',
    coverLines: ['Stack', 'scope'],
    topics: ['Python', '83 Rules', 'TLS Audit'],
    art: 'path',
    colors: { cover: '#dfe4de', type: '#171412', spine: '#171412' },
    chapter: 'Build 03',
    chapterTitle: 'Evidence First',
    text: 'Inspects HTTP headers, TLS handshake properties, and DOM markers to produce auditable JSON technology reports.'
  },
  {
    label: 'Featured Case Study · 04',
    title: 'Face Mesh Pro',
    coverLines: ['Face', 'Mesh'],
    topics: ['468 Points', 'EAR / MAR', 'Canvas'],
    art: 'days',
    colors: { cover: '#efe5dc', type: '#171412', spine: '#ff4829' },
    chapter: 'Build 04',
    chapterTitle: 'Client Inference',
    text: 'Real-time 3D facial landmark tracking, blink detection, and head-pose estimation running directly in the browser.'
  }
]

export const HERO_LETTER: EliasLetter = {
  eyebrow: 'Studio Note · Multan',
  greeting: 'Hello visitor,',
  stamp: 'Verified',
  postmark: 'MULTAN',
  seal: 'FA',
  sealing: 'Sealing the note…',
  counter: 'Note',
  messages: [
    'Every interface should feel fast, legible, and calm on any screen.',
    'From clinic queues to 468-point facial telemetry, I build software meant to be used daily.',
    'If you are shipping an ambitious product or tool, I would love to collaborate.'
  ]
}

export const HERO_SOCIAL_LINKS: EliasSocialLink[] = [
  { label: 'GitHub', href: PROFILE.githubUrl },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl },
  { label: 'Instagram', href: PROFILE.instagramUrl },
  { label: 'ORCID', href: PROFILE.orcidUrl }
]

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
    accentBg: '#e8e2d8',
    coverImage: '/src/assets/images/clinic_token_showcase_1796302048639.jpg',
    coverAlt:
      'Clinic Token laptop and mobile appointment booking interface showing specialist discovery and live queue position',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Healthcare appointment booking platform with specialist discovery across departments, token-based queues, and live waiting-room position tracking.',
    architecture:
      'Designed to remove clinic waiting-room guesswork by connecting department search, instant slot reservation, and transparent token progression in one mobile-first web app.',
    highlights: [
      'Department-indexed specialist browsing with instant specialty filtering',
      'Automated token assignment with real-time queue position feedback',
      'Clean responsive booking experience deployed live on Vercel'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Clinic-Token',
    liveUrl: 'https://appoint-mentor.vercel.app'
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
    accentBg: '#e4e7df',
    coverImage: '/src/assets/images/german_learner_scene_1796302531954.jpg',
    coverAlt:
      'Study desk showcasing German A1 to B1 grammar reference, flashcards, and structured learning curriculum',
    stack: ['React', 'TypeScript', 'Vite', 'CEFR A1–B1'],
    summary:
      'Interactive German language learning web application covering CEFR A1–B1 through structured grammar lessons, vocabulary drills, and exam readiness practice.',
    architecture:
      'Organizes foundational German into progressive CEFR levels so students advance cleanly from core articles and cases to confident exam preparation.',
    highlights: [
      'Structured CEFR A1, A2, and B1 progression tracks',
      'Interactive grammar breakdowns paired with active vocabulary recall',
      'Fast browser study drills engineered for daily revision'
    ],
    githubUrl: 'https://github.com/Faxad-dev/German-Learner',
    liveUrl: 'https://german-learner-theta.vercel.app'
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
    accentBg: '#1c222a',
    coverImage: '/src/assets/images/driveguard_ai_scene_1796302532574.jpg',
    coverAlt:
      'Driver cockpit view with transparent windshield HUD projecting eye-tracking reticle and blink waveform',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Voice Alerts'],
    summary:
      'Real-time driver drowsiness detection system featuring ocular landmark tracking, multi-stage fatigue escalation, spoken voice alerts, and a telemetry HUD.',
    architecture:
      'Combines continuous facial landmark geometry with calibrated blink-duration windows to distinguish natural blinks from early drowsiness onset.',
    highlights: [
      'Real-time eye closure duration and blink-rate monitoring',
      'Graduated multi-stage fatigue warnings with spoken audio alerts',
      'High-contrast HUD overlay displaying live driver alertness telemetry'
    ],
    githubUrl: 'https://github.com/Faxad-dev/DriveGuard-AI'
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
    accentBg: '#17191e',
    coverImage: '/src/assets/images/stackscope_scene_1796302534276.jpg',
    coverAlt:
      'Translucent obsidian network layers intersected by optical laser inspection beams representing web stack fingerprinting',
    stack: ['Python', 'Tkinter', 'TLS Inspection', 'JSON Reports'],
    summary:
      'Python web technology fingerprinter with a Tkinter desktop GUI, 83 curated technology signatures, TLS certificate checks, security header audits, and JSON export.',
    architecture:
      'Inspects live HTTP response headers, TLS handshake properties, and DOM markers to generate evidence-backed technology inventories without guesswork.',
    highlights: [
      '83 technology signatures backed by traceable detection evidence',
      'Integrated TLS inspection and security configuration checks',
      'Desktop Tkinter GUI with one-click structured JSON report export'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Stackscope-web-fingerprinter'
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
    accentBg: '#201e26',
    coverImage: '/src/assets/images/face_mesh_scene_1796302534368.jpg',
    coverAlt:
      'Matte graphite bust transitioning into a 468-point glowing polygonal facial mesh with gaze orientation rings',
    stack: ['JavaScript', 'MediaPipe Face Mesh', 'Canvas API', 'EAR / MAR'],
    summary:
      'Browser-based real-time facial analysis dashboard powered by MediaPipe Face Mesh and JavaScript, featuring EAR blink detection, MAR tracking, gaze, and head pose.',
    architecture:
      'Executes 468-point 3D facial landmark inference directly inside the browser client with zero server round-trips, rendering telemetry on HTML5 Canvas.',
    highlights: [
      'Eye Aspect Ratio (EAR) blink detection & Mouth Aspect Ratio (MAR) tracking',
      'Real-time gaze vector and head-pose orientation estimation',
      'Multiple switchable Canvas mesh and wireframe telemetry visualization modes'
    ],
    githubUrl: 'https://github.com/Faxad-dev/Face-Mesh-'
  }
]
