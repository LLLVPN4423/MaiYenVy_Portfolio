import React, { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { getLandmark } from './landmarks'
import {
  NightSky, Ground, Castle, MoonTower, MagicalBeanstalk,
  PumpkinCarriageGallery, LetterPavilion, EnchantedForest,
  FloatingLanterns, Fireworks,
} from './meshes'

function CameraDirector({ phase, focusId, onIntroDone }) {
  const { camera } = useThree()
  const controls = useRef()
  const progress = useRef(0)
  const done = useRef(false)

  const start = useRef(new THREE.Vector3(0, 18, 36))
  const mid = useRef(new THREE.Vector3(14, 9, 22))
  const end = useRef(new THREE.Vector3(8, 6, 14))
  const look = useRef(new THREE.Vector3(0, 3, 0))

  useEffect(() => {
    if (phase === 'intro') {
      progress.current = 0
      done.current = false
      camera.position.copy(start.current)
    }
  }, [phase, camera])

  useEffect(() => {
    if (phase !== 'explore' || !focusId || !controls.current) return
    const lm = getLandmark(focusId)
    if (!lm) return
    const from = camera.position.clone()
    const to = new THREE.Vector3(...lm.camera.position)
    const target = new THREE.Vector3(...lm.camera.target)
    let t = 0
    let raf
    const tick = () => {
      t = Math.min(1, t + 0.02)
      const e = 1 - (1 - t) ** 3
      camera.position.lerpVectors(from, to, e)
      controls.current.target.lerp(target, e)
      controls.current.update()
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [focusId, phase, camera])

  useFrame((_, delta) => {
    if (phase !== 'intro') return
    progress.current = Math.min(1, progress.current + delta * 0.12)
    const p = progress.current
    if (p < 0.55) {
      const u = p / 0.55
      camera.position.lerpVectors(start.current, mid.current, u)
    } else {
      const u = (p - 0.55) / 0.45
      camera.position.lerpVectors(mid.current, end.current, u)
    }
    camera.lookAt(look.current)
    if (p >= 1 && !done.current) {
      done.current = true
      onIntroDone?.()
    }
  })

  return (
    <OrbitControls
      ref={controls}
      enabled={phase === 'explore'}
      enablePan
      enableZoom
      maxPolarAngle={Math.PI * 0.48}
      minDistance={6}
      maxDistance={42}
      target={[0, 3, 0]}
      makeDefault
    />
  )
}

export default function KingdomScene({
  phase,
  activeId,
  onSelect,
  onIntroDone,
  experienceCount = 5,
}) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[8, 6, 14]} fov={42} />
      <NightSky />
      <CameraDirector phase={phase} focusId={activeId} onIntroDone={onIntroDone} />
      <Fireworks playing={phase === 'intro'} />
      <Ground />
      <EnchantedForest />
      <FloatingLanterns count={14} />
      <Castle onSelect={onSelect} active={activeId === 'home'} />
      <MoonTower onSelect={onSelect} active={activeId === 'about'} />
      <MagicalBeanstalk
        onSelect={onSelect}
        active={activeId === 'experience'}
        experienceCount={experienceCount}
      />
      <PumpkinCarriageGallery onSelect={onSelect} active={activeId === 'portfolio'} />
      <LetterPavilion onSelect={onSelect} active={activeId === 'contact'} />
    </>
  )
}
