import React, { Suspense, lazy, useState } from 'react'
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

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-24 bg-midnight">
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
          Midnight Royal · Vintage Storybook
        </p>
      </div>
    </footer>
  )
}

function App() {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <div className="relative min-h-screen bg-midnight text-night">
      {/* Ambient night life — above section paint (z-24/25), below nav/modals (z-50) */}
      <AmbientGardenSpirits count={3} />
      <AmbientFireflies count={22} />

      <Intro onComplete={() => setIntroComplete(true)} />
      <Navbar />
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

export default App
