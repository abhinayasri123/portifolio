import { useCallback, useEffect, useState } from 'react'
import ParticleCanvas from './components/ParticleCanvas'
import PresenterSplash from './components/PresenterSplash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Profiles from './components/Profiles'
import ResumeSection from './components/ResumeSection'
import ResumeModal from './components/ResumeModal'
import Contact from './components/Contact'
import FloatingPresenter from './components/FloatingPresenter'
import Footer from './components/Footer'
import { FALLBACK_PORTFOLIO } from './data/fallbackData'
import { api } from './lib/api'

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'experience',
  'projects',
  'certifications',
  'achievements',
  'profiles',
  'resume',
  'contact',
]

export default function App() {
  const [data, setData] = useState(FALLBACK_PORTFOLIO)
  const [stats, setStats] = useState(null)
  const [showSplash, setShowSplash] = useState(true)
  const [presenterOpen, setPresenterOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const refreshStats = useCallback(async () => {
    try {
      const s = await api.getStats()
      setStats(s)
    } catch {
      // backend optional in standalone mode
    }
  }, [])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const portfolio = await api.getPortfolio()
        if (mounted && portfolio?.profile) setData(portfolio)
      } catch {
        // fallback already loaded
      }
      try {
        await api.recordVisit()
      } catch {
        // ignore
      }
      if (mounted) refreshStats()
    })()
    return () => {
      mounted = false
    }
  }, [refreshStats])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.15, 0.4, 0.65] }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [showSplash])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleStartVoiceTour = () => {
    setShowSplash(false)
    setPresenterOpen(true)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const msg = new SpeechSynthesisUtterance(
        `Welcome to ${data.profile.name}'s portfolio. She is an AI and Machine Learning Engineer with a 9.25 CGPA, over 250 solved coding problems, internship experience at Innovate, and three featured projects including MindMesh AI and the Diabetic Retinopathy Screening Portal.`
      )
      msg.rate = 1.0
      window.speechSynthesis.speak(msg)
    }
  }

  return (
    <div className="bg-grid-subtle relative min-h-screen bg-[#060d2a] text-white">
      <ParticleCanvas />

      {showSplash && (
        <PresenterSplash
          profile={data.profile}
          onEnter={() => setShowSplash(false)}
          onStartTour={handleStartVoiceTour}
        />
      )}

      <Navbar
        profile={data.profile}
        activeSection={activeSection}
        onNavigate={scrollTo}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <Hero profile={data.profile} profiles={data.profiles} onNavigate={scrollTo} />
        <About profile={data.profile} />
        <Education education={data.education} />
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Projects projects={data.projects} />
        <Certifications certifications={data.certifications} />
        <Achievements achievements={data.achievements} />
        <Profiles profiles={data.profiles} />
        <ResumeSection
          profile={data.profile}
          resumeMeta={data.resumeMeta}
          onOpenResume={() => setResumeOpen(true)}
        />
        <Contact profile={data.profile} onMessageSaved={refreshStats} />
      </main>

      <Footer profile={data.profile} stats={stats} />

      <FloatingPresenter
        profile={data.profile}
        open={presenterOpen}
        setOpen={setPresenterOpen}
        onNavigate={scrollTo}
      />

      {resumeOpen && <ResumeModal data={data} onClose={() => setResumeOpen(false)} />}
    </div>
  )
}
