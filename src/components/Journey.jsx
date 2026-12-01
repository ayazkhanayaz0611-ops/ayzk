import { useReveal } from '../hooks';
import { learning } from '../data';
import '../reveal.css';

const STAGE_COLOR = {
  'In progress': 'text-lime-accent border-lime-accent/40 bg-lime-accent/10',
  'Exploring': 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  'Planned': 'text-slate-400 border-slate-500/30 bg-slate-500/10',
};

export default function Journey() {
  const headRef = useReveal();

  return (
    <section id="journey" className="section-pad relative">
      <div className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div ref={headRef} className="mb-14 text-center">
          <p className="section-label mb-3">The Road Ahead</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Currently{' '}
            <span className="text-gradient">Building Myself</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            An honest look at what I am actively learning right now — an evolving developer roadmap,
            not a list of completed achievements.
          </p>
        </div>

        {/* Roadmap grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learning.map((item, i) => (
            <LearningCard key={item.title} item={item} index={i} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="font-mono text-xs text-slate-500">
            {'// progress bars reflect self-assessed learning momentum — not measured proficiency scores.'}
          </p>
        </div>
      </div>
    </section>
  );
}

function LearningCard({ item, index }) {
  const ref = useReveal();
  const colorClass = STAGE_COLOR[item.stage] || STAGE_COLOR['Planned'];

  return (
    <div
      ref={ref}
      className="card-corners group relative glass-strong rounded-2xl p-6 card-hover overflow-hidden border-white/10 transition-all duration-500"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-accent/40 to-transparent group-hover:via-lime-accent/70 transition-all duration-700" />

      <div className="flex items-start justify-between mb-4">
        <h3 className="font-semibold text-slate-100 leading-snug pr-4">{item.title}</h3>
        <span className={`flex-shrink-0 font-mono text-[10px] border rounded-full px-2.5 py-0.5 ${colorClass}`}>
          {item.stage}
        </span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>

      {/* Momentum bar */}
      <div className="mt-5">
        <div className="flex justify-between font-mono text-[10px] text-slate-500 mb-1.5">
          <span>momentum</span>
          <span>{item.progress}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lime-accent to-lime-soft"
            style={{ width: `${item.progress}%`, transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </div>
      </div>
    </div>
  );
}
