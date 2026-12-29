import { Briefcase, CheckCircle2, ExternalLink } from 'lucide-react'

export default function Experience({ experience }) {
  return (
    <section id="experience" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Experience</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Where{' '}
          <span className="text-gradient font-serif italic font-normal">ideas meet</span>{' '}
          production.
        </h2>

        <div className="mt-12 max-w-3xl space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="card p-7 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-300">{exp.company}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
                  {exp.period}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1 font-mono text-[11px] text-cyan-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {exp.demoUrl && (
                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <a
                    href={exp.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary !px-4 !py-2 !text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {exp.demoLabel || 'Live Demo'}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
