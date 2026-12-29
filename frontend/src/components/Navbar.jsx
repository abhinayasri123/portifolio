import { useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'

const DESKTOP_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'profiles', label: 'Profiles' },
]

const MOBILE_LINKS = [
  ...DESKTOP_LINKS,
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ profile, activeSection, onNavigate, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLink = (id) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#060d2a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 font-sans text-xs font-extrabold text-cyan-300 shadow-[0_0_20px_rgba(0,212,255,0.18)]">
            {profile.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            {profile.name}
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-4 lg:flex">
          {DESKTOP_LINKS.map((link) => {
            const active = activeSection === link.id
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className={`text-[0.78rem] font-medium transition-colors ${
                  active ? 'text-white' : 'text-slate-400 hover:text-cyan-300'
                }`}
              >
                {link.label}
              </button>
            )
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-primary !px-4 !py-2 !text-xs"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="btn-white !px-4 !py-2 !text-xs"
          >
            Let&apos;s Talk
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#060d2a]/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {MOBILE_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className={`rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  activeSection === link.id
                    ? 'bg-cyan-400/15 text-cyan-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
