import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react';
import { getCaseStudyBySlug, getAllCaseSlugs } from '../../lib/caseStudiesData';

export async function generateStaticParams() {
  return getAllCaseSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: `Case study: ${cs.problem.slice(0, 120)}...`,
    alternates: { canonical: `https://sahilchaurasiya.dev/case-studies/${cs.slug}` },
    openGraph: {
      title: cs.title,
      url: `https://sahilchaurasiya.dev/case-studies/${cs.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/30 hover:text-white/60 transition-colors mb-10"
        >
          <ArrowLeft size={12} /> All Case Studies
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="tech-tag">{cs.type}</span>
            <span className="text-[11px] font-mono text-white/25">{cs.year}</span>
            <span className="text-[11px] font-mono text-white/25">·</span>
            <span className="text-[11px] font-mono text-white/25">{cs.duration}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {cs.title}
          </h1>
          <p className="text-sm text-white/35 font-mono">Client: {cs.client}</p>
        </div>

        {/* Results grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-14">
          {cs.results.map((r) => (
            <div key={r.metric} className="glass rounded-lg p-5 text-center">
              <div className="text-2xl font-bold gradient-text mb-1" style={{ fontFamily: 'var(--font-display)' }}>{r.value}</div>
              <div className="text-[10px] text-white/30 leading-tight">{r.label}</div>
            </div>
          ))}
        </div>

        <hr className="hr-accent mb-12" />

        {/* Problem */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-[#ff6b35] font-mono text-sm mr-2">01</span> The Problem
          </h2>
          <p className="text-white/55 leading-relaxed">{cs.problem}</p>
        </section>

        {/* Solution */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-[#00e5ff] font-mono text-sm mr-2">02</span> My Solution
          </h2>
          <p className="text-white/55 leading-relaxed">{cs.solution}</p>
        </section>

        {/* Architecture */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-[#7c3aed] font-mono text-sm mr-2">03</span> Architecture
          </h2>
          <ul className="space-y-3">
            {cs.architecture.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                <CheckCircle2 size={14} className="text-[#00e5ff] mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Tech stack */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-white/25 font-mono text-sm mr-2">04</span> Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {cs.tech.map((t) => (
              <span key={t} className="tech-tag text-xs">{t}</span>
            ))}
          </div>
        </section>

        {/* SEO approach */}
        {cs.seoApproach && cs.seoApproach.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-emerald-400 font-mono text-sm mr-2">05</span> SEO Strategy
            </h2>
            <ul className="space-y-3">
              {cs.seoApproach.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                  <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Outcome */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-[#ff6b35] font-mono text-sm mr-2">06</span> Outcome
          </h2>
          <p className="text-white/55 leading-relaxed">{cs.outcome}</p>
        </section>

        <hr className="hr-accent mb-10" />

        {/* CTA */}
        <div className="text-center">
          <p className="text-white/40 text-sm mb-5">Want similar results for your project?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,229,255,0.25)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Start a Project Together
          </Link>
        </div>
      </div>
    </div>
  );
}
