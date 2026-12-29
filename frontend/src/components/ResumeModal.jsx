import { Download, Printer, X } from 'lucide-react'
import { api } from '../lib/api'

export default function ResumeModal({ data, onClose }) {
  const { profile, education, experience, projects, skills, certifications, achievements, resumeMeta } = data

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cyan-400/20 bg-[#0b163c] p-6 text-slate-200 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 print:hidden">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
              Online Resume Preview
            </p>
            <h3 className="text-lg font-bold text-white">{profile.name}</h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={api.getResumeDownloadUrl()}
              download={resumeMeta.filename}
              className="btn-primary !px-3.5 !py-2 !text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-white !px-3.5 !py-2 !text-xs"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <button
              type="button"
              aria-label="Close resume preview"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Sheet */}
        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">{profile.name}</h1>
            <p className="text-cyan-300">{profile.title}</p>
            <p className="mt-1 text-xs text-slate-400">
              {profile.email} &bull; {profile.phone} &bull; {profile.location}
            </p>
          </div>

          <div>
            <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Professional Summary
            </h4>
            <p className="mt-2 leading-relaxed text-slate-300">{profile.summary}</p>
          </div>

          <div>
            <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Education
            </h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-2 pr-4">Course</th>
                    <th className="py-2 pr-4">Institution</th>
                    <th className="py-2 pr-4">CGPA / %</th>
                    <th className="py-2">Year</th>
                  </tr>
                </thead>
                <tbody>
                  {education.map((e) => (
                    <tr key={e.id} className="border-b border-white/[0.06]">
                      <td className="py-2 pr-4 font-semibold text-white">{e.course}</td>
                      <td className="py-2 pr-4 text-slate-300">{e.institution}</td>
                      <td className="py-2 pr-4 text-amber-300">{e.score}</td>
                      <td className="py-2 font-mono text-slate-400">{e.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Experience
            </h4>
            {experience.map((exp) => (
              <div key={exp.id} className="mt-2">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-white">
                    {exp.role}, {exp.company}
                  </p>
                  <p className="font-mono text-xs text-slate-400">{exp.period}</p>
                </div>
                <p className="text-xs text-cyan-200/80">Tech: {exp.tech.join(', ')}</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-300">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Projects
            </h4>
            <div className="mt-2 space-y-3">
              {projects.map((p) => (
                <div key={p.id}>
                  <p className="font-semibold text-white">
                    {p.title} <span className="font-normal text-slate-400">| {p.tag}</span>
                  </p>
                  <p className="text-xs text-cyan-200/80">Tech: {p.tech.join(', ')}</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-slate-300">
                    {p.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Skills
              </h4>
              <div className="mt-2 space-y-1.5 text-xs">
                {skills.map((grp) => (
                  <p key={grp.category}>
                    <span className="font-semibold text-white">{grp.category}:</span>{' '}
                    <span className="text-slate-300">{grp.items.join(', ')}</span>
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="border-b border-cyan-400/20 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Certifications & Achievements
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-300">
                {certifications.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-white">{c.title}</span> ({c.issuer})
                  </li>
                ))}
                {achievements.map((a) => (
                  <li key={a.id}>{a.description}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
