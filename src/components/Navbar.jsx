import { useEffect, useState } from 'react';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = 'home';
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll + Escape key for mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-strong py-3 shadow-lg shadow-black/20' : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between" aria-label="Main">
          <button
            onClick={() => go('home')}
            className="font-mono font-bold text-lg tracking-tight group flex items-center gap-1"
            aria-label="Ayaz Khan — back to top"
          >
            <span className="text-lime-accent">ak</span>
            <span className="text-slate-100 group-hover:text-lime-soft transition-colors">.</span>
            <span className="text-lime-accent">dev</span>
          </button>

          <ul className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => go(n.id)}
                  aria-current={active === n.id ? 'page' : undefined}
                  className={`font-mono text-sm transition-colors duration-300 hover:text-lime-accent ${
                    active === n.id ? 'text-lime-accent' : 'text-slate-300'
                  }`}
                >
                  <span className="text-lime-accent/50 mr-1">/</span>
                  {n.label.toLowerCase()}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className="glass rounded-lg p-2.5 text-slate-200 hover:text-lime-accent transition-colors"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              {dark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
              )}
            </button>

            <button
              className="lg:hidden glass rounded-lg p-2.5 text-slate-100"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-charcoal-950/90 backdrop-blur-md" onClick={() => setOpen(false)} />
        <aside
          className={`absolute right-0 top-0 h-full w-72 glass-strong border-l border-white/10 p-8 transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-mono text-lime-accent font-bold">ak.dev</span>
            <button
              onClick={() => setOpen(false)}
              className="glass rounded-lg p-2 text-slate-200"
              aria-label="Close menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <ul className="flex flex-col gap-5">
            {NAV.map((n, i) => (
              <li key={n.id}>
                <button
                  onClick={() => go(n.id)}
                  className={`font-mono text-lg text-left transition-colors hover:text-lime-accent ${
                    active === n.id ? 'text-lime-accent' : 'text-slate-300'
                  }`}
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <span className="text-lime-accent/50 text-sm mr-2">0{i + 1}</span> {n.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-mono text-xs text-slate-500 leading-relaxed">
            Shivamogga, Karnataka
            <br />
            PESITM · VTU
          </p>
        </aside>
      </div>
    </>
  );
}
