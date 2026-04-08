export const caseStudies = [
  {
    slug: 'sheetal-academy',
    title: 'Sheetal Academy – From Zero to First-Page Google Rankings',
    client: 'Sheetal Academy, Navi Mumbai',
    type: 'Business Website + SEO',
    duration: '7 days',
    year: '2025',
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'EmailJS', 'Vercel'],
    results: [
      { metric: 'Google Ranking', value: '#1', label: 'for key institute searches' },
      { metric: 'Delivery Time', value: '7 days', label: 'from kickoff to live' },
      { metric: 'Lighthouse Score', value: '94', label: 'performance score' },
      { metric: 'Lead Forms', value: 'Active', label: 'with automated email responses' },
    ],
    problem: "Sheetal Academy, a coaching institute in Uran (Navi Mumbai), had no online presence. Students couldn't find them on Google, and they were losing leads to competitors with websites. They needed a professional website that would rank on the first page for local search queries.",
    solution: "I built a full-stack production website with a custom admin dashboard, automated lead capture, and deep technical SEO implementation. The site needed to rank for location-specific queries like 'coaching classes Uran Navi Mumbai' and similar terms.",
    architecture: [
      "Next.js App Router for SSR and static page generation",
      "MongoDB for announcements, jobs, and events content",
      "JWT authentication for the admin dashboard",
      "EmailJS integration for automated form responses",
      "Vercel deployment with edge CDN distribution",
    ],
    seoApproach: [
      "Targeted local keywords: 'coaching institute Uran', 'classes Navi Mumbai'",
      "Dynamic sitemap.xml and optimized robots.txt",
      "JSON-LD structured data: Organization, LocalBusiness schemas",
      "Google Search Console submission and indexing verification",
      "Mobile-first responsive design for local search ranking signals",
    ],
    outcome: "Within weeks of launch, the site achieved first-page Google rankings for the institute's target keywords, including the top position for specific local queries. The admin dashboard is actively used to manage content without developer intervention.",
  },
  {
    slug: 'sistec-alumni-platform',
    title: 'SISTec Alumni Platform – Real-Time Networking at Scale',
    client: 'SISTec GN, Bhopal',
    type: 'Full-Stack Web Application',
    duration: '3 months',
    year: '2025',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'JWT'],
    results: [
      { metric: 'Real-time', value: 'Socket.io', label: 'messaging implemented' },
      { metric: 'Roles', value: '3', label: 'admin / student / alumni' },
      { metric: 'Modules', value: '5+', label: 'posts, forums, events, jobs, chat' },
      { metric: 'Deployed', value: 'Live', label: 'on official institute subdomain' },
    ],
    problem: "SISTec GN had no centralized platform for student-alumni communication. Alumni had no way to give back to the community, share job opportunities, or stay connected. Students lacked access to alumni mentorship and industry opportunities.",
    solution: "Led development of a full-stack MERN application serving students, alumni, and administrators with dedicated role-based dashboards, real-time messaging, discussion forums, event management, and a job board.",
    architecture: [
      "MongoDB with optimized schemas for conversations and message retrieval",
      "Express.js REST API with JWT authentication and middleware",
      "React.js frontend with role-based component rendering",
      "Socket.io for persistent real-time chat connections",
      "Deployed on official institute subdomain (alumni.sistec.ac.in)",
    ],
    seoApproach: [
      "Semantic HTML throughout all React components",
      "Server-rendered meta tags for public pages",
      "Optimized image loading with lazy loading",
    ],
    outcome: "The platform is now the primary communication channel for the SISTec campus community. Hundreds of students and alumni use it for networking, job sharing, and campus events. Deployed on the official institute domain.",
  },
  {
    slug: 'personalos',
    title: 'PersonalOS – Building a Life Operating System',
    client: 'Personal Project',
    type: 'SaaS / Dashboard Application',
    duration: '6 weeks',
    year: '2025',
    tech: ['Next.js 14', 'React 18', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    results: [
      { metric: 'Modules', value: '9', label: 'fully integrated systems' },
      { metric: 'Cache', value: '30s', label: 'server-side per-user caching' },
      { metric: 'Data Safety', value: '100%', label: 'soft deletes — nothing lost' },
      { metric: 'Live', value: 'sahilos.vercel.app', label: 'deployed on Vercel' },
    ],
    problem: "Productivity tools are fragmented: habits in one app, tasks in another, job applications in a spreadsheet, journal in Notes. I wanted a single unified system that connected all aspects of personal and career management.",
    solution: "Built a full-stack personal operating system with 9 integrated modules, server-side caching, soft deletes for data safety, and a clean dashboard aggregating everything in one view.",
    architecture: [
      "Next.js App Router with server components for fast initial loads",
      "Separate Express.js backend API with modular route structure",
      "MongoDB with per-module schemas and cross-collection aggregations",
      "30-second server-side dashboard cache per user to reduce DB load",
      "JWT authentication with httpOnly cookie refresh token rotation",
      "Soft delete pattern across all models — data recovery always possible",
    ],
    seoApproach: [
      "Not SEO-focused (authenticated app), but optimized public landing page",
      "OpenGraph metadata for social sharing",
    ],
    outcome: "A production-grade personal dashboard I actively use daily. The architecture demonstrates patterns (caching, soft deletes, modular APIs) directly applicable to client SaaS projects.",
  },
];

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((c) => c.slug === slug) || null;
}

export function getAllCaseSlugs() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}
