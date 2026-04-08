'use client';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useState } from 'react';

const posts = [
  {
    slug: 'nextjs-seo-complete-guide',
    title: 'The Complete Next.js SEO Guide for 2025',
    description: 'Everything you need to know about implementing technical SEO in a Next.js 14+ application — metadata API, sitemaps, structured data, and Core Web Vitals.',
    category: 'SEO',
    readTime: '8 min read',
    date: 'Dec 2025',
    featured: true,
  },
  {
    slug: 'mern-stack-architecture',
    title: 'Scalable MERN Stack Architecture Patterns',
    description: 'How to structure a production-ready MERN application with proper separation of concerns, error handling, authentication, and MongoDB schema design.',
    category: 'Full Stack',
    readTime: '10 min read',
    date: 'Nov 2025',
    featured: true,
  },
  {
    slug: 'nextjs-performance-optimization',
    title: 'Next.js Performance: Achieving 95+ Lighthouse Scores',
    description: 'Practical techniques for optimizing Next.js applications — image optimization, font loading, bundle splitting, and measuring what matters.',
    category: 'Performance',
    readTime: '7 min read',
    date: 'Nov 2025',
    featured: false,
  },
  {
    slug: 'jwt-authentication-nodejs',
    title: 'JWT Authentication in Node.js: A Production Guide',
    description: 'Build a secure, production-ready JWT authentication system with refresh tokens, role-based access control, and proper security practices.',
    category: 'Backend',
    readTime: '9 min read',
    date: 'Oct 2025',
    featured: false,
  },
  {
    slug: 'mongodb-schema-design',
    title: 'MongoDB Schema Design: Embed vs Reference',
    description: 'When to embed documents and when to use references in MongoDB. Real examples from production applications and the trade-offs of each approach.',
    category: 'Database',
    readTime: '6 min read',
    date: 'Oct 2025',
    featured: false,
  },
  {
    slug: 'freelance-web-developer-guide',
    title: 'How I Started Freelancing as a Web Developer in India',
    description: 'My honest experience starting freelance web development — finding clients, pricing projects, managing expectations, and building a reputation.',
    category: 'Career',
    readTime: '5 min read',
    date: 'Sep 2025',
    featured: false,
  },
];

const categoryColors = {
  SEO: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  'Full Stack': 'text-[#00e5ff] bg-[#00e5ff]/10 border-[#00e5ff]/20',
  Performance: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Backend: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  Database: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Career: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
};

function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubscribe = async () => {
    if (!email || !email.includes('@')) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p className="text-emerald-400 font-mono text-sm">
        ✓ Subscribed! Check your inbox for a confirmation.
      </p>
    );
  }

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
          placeholder="your@email.com"
          className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00e5ff]/40"
          style={{ fontFamily: 'var(--font-mono)' }}
          disabled={status === 'loading'}
        />
        <button
          onClick={handleSubscribe}
          disabled={status === 'loading' || !email}
          className="px-5 py-2.5 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-red-400 text-xs mt-2 font-mono">
          Something went wrong. Try emailing me directly.
        </p>
      )}
    </div>
  );
}

export default function BlogPage() {
  const featured = posts.filter((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <div className="min-h-screen pt-24">

      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(0,229,255,0.05),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="section-label mb-4">Blog</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Writing on <span className="gradient-text">Web Development</span>
          </h1>
          <p className="text-white/40 text-lg max-w-lg">
            Practical guides on Next.js, MERN stack, SEO, and building real-world web applications.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <p className="section-label mb-6">Featured</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {featured.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass rounded-xl p-6 sm:p-8 card-hover group block"
              >
                <div className="flex justify-between items-start mb-4 gap-2">
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded border shrink-0 ${categoryColors[post.category]}`}>
                    {post.category}
                  </span>
                  <ArrowUpRight size={16} className="text-white/20 group-hover:text-[#00e5ff] transition-colors shrink-0" />
                </div>
                <h2 className="text-white font-bold text-base sm:text-lg mb-3 leading-snug break-words" style={{ fontFamily: 'var(--font-display)' }}>
                  {post.title}
                </h2>
                <p className="text-sm text-white/40 leading-relaxed mb-5 break-words">{post.description}</p>
                <div className="flex items-center gap-3 text-[11px] font-mono text-white/25 flex-wrap">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* All posts */}
          <p className="section-label mb-6">All Posts</p>
          <div className="space-y-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass rounded-lg px-4 sm:px-6 py-4 sm:py-5 card-hover group flex items-center gap-3 sm:gap-4"
              >
                {/* Category badge — hidden on very small screens */}
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded border hidden sm:inline-block shrink-0 ${categoryColors[post.category]}`}>
                  {post.category}
                </span>

                {/* Text — takes all remaining space, clipped */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-sm font-semibold mb-0.5 truncate" style={{ fontFamily: 'var(--font-display)' }}>
                    {post.title}
                  </h3>
                  {/* Mobile: show category inline since badge is hidden */}
                  <p className="text-[11px] font-mono text-white/25 truncate">
                    <span className="sm:hidden">{post.category} · </span>
                    {post.date} · {post.readTime}
                  </p>
                </div>

                <ArrowUpRight size={14} className="text-white/20 group-hover:text-[#00e5ff] transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="px-6 py-20">
        <div className="max-w-xl mx-auto text-center glass rounded-xl p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>Stay in the loop</h2>
          <p className="text-white/40 text-sm mb-6">Get notified when I publish new articles on web development.</p>
          <SubscribeForm />
        </div>
      </section>
    </div>
  );
}
