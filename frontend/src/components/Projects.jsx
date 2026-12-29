import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  X,
  CheckCircle2,
} from 'lucide-react'

const CARD_THEMES = {
  cyan: {
    bg: 'from-[#073a5e] via-[#072245] to-[#060f2d]',
    border: 'border-cyan-400/30',
    badge: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/30',
    chip: 'bg-cyan-400/10 border-cyan-400/25 text-cyan-100',
  },
  emerald: {
    bg: 'from-[#064538] via-[#062835] to-[#060f2d]',
    border: 'border-emerald-400/30',
    badge: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/30',
    chip: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-100',
  },
  violet: {
    bg: 'from-[#2e1a61] via-[#18164a] to-[#060f2d]',
    border: 'border-violet-400/30',
    badge: 'bg-violet-400/15 text-violet-200 border-violet-400/30',
    chip: 'bg-violet-400/10 border-violet-400/25 text-violet-100',
  },
}

export default function Projects({ projects }) {
  const [active, setActive] = useState(0)
  const [detailProject, setDetailProject] = useState(null)

  const total = projects.length
  const project = projects[active] || projects[0]
  const theme = CARD_THEMES[project.theme] || CARD_THEMES.cyan

  const prev = () => setActive((i) => (i - 1 + total) % total)
  const next = () => setActive((i) => (i + 1) % total)

  return (
    <section id="projects" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="section-label">Projects</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
              Selected work —{' '}
              <span className="text-gradient font-serif italic font-normal">
                built to be felt.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs text-slate-300">
              {active + 1} / {total}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Active Carousel Slide */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
          {/* Left Case Study Mockup Card */}
          <button
            type="button"
            onClick={() => setDetailProject(project)}
            className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-br p-8 text-left shadow-2xl transition duration-300 hover:scale-[1.01] sm:p-10 ${theme.bg} ${theme.border}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300/80">
                Case Study 0{active + 1}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${theme.badge}`}
              >
                {project.tag}
              </span>
            </div>

            <h3 className="mt-10 text-2xl font-bold leading-snug text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-300/90">{project.subtitle}</p>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {project.mockupStack.map((item) => (
                <div
                  key={item}
                  className={`rounded-xl border px-3 py-4 text-center font-mono text-xs font-medium backdrop-blur-sm ${theme.chip}`}
                >
                  {item}
                </div>
              ))}
              {['Architecture', 'Workflow', 'Impact'].map((slot) => (
                <div
                  key={slot}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400"
                >
                  {slot}
                </div>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300 opacity-85 transition group-hover:opacity-100">
              <Layers className="h-3.5 w-3.5" />
              Click to inspect full highlights
            </div>
          </button>

          {/* Right Description Panel */}
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              {project.tag}
            </span>
            <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{project.title}</h3>
            <p className="mt-2 font-serif text-lg italic text-slate-300">{project.subtitle}</p>
            <p className="mt-5 text-base leading-relaxed text-slate-400">{project.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demoUrl?.startsWith('http') && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <button
                type="button"
                onClick={() => setDetailProject(project)}
                className={project.demoUrl?.startsWith('http') ? 'btn-primary' : 'btn-white'}
              >
                <Layers className="h-4 w-4" />
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-10 flex items-center justify-center gap-2.5">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              aria-label={`View ${p.title}`}
              onClick={() => setActive(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === active ? 'w-8 bg-cyan-400' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {detailProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setDetailProject(null)}
        >
          <div
            className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                  {detailProject.tag}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-white">{detailProject.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{detailProject.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setDetailProject(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {detailProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Key Highlights
              </h4>
              {detailProject.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {detailProject.demoUrl?.startsWith('http') && (
              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <a
                  href={detailProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live Demo
                </a>
                <a
                  href={detailProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repo
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
