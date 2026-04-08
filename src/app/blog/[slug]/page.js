import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { getPostBySlug, getAllSlugs } from '../../lib/blogData';

export async function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://sahilchaurasiya.dev/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.dateISO,
      authors: ['Sahil Chaurasiya'],
      url: `https://sahilchaurasiya.dev/blog/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

const categoryColors = {
  SEO: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  'Full Stack': 'text-[#00e5ff] bg-[#00e5ff]/10 border-[#00e5ff]/20',
  Performance: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Backend: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  Database: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Career: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
};

function renderContent(blocks) {
  return blocks.map((block, i) => {
    if (block.type === 'intro') return (
      <p key={i} className="text-lg text-white/60 leading-relaxed mb-8 border-l-2 border-[#00e5ff]/40 pl-5">
        {block.text}
      </p>
    );
    if (block.type === 'h2') return (
      <h2 key={i} className="text-2xl font-bold text-white mt-12 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
        {block.text}
      </h2>
    );
    if (block.type === 'p') return (
      <p key={i} className="text-white/55 leading-relaxed mb-5 text-[15px]">{block.text}</p>
    );
    if (block.type === 'code') return (
      <div key={i} className="my-6 rounded-lg overflow-hidden border border-white/8">
        <div className="flex items-center justify-between px-4 py-2 bg-white/3 border-b border-white/5">
          <span className="text-[11px] font-mono text-white/30">{block.lang}</span>
        </div>
        <pre className="p-5 overflow-x-auto text-xs leading-relaxed text-white/70 bg-white/1" style={{ fontFamily: 'var(--font-mono)' }}>
          <code>{block.text}</code>
        </pre>
      </div>
    );
    return null;
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.dateISO,
    author: {
      '@type': 'Person',
      name: 'Sahil Chaurasiya',
      url: 'https://sahilchaurasiya.dev',
    },
    publisher: {
      '@type': 'Person',
      name: 'Sahil Chaurasiya',
    },
  };

  return (
    <div className="min-h-screen pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />

      <article className="max-w-2xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/30 hover:text-white/60 transition-colors mb-10"
        >
          <ArrowLeft size={12} /> Back to Blog
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${categoryColors[post.category]}`}>
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono text-white/25">
            <Calendar size={10} /> {post.date}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono text-white/25">
            <Clock size={10} /> {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
          {post.title}
        </h1>

        <p className="text-white/40 text-sm mb-10 pb-10 border-b border-white/5">{post.description}</p>

        {/* Content */}
        <div>{renderContent(post.content)}</div>

        {/* Author card */}
        <div className="mt-16 pt-10 border-t border-white/5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00e5ff]/30 to-[#7c3aed]/30 flex items-center justify-center text-sm font-bold text-white shrink-0">
            SC
          </div>
          <div>
            <div className="text-sm font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>Sahil Chaurasiya</div>
            <p className="text-xs text-white/35 leading-relaxed">
              Freelance Full-Stack Developer from Bhopal, India. I write about Next.js, MERN stack, SEO, and building real-world web applications.
            </p>
            <Link
              href="/contact"
              className="inline-block mt-3 text-xs text-[#00e5ff] hover:text-[#33ecff] transition-colors"
            >
              Hire me for your next project →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
