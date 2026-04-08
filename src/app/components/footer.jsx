'use client';
import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/project' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded bg-[#00e5ff] flex items-center justify-center">
                <span className="text-black font-bold text-xs" style={{ fontFamily: 'var(--font-display)' }}>SC</span>
              </span>
              <span className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Sahil Chaurasiya</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Full-Stack Developer at Tofly Media, building fast, scalable, and beautiful web applications. Open to freelance projects.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
              <span className="text-xs text-emerald-400 font-mono">Available for freelance work</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="section-label mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-white/40 hover:text-white/80 transition-colors w-fit"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-4">Get In Touch</p>
            <a
              href="mailto:chaurasiyasahil18@gmail.com"
              className="text-sm text-white/60 hover:text-[#00e5ff] transition-colors block mb-2"
            >
              chaurasiyasahil18@gmail.com
            </a>
            <a
              href="tel:+918176078586"
              className="text-sm text-white/40 hover:text-white/60 transition-colors block mb-6"
            >
              +91-8176078586
            </a>
            <div className="flex gap-3">
              <a
                href="https://github.com/sahil-chaurasiya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all"
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/sahil-chaurasiya-4a2505248/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="mailto:chaurasiyasahil18@gmail.com"
                className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>
        </div>

        <hr className="hr-accent mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/25" style={{ fontFamily: 'var(--font-mono)' }}>
            © {new Date().getFullYear()} Sahil Chaurasiya. All rights reserved.
          </p>
          <p className="text-xs text-white/25" style={{ fontFamily: 'var(--font-mono)' }}>
            Built with Next.js + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
