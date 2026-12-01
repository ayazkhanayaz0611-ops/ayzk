import { useState } from 'react';
import { useReveal } from '../hooks';
import { skillGroups } from '../data';
import '../reveal.css';

export default function Skills() {
  const headRef = useReveal();
  const [open, setOpen] = useState(0);

  return (
    <section id="skills" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div ref={headRef} className="mb-14 text-center">
          <p className="section-label mb-3">My Toolkit</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Technologies and concepts I work with and am actively learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((g, i) => (
            <SkillGroup key={g.name} g={g} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-xs text-slate-500">
          {"// always learning — skill levels are intentionally not rated. It's the journey that counts."}
        </p>
      </div>
    </section>
  );
}

function SkillGroup({ g, i, open, onToggle }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`group card-corners relative glass-strong rounded-2xl overflow-hidden transition-all duration-500 ${
        open ? 'border-lime-accent/40 shadow-[0_0_50px_-12px_rgba(182,255,46,0.3)]' : 'hover:border-lime-accent/20'
      }`}
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <button
        className="w-full flex items-center justify-between p-6 text-left"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`skills-panel-${i}`}
      >
        <div className="flex items-center gap-4">
          <span
            className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono text-sm transition-all duration-500 ${
              open
                ? 'bg-gradient-to-br from-lime-accent to-lime-soft text-charcoal-950 shadow-[0_0_20px_-2px_rgba(182,255,46,0.5)]'
                : 'bg-lime-accent/10 border border-lime-accent/25 text-lime-accent'
            }`}
          >
            {g.icon}
          </span>
          <div>
            <div className="font-semibold text-slate-100">{g.name}</div>
            <div className="text-xs text-slate-400 mt-0.5">{g.blurb}</div>
          </div>
        </div>
        <svg
          className={`text-slate-400 transition-transform duration-300 ${open ? 'rotate-180 text-lime-accent' : ''}`}
          width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={`skills-panel-${i}`}
        className={`grid transition-all duration-500 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 flex flex-wrap gap-3">
            {g.skills.map((s) => (
              <span
                key={s}
                className="group/chip inline-flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-all duration-300 hover:border-lime-accent/60 hover:text-lime-accent hover:bg-lime-accent/10 hover:-translate-y-0.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-lime-accent/50 group-hover/chip:bg-lime-accent transition-colors" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
