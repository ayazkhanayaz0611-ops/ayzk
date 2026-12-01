import { useEffect, useRef, useState } from 'react';
import { profile, skillGroups, projects, links } from '../data';

const BANNER = [
  '  ╔═╗ ╦ ╦ ╔╦╗ ╦ ╦ ╔═╗ ╦═╗   ayaz-khan — developer shell v1.0',
  '  ╠═╣ ║ ║  ║  ║ ║ ╠═╣ ╠╦╝   type `help` to list available commands.',
  '  ╩ ╩ ╚═╝  ╩  ╚═╝ ╩ ╩ ╩╚╝',
];

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  const args = cmd.split(/\s+/);
  const out = [];

  switch (args[0]) {
    case '':
      return [];
    case 'help':
      return [
        'AVAILABLE COMMANDS',
        '  about      — who I am',
        '  skills     — technologies & concepts I work with',
        '  projects   — featured projects',
        '  education  — college & university',
        '  achievements — academic results',
        '  contact    — how to reach me',
        '  journey    — what I am currently learning',
        '  whoami     — quick identity',
        '  clear      — clear the screen',
      ];
    case 'about':
      return [
        `${profile.name} — ${profile.title} | ${profile.subtitle}`,
        profile.tagline,
        '',
        'A Computer Science and Engineering student who enjoys understanding how',
        'technology works and turning ideas into working applications. Currently',
        'focused on Java, DSA and Full-Stack Development.',
        '',
        `Location: ${profile.location}`,
        `Career goal: ${profile.careerGoal}`,
      ];
    case 'skills':
      out.push('MY CURRENT TOOLKIT:');
      skillGroups.forEach((g) => {
        out.push(`  [${g.name}]`);
        out.push(`    ${g.skills.join(' · ')}`);
      });
      out.push('');
      out.push('(Working with and actively learning — no inflated proficiency claims.)');
      return out;
    case 'projects':
      projects.forEach((p, i) => {
        out.push(`  ${i + 1}. ${p.title}  [${p.status}]`);
        out.push(`     ${p.tech.join(', ')}`);
        out.push(`     ${p.description}`);
        out.push('');
      });
      return out;
    case 'education':
      return [
        `College: ${profile.college}`,
        `University: ${profile.university}`,
        `Location: ${profile.location}`,
        profile.graduation,
      ];
    case 'achievements':
      return [
        '  9.0 SGPA — 1st Semester',
        '  9.7 SGPA — 2nd Semester',
        '  100/100 — Mathematics-I',
        '  FCD Student — 1st & 2nd Semesters',
      ];
    case 'contact':
      return [
        `Email:    ${links.email || '(placeholder — will be added soon)'}`,
        `GitHub:   ${links.github || '(placeholder — will be added soon)'}`,
        `LinkedIn: ${links.linkedin || '(placeholder — will be added soon)'}`,
        '',
        'Or use the contact form below the terminal.',
      ];
    case 'journey':
      return [
        'CURRENTLY BUILDING MYSELF:',
        '  → Java Programming',
        '  → Data Structures & Algorithms',
        '  → Git & GitHub',
        '  → Full-Stack Development',
        '  → Software Engineering Fundamentals',
      ];
    case 'whoami':
      return [`${profile.name} — ambitious CSE student, aspiring software developer, ${profile.location}.`];
    case 'sudo':
      return ['Nice try. Permission denied: curiosity is the only superpower here.'];
    case 'clear':
      return '__CLEAR__';
    default:
      return [`command not found: ${args[0]} — type 'help' to see available commands.`];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState(BANNER);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const out = runCommand(input);
    if (out[0] === '__CLEAR__') {
      setLines([]);
    } else {
      setLines((prev) => [...prev, `guest@ayaz:~$ ${input}`, ...out]);
    }
    if (input.trim()) setHistory((h) => [input, ...h]);
    setHIndex(-1);
    setInput('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(hIndex + 1, history.length - 1);
      if (next >= 0) { setHIndex(next); setInput(history[next]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = hIndex - 1;
      setHIndex(next);
      setInput(next >= 0 ? history[next] : '');
    }
  };

  return (
    <section id="terminal" className="section-pad">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="section-label mb-3">Try It Yourself</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            The <span className="text-gradient">Interactive</span> Terminal
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400">
            Type <code className="font-mono text-lime-accent">help</code>,{' '}
            <code className="font-mono text-lime-accent">about</code>,{' '}
            <code className="font-mono text-lime-accent">skills</code> or{' '}
            <code className="font-mono text-lime-accent">projects</code> — just like a real shell.
          </p>
        </div>

        <div
          className="glass-strong rounded-2xl overflow-hidden shadow-2xl shadow-black/40"
          onClick={() => inputRef.current?.focus()}
        >
          {/* title bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-charcoal-900/80">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-slate-400">guest@ayaz-khan: ~/portfolio</span>
          </div>

          {/* output */}
          <div
            ref={bodyRef}
            className="h-80 overflow-y-auto p-5 font-mono text-[13px] leading-6 bg-charcoal-950/60"
            role="log"
            aria-label="Terminal output"
            aria-live="polite"
          >
            {lines.map((l, i) => (
              <div key={i} className={l.startsWith('guest@') ? 'text-slate-100' : 'text-lime-soft/80'}>
                {l || '\u00A0'}
              </div>
            ))}

            {/* input line */}
            <form onSubmit={submit} className="flex items-center gap-2 mt-1">
              <label htmlFor="terminal-input" className="text-lime-accent font-mono shrink-0">
                guest@ayaz:~$
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                spellCheck="false"
                aria-label="Terminal command input"
                className="flex-1 bg-transparent border-none outline-none font-mono text-slate-100 caret-transparent"
              />
              <span className="w-2 h-4 bg-lime-accent animate-blink pointer-events-none" aria-hidden="true" />
            </form>
          </div>

          {/* hint bar */}
          <div className="px-5 py-2 border-t border-white/10 bg-charcoal-900/80 flex flex-wrap gap-2">
            {['help', 'about', 'skills', 'projects', 'journey', 'contact'].map((c) => (
              <button
                key={c}
                onClick={() => {
                  const out = runCommand(c);
                  setLines((prev) => [...prev, `guest@ayaz:~$ ${c}`, ...out]);
                  inputRef.current?.focus();
                }}
                className="font-mono text-[11px] px-3 py-1 rounded-md border border-white/10 text-slate-400 hover:border-lime-accent/50 hover:text-lime-accent transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
