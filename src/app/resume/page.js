import Link from 'next/link';
import { Download, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Resume – Sahil Chaurasiya | Full-Stack Developer',
  description: 'View and download the resume of Sahil Chaurasiya – Freelance Full-Stack Developer with experience in Next.js, Node.js, MERN stack, and technical SEO.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/resume' },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen pt-24 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <Link href="/about" className="inline-flex items-center gap-2 text-xs font-mono text-white/30 hover:text-white/60 transition-colors mb-10">
          <ArrowLeft size={12} /> Back to About
        </Link>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <p className="section-label mb-2">Resume</p>
            <h1 className="text-3xl font-bold text-white">Sahil Chaurasiya</h1>
            <p className="text-white/40 text-sm mt-1">Full-Stack Web Developer · Bhopal, India</p>
          </div>
          <a
            href="/Sahil Chaurasiya 1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00e5ff] text-black font-bold text-sm rounded hover:bg-[#33ecff] transition-all shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Download size={14} /> Download PDF
          </a>
        </div>

        <div className="glass rounded-xl overflow-hidden">
          <iframe
            src="/Sahil Chaurasiya 1.pdf"
            className="w-full h-[85vh]"
            title="Sahil Chaurasiya Resume"
          />
        </div>
      </div>
    </div>
  );
}
