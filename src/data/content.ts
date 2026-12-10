// All site copy lives here. Components only lay it out.

export const profile = {
  name: 'Dheeraj Kumar Shrivastva',
  shortName: 'Dheeraj Shrivastva',
  headline: 'Full-stack developer, 4.5 years',
  stackLine: 'React, React Native, Next.js, Node.js, NestJS',
  summary:
    'I build web and mobile products end to end: APIs, apps, admin tools and deployment. Most recently I built BookMyDay (BMD24), a decor and event booking marketplace, as the sole engineer. I published the d-auth npm package so teams don’t re-implement auth, and I ship daily with Claude and Cursor as part of my toolchain.',
  location: 'Sheohar, Bihar, India · IST · open to remote',
  email: 'mailtodheeraj2@gmail.com',
  phone: '+91 820 937 1420',
  phoneHref: 'tel:+918209371420',
  resume: '/Dheeraj_Shrivastva_Resume.pdf',
  links: {
    github: 'https://github.com/dheerajshrivastva-dev',
    linkedin: 'https://linkedin.com/in/dheeraj-shrivastva',
    npm: 'https://www.npmjs.com/~dheerajshrivastva-dev',
  },
}

export const stats = [
  { value: '4.5', unit: 'yrs', label: 'production experience' },
  { value: '1k+', unit: 'DAU', label: 'health platform (IESoft)' },
  { value: '1', unit: 'npm pkg', label: 'published & maintained' },
  { value: '9.54', unit: '/10', label: 'B.Tech CGPA · ECE' },
]

export type ArtKind =
  | 'bmd-home' | 'bmd-booking' | 'bmd-admin' | 'bmd-planner'
  | 'storefront' | 'product' | 'audit'
  | 'landing-light' | 'landing-dark' | 'cms'
  | 'kanban' | 'chat' | 'themes'
  | 'device' | 'fleet'
  | 'wellness' | 'clinician'

// A preview is either a drawn illustration (src/components/illustration.tsx)
// or a real screenshot from public/. A screenshot tries src (WebP), then fallback (PNG),
// and hides itself if neither file exists.
export type Preview =
  | { art: ArtKind; label: string }
  | { src: string; fallback?: string; alt: string; label: string }

export type Project = {
  id: string
  name: string
  role: string
  org: string
  period: string
  status: string
  href?: string
  blurb: string
  highlights: string[]
  stack: string[]
  usesDAuth?: boolean
  hue: number
  previews: Preview[]
}

export const featured = {
  id: 'bmd24',
  name: 'BookMyDay (BMD24)',
  role: 'Sole engineer · Full-stack',
  org: 'Decor & event booking marketplace',
  period: 'Aug 2026 — present',
  status: 'Live',
  href: 'https://bmd24.com',
  hrefLabel: 'bmd24.com',
  hue: 300,
  blurb:
    'Decor and event booking marketplace, built as the sole engineer: NestJS API, Expo/React Native customer and partner apps, a React (Refine, Mantine) admin console, and a marketing site on Cloudflare Workers.',
  facts: [
    { value: '~6', label: 'repos' },
    { value: '1,800+', label: 'commits' },
    { value: '460+', label: 'backend test files' },
  ],
  stack: [
    'NestJS 11', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO',
    'Expo', 'React Native', 'Refine', 'Mantine', 'Cloudflare Workers', 'Razorpay',
    'Docker', 'GitHub Actions', 'Coolify',
  ],
  caseStudy: [
    {
      title: 'Problem',
      body: [
        'Customers booking decor and events need to see what is offered in their area, pick an available date and time slot, pay online, and follow the booking. The business needs partners to receive and complete the jobs, and staff to run the catalogue, orders and money in one place.',
      ],
    },
    {
      title: 'My role',
      body: [
        'Sole engineer, Aug 2026 to present: the NestJS API, the Expo/React Native customer and partner apps, the React (Refine, Mantine) admin console and the marketing site on Cloudflare Workers. About 6 repos and 1,800+ commits.',
      ],
    },
    {
      title: 'Architecture',
      body: [
        'NestJS 11 and TypeScript with TypeORM on PostgreSQL; Redis and BullMQ for background jobs; Socket.IO for real-time updates.',
        'Razorpay payments with webhooks, instalments, a wallet and ledger, refunds and disputes.',
        'GST invoice PDFs, pincode coverage and time-slot booking.',
      ],
    },
    {
      title: 'Key decisions',
      body: [
        'Chat-based event planner: rule-based SQL ranking, with optional LLM-assisted understanding that only extracts structured JSON through an OpenAI-compatible provider. Budgets are a firm limit with a labelled 25% allowance.',
        'Moved production from AWS to a VPS. GitHub Actions builds Docker images to GHCR and deploys to Coolify over Tailscale, then verifies a health endpoint after each release.',
        'Traffic reaches the server only through a Cloudflare Tunnel. A CLI provisions the server from YAML and encrypted secrets.',
      ],
    },
    {
      title: 'Result',
      body: [
        'Live at bmd24.com. 460+ backend test files, including integration tests against real Postgres and Redis in CI, plus a k6 and Go load-testing tool.',
      ],
    },
  ],
  previews: [
    { src: '/images/bmd24/home.webp', fallback: '/images/bmd24/home.png', label: 'Customer app · home', alt: 'BookMyDay customer app home screen with occasion categories and featured decor' },
    { src: '/images/bmd24/booking.webp', fallback: '/images/bmd24/booking.png', label: 'Booking flow', alt: 'BookMyDay booking flow with date and time-slot selection' },
    { src: '/images/bmd24/admin.webp', fallback: '/images/bmd24/admin.png', label: 'Admin dashboard', alt: 'BookMyDay admin console dashboard' },
    { src: '/images/bmd24/planner.webp', fallback: '/images/bmd24/planner.png', label: 'Planner chat', alt: 'BookMyDay chat-based event planner suggesting decor within a budget' },
  ] as Preview[],
}

