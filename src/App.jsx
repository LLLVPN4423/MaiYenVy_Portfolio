import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import {
  OrnamentDivider, BotanicalSprig, RoyalCrest, ChapterDivider,
  AmbientFireflies, AmbientGardenSpirits,
} from './components/decor/Ornaments'

const Hero = lazy(() => import('./components/Hero'))
const About = lazy(() => import('./components/About'))
const Experience = lazy(() => import('./components/Experience'))
const Portfolio = lazy(() => import('./components/Portfolio'))
const Contact = lazy(() => import('./components/Contact'))
const KingdomExperience = lazy(() => import('./world/KingdomExperience'))

const VIEW_KEY = 'portfolio-view-mode-v2'

let webglSupport = null
/** Probed once per page: every probe context counts against the browser's live-context limit. */
function detectWebGL() {
  if (webglSupport !== null) return webglSupport
  try {
    const c = document.createElement('canvas')
    const g = c.getContext('webgl') || c.getContext('experimental-webgl')
    webglSupport = !!g
    g?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-24 bg-midnight min-h-[40vh]">
      <div className="w-10 h-10 rounded-full border-2 border-gold/30 border-t-champagne animate-spin" />
    </div>
  )
}

function Footer() {
  return (
    <footer className="relative z-[2] bg-[#070912] text-night/75 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/50 to-transparent" aria-hidden="true" />
      <BotanicalSprig className="absolute left-6 bottom-0 w-9 h-24 opacity-15 hidden sm:block" />
      <BotanicalSprig flip className="absolute right-6 bottom-0 w-9 h-24 opacity-15 hidden sm:block" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative">
        <RoyalCrest className="mx-auto w-8 h-10 mb-5 opacity-65" />
        <p className="font-script text-3xl sm:text-4xl text-champagne/90 mb-3">hết chuyện?</p>
        <p className="font-display text-base tracking-wide mb-8 text-night/55">
          © {new Date().getFullYear()} Mai Yến Vy
        </p>
        <OrnamentDivider />
        <p className="mt-7 text-night/30 text-[10px] tracking-[0.28em] uppercase">
          Midnight Royal · Enchanted Kingdom
        </p>
      </div>
    </footer>
  )
}

function ClassicApp({ onRequestKingdom, showKingdomCta }) {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <div className="relative min-h-screen bg-midnight text-night">
      <AmbientGardenSpirits count={3} />
      <AmbientFireflies count={18} />

      <Intro onComplete={() => setIntroComplete(true)} />
      <Navbar />

      {showKingdomCta && (
        <div className="fixed bottom-5 right-5 z-[60]">
          <button
            type="button"
            onClick={onRequestKingdom}
            className="px-4 py-2.5 rounded-full border border-champagne/45 bg-[#0E101C]/9 text-champagne text-[10px] tracking-[0.2em] uppercase shadow-princess backdrop-blur-sm hover:border-pink/50"
          >
            Vào vương quốc 2.5D
          </button>
        </div>
      )}

      <main className="relative z-[2]">
        <Suspense fallback={<LoadingFallback />}>
          <Hero introComplete={introComplete} />
        </Suspense>
        <ChapterDivider />
        <Suspense fallback={<LoadingFallback />}>
          <About />
        </Suspense>
        <ChapterDivider />
        <Suspense fallback={<LoadingFallback />}>
          <Experience />
        </Suspense>
        <ChapterDivider />
        <Suspense fallback={<LoadingFallback />}>
          <Portfolio />
        </Suspense>
        <ChapterDivider />
        <Suspense fallback={<LoadingFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const webglOk = typeof window !== 'undefined' ? detectWebGL() : true

  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'classic'
    if (prefersReduced || !webglOk) return 'classic'
    // The interactive film is the primary site; "classic" only sticks for the current
    // tab session, so every new visit opens the film again.
    try {
      const saved = sessionStorage.getItem(VIEW_KEY)
      if (saved === 'classic') return 'classic'
    } catch {}
    return 'kingdom'
  })

  useEffect(() => {
    try {
      sessionStorage.setItem(VIEW_KEY, mode)
      localStorage.removeItem(VIEW_KEY)
    } catch {}
  }, [mode])

  const toClassic = useCallback(() => setMode('classic'), [])
  const toKingdom = useCallback(() => setMode('kingdom'), [])

  if (mode === 'kingdom' && webglOk && !prefersReduced) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#070B16]">
            <div className="w-10 h-10 rounded-full border-2 border-champagne/30 border-t-champagne animate-spin" />
          </div>
        }
      >
        <KingdomExperience onRequestClassic={toClassic} />
      </Suspense>
    )
  }

  return (
    <ClassicApp
      onRequestKingdom={toKingdom}
      showKingdomCta={webglOk && !prefersReduced}
    />
  )
}

export default App
