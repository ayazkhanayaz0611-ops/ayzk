import { useReveal } from '../hooks';
import { projects, links } from '../data';
import '../reveal.css';

export default function Projects() {
  const headRef = useReveal();
  return (
    <section id="projects" className="section-pad relative">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-lime-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div ref={headRef} className="mb-14 text-center">
          <p className="section-label mb-3">Things I Have Built</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Practical applications built while learning — each one taught me something new.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, index }) {
  const ref = useReveal();
  const inDev = p.status === 'In Development';

  return (
    <article
      ref={ref}
      className="group relative glass-strong rounded-2xl overflow-hidden card-hover card-corners flex flex-col h-full border-white/10"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* "Screenshot" placeholder area — replace with real screenshots when available */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900 blueprint-grid">
        {/* sweep light on hover */}
        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-lime-accent/10 to-transparent -translate-x-[220%] group-hover:translate-x-[320%] transition-transform duration-1000 ease-out pointer-events-none" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center p-6">
          <svg
            width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.5" className="text-slate-600 group-hover:text-lime-accent/70 transition-colors duration-500"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span className="font-mono text-[10px] tracking-[0.25em] text-slate-600 uppercase">
            Screenshot placeholder
          </span>
        </div>
        {/* index number */}
        <span className="absolute top-3 left-4 font-mono text-[11px] text-slate-600 group-hover:text-lime-accent/70 transition-colors duration-500">
          0{index + 1}
        </span>
        {inDev && (
          <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300">
            ● {p.status}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold text-slate-100 group-hover:text-lime-accent transition-colors duration-300">
          {p.title}
        </h3>

        <p className="mt-3 text-sm text-slate-300 leading-relaxed">{p.description}</p>

        <ul className="mt-4 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-slate-400">
              <span className="text-lime-accent mt-0.5">▸</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded bg-lime-accent/10 text-lime-soft border border-lime-accent/20">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex gap-3 mt-auto">
          <PlaceholderLink label="GitHub" enabled={!!p.github} href={p.github} />
          <PlaceholderLink label="Live Demo" enabled={!!p.demo} href={p.demo} />
        </div>
      </div>
    </article>
  );
}

function PlaceholderLink({ label, href, enabled }) {
  if (enabled) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener"
         className="font-mono text-xs px-4 py-2 rounded-lg border border-white/15 text-slate-200 hover:border-lime-accent/60 hover:text-lime-accent transition-colors">
        {label} ↗
      </a>
    );
  }
  return (
    <span
      className="font-mono text-xs px-4 py-2 rounded-lg border border-white/10 text-slate-500 cursor-not-allowed"
      title="Link coming soon — placeholder until provided"
      aria-label={`${label} link coming soon`}
    >
      {label} · soon
    </span>
  );
}

export function ResumeButton() {
  const isExternal = typeof links.resume === 'string' && links.resume.startsWith('http');

  return (
    <a
      href={links.resume || '#'}
      download={links.resume && !isExternal ? true : undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer noopener' : undefined}
      aria-disabled={!links.resume}
      onClick={(e) => {
        if (!links.resume) {
          e.preventDefault();
          window.dispatchEvent(
            new CustomEvent('toast', { detail: 'Resume coming soon — placeholder until provided.' })
          );
        }
      }}
      className="btn-ghost font-mono text-sm"
    >
      {isExternal ? '↗ Open Résumé' : '⬇ Download Résumé'}
    </a>
  );
}
