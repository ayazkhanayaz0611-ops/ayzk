import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-sm text-slate-400">
          <span className="text-lime-accent font-bold">ak</span>.dev — {profile.name}
        </div>
        <p className="font-mono text-xs text-slate-500 text-center">
          {profile.tagline}
        </p>
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} · Built with React &amp; Tailwind
        </p>
      </div>
    </footer>
  );
}
