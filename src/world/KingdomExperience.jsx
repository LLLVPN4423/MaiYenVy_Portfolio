import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useLoader, useThree } from '@react-three/fiber'
import { TextureLoader, SRGBColorSpace } from 'three'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Sparkles, AlertTriangle } from 'lucide-react'
import CameraPath from './CameraPath'
import KingdomWorld from './KingdomWorld'
import InWorldDetail from './InWorldDetail'
import { actFor } from './path'
import { profile } from '../content/portfolio'

const MODE_KEY = 'enchanted-kingdom-mode-v1'
const SCROLL_VH = 900
const WHEEL_SCALE = 1 / 4200
const B = `${import.meta.env.BASE_URL}fairytale/handcrafted`
/** Boot-critical only — other act layers Suspense-load on approach (GPU budget). */
const HANDCRAFTED = [
  `${B}/fairy-body.svg`,
  `${B}/fairy-wing.svg`,
  `${B}/opening/sky-moon.svg`,
  `${B}/opening/castle-mid.svg`,
  `${B}/opening/gate-fg.svg`,
]

function detectWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))
  } catch {
    return false
  }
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
          Lâu đài mở màn → vườn About với thú rừng → chú lùn mang khung kỹ năng → cây đậu thần
          (kinh nghiệm) → tháp tóc mây (dự án) → gom vào lá thư & hòm liên hệ. Mọi thông tin lấy từ
          portfolio gốc.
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

function LoadBridge({ onReady, onError }) {
  const textures = useLoader(TextureLoader, HANDCRAFTED)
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
    gl.domElement.addEventListener('webglcontextlost', onCtxLost)
    return () => gl.domElement.removeEventListener('webglcontextlost', onCtxLost)
  }, [gl, onError])

  return null
}

/**
 * Mythos NEXUS-style kingdom: one continuous 2.5D world.
 * Wheel/touch/keys steer camera; discoveries open a thin HUD.
 */
export default function KingdomExperience({ onRequestClassic }) {
  const webglOk = useRef(detectWebGL()).current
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
  const openingTitle = entered && progress < 0.14

  if (!webglOk) return null

  return (
    <div className="relative bg-[#0A1024] text-night">
      <div style={{ height: `${SCROLL_VH}vh` }} aria-hidden={!entered} />

      <div className="fixed inset-0 z-10">
        <Canvas
          dpr={[1, 1.25]}
          gl={{
            antialias: false,
            powerPreference: 'high-performance',
            alpha: false,
            premultipliedAlpha: false,
            stencil: true,
            depth: true,
          }}
          camera={{ position: [0, 1.2, 11], fov: 42, near: 0.1, far: 220 }}
          onCreated={({ gl }) => {
            gl.setClearColor('#0A1024', 1)
            gl.toneMappingExposure = 1.05
          }}
          style={{ touchAction: 'none' }}
        >
          <Suspense fallback={null}>
            <CameraPath progressRef={progressRef} reduced={reduced} />
            <KingdomWorld progress={progress} onSelectDetail={setDetail} />
            <LoadBridge
              onReady={() => setAssetsReady(true)}
              onError={(errs) => setLoadError(String(errs?.[0] || 'Load failed'))}
            />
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
            <div className="flex items-center gap-2 rounded-full border border-rose-300/40 bg-[#0E101C]/9 px-4 py-2 text-xs text-rose-200">
              <AlertTriangle size={14} />
              WebGL gặp sự cố — tải lại trang hoặc dùng cổ điển.
              <button type="button" className="underline ml-1" onClick={onRequestClassic}>
                Cổ điển
              </button>
            </div>
          </div>
        )}

        {openingTitle && (
          <div className="pointer-events-none absolute inset-x-0 top-[16%] z-20 flex justify-center">
            <div className="text-center px-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 0.95, y: 0 }}
                className="font-script text-4xl sm:text-6xl text-champagne drop-shadow-lg"
              >
                {profile.name}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.35 }}
                className="mt-2 font-display text-champagne/65 tracking-[0.22em] uppercase text-[10px] sm:text-xs"
              >
                Enchanted Princess Kingdom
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
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-champagne/30 bg-[#0E101C]/8 text-night/75 text-xs tracking-[0.12em] uppercase hover:text-champagne"
              >
                <BookOpen size={14} /> Cổ điển
              </button>
            </header>

            <div className="pointer-events-none flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-col gap-1 max-w-md px-4 py-2.5 rounded-full border border-champagne/30 bg-[#0E101C]/82 backdrop-blur-sm"
              >
                <span className="font-display text-sm text-champagne">{chapter.label}</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-night/60">
                  <Sparkles size={12} className="text-champagne/70" />
                  {chapter.hint}
                </span>
              </motion.div>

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
