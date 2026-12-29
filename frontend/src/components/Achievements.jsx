import { Trophy } from 'lucide-react'

export default function Achievements({ achievements }) {
  return (
    <section id="achievements" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(245,158,11,0.06),transparent_48%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Achievements</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Moments{' '}
          <span className="text-gradient font-serif italic font-normal">worth remembering.</span>
        </h2>

        <div className="mt-12 max-w-3xl space-y-4">
          {achievements.map((item) => (
            <div key={item.id} className="card flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                    {item.label}
                  </span>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