export const projects: Project[] = [
  {
    id: 'plantonline',
    hue: 145,
    name: 'Ganga Nursery Online',
    role: 'Full-stack · Architecture lead',
    org: 'Plant e-commerce · multi-vendor',
    period: '2025 — in dev',
    status: 'In dev · live preview',
    href: 'https://dev.plantonline.in',
    blurb:
      'Plant nursery e-commerce — 500+ varieties across plants, seeds, planters, fertilizers. Multi-vendor product listings with variants, full order pipeline, Razorpay checkout, and an audit-logged admin panel.',
    highlights: [
      'Multi-vendor catalog with variant-level inventory',
      'Razorpay payments + full order/refund/return APIs',
      'Audit log layer across admin actions · traceable changes',
      'Next.js storefront · Cloudinary media · SEO-tuned',
      'Customer orders, gift flow, free-delivery threshold logic',
    ],
    stack: ['Next.js', 'Node', 'Express', 'MongoDB', 'Razorpay', 'Cloudinary', 'Docker'],
    usesDAuth: true,
    previews: [
      { art: 'storefront', label: 'Storefront' },
      { art: 'product', label: 'Product · variants' },
      { art: 'audit', label: 'Admin · audit log' },
    ],
  },
  {
    id: 'bevarc',
    hue: 45,
    name: 'Bevarc',
    role: 'Full-stack · Backend architect · DevOps',
    org: 'Architecture service platform',
    period: '2023 — present',
    status: 'Live',
    href: 'https://bevarc.com',
    blurb:
      'End-to-end architecture service platform with a dynamic CMS (85% admin-controlled), career portal with applicant tracking, versioned T&C, and a custom analytics dashboard.',
    highlights: [
      '85% admin-controlled content',
      'Bull queue background jobs + Redis cache & rate limiting',
      'Job portal with applicant tracking + employee onboarding',
      'Dockerized VPS deploy (Hostinger) + watermarked file sharing',
    ],
    stack: ['React (Vite)', 'Express', 'MongoDB', 'Passport', 'Redis', 'Bull', 'Docker'],
    usesDAuth: true,
    previews: [
      { art: 'landing-light', label: 'Home · day' },
      { art: 'landing-dark', label: 'Home · night' },
      { art: 'cms', label: 'Admin panel' },
    ],
  },
  {
    id: 'karkon',
    hue: 255,
    name: 'Karkon',
    role: 'Full-stack · SaaS architect',
    org: 'Multi-tenant PM SaaS · Jira-inspired',
    period: '2024 — present',
    status: 'Live',
    href: 'https://karkon.bevarc.com',
    blurb:
      'Multi-tenant task management SaaS with real-time collab, kanban DnD, multi-org/lang/theme, and centralized auth. Built for org-level tracking with subscription hooks ready.',
    highlights: [
      'Real-time comments + presence (Socket.io + Redis pub/sub)',
      'Tenant isolation · multi-org RBAC · sprint workflow',
      'Kanban board with DnD, rich editor, link/media previews',
      'Multi-language + multi-theme out of the box',
    ],
    stack: ['Express', 'MySQL', 'Sequelize', 'Socket.io', 'Redis', 'React'],
    usesDAuth: true,
    previews: [
      { art: 'kanban', label: 'Kanban · sprint' },
      { art: 'chat', label: 'Real-time messages' },
      { art: 'themes', label: 'Multi-org · theme' },
    ],
  },
  {
    id: 'mdm',
    hue: 200,
    name: 'Enterprise MDM Platform',
    role: 'Full-stack systems · Architecture lead',
    org: 'Mobile device management',
    period: '2025',
    status: 'Shipped · enterprise',
    blurb:
      'Device-side RN agent + NestJS + Nuxt admin dashboard. Secure provisioning, event-driven messaging for emails / notifications / FCM, role-scoped admin control, sync-health tracking.',
    highlights: [
      'Event-bus messaging · emails, notifications, FCM dispatch',
      'Real-time device commands over Firebase Cloud Messaging',
      'Secure registration · device identity binding · JWT + RBAC',
      'Dockerized stack · deployed via Coolify on VPS',
    ],
    stack: ['React Native', 'Kotlin', 'NestJS', 'Nuxt', 'PostgreSQL', 'TypeORM', 'FCM', 'Docker'],
    previews: [
      { art: 'device', label: 'Device agent · RN' },
      { art: 'fleet', label: 'Admin dashboard' },
    ],
  },
  {
    id: 'health',
    hue: 15,
    name: 'Health & Wellness Platform',
    role: 'Lead frontend',
    org: 'IESoft Technologies',
    period: '2023 — present',
    status: 'Live · 1k+ DAU',
    blurb:
      'Patient-facing wellness platform serving 1,000+ daily users. Mid-migration to Next.js 14 with improved architecture and performance.',
    highlights: [
      '25% engagement up',
      'Redux state management + Docker CI/CD',
      'Next.js 14 migration in flight · app router',
    ],
    stack: ['React', 'React Native', 'Redux', 'Node', 'Azure', 'MSSQL', 'GraphQL', 'Docker'],
    previews: [
      { art: 'wellness', label: 'Patient app' },
      { art: 'clinician', label: 'Clinician view' },
    ],
  },
]

