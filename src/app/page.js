import Link from 'next/link';
import { ArrowRight, ExternalLink, Github, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Sahil Chaurasiya | Full-Stack Developer – Next.js, MERN, React',
  description: 'Sahil Chaurasiya – Full-Stack Developer at Tofly Media, Bhopal, India. Specializing in Next.js, React, Node.js, MongoDB. Open to freelance projects.',
  alternates: { canonical: 'https://sahilchaurasiya.dev' },
};

const featuredProjects = [
  {
    title: 'SISTec Alumni Networking Platform',
    description: 'Real-time alumni networking platform with messaging, forums, events, and job listings. Built with MERN stack + Socket.io.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io'],
    link: 'http://alumni.sistec.ac.in/',
    type: 'Full Stack',
  },
  {
    title: 'Sheetal Academy – Business Website',
    description: 'Production website + admin dashboard for a coaching institute. Achieved first-page Google rankings.',
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    link: 'https://sheetal-academy.vercel.app/',
    type: 'Full Stack + SEO',
  },
  {
    title: 'PersonalOS – Life Operating System',
    description: 'Full-stack personal dashboard with 9 integrated modules: Tasks, Habits, Jobs CRM, Journal, and more.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'JWT'],
    link: 'https://sahilos.vercel.app/dashboard',
    type: 'Full Stack',
  },
];

const services = [
  {
    icon: '⚡',
    title: 'Full Stack Development',
    desc: 'End-to-end web apps built with Next.js and MERN stack.',
  },
  {
    icon: '🔌',
    title: 'API Development',
    desc: 'Robust REST APIs with Node.js, Express, authentication & MongoDB.',
  },
  {
    icon: '📈',
    title: 'SEO Optimization',
    desc: 'Technical SEO that drives organic traffic and first-page Google rankings.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Implementation',
    desc: 'Pixel-perfect, responsive interfaces with Tailwind CSS.',
  },
];

