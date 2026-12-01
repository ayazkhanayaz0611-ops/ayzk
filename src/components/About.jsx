import { useReveal } from '../hooks';
import { profile, timeline } from '../data';
import '../reveal.css';

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div ref={ref} className="mb-16 text-center">
          <p className="section-label mb-3">Get to Know Me</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="section-rule" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            {profile.tagline}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-14 items-start">
          {/* Bio card */}
          <div className="lg:col-span-2">
            <AboutCard />
          </div>

          {/* Timeline */}
          <div className="lg:col-span-3">
            <p className="section-label mb-8">Academic Journey</p>
            <ol className="relative border-l border-white/10" aria-label="Academic timeline">
              {timeline.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutCard() {
  const ref = useReveal();
  return (
    <div ref={ref} className="glass-strong rounded-2xl p-8 space-y-6 h-full">
      {/* Profile photo + name */}
      <div className="flex flex-col items-center text-center gap-4 pb-6 border-b border-white/10">
        <div className="relative">
          {/* glow ring */}
          <div className="absolute inset-0 rounded-full bg-lime-accent/30 blur-xl scale-110 pointer-events-none" />
          {/* spinning dashed ring */}
          <div className="absolute -inset-1.5 rounded-full border-2 border-dashed border-lime-accent/30 animate-[spin_12s_linear_infinite]" />
          <img
            src="/profile.png"
            alt="Ayaz Khan"
            className="relative w-48 h-48 rounded-full object-cover object-top border-[3px] border-lime-accent/70 shadow-[0_0_50px_-6px_rgba(182,255,46,0.5)]"
          />
          {/* online dot */}
          <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-lime-accent border-2 border-charcoal-800 shadow" />
        </div>
        <div>
          <div className="font-bold text-xl text-slate-100">{profile.name}</div>
          <div className="text-sm text-slate-400 mt-0.5">{profile.title}</div>
          <div className="font-mono text-xs text-lime-accent/80 mt-1">{profile.graduation}</div>
        </div>
      </div>

      <p className="text-slate-300 leading-relaxed text-sm">
        I'm a Computer Science and Engineering student who enjoys understanding how technology works and
        turning ideas into working applications.
      </p>
      <p className="text-slate-300 leading-relaxed text-sm">
        I have a strong academic foundation and am continuously improving my programming, problem-solving
        and development skills.
      </p>
      <p className="text-slate-300 leading-relaxed text-sm">
        My current learning journey focuses on <span className="text-lime-accent">Java</span>,{' '}
        <span className="text-lime-accent">Data Structures & Algorithms</span>, and{' '}
        <span className="text-lime-accent">Full-Stack Development</span>.
      </p>

      <div className="pt-4 border-t border-white/10 space-y-2">
        {[
          ['🏫', profile.college],
          ['🎓', profile.university],
          ['📍', profile.location],
          ['🎯', profile.careerGoal],
        ].map(([icon, text], i) => (
          <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
            <span className="mt-0.5">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineItem({ item, index }) {
  const ref = useReveal();
  return (
    <li ref={ref} className="mb-10 ml-6 last:mb-0" style={{ transitionDelay: `${index * 100}ms` }}>
      <span className="absolute flex items-center justify-center w-7 h-7 rounded-full -left-3.5 border border-lime-accent/40 bg-charcoal-900">
        <span className="w-2 h-2 rounded-full bg-lime-accent" />
      </span>
      <div className="glass-strong rounded-xl p-5 ml-2 transition-all duration-300 hover:border-lime-accent/30 hover:-translate-y-0.5">
        <div className="font-mono text-xs text-lime-accent/80 mb-1.5">{item.year}</div>
        <div className="font-semibold text-slate-100">{item.title}</div>
        <div className="text-xs text-slate-400 mb-2">{item.place}</div>
        <p className="text-sm text-slate-300">{item.detail}</p>
      </div>
    </li>
  );
}
