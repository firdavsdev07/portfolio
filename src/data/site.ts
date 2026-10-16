// ─────────────────────────────────────────────────────────────
//  Everything the site displays lives in this folder.
//  Source: firdavs-normurodov.vercel.app + public/resume.pdf
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Firdavs Normurodov',
  handle: 'FIRDAVS',
  role: 'AI Engineer & Fullstack Developer',
  roleLine: 'AI ENGINEER · FULLSTACK DEVELOPER',
  intro:
    'I build production-grade web applications with NestJS, Next.js, PostgreSQL, MongoDB and AI integration. Currently teaching fullstack development at Najot Ta’lim.',
  tagline: "Let's build something users love.",
  availability: 'Available for projects',
  email: 'firdavsnormurodov435@gmail.com',
  location: 'Tashkent, Uzbekistan',
  resume: '/resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/firdavsdev07' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/firdavs-normurodov-667a85271' },
    { label: 'Telegram', href: 'https://t.me/firdavs2407' },
  ],
} as const

export const STATS = [
  { value: '5', unit: 'PROJECTS', label: 'live in production' },
  { value: '4', unit: 'CLIENT APPS', label: 'built & deployed end to end' },
  { value: '3', unit: 'LANGUAGES', label: 'Uzbek · Russian · English' },
] as const

export const SERVICES = [
  {
    word: 'AI Products',
    line: 'LLM features and agents inside real products — generated lessons, audio narration, smart workflows.',
    tags: ['OpenAI API', 'LangChain', 'Gemini API'],
    theme: 'light',
  },
  {
    word: 'Web Apps',
    line: 'Next.js front-ends on NestJS APIs, from auth and roles to payments and deployment.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL'],
    theme: 'violet',
  },
  {
    word: 'CRMs',
    line: 'Dashboards with role-based access, bulk Excel import, contracts and automated overdue detection.',
    tags: ['React', 'TypeORM', 'REST API'],
    theme: 'light',
  },
  {
    word: 'Integrations',
    line: 'Click and Payme payments, Telegram bots and real-time features over WebSocket.',
    tags: ['Click / Payme', 'Telegram Bot API', 'WebSocket'],
    theme: 'violet',
  },
  {
    word: '3D on the web',
    line: 'Interactive GLTF scenes with dynamic lighting and scroll-driven camera motion.',
    tags: ['Three.js', 'React Three Fiber', 'WebGL'],
    theme: 'light',
  },
] as const

export const PROCESS = [
  { label: 'Plan', text: 'Requirements, scope and an architecture that fits the deadline.' },
  { label: 'Design', text: 'Data model, API contracts and the key screens before any code.' },
  { label: 'Build', text: 'Typed NestJS + Next.js code shipped in small, reviewable steps.' },
  { label: 'Ship it', text: 'Docker, GitHub Actions and a server on DigitalOcean or AWS.' },
] as const

export const STACK = [
  'Next.js',
  'NestJS',
  'TypeScript',
  'React',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Prisma',
  'Docker',
  'AWS',
  'LangChain',
  'OpenAI',
  'Python',
  'Three.js',
] as const

/** About statement — `mark` gets the hand-drawn underline. */
export const ABOUT = {
  before: 'I build ',
  mark: 'production-grade',
  after: ' web apps with AI inside — and teach others to ship them too.',
} as const

export const EXPERIENCE = [
  {
    role: 'Teacher',
    company: 'Najot Ta’lim',
    period: '2025 – Present',
    points: [
      'Teach fullstack web development: Next.js, NestJS, Docker, CI/CD, databases',
      'Guide students through real-world projects from planning to production deployment',
      'Conduct code reviews, mentor on clean architecture and best practices',
    ],
  },
  {
    role: 'Fullstack Developer',
    company: 'Freelance',
    period: '2025',
    points: [
      'Designed, developed and deployed 4 production web applications for real clients',
      'Handled the full cycle independently: requirements, architecture, coding, server setup on DigitalOcean',
    ],
  },
] as const

export const EDUCATION = [
  { degree: 'Fullstack Bootcamp', school: 'Najot Ta’lim', period: '2024 – 2025' },
  { degree: 'Frontend Development', school: 'IT Park', period: '2022' },
] as const

export const SKILLS = [
  { category: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'SASS'] },
  { category: 'Backend', items: ['NestJS', 'Express.js', 'Fastify'] },
  { category: 'AI & Agents', items: ['AI Agents', 'Claude Code', 'Gemini API', 'LangChain', 'OpenAI API', 'LlamaIndex'] },
  { category: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { category: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { category: 'ORM / ODM', items: ['Prisma', 'TypeORM', 'Mongoose'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'Docker', 'GitHub Actions', 'PM2', 'DigitalOcean', 'Git'] },
  { category: 'Integrations', items: ['REST API', 'WebSocket', 'Click / Payme', 'Telegram Bot API'] },
] as const

export const LANGUAGES = [
  { lang: 'Uzbek', level: 'Native' },
  { lang: 'Russian', level: 'B1' },
  { lang: 'English', level: 'B1' },
] as const

export const NAV = [
  { label: 'About', target: '#about' },
  { label: 'Services', target: '#services' },
  { label: 'Works', target: '#works' },
  { label: 'Contact', target: '#contact' },
] as const
