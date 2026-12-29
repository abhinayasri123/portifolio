const SKILL_THEMES = {
  cyan: {
    card: 'border-cyan-400/20 bg-cyan-400/[0.035]',
    heading: 'text-cyan-300',
    pill: 'border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-100',
  },
  emerald: {
    card: 'border-emerald-400/20 bg-emerald-400/[0.035]',
    heading: 'text-emerald-300',
    pill: 'border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-100',
  },
  sky: {
    card: 'border-sky-400/20 bg-sky-400/[0.035]',
    heading: 'text-sky-300',
    pill: 'border-sky-400/20 bg-sky-400/[0.07] text-sky-100',
  },
  amber: {
    card: 'border-amber-400/20 bg-amber-400/[0.035]',
    heading: 'text-amber-300',
    pill: 'border-amber-400/20 bg-amber-400/[0.07] text-amber-100',
  },
  rose: {
    card: 'border-rose-400/20 bg-rose-400/[0.035]',
    heading: 'text-rose-300',
    pill: 'border-rose-400/20 bg-rose-400/[0.07] text-rose-100',
  },
  violet: {
    card: 'border-violet-400/20 bg-violet-400/[0.035]',
    heading: 'text-violet-300',
    pill: 'border-violet-400/20 bg-violet-400/[0.07] text-violet-100',
  },
}

export default function Skills({ skills }) {
  return (
    <section id="skills" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Skills</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          A spectrum of skills,{' '}
          <span className="text-gradient font-serif italic font-normal">sharpened with</span>{' '}
          purpose.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const theme = SKILL_THEMES[group.accent] || SKILL_THEMES.cyan
            return (
              <div
                key={group.category}
                className={`rounded-2xl border p-6 backdrop-blur-md transition hover:-translate-y-0.5 ${theme.card}`}
              >
                <h3
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] ${theme.heading}`}
                >
                  {group.category}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${theme.pill}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
