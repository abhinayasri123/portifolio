import { Award, GraduationCap } from 'lucide-react'

export default function Education({ education }) {
  return (
    <section id="education" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Education</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          The foundation that shapes the{' '}
          <span className="text-gradient font-serif italic font-normal">engineer.</span>
        </h2>

        <div className="mt-12 max-w-3xl space-y-5">
          {education.map((item) => (
            <div key={item.id} className="card p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.institution}</h3>
                    <p className="mt-0.5 text-sm text-slate-400">{item.degree}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  {item.year}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-4 text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  <Award className="h-4 w-4" />
                  {item.score}
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="text-slate-400">{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
