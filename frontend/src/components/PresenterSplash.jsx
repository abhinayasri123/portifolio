import { useEffect, useState } from 'react'
import { ArrowRight, FastForward, Mic, Sparkles } from 'lucide-react'
import AvatarBadge from './AvatarBadge'

const INTRO_TEXT =
  "Hello! Welcome to Abhinaya Sri Gasi's portfolio. I'm Abhinaya's AI Digital Presenter. Instead of just browsing pages, you can interact with me. I'll introduce Abhinaya, explain her projects, skills, achievements, certifications, and guide you through her portfolio. Would you like a guided voice tour or explore the portfolio yourself?"

export default function PresenterSplash({ profile, onEnter, onStartTour }) {
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let idx = 0
    const timer = setInterval(() => {
      idx += 4
      if (idx >= INTRO_TEXT.length) {
        setTyped(INTRO_TEXT)
        setDone(true)
        clearInterval(timer)
      } else {
        setTyped(INTRO_TEXT.slice(0, idx))
      }
    }, 18)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#060d2a]/95 px-6 py-10 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(0,212,255,0.12),transparent_45%),radial-gradient(circle_at_75%_55%,rgba(0,100,255,0.12),transparent_45%)]" />
      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[320px_1fr]">
        {/* Left Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative h-64 w-64 rounded-full p-1.5">
            <div className="conic-ring animate-spin-slow absolute inset-0 rounded-full opacity-90 blur-[1px]" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-400/40 bg-[#071135]">
              <AvatarBadge initials={profile.initials} />
            </div>
          </div>
          <div className="glass -mt-5 relative z-10 rounded-full px-5 py-2 text-center">
            <p className="text-sm font-semibold text-white">{profile.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
              {profile.title}
            </p>
          </div>
        </div>

        {/* Right Presenter Bubble + Actions */}
        <div>
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            AI Digital Presenter
          </div>

          <div className="glass rounded-3xl p-6 sm:p-7">
            <p className="min-h-[108px] text-base leading-relaxed text-slate-200 sm:text-lg">
              {typed}
              {!done && (
                <span className="animate-cursor ml-0.5 inline-block h-5 w-0.5 bg-cyan-400 align-middle" />
              )}
            </p>
          </div>

          <div
            className={`mt-6 grid gap-3 sm:grid-cols-3 transition-all duration-500 ${
              done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'
            }`}
          >
            <button
              type="button"
              onClick={onStartTour}
              className="group flex flex-col items-start rounded-2xl border border-cyan-400/40 bg-cyan-400/10 p-4 text-left transition hover:border-cyan-300 hover:bg-cyan-400/20"
            >
              <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
                <Mic className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-white">Start AI Voice Tour</span>
              <span className="mt-0.5 text-xs text-slate-400">Guided walkthrough with voice</span>
            </button>

            <button
              type="button"
              onClick={onEnter}
              className="group flex flex-col items-start rounded-2xl border border-white/15 bg-white/5 p-4 text-left transition hover:border-white/40 hover:bg-white/10"
            >
              <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm font-semibold text-white">Enter Portfolio</span>
              <span className="mt-0.5 text-xs text-slate-400">Explore at your own pace</span>
            </button>

            <button
              type="button"
              onClick={onEnter}
              className="group flex flex-col items-start rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-slate-300">
                <FastForward className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-white">Skip Introduction</span>
              <span className="mt-0.5 text-xs text-slate-400">Go straight to portfolio</span>
            </button>
          </div>

          <div className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Powered by AI — ASG Portfolio 2026
          </div>
        </div>
      </div>
    </div>
  )
}
