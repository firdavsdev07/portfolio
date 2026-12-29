// Projects from firdavs-normurodov.vercel.app. Covers live in /public/img.
// Optional fields (year, role, duration, challenge, features, results, gallery) render only when filled in.

export type Category = 'AI' | 'Dashboards' | '3D & Motion' | 'Open Source'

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

export const CATEGORIES: ('All' | Category)[] = ['All', 'AI', 'Dashboards', '3D & Motion', 'Open Source']

export const WORKS: Work[] = [
  {
    slug: 'vodiy-kafel',
    title: 'Vodiy Kafel',
    category: 'Dashboards',
    tagline: 'Sales platform for a ceramic tile supplier.',
    summary:
      'A platform for a ceramic and porcelain tile business: a public catalogue site, an admin panel for staff with a separate cabinet for wholesale customers, and a single backend behind them.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'TypeScript', 'GSAP'],
    image: '/img/vodiykafel.webp',
    gallery: [{ src: '/img/details/vodiykafel-categories.webp', alt: 'Category index on the public site' }],
    links: { live: 'https://vodiykafel.uz' },
    features: [
      'Public catalogue in Uzbek, Russian and English',
      'Role-based admin panel for products, stock, prices, orders and branches',
      'Wholesale cabinet with its own login, pricing and order history',
      'Branch-level and customer-specific pricing',
      'Delivery cost calculation by branch, region and transport type',
    ],
  },
  {
    slug: 'waterfall-cottage',
    title: 'Waterfall Cottage',
    category: '3D & Motion',
    tagline: 'Real-time 3D scene of a cottage by a waterfall.',
    summary:
      'An interactive Three.js scene: a log cabin, a waterfall, a pond and a forest, with materials baked in Blender and custom GLSL shaders. Orbit the camera and tune the look live from an effects panel.',
    stack: ['Three.js', 'GLSL', 'Blender', 'Vite'],
    image: '/img/cottage.webp',
    gallery: [
      { src: '/img/details/cottage-panel.webp', alt: 'Golden Hour look with the effects panel open' },
      { src: '/img/details/cottage-morning.webp', alt: 'Cool Morning look from the side of the bridge' },
    ],
    links: { live: 'https://waterfall-cottage.vercel.app' },
    features: [
      'Pond and stream with planar reflection and flow-map motion',
      'Volumetric light, bloom and four color grading styles',
      'GPU particles: spray, mist, chimney smoke, fireflies and falling leaves',
      'Instanced grass and foliage that sway in the wind',
      'Quality levels and a live effects panel built without a UI library',
    ],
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
