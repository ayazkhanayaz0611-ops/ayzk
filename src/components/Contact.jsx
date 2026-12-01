import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { links } from '../data';
import { ResumeButton } from './Projects';
import '../reveal.css';

export default function Contact() {
  const headRef = useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onToast = (e) => {
      setToast(e.detail);
      setTimeout(() => setToast(null), 5000);
    };
    window.addEventListener('toast', onToast);
    return () => window.removeEventListener('toast', onToast);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    // No backend yet — validate and acknowledge. Wire to a real endpoint or service (e.g. Formspree) later.
    setSent(true);
    setToast('Thanks! Your message has been noted locally — a backend endpoint will be connected soon.');
    setTimeout(() => setToast(null), 5000);
    setForm({ name: '', email: '', message: '' });
  };

  const linkItems = [
    {
      key: 'email',
      label: 'Email',
      icon: '✉',
      href: links.email ? `mailto:${links.email}` : null,
      text: links.email || 'email placeholder — to be added',
    },
    {
      key: 'github',
      label: 'GitHub',
      icon: '{ }',
      href: links.github,
      text: links.github ? 'github.com/ayazkhanayaz0611-ops' : 'GitHub profile placeholder',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      icon: 'in',
      href: links.linkedin,
      text: links.linkedin ? 'linkedin.com/in/ayaz-khan-481522389' : 'LinkedIn profile placeholder',
    },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-lime-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div ref={headRef} className="mb-14 text-center">
          <p className="section-label mb-3">Say Hello</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Have an Idea?{' '}
            <span className="text-gradient">Let's Build Something.</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            I'm {links.email ? 'just an email away' : 'easy to reach via the channels below'} —
            whether it's an internship opportunity, a project idea, or feedback on my work.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Channels */}
          <div className="space-y-4">
            {linkItems.map((item) => {
              const inner = (
                <>
                  <span className="w-11 h-11 rounded-xl bg-lime-accent/10 border border-lime-accent/25 flex items-center justify-center font-mono text-lime-accent">
                    {item.icon}
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-slate-100">{item.label}</div>
                    <div className={`text-xs ${item.href ? 'text-lime-soft' : 'text-slate-500 italic'}`}>
                      {item.text}
                    </div>
                  </div>
                </>
              );
              return item.href ? (
                <a key={item.key} href={item.href} target="_blank" rel="noreferrer noopener"
                   className="glass-strong rounded-2xl p-5 flex items-center gap-5 card-hover">
                  {inner}
                </a>
              ) : (
                <div key={item.key} className="glass rounded-2xl p-5 flex items-center gap-5 opacity-80"
                     title="Placeholder — real link coming soon">
                  {inner}
                </div>
              );
            })}

            <div className="glass-strong rounded-2xl p-6 mt-6">
              <p className="font-mono text-xs text-slate-500 mb-4">{'// quick download'}</p>
              <ResumeButton />
              <p className="mt-3 text-[11px] text-slate-500 font-mono">
                Hosted on Google Drive — opens in a new tab.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-8 space-y-5" noValidate={false}>
            <div>
              <label htmlFor="c-name" className="block font-mono text-xs text-slate-400 mb-2">
                <span className="text-lime-accent">$</span> your_name
              </label>
              <input
                id="c-name" type="text" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ada Lovelace"
                className="w-full rounded-lg bg-charcoal-950/60 border border-white/10 px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:border-lime-accent/60 focus:outline-none focus:ring-1 focus:ring-lime-accent/40 transition"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block font-mono text-xs text-slate-400 mb-2">
                <span className="text-lime-accent">$</span> your_email
              </label>
              <input
                id="c-email" type="email" required value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-lg bg-charcoal-950/60 border border-white/10 px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:border-lime-accent/60 focus:outline-none focus:ring-1 focus:ring-lime-accent/40 transition"
              />
            </div>
            <div>
              <label htmlFor="c-msg" className="block font-mono text-xs text-slate-400 mb-2">
                <span className="text-lime-accent">$</span> message
              </label>
              <textarea
                id="c-msg" required rows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Let's build something great..."
                className="w-full rounded-lg bg-charcoal-950/60 border border-white/10 px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:border-lime-accent/60 focus:outline-none focus:ring-1 focus:ring-lime-accent/40 transition resize-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>
            {sent && (
              <p className="font-mono text-xs text-lime-accent text-center" role="status">
                ✓ message queued — thank you!
              </p>
            )}
          </form>
        </div>
      </div>

      {/* toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] glass-strong rounded-xl px-5 py-3 font-mono text-xs text-lime-soft transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        role="status"
      >
        {toast}
      </div>
    </section>
  );
}
