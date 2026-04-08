'use client';
import Link from 'next/link';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const timeline = [
  {
    period: 'Apr 2026 – Present',
    role: 'Software Developer',
    org: 'Tofly Media',
    type: 'Full-time',
    color: '#00e5ff',
    desc: 'Working as a Software Developer, building and shipping production-grade web applications. Contributing to full-stack development across the company\'s digital products.',
  },
  {
    period: 'Aug 2025 – Mar 2026',
    role: 'Junior Software Developer',
    org: 'Shroti Telecom Pvt. Ltd.',
    type: 'Full-time',
    color: '#7c3aed',
    desc: 'Developed and maintained production web applications in a professional environment. Worked across backend systems and full-stack features, gaining hands-on experience shipping real-world software.',
  },
  {
    period: 'Jul 2025 – Present',
    role: 'Freelance Full-Stack Developer',
    org: 'Independent',
    type: 'Freelance',
    color: '#ff6b35',
    desc: 'Taking on freelance projects alongside employment. Built a production website with admin dashboard for Sheetal Academy, Navi Mumbai — achieving first-page Google rankings through technical SEO.',
  },
  {
    period: 'Aug 2024 – Jun 2025',
    role: 'Team Lead Developer',
    org: 'SISTec Alumni Platform',
    type: 'Project',
    color: '#a3e635',
    desc: 'Led a 4-person team to design and build a full-stack real-time alumni networking platform with messaging, forums, events, and job listings. Deployed on the official institute subdomain.',
  },
  {
    period: '2022 – Present',
    role: 'B.Tech Computer Science',
    org: 'SISTec GN, Bhopal',
    type: 'Education',
    color: '#888',
    desc: 'Bachelor of Technology in Computer Science. CGPA: 7.32. Actively involved in development projects, hackathons, and technical competitions throughout the degree.',
  },
];

const skills = {
  'Frontend': ['Next.js', 'React.js', 'Tailwind CSS', 'Framer Motion', 'HTML', 'CSS', 'JavaScript'],
  'Backend': ['Node.js', 'Express.js', 'Django', 'FastAPI', 'REST APIs', 'JWT', 'Socket.io'],
  'Databases': ['MongoDB', 'PostgreSQL', 'MySQL'],
  'Tools & DevOps': ['Git', 'GitHub', 'Vercel', 'Linux', 'Postman'],
  'Languages': ['JavaScript', 'Python', 'Java', 'C++'],
};

const certifications = [
  { name: 'Java Skill Test', org: 'HackerRank' },
  { name: 'SQL (Basic)', org: 'HackerRank' },
  { name: 'Tools of Trade: Linux & SQL', org: 'Google / Coursera' },
  { name: 'Joy of Computing using Python', org: 'NPTEL' },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function AboutClient() {
  return (
    <div className="min-h-screen pt-24">

      {/* Hero */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_30%_0%,rgba(124,58,237,0.07),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeUp}>
              <p className="section-label mb-4">About Me</p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                Building the web, <br />
                <span className="gradient-text">one project at a time.</span>
              </h1>
              <p className="text-white/50 leading-relaxed mb-5">
                I&apos;m <strong className="text-white/80">Sahil Chaurasiya</strong>, a Full-Stack Web Developer from Bhopal, India. I build fast, production-ready web applications — from single-page landing sites to complex full-stack platforms with real-time features.
              </p>
              <p className="text-white/40 leading-relaxed mb-8">
                My technical foundation spans the entire MERN stack, Next.js, and Python frameworks (Django, FastAPI). I&apos;m especially passionate about performance optimization and SEO — building sites that not only look great but rank on Google.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Hire Me <ArrowRight size={14} />
                </Link>
                <a
                  href="/Sahil Chaurasiya 1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-white/60 text-sm rounded hover:border-white/25 hover:text-white transition-all"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Download CV <Download size={14} />
                </a>
              </div>
            </motion.div>

            {/* Profile visual */}
            <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-72 h-72 rounded-2xl bg-gradient-to-br from-[#00e5ff]/10 via-[#7c3aed]/10 to-[#ff6b35]/10 border border-white/8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-black gradient-text mb-2" style={{ fontFamily: 'var(--font-display)' }}>SC</div>
                    <p className="text-white/40 text-sm font-mono">Bhopal, India 🇮🇳</p>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 glass rounded-lg px-3 py-2 text-xs">
                  <span className="text-emerald-400 font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
                    Open to work
                  </span>
                </div>
                <div className="absolute -bottom-4 -left-4 glass rounded-lg px-3 py-2 text-xs font-mono text-white/50">
                  Next.js + MERN
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-white/1 border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeUp} className="mb-12">
            <p className="section-label mb-3">Experience & Education</p>
            <h2 className="text-3xl font-bold text-white">My Journey</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-white/5" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ delay: i * 0.08 }}
                  className="relative pl-12"
                >
                  <div
                    className="absolute left-0 top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold"
                    style={{ borderColor: item.color, color: item.color, background: `${item.color}15` }}
                  >
                    {i + 1}
                  </div>
                  <div className="glass rounded-lg p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-white text-sm" style={{ fontFamily: 'var(--font-display)' }}>{item.role}</h3>
                        <p className="text-xs" style={{ color: item.color }}>{item.org}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-mono text-white/25 block">{item.period}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded border border-white/10 text-white/30 font-mono">{item.type}</span>
                      </div>
                    </div>
                    <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-12">
            <p className="section-label mb-3">Technical Skills</p>
            <h2 className="text-3xl font-bold text-white">My Stack</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(skills).map(([category, items], i) => (
              <motion.div
                key={category}
                {...fadeUp}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-xl p-6"
              >
                <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="tech-tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Certifications */}
            <motion.div {...fadeUp} transition={{ delay: 0.35 }} className="glass rounded-xl p-6">
              <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                Certifications
              </h3>
              <ul className="space-y-2">
                {certifications.map((c) => (
                  <li key={c.name} className="text-xs">
                    <span className="text-white/60">{c.name}</span>
                    <span className="text-white/25 ml-1.5">— {c.org}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Profiles */}
      <section className="py-20 px-6 bg-white/1 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-10">
            <p className="section-label mb-3">Competitive Programming</p>
            <h2 className="text-3xl font-bold text-white">Find Me Online</h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { name: 'GitHub', url: 'https://github.com/sahil-chaurasiya', handle: 'sahil-chaurasiya' },
              { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sahil-chaurasiya-4a2505248/', handle: 'Sahil Chaurasiya' },
              { name: 'CodeChef', url: 'https://www.codechef.com/users/sahil73', handle: 'sahil73' },
              { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/chaurasiyasahil1', handle: 'chaurasiyasahil1' },
              { name: 'HackerEarth', url: 'https://www.hackerearth.com/@chaurasiyasahil18/', handle: '@chaurasiyasahil18' },
            ].map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-lg p-4 card-hover group text-center"
              >
                <div className="font-bold text-sm text-white mb-1 group-hover:text-[#00e5ff] transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                  {p.name}
                </div>
                <div className="text-[10px] font-mono text-white/25">{p.handle}</div>
                <ExternalLink size={10} className="mx-auto mt-2 text-white/15 group-hover:text-[#00e5ff] transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let&apos;s build something together</h2>
          <p className="text-white/40 mb-8">I&apos;m currently available for freelance projects and open to exciting opportunities.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,229,255,0.25)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Get In Touch <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
