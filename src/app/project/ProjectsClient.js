'use client';
import { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    title: 'PersonalOS – Life & Career Operating System',
    date: '2025',
    description: 'A premium full-stack personal dashboard combining productivity, career management, learning, and personal growth. Features 9 integrated modules including Habit Intelligence, Job CRM, Daily Journal, and Activity Timeline.',
    tech: ['Next.js 14', 'React 18', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    link: 'https://sahilos.vercel.app/dashboard',
    github: null,
    category: 'fullstack',
    featured: true,
    highlights: [
      '9 integrated modules with server-side caching',
      'Habit Intelligence with 90-day heatmap',
      'Job Application CRM with Kanban pipeline',
      'Soft deletes — data is never permanently lost',
    ],
  },
  {
    title: 'SISTec Alumni Networking Platform',
    date: '2025',
    description: 'Full-stack real-time networking platform for SISTec students and alumni. Includes posts, discussion forums, events, real-time messaging, and job opportunities.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    link: 'http://alumni.sistec.ac.in/',
    github: null,
    category: 'fullstack',
    featured: true,
    highlights: [
      'Real-time messaging with Socket.io',
      'Role-based dashboards (admin/user)',
      'Deployed on official institute subdomain',
      'Alumni-student-admin role system',
    ],
  },
  {
    title: 'Sheetal Academy – Business Website & SEO',
    date: 'Jul–Aug 2025',
    description: 'Production website and admin dashboard for a live coaching institute. JWT auth, dynamic content management, automated email responses. Achieved first-page Google rankings.',
    tech: ['Next.js', 'Tailwind CSS', 'MongoDB', 'JWT', 'EmailJS', 'Vercel'],
    link: 'https://sheetal-academy.vercel.app/',
    github: null,
    category: 'fullstack',
    featured: true,
    highlights: [
      'First-page Google rankings for key queries',
      'Admin dashboard with content management',
      'Automated email + lead capture workflows',
      'Mobile-first responsive UI',
    ],
  },
  {
    title: 'Personal Developer Portfolio (SEO Optimized)',
    date: 'Nov 2025',
    description: 'SEO-optimized personal developer portfolio. Implemented technical SEO including meta tags, sitemap, robots.txt, and JSON-LD structured data. First-page Google rankings achieved.',
    tech: ['Next.js', 'Technical SEO', 'Tailwind CSS', 'Vercel', 'Framer Motion'],
    link: 'https://portfolio-next-eight-rose.vercel.app/',
    github: null,
    category: 'frontend',
    featured: false,
    highlights: [
      'First-page Google rankings for developer keywords',
      'JSON-LD structured data for rich snippets',
      'Lighthouse score 90+',
      'Dynamic sitemap and robots.txt',
    ],
  },
  {
    title: 'AI Museum Ticket Booking Automation',
    date: '2024',
    description: 'Intelligent chatbot automating the entire museum ticket booking workflow. Integrated chat and booking flow, reducing multiple manual steps into a single automated pipeline.',
    tech: ['Python', 'Streamlit', 'MonsterAPI'],
    link: 'https://drive.google.com/drive/folders/1rKAP7_7-eeY-zJDn7uR2JqZKtF89MzVx',
    github: null,
    category: 'tools',
    featured: false,
    highlights: [
      'Single interface for chat + booking',
      'Automated pricing calculation',
      'Structured user input capture',
      'Significantly reduced manual steps',
    ],
  },
  {
    title: 'Java DSA Desktop Application',
    date: '2024',
    description: 'Interactive desktop application in Java with GUI-based menu system for data structures (Array, Stack, Queue, Linked List, Tree, Graph). Dynamic visualization of operations.',
    tech: ['Java', 'Java Swing', 'OOP', 'DSA'],
    link: '#',
    github: null,
    category: 'tools',
    featured: false,
    highlights: [
      'GUI-based dynamic visualization',
      'Error handling and input validation',
      'Local file-based state persistence',
      'Built with Eclipse IDE',
    ],
  },
  {
    title: 'Academy Assistant – AI-Powered Academy Admin Panel',
    date: '2025',
    description: 'Full-stack admin panel for spoken English teachers. Track every student\'s progress, weaknesses, roadmap, and session notes — with a context-aware AI assistant powered by Groq + Llama 3.3 that knows your entire academy by name.',
    tech: ['Next.js 14', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Groq AI', 'Llama 3.3', 'Tailwind CSS', 'JWT'],
    link: 'https://academy-assistant.vercel.app',
    github: null,
    category: 'fullstack',
    featured: true,
    highlights: [
      'AI assistant knows every student — ratings, notes, roadmap progress',
      'Dynamic roadmap modules with per-student progress tracking',
      'Bulk student actions, weakness tagging, and attendance',
      'Private task manager + academy-wide announcements',
    ],
  },
  {
    title: 'ToFly Media – Digital Marketing Agency Website',
    date: '2025',
    description: 'Full-stack business website and CMS for a digital marketing agency. Includes public-facing pages (services, case studies, blog), a lead capture system, and a complete admin panel for content management.',
    tech: ['React 18', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'JWT'],
    link: '#',
    github: null,
    category: 'fullstack',
    featured: false,
    highlights: [
      'Full admin CMS — manage blogs, services, case studies, leads',
      'Animated public pages with GSAP + Framer Motion',
      'Lead capture with admin dashboard',
      'SEO-ready with React Helmet Async',
    ],
  },
  {
    title: 'Office Attendance PWA',
    date: '2025',
    description: 'Production-ready Progressive Web App for daily office attendance tracking. Replaces WhatsApp check-ins with GPS-verified punch-in/out, live dashboards, and automated late detection.',
    tech: ['React 18', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'PWA', 'Recharts', 'JWT'],
    link: '#',
    github: null,
    category: 'fullstack',
    featured: false,
    highlights: [
      'GPS location verification with Haversine formula (200m radius)',
      'Auto-detect Late status + auto-checkout at 8 PM via cron',
      'Admin dashboard — live feed, monthly reports, CSV export',
      'Installable PWA on Android, iOS, and Desktop',
    ],
  },
];

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Tools & AI', value: 'tools' },
];

