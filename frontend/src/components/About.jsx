import { Brain, Heart, Rocket } from 'lucide-react'
import AvatarBadge from './AvatarBadge'

const ICONS = {
  brain: Brain,
  rocket: Rocket,
  heart: Heart,
}

const ACCENT_STYLES = {
  cyan: 'border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-300',
  emerald: 'border-emerald-400/20 bg-emerald-400/[0.05] text-emerald-300',
  rose: 'border-rose-400/20 bg-rose-400/[0.05] text-rose-300',
}

export default function About({ profile }) {
  return (
    <section id="about" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">About</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Engineer by craft,{' '}
          <span className="text-gradient font-serif italic font-normal">storyteller</span>{' '}
          by instinct.
        </h2>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Portrait — matched to photo's natural 2:3 vertical aspect ratio */}
          <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[420px]">
            <div className="aspect-[2/3] w-full overflow-hidden rounded-3xl border border-cyan-400/25 bg-[#09153f] shadow-[0_0_60px_rgba(0,212,255,0.1)]">
              <AvatarBadge
                variant="tall"
                initials={profile.initials}
                src="/about-avatar.jpg"
                positionClass="object-[50%_20%]"
              />
            </div>
            <div className="glass absolute -right-2 -bottom-4 rounded-2xl px-5 py-3.5 sm:-right-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                {profile.currentBadgeLabel}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-cyan-300">
                {profile.currentBadgeText}
              </p>
            </div>
          </div>

          {/* Right Summary & Pillars */}
          <div>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 space-y-4">
              {profile.pillars.map((pillar) => {
                const Icon = ICONS[pillar.icon] || Brain
                const style = ACCENT_STYLES[pillar.accent] || ACCENT_STYLES.cyan
                return (
                  <div
                    key={pillar.id}
                    className={`flex items-start gap-4 rounded-2xl border p-5 transition hover:-translate-y-0.5 ${style}`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-current/25 bg-black/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
