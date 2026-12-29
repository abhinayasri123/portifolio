import { Award, Code2, Github, Globe, Linkedin, Terminal } from 'lucide-react'

const ICONS = {
  linkedin: Linkedin,
  github: Github,
  code: Code2,
  terminal: Terminal,
  award: Award,
  globe: Globe,
}

const ACCENTS = {
  cyan: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
  emerald: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25',
  amber: 'text-amber-300 bg-amber-400/10 border-amber-400/25',
  sky: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
  violet: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
}

export default function Profiles({ profiles }) {
  return (
    <section id="profiles" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Profiles</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Find me{' '}
          <span className="text-gradient font-serif italic font-normal">everywhere.</span>
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((prof) => {
            const Icon = ICONS[prof.icon] || Globe
            const accent = ACCENTS[prof.accent] || ACCENTS.cyan
            return (
              <a
                key={prof.id}
                href={prof.url}
                target="_blank"
                rel="noreferrer"
                className="card flex flex-col items-center p-7 text-center transition hover:-translate-y-1"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{prof.name}</h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{prof.handle}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
