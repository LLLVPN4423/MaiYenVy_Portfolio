import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Map, Sparkles, BookOpen } from 'lucide-react'
import KingdomScene from './KingdomScene'
import ContentChamber from './ContentChamber'
import { LANDMARKS } from './landmarks'

const STORAGE_KEY = 'enchanted-kingdom-intro-seen-v1'

function detectWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

function LoadingVeil() {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#070B16] gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-champagne/30 border-t-champagne animate-spin" />
      <p className="font-script text-3xl text-champagne/80">đang mở cổng vương quốc…</p>
    </div>
  )
}

/**
 * Enchanted Princess Kingdom — interactive 3D exploration layer.
 * Real portfolio content opens via ContentChamber (not fictionalized).
 */
export default function KingdomApp({ onRequestClassic }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const webglOk = useMemo(() => detectWebGL(), [])

  const [ready, setReady] = useState(false)
  const [phase, setPhase] = useState(() => {
    if (prefersReduced) return 'explore'
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return 'explore'
    } catch {}
    return 'intro'
  })
  const [activeId, setActiveId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const [hint, setHint] = useState(true)
  const [mapOpen, setMapOpen] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 80)
    return () => clearTimeout(id)
  }, [])

  const finishIntro = useCallback(() => {
    setPhase('explore')
    try { sessionStorage.setItem(STORAGE_KEY, '1') } catch {}
  }, [])

  const skipIntro = useCallback(() => {
    finishIntro()
  }, [finishIntro])

  const selectLandmark = useCallback((id) => {
    setActiveId(id)
    setHint(false)
    setMapOpen(false)
    // Brief camera settle, then open chamber
    setTimeout(() => setOpenId(id), phase === 'explore' ? 520 : 0)
  }, [phase])

  const closeChamber = useCallback(() => {
    setOpenId(null)
  }, [])

  const returnWorld = useCallback(() => {
    setOpenId(null)
    setActiveId(null)
  }, [])

  if (!webglOk) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-midnight px-6 text-center gap-5">
        <p className="font-script text-4xl text-champagne">Vương quốc cần WebGL</p>
        <p className="text-night/70 max-w-md text-sm leading-relaxed">
          Trình duyệt hiện tại không hỗ trợ trải nghiệm 3D. Bạn có thể đọc portfolio ở chế độ cổ điển.
        </p>
        <button
          type="button"
          onClick={onRequestClassic}
          className="px-6 py-3 rounded-full border border-champagne/50 text-champagne text-xs tracking-[0.2em] uppercase hover:bg-royal/80"
        >
          Mở chế độ cổ điển
        </button>
      </div>
    )
  }

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-[#070B16]">
      {!ready && <LoadingVeil />}

      <Canvas
        shadows
        dpr={[1, 1.6]}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        camera={{ position: [8, 6, 14], fov: 42 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#070B16')
        }}
      >
        <Suspense fallback={null}>
          <KingdomScene
            phase={prefersReduced ? 'explore' : phase}
            activeId={activeId}
            onSelect={selectLandmark}
            onIntroDone={finishIntro}
            experienceCount={5}
          />
          <Preload all />
        </Suspense>
      </Canvas>

      {/* HUD */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6">
        <header className="pointer-events-auto flex items-start justify-between gap-3">
          <div>
            <p className="font-script text-2xl sm:text-3xl text-champagne drop-shadow">Yến Vy</p>
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-champagne/50">
              Enchanted Princess Kingdom
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setMapOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-champagne/35 bg-[#0E101C]/85 text-champagne text-xs tracking-[0.14em] uppercase backdrop-blur-sm hover:border-pink/40"
              aria-expanded={mapOpen}
            >
              <Map size={14} /> Bản đồ
            </button>
            <button
              type="button"
              onClick={onRequestClassic}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-champagne/25 bg-[#0E101C]/75 text-night/70 text-xs tracking-[0.12em] uppercase hover:text-champagne"
            >
              <BookOpen size={14} /> Cổ điển
            </button>
          </div>
        </header>

        <AnimatePresence>
          {mapOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-auto absolute top-20 right-4 sm:right-6 w-[min(100%,18rem)] rounded-softer border border-champagne/30 bg-[#0E101C]/92 p-3 shadow-princess backdrop-blur-sm"
              aria-label="Bản đồ vương quốc"
            >
              <p className="font-display text-sm text-champagne mb-2 px-1">Điểm đến</p>
              <ul className="space-y-1">
                {LANDMARKS.map((lm) => (
                  <li key={lm.id}>
                    <button
                      type="button"
                      onClick={() => selectLandmark(lm.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-royal border transition-colors ${
                        activeId === lm.id
                          ? 'border-champagne/50 bg-royal/60 text-champagne'
                          : 'border-transparent text-night/75 hover:border-champagne/25 hover:text-champagne'
                      }`}
                    >
                      <span className="block font-display text-base leading-tight">{lm.label}</span>
                      <span className="block text-[11px] text-night/45 mt-0.5">{lm.chapter} · {lm.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        <div className="pointer-events-auto flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3">
          <AnimatePresence>
            {hint && phase === 'explore' && !openId && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 max-w-md px-4 py-2.5 rounded-full border border-champagne/30 bg-[#0E101C]/8 text-night/75 text-sm backdrop-blur-sm"
              >
                <Sparkles size={14} className="text-champagne flex-shrink-0" />
                Kéo để xoay · cuộn để phóng · chạm lâu đài / tháp / cây đậu để mở chương
              </motion.p>
            )}
          </AnimatePresence>

          {phase === 'intro' && !prefersReduced && (
            <button
              type="button"
              onClick={skipIntro}
              className="self-end px-5 py-2.5 rounded-full border border-champagne/50 bg-[#12101c]/92 text-champagne text-xs tracking-[0.2em] uppercase shadow-princess hover:border-pink/40"
            >
              Bỏ qua mở đầu
            </button>
          )}

          {phase === 'explore' && !openId && (
            <div className="hidden sm:flex items-center gap-2 text-champagne/45 text-xs tracking-wide">
              <Compass size={14} />
              5 địa danh · nội dung thật trong từng cánh cửa
            </div>
          )}
        </div>
      </div>

      {phase === 'intro' && !prefersReduced && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 text-center">
          <p className="font-script text-4xl sm:text-5xl text-champagne/90 drop-shadow-lg">
            vương quốc thức giấc
          </p>
        </div>
      )}

      <ContentChamber
        openId={openId}
        onClose={closeChamber}
        onReturnWorld={returnWorld}
      />
    </div>
  )
}
