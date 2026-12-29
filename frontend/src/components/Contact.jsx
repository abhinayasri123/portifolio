import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { api } from '../lib/api'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact({ profile, onMessageSaved }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: 'loading', text: 'Sending message...' })
    try {
      await api.submitContact(form)
      setForm(INITIAL_FORM)
      setStatus({
        type: 'success',
        text: 'Message saved! Thank you for reaching out — Abhinaya will reply within 24 hours.',
      })
      onMessageSaved?.()
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Could not reach the backend server. Please email directly.',
      })
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <p className="section-label">Contact</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white lg:text-5xl">
          Let&apos;s build something{' '}
          <span className="text-gradient font-serif italic font-normal">memorable.</span>
        </h2>
        <p className="mt-3 max-w-xl text-base text-slate-400">
          Recruiter, collaborator, or curious mind — drop a note. Messages are stored directly in
          the FastAPI + SQLite backend.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left contact cards */}
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="card flex items-center gap-4 p-5 hover:border-cyan-400/35"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Email
                </p>
                <p className="text-sm font-semibold text-white">{profile.email}</p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="card flex items-center gap-4 p-5 hover:border-emerald-400/35"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Phone
                </p>
                <p className="text-sm font-semibold text-white">{profile.phone}</p>
              </div>
            </a>

            <div className="card flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-400/10 text-rose-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-white">
                  {profile.location}, {profile.country}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-5 py-3.5 text-sm text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Typically replies within 24 hours
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Recruiter"
                  className="w-full rounded-xl border border-white/10 bg-[#060d2a]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#060d2a]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="AI/ML Internship Opportunity at..."
                className="w-full rounded-xl border border-white/10 bg-[#060d2a]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                minLength={10}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, the team, or the problem you'd like to solve..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#060d2a]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
              />
            </div>

            {status.type === 'success' && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {status.text}
              </div>
            )}
            {status.type === 'error' && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-200">
                {status.text}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="btn-white disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status.type === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
