// Projects from firdavs-normurodov.vercel.app. Covers live in /public/img.
// Optional fields (year, role, duration, challenge, features, results, gallery) render only when filled in.

export type Category = 'AI' | 'Web Apps' | 'Dashboards' | '3D & Motion' | 'Open Source'

export type Work = {
  slug: string
  title: string
  category: Category
  year?: string
  tagline: string
  summary: string
  role?: string
  duration?: string
  stack: string[]
  image: string
  gallery?: { src: string; alt: string }[]
  links: { live?: string; repo?: string }
  challenge?: string
  /** What the product does — rendered as a numbered list */
  features?: string[]
  results?: { value: string; label: string }[]
}

export const CATEGORIES: ('All' | Category)[] = ['All', 'AI', 'Web Apps', 'Dashboards', '3D & Motion', 'Open Source']

export const WORKS: Work[] = [
  {
    slug: 'biyron',
    title: 'Biyron.uz',
    category: 'AI',
    tagline: 'AI-powered multilingual education platform.',
    summary:
      'AI-powered multilingual education platform. Teachers enter a topic; AI generates complete lessons with audio narration, vocabulary, reading, writing exercises and tests. Integrated payment via Click and Payme.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'AI', 'Click', 'Payme'],
    image: '/img/biyron.webp',
    links: { live: 'https://biyron.uz' },
  },
  {
    slug: 'mrblackmaster-crm',
    title: 'Mrblackmaster CRM',
    category: 'Dashboards',
    tagline: 'Full-scale CRM with web dashboard, REST API backend, and web-bot.',
    summary:
      'Full-scale CRM with web dashboard, REST API backend, and web-bot. Bulk Excel import, contract management, automated overdue detection, and role-based access control.',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'React'],
    image: '/img/mrblackmaster.webp',
    links: { live: 'https://mrblackmaster.com' },
  },
  {
    slug: 'nova-3d',
    title: 'Nova 3D',
    category: '3D & Motion',
    tagline: 'Interactive 3D vehicle showcase and study of motion.',
    summary:
      'Interactive 3D vehicle showcase and study of motion. Features high-fidelity GLTF/GLB model rendering, dynamic lighting, and scroll-driven camera animations.',
    stack: ['Three.js', 'React Three Fiber', 'Framer Motion', 'WebGL'],
    image: '/img/nova.webp',
    links: { live: 'https://nova-3-d.vercel.app' },
  },
  {
    slug: 'tezku',
    title: 'Tezku.uz',
    category: 'Web Apps',
    tagline: 'Phone marketplace for sellers and buyers.',
    summary:
      'Phone marketplace where sellers list products and buyers browse, save listings and contact sellers directly.',
    stack: ['Next.js', 'Supabase', 'Payment'],
    image: '/img/tezku.webp',
    links: { live: 'https://tezku.uz' },
  },
  {
    slug: 'prismsync',
    title: 'PrismSync',
    category: 'Open Source',
    tagline: 'Open-source migration tool between PostgreSQL and MongoDB.',
    summary:
      'Open-source database migration tool that transfers data bidirectionally between PostgreSQL and MongoDB — built as a small side project and released publicly.',
    stack: ['TypeScript', 'PostgreSQL', 'MongoDB'],
    image: '/img/prismsync.webp',
    links: { live: 'https://prismsync-web.vercel.app' },
  },
]

export const bySlug = (slug?: string) => WORKS.find((w) => w.slug === slug)
