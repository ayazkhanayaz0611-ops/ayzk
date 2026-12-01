import { useEffect, useState } from 'react';
import { profile } from '../data';

/* ---- Mini floating code card ---- */
const CODE_SNIPPET = [
  { n: 1, tokens: [['kw', 'class'], ['cl', ' AyazKhan'], ['p', ' {']] },
  { n: 2, tokens: [['st', '  passion'], ['p', ' = '], ['str', '"building things"'], ['p', ';']] },
  { n: 3, tokens: [['st', '  goal'], ['p', '    = '], ['str', '"software dev"'], ['p', ';']] },
  { n: 4, tokens: [['kw', '  learn'], ['p', '()'], ['p', ' { '], ['kw', 'return '], ['str', '"daily"'], ['p', '; }']] },
  { n: 5, tokens: [['p', '}']] },
];
const TC = {
  kw: 'text-[#ff7b72]', cl: 'text-lime-accent', p: 'text-slate-400',
  st: 'text-[#79c0ff]', str: 'text-[#a5d6a5]',
};

function MiniCodeCard() {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(CODE_SNIPPET.length); return; }
    let i = 0;
    const id = setInterval(() => { i++; setTyped(i); if (i >= CODE_SNIPPET.length) clearInterval(id); }, 500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-strong rounded-xl overflow-hidden shadow-2xl shadow-black/50 w-full">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-charcoal-900/80">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[11px] text-slate-500">ayaz.js</span>
      </div>
      <div className="p-4 font-mono text-[12px] leading-6">
        {CODE_SNIPPET.slice(0, typed).map((line) => (
          <div key={line.n} className="flex">
            <span className="w-5 text-right pr-3 text-slate-600 select-none text-[11px]">{line.n}</span>
            <span className="flex-1">
              {line.tokens.map(([t, s], j) => <span key={j} className={TC[t]}>{s}</span>)}
            </span>
          </div>
        ))}
        {typed < CODE_SNIPPET.length && (
          <div className="flex"><span className="w-5 pr-3" /><span className="inline-block w-1.5 h-4 bg-lime-accent animate-blink" /></div>
        )}
      </div>
    </div>
  );
}

/* ---- Large profile photo with decorative rings ---- */
function ProfilePhoto() {
  return (
    <div className="relative flex items-center justify-center animate-float">
      {/* outer ambient glow */}
      <div className="absolute w-[420px] h-[420px] rounded-full bg-lime-accent/10 blur-[80px] pointer-events-none" />

      {/* spinning dashed ring — outer */}
      <div
        className="absolute w-[380px] h-[380px] rounded-full border border-dashed border-lime-accent/20"
        style={{ animation: 'spin 20s linear infinite' }}
      />
      {/* spinning dashed ring — inner */}
      <div
        className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-lime-accent/15"
        style={{ animation: 'spin 14s linear infinite reverse' }}
      />

      {/* tick marks on the ring */}
      {[0, 90, 180, 270].map((deg) => (
        <div
          key={deg}
          className="absolute w-2 h-2 rounded-full bg-lime-accent/60"
          style={{
            transform: `rotate(${deg}deg) translateX(190px)`,
          }}
        />
      ))}

      {/* photo */}
      <div className="relative z-10">
        <div className="absolute inset-0 rounded-full bg-lime-accent/25 blur-2xl scale-105" />
        <img
          src="/profile.png"
          alt="Ayaz Khan — Computer Science & Engineering Student"
          className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[300px] lg:h-[300px] rounded-full object-cover object-top
                     border-[3px] border-lime-accent/80
                     shadow-[0_0_60px_-10px_rgba(182,255,46,0.6),0_20px_80px_-20px_rgba(0,0,0,0.8)]"
        />
        {/* online badge */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 glass rounded-full px-3 py-1.5 shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-accent" />
          </span>
          <span className="font-mono text-[10px] text-lime-accent tracking-wider">Available</span>
        </div>
      </div>

      {/* floating stat badges */}
      <div className="absolute top-6 -left-4 glass rounded-xl px-4 py-2.5 font-mono text-xs text-lime-accent shadow-xl animate-float border border-lime-accent/20 z-20" style={{ animationDelay: '1s' }}>
        ⚡ 9.0 / 9.7 SGPA
      </div>
      <div className="absolute bottom-10 -right-4 glass rounded-xl px-4 py-2.5 font-mono text-xs text-slate-200 shadow-xl animate-float z-20" style={{ animationDelay: '2s' }}>
        ☕ Java · 🐍 Python · 🔧 C
      </div>

      {/* mini code card below photo */}
      <div className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-72 z-20 opacity-90">
        <MiniCodeCard />
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function Hero() {
  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Blueprint background */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-lime-accent/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-lime-soft/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 pt-36 pb-40 grid lg:grid-cols-2 gap-16 items-center">

        {/* ---- Left: text ---- */}
        <div>
          <span className="inline-flex items-center gap-2.5 glass rounded-full px-4 py-1.5 text-xs font-mono text-slate-300 mb-10 tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-accent" />
            </span>
            {profile.availability}
          </span>

          <p className="section-label mb-5">// Hello, I'm</p>
          <h1 className="text-6xl md:text-8xl font-bold leading-[0.95]">
            AYAZ
            <br />
            <span className="text-gradient" style={{ filter: 'drop-shadow(0 0 42px rgba(182,255,46,0.30))' }}>
              KHAN
            </span>
          </h1>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-lime-accent to-transparent" />
            <p className="text-base md:text-lg text-lime-accent/90 font-mono tracking-tight">
              "{profile.heroLine}"
            </p>
          </div>
          <p className="mt-5 text-slate-300/90 max-w-lg leading-relaxed text-[15px]">
            {profile.heroIntro}
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <button onClick={() => go('projects')} className="btn-primary">
              Explore My Work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14m-7-7 7 7 7-7"/></svg>
            </button>
            <button onClick={() => go('contact')} className="btn-ghost">
              Let's Connect
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>
            </button>
          </div>

          <p className="mt-12 font-mono text-[11px] tracking-wider text-slate-500 uppercase">
            {profile.location} · {profile.graduation}
          </p>
        </div>

        {/* ---- Right: large profile photo ---- */}
        <div className="hidden md:flex justify-center">
          <ProfilePhoto />
        </div>
      </div>

      {/* Tech ticker */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-charcoal-900/40 backdrop-blur-sm overflow-hidden py-3" aria-hidden="true">
        <div className="flex gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-slate-500 animate-[ticker_30s_linear_infinite]">
          {[...Array(2)].flatMap((_, r) =>
            ['JAVA', 'PYTHON', 'C', 'JAVASCRIPT', 'HTML', 'CSS', 'DSA', 'OOP', 'GIT', 'GITHUB', 'FULL-STACK', 'PROBLEM SOLVING'].map((t, i) => (
              <span key={`${r}-${i}`} className="flex items-center gap-10">
                {t} <span className="text-lime-accent/40">·</span>
              </span>
            ))
          )}
        </div>
        <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => go('about')}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 text-slate-500 hover:text-lime-accent transition-colors animate-bounce"
        aria-label="Scroll to about section"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14m-7-7 7 7 7-7"/></svg>
      </button>
    </section>
  );
}