const techStack = ['Next.js', 'React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS', 'JavaScript', 'JWT', 'Socket.io', 'REST APIs'];

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(0,229,255,0.08),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(124,58,237,0.07),transparent)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">
          <div className="max-w-3xl">

            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
              <span className="text-xs text-emerald-400 font-mono">Open to freelance — Currently @ Tofly Media</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              Full-Stack Developer{' '}
              <span className="gradient-text">Who Ships</span>
              <br />
              Products That{' '}
              <span className="gradient-text-warm">Scale.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-white/50 leading-relaxed max-w-xl mb-10">
              I&apos;m <strong className="text-white/80">Sahil Chaurasiya</strong> — a Full-Stack developer from Bhopal, India, currently building at Tofly Media. I craft fast, SEO-optimized web applications with{' '}
              <span className="text-[#00e5ff]">Next.js</span>,{' '}
              <span className="text-[#7c3aed]">React</span>, and the MERN stack.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-14">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,229,255,0.3)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Hire Me <ArrowRight size={15} />
              </Link>
              <Link
                href="/project"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-white/80 text-sm font-semibold rounded hover:border-white/30 hover:text-white transition-all hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                View Projects
              </Link>
              <a
                href="/Sahil Chaurasiya 1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/8 text-white/50 text-sm rounded hover:border-white/20 hover:text-white/70 transition-all"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Resume <ExternalLink size={13} />
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { num: '7+', label: 'Projects Delivered' },
                { num: '3+', label: 'Happy Clients' },
                { num: '#1', label: 'Google Rankings Achieved' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>{num}</div>
                  <div className="text-xs text-white/35 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/50" />
          <span className="text-[10px] font-mono tracking-widest rotate-90 origin-center">SCROLL</span>
        </div>
      </section>

      {/* ── TECH MARQUEE ── */}
      <section className="py-5 border-y border-white/5 bg-white/1 overflow-hidden">
        <div className="flex gap-0">
          <div className="marquee-inner flex gap-8 whitespace-nowrap pr-8">
            {[...techStack, ...techStack].map((t, i) => (
              <span key={i} className="text-xs font-mono text-white/25 tracking-widest uppercase">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-label mb-3">What I Do</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Services I Offer</h2>
            </div>
            <Link
              href="/services"
              className="text-sm text-white/40 hover:text-[#00e5ff] transition-colors flex items-center gap-1 w-fit"
            >
              All Services <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass rounded-lg p-6 card-hover group"
              >
                <div className="text-2xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-white mb-2 text-sm" style={{ fontFamily: 'var(--font-display)' }}>{s.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-24 px-6 bg-white/1 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-label mb-3">My Work</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Projects</h2>
            </div>
            <Link
              href="/project"
              className="text-sm text-white/40 hover:text-[#00e5ff] transition-colors flex items-center gap-1 w-fit"
            >
              All Projects <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProjects.map((p, i) => (
              <div
                key={p.title}
                className="glass rounded-lg p-6 card-hover flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="tech-tag">{p.type}</span>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/30 hover:text-[#00e5ff] transition-colors"
                    aria-label={`Open ${p.title}`}
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
                <h3 className="text-white font-bold mb-3 text-sm leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                  {p.title}
                </h3>
                <p className="text-xs text-white/40 leading-relaxed flex-1 mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-3">About Me</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Developer focused on <span className="gradient-text">impact</span>, not just code.
              </h2>
              <p className="text-white/50 leading-relaxed mb-6">
                I&apos;m a Full-Stack developer from Bhopal, India, currently working as a Software Developer at <strong className="text-white/70">Tofly Media</strong>. I have hands-on experience building production applications — from real-time alumni platforms to SEO-driven business websites — having previously worked at <strong className="text-white/70">Shroti Telecom Pvt. Ltd.</strong> and running freelance projects in parallel.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                My approach: clean architecture, performance-first development, and SEO built in from day one. Every line of code is written to deliver business value.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm text-[#00e5ff] hover:text-[#33ecff] transition-colors font-semibold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Learn more about me <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Next.js', level: '95%', color: '#00e5ff' },
                { label: 'React', level: '92%', color: '#7c3aed' },
                { label: 'Node.js', level: '88%', color: '#00e5ff' },
                { label: 'MongoDB', level: '85%', color: '#7c3aed' },
                { label: 'Tailwind', level: '94%', color: '#00e5ff' },
                { label: 'JavaScript', level: '90%', color: '#ff6b35' },
              ].map(({ label, level, color }) => (
                <div key={label} className="glass rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono text-white/60">{label}</span>
                    <span className="text-xs font-mono" style={{ color }}>{level}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: level, background: color, opacity: 0.7 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS PLACEHOLDER ── */}
      <section className="py-24 px-6 bg-white/1 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Social Proof</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">What Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                quote: "Sahil delivered our institute website with exceptional quality and SEO. We're now ranking #1 for our key search terms.",
                name: "Sheetal Academy",
                role: "Coaching Institute, Navi Mumbai",
                initial: "S"
              },
              {
                quote: "Professional, fast, and technically excellent. The alumni platform he built is now the go-to communication hub for our campus.",
                name: "SISTec GN",
                role: "Institute Project",
                initial: "S"
              }
            ].map((t) => (
              <div key={t.name} className="glass rounded-lg p-8">
                <div className="text-[#00e5ff] text-2xl mb-4" style={{ fontFamily: 'var(--font-mono)' }}>&ldquo;</div>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00e5ff]/30 to-[#7c3aed]/30 flex items-center justify-center text-sm font-bold text-white">
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>{t.name}</div>
                    <div className="text-xs text-white/35">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-4">Ready to Build?</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Let&apos;s turn your idea into a{' '}
            <span className="gradient-text">real product.</span>
          </h2>
          <p className="text-white/40 mb-10 text-lg">
            I&apos;m open to freelance projects alongside my current role. Let&apos;s discuss what you&apos;re building.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,229,255,0.3)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Start a Project <ArrowRight size={15} />
            </Link>
            <a
              href="mailto:chaurasiyasahil18@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white/60 text-sm rounded hover:border-white/25 hover:text-white transition-all"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Send an Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
