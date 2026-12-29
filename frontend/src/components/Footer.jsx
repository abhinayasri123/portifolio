export default function Footer({ profile, stats }) {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-8 text-center">
      <p className="font-mono text-xs text-slate-500">
        &copy; 2026 {profile.name} — Built with passion &amp; AI
      </p>
      {stats && (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
          {stats.content_counts?.projects ?? 3} Projects &middot;{' '}
          {stats.content_counts?.skillsTotal ?? 26} Skills &middot;{' '}
          {stats.content_counts?.certifications ?? 6} Certifications &middot;{' '}
          {stats.visits ?? 0} Visits
        </p>
      )}
    </footer>
  )
}
