import { useState } from 'react'
import { Sparkles } from 'lucide-react'

/**
 * Renders the local portrait (`/avatar.jpg` or `/about-avatar.jpg`),
 * falling back to the glowing ASG monogram card if missing.
 */
export default function AvatarBadge({
  variant = 'circle',
  initials = 'ASG',
  src = '/avatar.jpg',
  className = '',
  positionClass = 'object-top',
}) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt="Abhinaya Sri Gasi"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${positionClass} ${className}`}
      />
    )
  }

  const isSmall = variant === 'small'

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1f52] via-[#08153b] to-[#04091e] text-center ${className}`}
    >
      <div className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-600/25 blur-3xl" />
      {!isSmall && (
        <div className="mb-3 flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
          <Sparkles className="h-3 w-3" />
          AI / ML Engineer
        </div>
      )}
      <span
        className={`relative font-sans font-extrabold tracking-tight text-gradient ${
          isSmall ? 'text-xs' : variant === 'tall' ? 'text-7xl' : 'text-6xl'
        }`}
      >
        {initials}
      </span>
      {!isSmall && (
        <p className="relative mt-3 max-w-[200px] font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
          Abhinaya Sri Gasi
        </p>
      )}
    </div>
  )
}
