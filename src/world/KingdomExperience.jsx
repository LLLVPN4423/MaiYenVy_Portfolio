import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useLoader, useThree } from '@react-three/fiber'
import { SRGBColorSpace } from 'three'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Sparkles, AlertTriangle } from 'lucide-react'
import CameraPath from './CameraPath'
import KingdomWorld, { mountKey } from './KingdomWorld'
import { LITE } from './film/tier'
import InWorldDetail from './InWorldDetail'
import { actFor, ACTS } from './path'
import { profile } from '../content/portfolio'
import {
  OPENING_PRELOAD,
  SHOTS,
  SHOT_ORDER,
  sampleShotCamera,
  FILM_FOV,
  POD_T,
  PROJECT_T,
  shotLocal,
  shotProgress,
} from './film/shots'
import { filmClock } from './film/filmClock'
import { FilmLoader } from './film/stage'
import { aboutDetail } from './film/scenes'
import { AboutPanel, ContactPanel, ExperiencePanel, ProjectsPanel, SkillsPanel } from './film/ChapterPanels'
import { experiences, featuredProjects } from '../content/portfolio'

const MODE_KEY = 'enchanted-kingdom-mode-v1'
const SCROLL_VH = 900
const WHEEL_SCALE = 1 / 4200
/** Boot-critical only — other act layers Suspense-load on approach (GPU budget). */
const HANDCRAFTED = OPENING_PRELOAD
const START_CAM = sampleShotCamera(SHOTS.opening, 0).position
/** Chapter boundaries where the camera cuts between separate film sets. */
const CUTS = SHOT_ORDER.slice(0, -1).map((id) => SHOTS[id].band[1])

function nearestIndex(stops, t) {
  let best = 0
  stops.forEach((s, i) => {
    if (Math.abs(s - t) < Math.abs(stops[best] - t)) best = i
  })
  return best
}

/** Dark dip-to-black over hard camera cuts, driven by the smoothed film clock. */
function FilmVeil() {
  const el = useRef(null)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const s = filmClock.smooth
      let o = 0
      for (const c of CUTS) o = Math.max(o, 1 - Math.abs(s - c) / 0.016)
      if (el.current) el.current.style.opacity = String(Math.max(0, Math.min(1, o)) ** 0.7)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <div ref={el} className="pointer-events-none absolute inset-0 z-[16] bg-[#05070F]" style={{ opacity: 0 }} aria-hidden />
}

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

function BootVeil({ onEnter, ready }) {
  return (
    <div className="absolute inset-0 z-30 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B18] via-[#121A38] to-[#1A1430]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,212,168,0.12)_0%,transparent_55%)]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-sans text-[10px] tracking-[0.4em] uppercase text-champagne/55 mb-5"
        >
          Một đêm trong vương quốc
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="font-script text-5xl sm:text-7xl text-champagne mb-3 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
        >
          {profile.name}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.45, duration: 0.9 }}
          className="font-display text-base sm:text-lg text-champagne/75 mb-8 tracking-[0.18em] uppercase"
        >
          Enchanted Princess Kingdom
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 0.7 }}
          className="font-display max-w-lg mb-10 leading-relaxed text-[14px] sm:text-[15px] text-night/70"
        >
          Lâu đài mở màn → rừng Bạch Tuyết (About) → vương quốc thú (kỹ năng) → cây đậu thần
          (kinh nghiệm) → xe bí ngô nửa đêm (dự án) → hòm thư phép (liên hệ). Nội dung từ hồ sơ gốc —
          không mock.
        </motion.p>
        <motion.button
          type="button"
          disabled={!ready}
          onClick={onEnter}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          className="px-9 py-3.5 rounded-full border border-champagne/55 bg-royal/75 text-champagne text-xs tracking-[0.3em] uppercase hover:border-pink/50 hover:bg-royal transition-colors disabled:opacity-40 disabled:cursor-wait shadow-[0_0_40px_rgba(232,212,168,0.15)]"
        >
          {ready ? 'Bước vào đêm phép' : 'Đang mở cánh cửa…'}
        </motion.button>
      </div>
    </div>
  )
}

function LoadBridge({ onReady, onError, onRestored }) {
  const textures = useLoader(FilmLoader, HANDCRAFTED)
  const { gl } = useThree()

  useEffect(() => {
    const list = Array.isArray(textures) ? textures : [textures]
    list.forEach((tex) => {
      if (tex) tex.colorSpace = SRGBColorSpace
    })
    onReady?.()
  }, [textures, onReady])

  useEffect(() => {
    const onCtxLost = (e) => {
      e.preventDefault()
      onError?.(['WebGL context lost'])
    }
    const onCtxRestored = () => onRestored?.()
    gl.domElement.addEventListener('webglcontextlost', onCtxLost)
    gl.domElement.addEventListener('webglcontextrestored', onCtxRestored)
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', onCtxLost)
      gl.domElement.removeEventListener('webglcontextrestored', onCtxRestored)
    }
  }, [gl, onError, onRestored])

  return null
}

