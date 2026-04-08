import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-8xl font-black gradient-text mb-4" style={{ fontFamily: 'var(--font-display)' }}>404</div>
        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-white/40 mb-8">The page you're looking for doesn't exist.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