export const archive = [
  {
    name: 'SKYD Portal',
    period: 'Jan — Aug 2024',
    blurb: 'Document sharing platform with real-time chat, JWT + RBAC',
    stack: 'Express · MySQL · Socket.io · React',
    status: 'Shipped',
  },
  {
    name: 'Vehicle Trading Platform',
    period: 'Jul 2022 — Aug 2023',
    blurb: 'Cross-platform mobile + web; microservices on AWS, Zoho CRM (+28% conversion)',
    stack: 'React · React Native · TypeScript · AWS · GraphQL',
    status: 'Shipped',
  },
]

export const dAuth = {
  name: 'd-auth',
  packageName: '@dheerajshrivastva-dev/d-auth',
  href: 'https://www.npmjs.com/package/@dheerajshrivastva-dev/d-auth',
  since: '2024',
  status: 'Production · 2 dependents',
  blurb:
    'Authentication middleware for Express. Passport.js + OAuth (Google/Facebook) + RBAC + password reset flows — modular, drop-in, opinionated where it matters. Built because every project re-implements the same primitives.',
  stack: ['Node.js', 'Express', 'Passport.js', 'JWT', 'OAuth 2.0', 'MongoDB', 'RBAC'],
}

export const skills = [
  {
    group: 'Frontend & mobile',
    items: ['React', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Redux', 'Nuxt', 'Kotlin'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'NestJS', 'TypeORM', 'GraphQL', 'Socket.IO', 'BullMQ'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
  },
  {
    group: 'Infra & delivery',
    items: [
      'Docker', 'GitHub Actions CI/CD', 'Coolify', 'Hostinger VPS', 'AWS',
      'Cloudflare (Workers, R2, Tunnels)', 'k6',
    ],
  },
  {
    group: 'AI tooling',
    items: ['Claude', 'Cursor'],
  },
]

export const experience = [
  {
    current: true,
    date: 'Aug 2023 — present',
    title: 'Freelance Full-Stack Developer',
    org: 'Independent client projects · Remote',
    points: [
      'Delivered client products end to end, from architecture to deployment: Bevarc (2023), an enterprise MDM platform (2025) and BookMyDay (2026).',
      'Sole engineer on BookMyDay (BMD24): NestJS API, Expo/React Native customer and partner apps, React admin console, Cloudflare Workers marketing site.',
      'Own the delivery chain: Docker, GitHub Actions CI/CD, Coolify on a VPS behind a Cloudflare Tunnel, Expo EAS builds.',
      'Building the backend and CI/CD for a confidential e-commerce marketplace.',
    ],
  },
  {
    current: true,
    date: 'Dec 2022 — present',
    title: 'Software Engineer',
    org: 'IESoft Technologies · Remote',
    points: [
      'Led full-stack on admin panels + mobile — system perf +30%.',
      'Authored & published d-auth NPM package.',
      'Backend APIs in Node + GraphQL · microservices.',
      'GitHub Actions CI/CD · Docker deploys.',
      'AWS (S3, Lambda, Amplify) + Zoho CRM automation.',
      'Mentor junior devs through code review.',
    ],
  },
  {
    date: 'Jul 2022 — Nov 2022',
    title: 'Software Engineer Intern',
    org: 'IESoft Technologies · Remote',
    points: [
      'React + RN UI components — load time −40%.',
      'REST + GraphQL integrations.',
      'Agile, cross-functional collab.',
    ],
  },
  {
    date: 'Jul 2018 — Jul 2022',
    title: 'B.Tech, Electronics & Communication Engineering',
    org: 'Maharshi Dayanand University, Rohtak · CGPA 9.54/10',
    points: [],
  },
]

export const now = [
  { k: 'Building', v: 'BookMyDay (BMD24) — decor & event booking marketplace', note: 'sole engineer · nestjs · expo · live at bmd24.com' },
  { k: 'Backend & DevOps', v: 'An e-commerce marketplace (confidential)', note: 'backend & ci/cd · nestjs · hostinger · coolify' },
  { k: 'At IESoft', v: 'Backend APIs across a multi-service microservices architecture', note: 'node.js · express · graphql' },
]
