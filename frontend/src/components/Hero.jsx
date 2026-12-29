import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin, Sparkles } from 'lucide-react'
import AvatarBadge from './AvatarBadge'

export default function Hero({ profile, profiles, onNavigate }) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const roles = profile.roles || ['AI/ML ENGINEER']
    const current = roles[roleIdx % roles.length]
    const speed = deleting ? 32 : 58

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1)
        setDisplayed(next)
        if (next === current) {
          setTimeout(() => setDeleting(true), 1500)
        }
      } else {
        const next = current.slice(0, Math.max(0, displayed.length - 1))
        setDisplayed(next)
        if (next === '') {
          setDeleting(false)
          setRoleIdx((i) => (i + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayed, deleting, roleIdx, profile.roles])

  const github = profiles.find((p) => p.icon === 'github')?.url || 'https://github.com/abhinayasrigasi'
  const linkedin = profiles.find((p) => p.icon === 'linkedin')?.url || 'https://linkedin.com/in/abhinaya-sri-gasi'

  const statColor = {
    cyan: 'text-cyan-300',
    emerald: 'text-emerald-300',
    amber: 'text-amber-300',
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(0,100,255,0.14),transparent_55%)]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        {/* Left column */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{displayed}</span>
            <span className="animate-cursor inline-block h-3.5 w-0.5 bg-cyan-300" />
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="block text-white">{profile.firstName}</span>
            <span className="text-gradient block">{profile.lastName}</span>
          </h1>

          <p className="mt-5 font-serif text-xl italic text-slate-300 sm:text-2xl">
            &ldquo;{profile.quote}&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
            {profile.shortSummary}
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="h-4 w-4 text-rose-400" />
            <span>
              {profile.location}, {profile.country}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onNavigate('projects')} className="btn-primary">
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => onNavigate('contact')} className="btn-white">
              Let&apos;s Talk
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-slate-400">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <span className="h-5 w-px bg-white/15" />
            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {profile.availability}
            </span>
          </div>
        </div>

        {/* Right column — Organic portrait + floating stat cards */}
        <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6">
          {/* Concentric rings */}
          <div className="pointer-events-none absolute h-[400px] w-[400px] rounded-full border border-cyan-400/10" />
          <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-cyan-400/15" />
          <div className="conic-ring animate-spin-slow pointer-events-none absolute h-[368px] w-[368px] rounded-full opacity-25 blur-[2px]" />

          <div
            className="animate-float-slow relative h-[410px] w-[335px] overflow-hidden border border-cyan-400/35 bg-[#09153f] shadow-[0_0_80px_rgba(0,212,255,0.16)]"
            style={{ borderRadius: '42% 42% 50% 50%' }}
          >
            <AvatarBadge initials={profile.initials} />
          </div>

          {/* 3 floating stats */}
          {profile.heroStats[0] && (
            <div className="glass animate-float-alt absolute top-8 -left-2 rounded-2xl px-4 py-3 sm:-left-6">
              <p className={`text-2xl font-bold ${statColor[profile.heroStats[0].accent]}`}>
                {profile.heroStats[0].value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {profile.heroStats[0].label}
              </p>
            </div>
          )}
          {profile.heroStats[1] && (
            <div className="glass animate-float-slow absolute right-0 bottom-20 rounded-2xl px-4 py-3 sm:-right-6">
              <p className={`text-2xl font-bold ${statColor[profile.heroStats[1].accent]}`}>
                {profile.heroStats[1].value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {profile.heroStats[1].label}
              </p>
            </div>
          )}
          {profile.heroStats[2] && (
            <div className="glass animate-float-alt absolute -bottom-1 left-10 rounded-2xl px-4 py-3">
              <p className={`text-2xl font-bold ${statColor[profile.heroStats[2].accent]}`}>
                {profile.heroStats[2].value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {profile.heroStats[2].label}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom scroll cue */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        className="animate-float-slow absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 transition hover:text-cyan-300"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  )
}
