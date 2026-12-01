import { useReveal, useCountUp } from '../hooks';
import { achievements } from '../data';
import '../reveal.css';

export default function Achievements() {
  const headRef = useReveal();
  return (
    <section id="achievements" className="section-pad relative">
      <div className="absolute inset-0 blueprint-grid opacity-60 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div ref={headRef} className="mb-16 text-center">
          <p className="section-label mb-3">Milestones</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Academic <span className="text-gradient">Achievements</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Consistency in the fundamentals — results from the first year of my engineering journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((a, i) => (
            <AchievementCard key={i} a={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({ a, index }) {
  const [ref, value] = useCountUp(a.value, { decimals: a.decimals, duration: 1800 });
  const cardRef = useReveal();

  return (
    <div
      ref={(el) => { cardRef.current = el; ref.current = el; }}
      className="card-corners group relative glass-strong rounded-2xl p-8 card-hover overflow-hidden"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* glow corner */}
      <div className="absolute -top-16 -right-16 w-40 h-40 bg-lime-accent/10 rounded-full blur-3xl group-hover:bg-lime-accent/20 transition-all duration-700 pointer-events-none" />

      {/* trophy line */}
      <div className="font-mono text-[11px] text-slate-500 mb-5 tracking-[0.2em]">
        {'//'} achievement_0{index + 1}
      </div>

      <div
        className="text-gradient font-mono text-6xl font-bold tabular-nums"
        style={{ filter: 'drop-shadow(0 0 26px rgba(182,255,46,0.25))' }}
      >
        {a.decimals > 0 ? value.toFixed(a.decimals) : Math.round(value)}
        <span className="text-2xl">{a.suffix}</span>
      </div>

      <div className="mt-4 font-semibold text-slate-100">{a.label}</div>
      <p className="mt-2 text-sm text-slate-400">{a.detail}</p>

      <div className="mt-6 h-px bg-gradient-to-r from-lime-accent/60 via-white/10 to-transparent" />
    </div>
  );
}
