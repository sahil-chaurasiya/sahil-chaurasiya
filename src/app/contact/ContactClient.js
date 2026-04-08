'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, CheckCircle2, AlertCircle } from 'lucide-react';

const projectTypes = [
  'Full Stack App', 'Business Website', 'API Development', 'SEO Optimization', 'UI Implementation', 'Other'
];

const budgetRanges = ['< ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹75,000', '₹75,000+', 'Let\'s discuss'];

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', budget: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', projectType: '', budget: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="min-h-screen pt-24">

      {/* Header */}
      <section className="py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(0,229,255,0.05),transparent)]" />
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <p className="section-label mb-4">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let&apos;s Build <span className="gradient-text">Something Great</span>
          </h1>
          <p className="text-white/40 text-lg max-w-lg mx-auto">
            Have a project in mind? Fill out the form and I&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Contact info */}
            <div className="space-y-4">
              <motion.div {...fadeUp} className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse inline-block" />
                  <span className="text-xs text-emerald-400 font-mono">Available for work</span>
                </div>
                <p className="text-xs text-white/30 mt-2">Currently accepting freelance projects. Response within 24h.</p>
              </motion.div>

              {[
                { icon: Mail, label: 'Email', value: 'chaurasiyasahil18@gmail.com', href: 'mailto:chaurasiyasahil18@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+91-8176078586', href: 'tel:+918176078586' },
                { icon: MapPin, label: 'Location', value: 'Bhopal, MP, India 🇮🇳', href: null },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  {...fadeUp}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="glass rounded-xl p-5"
                >
                  <div className="flex items-start gap-4">
                    <item.icon size={16} className="text-[#00e5ff] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-white/30 mb-1 font-mono">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-white/70 hover:text-white transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-white/70">{item.value}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div {...fadeUp} transition={{ delay: 0.31 }} className="glass rounded-xl p-5">
                <p className="text-[11px] text-white/30 mb-3 font-mono">Connect</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/sahil-chaurasiya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
                  >
                    <Github size={14} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sahil-chaurasiya-4a2505248/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 glass rounded-xl p-8"
            >
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <CheckCircle2 size={48} className="text-emerald-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>Message Sent!</h3>
                  <p className="text-white/40 text-sm">I&apos;ll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-sm text-[#00e5ff] hover:text-[#33ecff] transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/30 mb-2">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Smith"
                        className="w-full bg-white/3 border border-white/8 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00e5ff]/40 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/30 mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full bg-white/3 border border-white/8 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00e5ff]/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/30 mb-2">Project Type</label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, projectType: type })}
                          className={`px-3 py-1.5 rounded text-xs transition-all ${
                            form.projectType === type
                              ? 'bg-[#00e5ff] text-black font-bold'
                              : 'border border-white/10 text-white/40 hover:border-white/25'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/30 mb-2">Budget Range</label>
                    <div className="flex flex-wrap gap-2">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setForm({ ...form, budget: range })}
                          className={`px-3 py-1.5 rounded text-xs transition-all ${
                            form.budget === range
                              ? 'bg-[#7c3aed] text-white font-bold border-transparent'
                              : 'border border-white/10 text-white/40 hover:border-white/25'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/30 mb-2">Project Details *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project — what are you building, what problem does it solve, when do you need it?"
                      className="w-full bg-white/3 border border-white/8 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00e5ff]/40 transition-colors resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-xs">
                      <AlertCircle size={14} />
                      Something went wrong. Please try emailing directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#00e5ff] text-black font-bold text-sm rounded-lg hover:bg-[#33ecff] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,229,255,0.25)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {status === 'loading' ? (
                      <>Sending...</>
                    ) : (
                      <><Send size={14} /> Send Message</>
                    )}
                  </button>
                  <p className="text-[11px] text-white/20 text-center font-mono">Usually reply within 24 hours</p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
