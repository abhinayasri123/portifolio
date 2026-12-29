import { BadgeCheck } from 'lucide-react'

export default function Certifications({ certifications }) {
  return (
    <section id="certifications" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Certifications</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Learning that{' '}
          <span className="text-gradient font-serif italic font-normal">never stops.</span>
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div key={cert.id} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
                    {cert.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{cert.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
