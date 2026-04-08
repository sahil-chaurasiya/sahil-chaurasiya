import Link from 'next/link';
import { ArrowRight, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Services – Freelance Full-Stack Web Development',
  description: 'Hire Sahil Chaurasiya for full-stack web development, Next.js development, MERN stack apps, API development, and technical SEO optimization.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/services' },
  openGraph: {
    title: 'Services | Sahil Chaurasiya – Freelance Developer',
    description: 'Full-stack web development, Next.js, MERN, API development, SEO optimization.',
    url: 'https://sahilchaurasiya.dev/services',
  },
};

const services = [
  {
    number: '01',
    icon: '🚀',
    title: 'Full Stack Web Development',
    description: 'Complete web applications built from the ground up — frontend, backend, database, and deployment. I handle every layer so you get a production-ready product.',
    tech: ['Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    benefits: [
      'Single point of accountability for the entire product',
      'Consistent code quality across frontend and backend',
      'Faster delivery with no coordination overhead',
      'Optimized for performance and scalability from day one',
    ],
    seoKeywords: 'full stack developer for hire, MERN stack developer, custom web application development',
  },
  {
    number: '02',
    icon: '⚡',
    title: 'Next.js Development',
    description: 'Premium Next.js applications with App Router, server components, and edge optimization. Perfect for SaaS, business sites, and high-traffic platforms.',
    tech: ['Next.js 14+', 'React 18', 'TypeScript', 'Vercel', 'Tailwind CSS'],
    benefits: [
      'Server-side rendering for lightning-fast page loads',
      'Built-in SEO optimizations and metadata API',
      'Image optimization and lazy loading out of the box',
      'Edge runtime and CDN deployment ready',
    ],
    seoKeywords: 'Next.js developer, hire Next.js developer India, Next.js web development',
  },
  {
    number: '03',
    icon: '🔌',
    title: 'API Development',
    description: 'Robust, secure, and well-documented REST APIs. From simple CRUD operations to complex authentication systems and third-party integrations.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST', 'Postman'],
    benefits: [
      'Clean architecture with proper error handling',
      'JWT authentication and role-based access control',
      'Comprehensive API documentation',
      'Rate limiting, validation, and security best practices',
    ],
    seoKeywords: 'REST API development, Node.js API developer, backend development services',
  },
  {
    number: '04',
    icon: '📈',
    title: 'Technical SEO & Performance',
    description: 'SEO implementation that actually moves the needle. I build sites that rank — with structured data, dynamic sitemaps, Core Web Vitals optimization, and more.',
    tech: ['Next.js SEO', 'Schema.org', 'Sitemap.xml', 'Core Web Vitals', 'Google Search Console'],
    benefits: [
      'First-page Google rankings for target keywords',
      'Technical SEO audit and implementation',
      'Dynamic sitemaps and robots.txt configuration',
      'JSON-LD structured data for rich snippets',
    ],
    seoKeywords: 'technical SEO developer, Next.js SEO optimization, web performance optimization',
  },
  {
    number: '05',
    icon: '🎨',
    title: 'UI/UX Implementation',
    description: 'Pixel-perfect, responsive interfaces that convert visitors into customers. From design systems to complex interactive components.',
    tech: ['Tailwind CSS', 'Framer Motion', 'Radix UI', 'Lucide Icons', 'Figma-to-Code'],
    benefits: [
      'Mobile-first, fully responsive layouts',
      'Smooth animations and micro-interactions',
      'Accessible components following WCAG guidelines',
      'Dark/light theme support',
    ],
    seoKeywords: 'frontend developer India, React UI developer, responsive web design',
  },
  {
    number: '06',
    icon: '🛠️',
    title: 'Website Maintenance & Support',
    description: 'Ongoing support, bug fixes, feature additions, and performance monitoring for existing web applications.',
    tech: ['Git', 'Vercel', 'GitHub Actions', 'Monitoring'],
    benefits: [
      'Regular security updates and dependency upgrades',
      'Performance monitoring and optimization',
      'Feature additions and bug fixes',
      'Priority support and fast turnaround',
    ],
    seoKeywords: 'website maintenance service, web developer support India',
  },
];

const processSteps = [
  { num: '01', title: 'Discovery Call', desc: 'We discuss your project goals, requirements, timeline, and budget.' },
  { num: '02', title: 'Proposal & Planning', desc: 'I provide a detailed technical proposal with architecture plan and timeline.' },
  { num: '03', title: 'Development', desc: 'Agile development with regular progress updates and milestone check-ins.' },
  { num: '04', title: 'Review & Launch', desc: 'Testing, revisions, and deployment. Your project goes live.' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(0,229,255,0.06),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="section-label mb-4">Services</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            What I Can Build <br className="hidden sm:block" />
            <span className="gradient-text">For You</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mb-8">
            From MVP to production-grade applications. Every service is focused on delivering measurable business outcomes.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Discuss Your Project <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <hr className="hr-accent" />

      {/* Services List */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div key={s.number} className="glass rounded-xl p-8 card-hover group relative overflow-hidden">
                <div className="absolute top-4 right-6 text-5xl font-black text-white/3" style={{ fontFamily: 'var(--font-display)' }}>
                  {s.number}
                </div>
                <div className="text-3xl mb-4">{s.icon}</div>
                <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>{s.title}</h2>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{s.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {s.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                <ul className="space-y-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-white/40">
                      <CheckCircle2 size={12} className="text-[#00e5ff] mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Hidden SEO keywords */}
                <meta name="keywords" content={s.seoKeywords} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-white/1 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">How It Works</p>
            <h2 className="text-3xl font-bold text-white">My Working Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="glass rounded-lg p-6">
                  <div className="text-2xl font-black gradient-text mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                    {step.num}
                  </div>
                  <h3 className="font-bold text-white text-sm mb-2" style={{ fontFamily: 'var(--font-display)' }}>{step.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{step.desc}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 text-white/20 text-xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-white/40 mb-8">Tell me about your project and let&apos;s build something great together.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,229,255,0.25)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Let&apos;s Talk <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
