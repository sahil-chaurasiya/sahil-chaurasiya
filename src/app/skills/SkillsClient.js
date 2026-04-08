'use client';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    name: 'Frontend',
    color: '#00e5ff',
    skills: [
      { name: 'Next.js', level: 95 },
      { name: 'React.js', level: 92 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML / CSS', level: 95 },
      { name: 'Framer Motion', level: 80 },
    ],
  },
  {
    name: 'Backend',
    color: '#7c3aed',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 86 },
      { name: 'Django', level: 78 },
      { name: 'FastAPI', level: 75 },
      { name: 'REST APIs', level: 90 },
      { name: 'Socket.io', level: 80 },
    ],
  },
  {
    name: 'Databases',
    color: '#ff6b35',
    skills: [
      { name: 'MongoDB', level: 87 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MySQL', level: 75 },
    ],
  },
  {
    name: 'Languages',
    color: '#888',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'Java', level: 72 },
      { name: 'C++', level: 70 },
    ],
  },
];

const tools = [
  'Git', 'GitHub', 'Vercel', 'Postman', 'Linux', 'VS Code', 'Eclipse IDE',
  'Google Search Console', 'Figma', 'npm / yarn', 'JWT', 'Nodemailer',
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function SkillsClient() {
  return (
    <div className="min-h-screen pt-24">

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(124,58,237,0.07),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="section-label mb-4">Skills</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Technical Stack</span>
          </h1>
          <p className="text-white/40 text-lg max-w-md">
            Tools and technologies I use to build fast, scalable, and SEO-ready web applications.
          </p>
        </div>
      </section>

      {/* Skill bars */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.name}
                {...fadeUp}
                transition={{ delay: ci * 0.1 }}
                className="glass rounded-xl p-8"
              >
                <h2 className="font-bold text-white mb-6 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                  {cat.name}
                </h2>
                <div className="space-y-5">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="font-mono text-white/60">{skill.name}</span>
                        <span className="font-mono" style={{ color: cat.color }}>{skill.level}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: cat.color, opacity: 0.6 }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: ci * 0.1 + si * 0.05, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="px-6 pb-24 bg-white/1 border-y border-white/5 py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-8">
            <p className="section-label mb-3">Tools & Platforms</p>
            <h2 className="text-2xl font-bold text-white">What I Work With</h2>
          </motion.div>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 glass rounded-lg text-sm text-white/55 font-mono hover:text-white/80 transition-colors card-hover"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
