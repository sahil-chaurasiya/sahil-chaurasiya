'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/project' },
  { name: 'Blog', path: '/blog' },
  // { name: 'Case Studies', path: '/case-studies' },  
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="w-7 h-7 rounded bg-[#00e5ff] flex items-center justify-center">
            <span className="text-black font-bold text-xs" style={{ fontFamily: 'var(--font-display)' }}>SC</span>
          </span>
          <span className="font-bold text-sm tracking-tight hidden sm:block" style={{ fontFamily: 'var(--font-display)' }}>
            Sahil Chaurasiya
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`nav-link ${pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Hire Me CTA */}
        <div className="hidden md:flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
            Available for hire
          </span>
          <Link
            href="/contact"
            className="px-4 py-1.5 bg-[#00e5ff] text-black text-sm font-bold rounded hover:bg-[#33ecff] transition-all"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-white"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-72 bg-[#0f0f0f] border-l border-white/5 z-50 flex flex-col p-8"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Menu</span>
                <button onClick={() => setIsOpen(false)} aria-label="Close menu">
                  <X size={22} className="text-white/60 hover:text-white transition" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className={`py-3 px-4 rounded text-sm font-medium transition-colors ${pathname === '/' ? 'text-[#00e5ff] bg-[#00e5ff]/5' : 'text-white/70 hover:text-white hover:bg-white/5'}`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Home
                </Link>
                {links.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 px-4 rounded text-sm font-medium transition-colors ${pathname === link.path ? 'text-[#00e5ff] bg-[#00e5ff]/5' : 'text-white/70 hover:text-white hover:bg-white/5'}`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto">
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
                  Available for new projects
                </div>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3 bg-[#00e5ff] text-black font-bold text-sm rounded flex items-center justify-center gap-2 hover:bg-[#33ecff] transition"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Let&apos;s Work Together <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
