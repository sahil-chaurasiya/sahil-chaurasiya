import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '../lib/caseStudiesData';

export const metadata = {
  title: 'Case Studies – Real Projects, Real Results',
  description: 'Detailed case studies of web development projects by Sahil Chaurasiya — from SEO implementations to full-stack applications.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/case-studies' },
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(255,107,53,0.06),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="section-label mb-4">Case Studies</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Problems Solved, <span className="gradient-text-warm">Results Proven</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl">
            Deep-dives into how I approached real client projects — the problem, my solution, and measurable outcomes.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto space-y-5">
          {caseStudies.map((cs, i) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="glass rounded-xl p-8 card-hover group flex flex-col md:flex-row md:items-center gap-6 block"
            >
              <div className="text-5xl font-black text-white/5 w-16 shrink-0 hidden md:block" style={{ fontFamily: 'var(--font-display)' }}>
                0{i + 1}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="tech-tag">{cs.type}</span>
                  <span className="text-[11px] font-mono text-white/25">{cs.year} · {cs.duration}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-2 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                  {cs.title}
                </h2>
                <p className="text-sm text-white/40 line-clamp-2">{cs.problem}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {cs.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 shrink-0 md:w-52">
                {cs.results.slice(0, 2).map((r) => (
                  <div key={r.metric} className="bg-white/3 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>{r.value}</div>
                    <div className="text-[10px] text-white/30 mt-1">{r.label}</div>
                  </div>
                ))}
              </div>
              <ArrowUpRight size={18} className="text-white/15 group-hover:text-[#00e5ff] transition-colors shrink-0 self-center" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
