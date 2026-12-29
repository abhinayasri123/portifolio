import { useEffect, useRef, useState } from 'react'
import { Mic, Send, Volume2, VolumeX, X } from 'lucide-react'
import AvatarBadge from './AvatarBadge'
import { api } from '../lib/api'

const QUICK_ACTIONS = ['Introduce', 'Projects', 'Skills', 'Education', 'Resume', 'Contact']

export default function FloatingPresenter({ profile, open, setOpen, onNavigate }) {
  const [muted, setMuted] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi! I'm ${profile.firstName}'s AI Presenter. Ask me anything about her skills, projects, internship, or certifications — or use the quick actions below!`,
    },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault()
        setOpen(true)
      } else if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const speak = (text) => {
    if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const clean = text.replace(/\*\*/g, '').replace(/`/g, '')
    const utter = new SpeechSynthesisUtterance(clean)
    utter.rate = 1.02
    window.speechSynthesis.speak(utter)
  }

  const sendMessage = async (rawText) => {
    const text = (rawText ?? input).trim()
    if (!text || loading) return
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text }])
    setLoading(true)

    try {
      const data = await api.sendChatMessage(text)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply, section: data.suggested_section, mode: data.mode },
      ])
      speak(data.reply)
    } catch {
      const fallback = `Ask about ${profile.name}'s 3 projects (Diabetic Retinopathy Portal, Chess AI, MindMesh AI), Innovate internship, 9.25 CGPA, or email ${profile.email}.`
      setMessages((prev) => [...prev, { role: 'assistant', text: fallback }])
    } finally {
      setLoading(false)
    }
  }

  const handleVoiceInput = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return
    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript
      if (transcript) sendMessage(transcript)
    }
    recognition.start()
  }

  return (
    <div className="fixed right-5 bottom-5 z-40">
      {open ? (
        <div className="glass flex h-[470px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold text-white">AI Presenter</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={muted ? 'Unmute voice' : 'Mute voice'}
                onClick={() => {
                  if (!muted && 'speechSynthesis' in window) window.speechSynthesis.cancel()
                  setMuted((m) => !m)
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                aria-label="Close AI Presenter"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action}
                type="button"
                onClick={() => sendMessage(action)}
                className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 transition hover:bg-cyan-400/20"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-cyan-400 text-[#060d2a] font-medium'
                      : 'border border-white/10 bg-white/[0.06] text-slate-200'
                  }`}
                >
                  {m.text.replace(/\*\*/g, '')}
                </div>
                {m.section && (
                  <button
                    type="button"
                    onClick={() => onNavigate(m.section)}
                    className="mt-1 font-mono text-[10px] text-cyan-300 hover:underline"
                  >
                    Jump to #{m.section} &rarr;
                  </button>
                )}
              </div>
            ))}
            {loading && (
              <div className="font-mono text-[11px] text-cyan-300">Thinking...</div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
            className="border-t border-white/10 p-3"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#060d2a]/80 px-2.5 py-1.5">
              <button
                type="button"
                aria-label="Voice input"
                onClick={handleVoiceInput}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-cyan-300 hover:bg-cyan-400/10"
              >
                <Mic className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type or press mic..."
                className="w-full bg-transparent text-xs text-white placeholder-slate-500 outline-none"
              />
              <button
                type="submit"
                aria-label="Send chat message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-[#060d2a] hover:bg-cyan-300"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
              Press / to open &middot; Esc to close
            </p>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glass flex items-center gap-3 rounded-full py-2 pr-5 pl-2 text-left transition hover:border-cyan-400/45 hover:scale-[1.02]"
        >
          <span className="h-10 w-10 overflow-hidden rounded-full border border-cyan-400/40">
            <AvatarBadge variant="small" initials={profile.initials} />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">AI Presenter</p>
            <p className="font-mono text-[10px] text-slate-400">Ask me anything &middot; /</p>
          </div>
        </button>
      )}
    </div>
  )
}