export default function ProjectsClient() {
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen pt-24">

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(124,58,237,0.07),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="section-label mb-4">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Projects I&apos;ve <span className="gradient-text">Built</span>
          </h1>
          <p className="text-white/40 text-lg max-w-lg">
            Real-world applications shipped to production. From startups to institutions.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-4 py-1.5 rounded text-xs font-semibold transition-all ${
                  active === f.value
                    ? 'bg-[#00e5ff] text-black'
                    : 'border border-white/10 text-white/40 hover:border-white/25 hover:text-white/70'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="glass rounded-xl p-6 card-hover flex flex-col group relative"
                >
                  {project.featured && (
                    <span className="absolute top-4 right-4 text-[10px] font-mono text-[#00e5ff] border border-[#00e5ff]/20 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}

                  <div className="mb-4">
                    <p className="text-[10px] font-mono text-white/25 mb-2">{project.date}</p>
                    <h2 className="text-white font-bold text-sm leading-snug mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                      {project.title}
                    </h2>
                    <p className="text-xs text-white/40 leading-relaxed">{project.description}</p>
                  </div>

                  <ul className="space-y-1.5 mb-5 flex-1">
                    {project.highlights.map((h) => (
                      <li key={h} className="text-[11px] text-white/35 flex items-start gap-1.5">
                        <span className="text-[#00e5ff] mt-0.5">›</span> {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-white/5">
                    {project.link && project.link !== '#' && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-white/40 hover:text-[#00e5ff] transition-colors"
                      >
                        <ExternalLink size={12} /> Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors ml-auto"
                      >
                        <Github size={12} /> Code
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
