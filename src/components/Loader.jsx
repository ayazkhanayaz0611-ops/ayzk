import { useEffect, useState } from 'react';

export default function Loader({ onDone }) {
  const [phase, setPhase] = useState(0); // 0 = showing, 1 = fading, 2 = gone

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1800);
    const t2 = setTimeout(() => { setPhase(2); onDone?.(); }, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  if (phase === 2) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-charcoal-950 transition-opacity duration-700 ${phase === 1 ? 'opacity-0' : 'opacity-100'}`}
    >
      {/* Blueprint grid behind loader */}
      <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

      <div className="relative flex items-center justify-center">
        {/* Outer ring */}
        <svg className="absolute" width="120" height="120" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r="52"
            fill="none"
            stroke="rgba(182,255,46,0.15)"
            strokeWidth="1"
          />
          <circle
            cx="60" cy="60" r="52"
            fill="none"
            stroke="#b6ff2e"
            strokeWidth="2"
            strokeDasharray="80 246"
            strokeLinecap="round"
            style={{
              transformOrigin: '60px 60px',
              animation: 'spin 1.4s linear infinite',
            }}
          />
        </svg>
        {/* Initials */}
        <span
          className="font-mono font-bold text-4xl text-lime-accent"
          style={{ textShadow: '0 0 24px rgba(182,255,46,0.6)' }}
        >
          AK
        </span>
      </div>

      <span className="mt-8 font-mono text-xs tracking-[0.3em] uppercase text-slate-500">
        Loading portfolio...
      </span>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
