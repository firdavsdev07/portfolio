export const personalInfo = {
  name: "Firdavs Normurodov",
  role: "AI Engineer & Fullstack Developer",
  location: "Tashkent, Uzbekistan",
  email: "firdavsnormurodov435@gmail.com",
  website: "firdavs-developer.uz",
  bio: "AI Engineer & Fullstack Developer building production-grade web applications. Specialized in NestJS, Next.js, PostgreSQL, MongoDB, and AI integration. Currently teaching at Najot Ta'lim.",
  resume: "/resume.pdf",
};


export const socialLinks = [
  { name: "GitHub", url: "https://github.com/firdavsdev07", icon: "Github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/firdavs-normurodov-667a85271", icon: "Linkedin" },
  { name: "Telegram", url: "https://t.me/firdavs2407", icon: "Send" },
  { name: "Email", url: "mailto:firdavsnormurodov435@gmail.com", icon: "Mail" },
];

export const experience = [
  {
    role: "Teacher",
    company: "Najot Ta'lim",
    period: "2025 – Present",
    points: [
      "Teach fullstack web development: Next.js, NestJS, Docker, CI/CD, databases",
      "Guide students through real-world projects from planning to production deployment",
      "Conduct code reviews, mentor on clean architecture and best practices",
    ],
  },
  {
    role: "Fullstack Developer",
    company: "Freelance",
    period: "2025",
    points: [
      "Designed, developed and deployed 4 production web applications for real clients",
      "Handled full cycle independently: requirements, architecture, coding, server setup on DigitalOcean",
    ],
  },
];

export const education = [
  { degree: "Fullstack Bootcamp", school: "Najot Ta'lim", period: "2024 – 2025" },
  { degree: "Frontend Development", school: "IT Park", period: "2022" },
];

export const skills = [
  { category: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "SASS"] },
  { category: "Backend", items: ["NestJS", "Express.js", "Fastify"] },
  { category: "AI & Agents", items: ["AI Agents", "Claude Code", "Gemini API", "LangChain", "OpenAI API", "LlamaIndex"] },
  { category: "Language", items: ["TypeScript", "JavaScript", "Python"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { category: "ORM / ODM", items: ["Prisma", "TypeORM", "Mongoose"] },
  { category: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions", "PM2", "DigitalOcean", "Git"] },
  { category: "Other Integrations", items: ["REST API", "WebSocket", "Click/Payme", "Telegram Bot API"] },
];

export const languages = [
  { lang: "Uzbek", level: "Native" },
  { lang: "Russian", level: "B1" },
  { lang: "English", level: "B1" },
];

export const projects = [
  {
    id: 1,
    title: "Nova 3D",
    url: "https://nova-3-d.vercel.app",
    github: null,
    description:
      "Interactive 3D vehicle showcase and study of motion. Features high-fidelity GLTF/GLB model rendering, dynamic lighting, and scroll-driven camera animations.",
    tech: ["Three.js", "React Three Fiber", "Framer Motion", "WebGL"],
    image: "/projects/nova.png",
    featured: true,
  },
  {
    id: 2,
    title: "Biyron.uz",
    url: "https://biyron.uz",
    github: null,
    description:
      "AI-powered multilingual education platform. Teachers enter a topic; AI generates complete lessons with audio narration, vocabulary, reading, writing exercises and tests. Integrated payment via Click and Payme.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "AI", "Click", "Payme"],
    image: "/projects/biyron.png",
    featured: true,
  },
  {
    id: 3,
    title: "Mrblackmaster CRM",
    url: "https://www.mrblackmaster.com",
    github: null,
    description:
      "Full-scale CRM with web dashboard, REST API backend, and web-bot. Bulk Excel import, contract management, automated overdue detection, and role-based access control.",
    tech: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "React"],
    image: "/projects/mrblackmaster.png",
    featured: true,
  },
  {
    id: 4,
    title: "Tezku.uz",
    url: "https://tezku.uz",
    github: null,
    description:
      "Phone marketplace where sellers list products and buyers browse, save listings and contact sellers directly.",
    tech: ["Next.js", "Supabase", "Payment"],
    image: "/projects/tezku.png",
    featured: false,
  },
  {
    id: 5,
    title: "PrismSync",
    url: "https://prismsync-web.vercel.app",
    github: null,
    description:
      "Open-source database migration tool that transfers data bidirectionally between PostgreSQL and MongoDB — built as a small side project and released publicly.",
    tech: ["TypeScript", "PostgreSQL", "MongoDB"],
    image: "/projects/prismsync.png",
    featured: false,
  },
];

export const seo = {
  title: "Firdavs Normurodov — AI Engineer & Fullstack Developer",
  description:
    "AI Engineer & Fullstack Developer from Tashkent building production-grade web applications with Next.js, NestJS, PostgreSQL, MongoDB, and AI integration.",
  keywords:
    "ai engineer, fullstack developer, next.js, nestjs, postgresql, mongodb, typescript, react, nodejs, tashkent, uzbekistan",
  url: "https://firdavs-developer.uz",
};
