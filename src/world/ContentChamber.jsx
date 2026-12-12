import React, { Suspense, lazy, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Compass } from 'lucide-react'
import { getLandmark } from './landmarks'

const Hero = lazy(() => import('../components/Hero'))
const About = lazy(() => import('../components/About'))
const Experience = lazy(() => import('../components/Experience'))
const Portfolio = lazy(() => import('../components/Portfolio'))
const Contact = lazy(() => import('../components/Contact'))

const SECTION = {
  home: Hero,
  about: About,
  experience: Experience,
  portfolio: Portfolio,
  contact: Contact,
}

function ChamberFallback() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-10 h-10 rounded-full border-2 border-champagne/30 border-t-champagne animate-spin" />
    </div>
  )
}

/**
 * Parchment chamber overlay — hosts the REAL portfolio sections.
 * Fairytale world is navigation; content stays verified & professional.
 */
export default function ContentChamber({ openId, onClose, onReturnWorld }) {
  const landmark = getLandmark(openId)
  const Section = openId ? SECTION[openId] : null

  useEffect(() => {
    if (!openId) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [openId, onClose])

  return (
    <AnimatePresence>
      {openId && Section && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-label={landmark?.label || 'Nội dung portfolio'}
        >
          <div className="absolute inset-0 bg-[#05070F]/78" onClick={onClose} aria-hidden="true" />

          <motion.div
            className="relative z-[1] m-2 sm:m-4 md:m-6 flex-1 min-h-0 rounded-softer border border-champagne/35 shadow-princess-lg overflow-hidden flex flex-col bg-midnight"
            initial={{ y: 28, opacity: 0.85 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex-shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-champagne/25 bg-[#0E101C]/95">
              <div className="min-w-0">
                <p className="font-script text-xl text-pink/80 truncate">{landmark?.chapter}</p>
                <h2 className="font-display text-lg sm:text-xl text-champagne truncate">{landmark?.label}</h2>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={onReturnWorld}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-champagne/35 text-champagne text-xs tracking-[0.14em] uppercase hover:border-pink/40 transition-colors"
                >
                  <Compass size={14} strokeWidth={1.5} />
                  <span className="hidden sm:inline">Về vương quốc</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full border border-champagne/30 text-night/80 hover:text-champagne transition-colors"
                  aria-label="Đóng"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>
            </header>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain kingdom-chamber-scroll">
              <Suspense fallback={<ChamberFallback />}>
                {openId === 'home' ? <Section introComplete /> : <Section />}
              </Suspense>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