/**
 * Mythos NEXUS-style kingdom: one continuous 2.5D world.
 * Wheel/touch/keys steer camera; discoveries open a thin HUD.
 */
export default function KingdomExperience({ onRequestClassic }) {
  const [webglOk] = useState(detectWebGL)
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [entered, setEntered] = useState(false)
  const [assetsReady, setAssetsReady] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef(0)
  const touchY = useRef(null)
  const rafHud = useRef(0)
  const [detail, setDetail] = useState(null)
  const [skillIndex, setSkillIndex] = useState(0)

  const setProgressBoth = useCallback((p) => {
    const next = Math.min(1, Math.max(0, p))
    progressRef.current = next
    if (!rafHud.current) {
      rafHud.current = requestAnimationFrame(() => {
        rafHud.current = 0
        setProgress(progressRef.current)
      })
    }
  }, [])

  useEffect(() => {
    if (!webglOk || reduced) {
      onRequestClassic?.()
    }
  }, [webglOk, reduced, onRequestClassic])

  useEffect(() => {
    if (!entered) return undefined

    const onWheel = (e) => {
      e.preventDefault()
      setProgressBoth(progressRef.current + e.deltaY * WHEEL_SCALE)
    }

    const onTouchStart = (e) => {
      if (e.touches[0]) touchY.current = e.touches[0].clientY
    }
    const onTouchMove = (e) => {
      if (touchY.current == null || !e.touches[0]) return
      const y = e.touches[0].clientY
      const dy = touchY.current - y
      touchY.current = y
      if (Math.abs(dy) < 0.5) return
      e.preventDefault()
      setProgressBoth(progressRef.current + dy * WHEEL_SCALE * 2.4)
    }
    const onTouchEnd = () => {
      touchY.current = null
    }

    const onKey = (e) => {
      if (e.key === 'Escape') setDetail(null)
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        setProgressBoth(progressRef.current + 0.04)
      }
      if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        setProgressBoth(progressRef.current - 0.04)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
      if (rafHud.current) cancelAnimationFrame(rafHud.current)
    }
  }, [entered, setProgressBoth])

  const enter = useCallback(() => {
    if (!assetsReady) return
    setEntered(true)
    try {
      sessionStorage.setItem(MODE_KEY, 'kingdom')
    } catch {}
    progressRef.current = 0
    setProgress(0)
  }, [assetsReady])

  const chapter = actFor(progress)
  const openingTitle = entered && progress < 0.1
  const creditsOpacity = Math.max(0, 1 - progress / 0.08)
  const expT = shotLocal(SHOTS.experience, progress)
  const expIndex = nearestIndex(POD_T, expT)
  const projStops = featuredProjects.map((_, i) => PROJECT_T(i, featuredProjects.length))
  const projIndex = nearestIndex(projStops, shotLocal(SHOTS.portfolio, progress))
  const goExperience = useCallback(
    (i) => setProgressBoth(shotProgress(SHOTS.experience, POD_T[Math.max(0, Math.min(experiences.length - 1, i))])),
    [setProgressBoth]
  )
  const goProject = (i) =>
    setProgressBoth(shotProgress(SHOTS.portfolio, projStops[Math.max(0, Math.min(featuredProjects.length - 1, i))]))
  const onPick = useCallback(
    (chapterId, i) => {
      if (chapterId === 'skills') setSkillIndex(i)
      if (chapterId === 'experience') goExperience(i)
    },
    [goExperience]
  )
  const onLoadError = useCallback((errs) => setLoadError(String(errs?.[0] || 'Load failed')), [])
  const onRestored = useCallback(() => setLoadError(null), [])
  const onAssetsReady = useCallback(() => setAssetsReady(true), [])
  const mount = mountKey(progress)

  if (!webglOk) return null

  return (
    <div className="relative bg-[#0A1024] text-night">
      <div style={{ height: `${SCROLL_VH}vh` }} aria-hidden={!entered} />

      <div className="fixed inset-0 z-10">
        <Canvas
          dpr={LITE ? 1 : [1, 1.25]}
          gl={{
            antialias: false,
            powerPreference: LITE ? 'default' : 'high-performance',
            alpha: false,
            premultipliedAlpha: false,
            stencil: false,
            depth: true,
          }}
          camera={{ position: START_CAM, fov: FILM_FOV, near: 0.1, far: 220 }}
          onCreated={({ gl }) => {
            gl.setClearColor('#0A1024', 1)
            gl.toneMappingExposure = 1.05
          }}
          style={{ touchAction: 'none' }}
        >
          <Suspense fallback={null}>
            <CameraPath progressRef={progressRef} reduced={reduced} />
            <KingdomWorld mount={mount} onSelectDetail={setDetail} skillIndex={skillIndex} onPick={onPick} />
            <LoadBridge onReady={onAssetsReady} onError={onLoadError} onRestored={onRestored} />
          </Suspense>
        </Canvas>

        {/* CSS vignette — cinematic rim without WebGL postprocessing */}
        {entered && (
          <div
            className="pointer-events-none absolute inset-0 z-[15]"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 42%, rgba(5,8,20,0.55) 100%)',
            }}
            aria-hidden
          />
        )}

        {!entered && <BootVeil onEnter={enter} ready={assetsReady && !loadError} />}

        {loadError && (
          <div className="absolute inset-x-0 bottom-24 z-40 flex justify-center px-4">
            <div className="flex items-center gap-2 rounded-full border border-rose-300/40 bg-[#0E101C]/90 px-4 py-2 text-xs text-rose-200">
              <AlertTriangle size={14} />
              WebGL gặp sự cố — tải lại trang hoặc dùng cổ điển.
              <button type="button" className="underline ml-1" onClick={onRequestClassic}>
                Cổ điển
              </button>
            </div>
          </div>
        )}

        {entered && <FilmVeil />}

        {openingTitle && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[9%] sm:bottom-[8%] z-20 flex justify-center"
            style={{ opacity: creditsOpacity }}
          >
            <div className="text-center px-6 [text-shadow:0_2px_18px_rgba(4,6,16,0.85)]">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.6em' }}
                animate={{ opacity: 0.75, letterSpacing: '0.42em' }}
                transition={{ duration: 1.6 }}
                className="font-sans uppercase text-[10px] sm:text-[11px] text-champagne/80"
              >
                Một bộ phim cổ tích về
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.4 }}
                className="mt-3 font-script text-5xl sm:text-7xl text-champagne"
              >
                {profile.name}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 1.2, delay: 1.1 }}
                className="mt-3 font-display text-[13px] sm:text-[15px] text-champagne/85 tracking-[0.16em] uppercase"
              >
                {profile.role}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1.2, delay: 2.2 }}
                className="mt-6 font-sans text-[10px] tracking-[0.3em] uppercase text-champagne/70"
              >
                Cuộn để bắt đầu
              </motion.p>
            </div>
          </div>
        )}

        {entered && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
            <header className="pointer-events-auto flex items-start justify-between gap-3">
              <div className={openingTitle ? 'opacity-35' : ''}>
                <p className="font-script text-2xl sm:text-3xl text-champagne drop-shadow">Yến Vy</p>
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-champagne/50">
                  Enchanted Princess Kingdom
                </p>
              </div>
              <button
                type="button"
                onClick={onRequestClassic}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-champagne/30 bg-[#0E101C]/80 text-night/90 text-xs tracking-[0.12em] uppercase hover:text-champagne"
              >
                <BookOpen size={14} /> Cổ điển
              </button>
            </header>

            <nav
              className="pointer-events-auto absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3"
              aria-label="Chương phim"
            >
              {ACTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setProgressBoth(a.at + 0.012)}
                  title={a.label}
                  aria-label={a.label}
                  aria-current={chapter.id === a.id ? 'step' : undefined}
                  className="group flex items-center justify-end gap-2"
                >
                  <span className="hidden sm:inline text-[10px] tracking-[0.18em] uppercase text-champagne/0 group-hover:text-champagne/80 transition-colors">
                    {a.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all ${
                      chapter.id === a.id ? 'w-2.5 h-2.5 bg-champagne' : 'w-1.5 h-1.5 bg-champagne/40'
                    }`}
                  />
                </button>
              ))}
            </nav>

            <div className="pointer-events-none flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3">
              {!openingTitle ? (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pointer-events-auto max-w-md sm:max-w-lg max-h-[46vh] overflow-y-auto px-5 py-4 rounded-softer border border-champagne/35 bg-[#0B0E1A]/95 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
                >
                  <p className="font-sans text-[12px] tracking-[0.22em] uppercase text-champagne/85 mb-1.5">
                    {chapter.label}
                  </p>
                  {chapter.id === 'woodland' ? (
                    <AboutPanel onMore={() => setDetail(aboutDetail())} />
                  ) : chapter.id === 'skills' ? (
                    <SkillsPanel selected={skillIndex} onSelect={setSkillIndex} />
                  ) : chapter.id === 'experience' ? (
                    <ExperiencePanel index={expIndex} onGo={goExperience} onMore={setDetail} />
                  ) : chapter.id === 'portfolio' ? (
                    <ProjectsPanel index={projIndex} onGo={goProject} onMore={setDetail} />
                  ) : chapter.id === 'contact' ? (
                    <ContactPanel ending={progress > 0.97} />
                  ) : (
                    <>
                      <p className="font-display text-lg sm:text-xl text-champagne leading-snug">
                        {chapter.title || chapter.hint}
                      </p>
                      {chapter.intro && (
                        <p className="mt-1.5 text-[13px] leading-relaxed text-night/70">{chapter.intro}</p>
                      )}
                      <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-champagne/60">
                        <Sparkles size={12} />
                        {chapter.hint}
                      </p>
                    </>
                  )}
                </motion.div>
              ) : (
                <span />
              )}

              <div className="self-end w-28 h-1 rounded-full bg-champagne/15 overflow-hidden">
                <div
                  className="h-full bg-champagne/70 transition-[width] duration-150"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}

        <AnimatePresence>
          {entered && detail && (
            <InWorldDetail detail={detail} onClose={() => setDetail(null)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
