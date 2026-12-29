import { Download, Eye, FileText } from 'lucide-react'
import { api } from '../lib/api'

export default function ResumeSection({ profile, resumeMeta, onOpenResume }) {
  return (
    <section id="resume" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Resume</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Everything in one{' '}
          <span className="text-gradient font-serif italic font-normal">document.</span>
        </h2>

        <div className="card mt-12 max-w-xl p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <FileText className="h-7 w-7" />
          </div>

          <h3 className="mt-5 text-2xl font-bold text-white">{profile.name}</h3>
          <p className="mt-1 text-sm font-medium text-slate-400">{profile.title}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {resumeMeta.description} {resumeMeta.updated}.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={api.getResumeDownloadUrl()}
              download={resumeMeta.filename}
              className="btn-primary"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <button type="button" onClick={onOpenResume} className="btn-white">
              <Eye className="h-4 w-4" />
              View Online
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            For the latest copy, contact{' '}
            <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:underline">
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
