import React, { useMemo, useRef } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { TextureLoader, SRGBColorSpace, DoubleSide, ClampToEdgeWrapping } from 'three'
import { Sparkles } from '@react-three/drei'

const BASE = `${import.meta.env.BASE_URL}fairytale/`

export const PLATES = {
  castle: 'act-castle-bg.jpg',
  woodland: 'act-woodland-bg.jpg',
  skills: 'act-skills-bg.jpg',
  beanstalk: 'act-beanstalk-bg.jpg',
  carriage: 'act-carriage-bg.jpg',
  mailbox: 'act-mailbox-bg.jpg',
  frame: 'act-fg-frame.png',
}

export const PLATE_URLS = Object.values(PLATES).map((f) => `${BASE}${f}`)

function resolveSrc(src) {
  if (!src) return src
  if (src.startsWith('http') || src.startsWith('/') || src.startsWith('data:')) return src
  return `${BASE}${src}`
}

/**
 * Illustrated depth plate — textured billboard with pointer parallax.
 * Primary visual language for the 2.5D kingdom (not primitive meshes).
 */
export function Plate({
  src,
  width = 16,
  height = 9,
  position = [0, 0, 0],
  parallax = 0.15,
  opacity = 1,
  emissive = 0.1,
  tint = '#ffffff',
}) {
  const url = resolveSrc(src)
  const tex = useLoader(TextureLoader, url)
  const mesh = useRef()
  const { pointer } = useThree()
  const base = useMemo(() => [...position], [position[0], position[1], position[2]])

  useMemo(() => {
    tex.colorSpace = SRGBColorSpace
    tex.anisotropy = 8
    tex.wrapS = ClampToEdgeWrapping
    tex.wrapT = ClampToEdgeWrapping
  }, [tex])

  useFrame(() => {
    if (!mesh.current) return
    mesh.current.position.x = base[0] + pointer.x * parallax
    mesh.current.position.y = base[1] + pointer.y * parallax * 0.4
  })

  // Unlit illustrated plates — always readable; emissive unused (kept for API compat)
  void emissive

  return (
    <mesh ref={mesh} position={position}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={tex}
        color={tint}
        transparent
        opacity={opacity}
        side={DoubleSide}
        depthWrite={opacity > 0.9}
        toneMapped={false}
      />
    </mesh>
  )
}

/**
 * Soft interactive orb for in-world discovery (Mythos-style pick).
 */
export function HotOrb({
  position,
  color = '#E8D4A8',
  scale = 0.42,
  label,
  onSelect,
  detail,
}) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const s = scale * (1 + Math.sin(clock.elapsedTime * 2.2 + position[0]) * 0.08)
    ref.current.scale.setScalar(s)
  })

  return (
    <mesh
      ref={ref}
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.(detail)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial color={color} transparent opacity={0.78} toneMapped={false} />
    </mesh>
  )
}

/**
 * Cinematic act stage: layered illustrated plates + atmosphere particles.
 * `worldPosition` places the whole act along the journey corridor (−Z).
 */
export function ActStage({
  progress,
  band,
  worldPosition = [0, 0, 0],
  background,
  midground,
  foreground,
  children,
  particleColor = '#E8D4A8',
  skyTint = '#ffffff',
  /** 0–1 multiplier so living foreground can dominate */
  atmosphereStrength = 0.88,
}) {
  const [a, b] = band
  const mid = (a + b) / 2
  const near = progress >= a - 0.06 && progress < b + 0.04
  const focus = progress >= a && progress < b
  const dist = Math.abs(progress - mid)
  const opacity = near ? Math.min(1, Math.max(0.2, 1 - dist * 2.8)) : 0

  if (!near || opacity < 0.08) return null

  return (
    <group position={worldPosition}>
      {/* Atmosphere plate — backdrop only; living actors sit in front */}
      <Plate
        src={background}
        width={28}
        height={15.75}
        position={[0, 1.2, -7]}
        parallax={0.06}
        opacity={opacity * atmosphereStrength}
        emissive={0.14}
        tint={skyTint}
      />
      {/* Mid story plate — only when a distinct mid asset exists */}
      {midground && (
        <Plate
          src={midground}
          width={18}
          height={10.2}
          position={[0, 0.55, -2.4]}
          parallax={0.2}
          opacity={opacity}
          emissive={0.11}
        />
      )}
      {/* Soft vignette / foliage frame in front (PNG with alpha) */}
      {foreground && (
        <Plate
          src={foreground}
          width={20}
          height={11.2}
          position={[0, 0.2, 2.4]}
          parallax={0.35}
          opacity={opacity * 0.95}
          emissive={0.04}
        />
      )}
      <Sparkles
        count={focus ? 16 : 6}
        scale={[14, 8, 4]}
        size={2}
        speed={0.2}
        color={particleColor}
        opacity={0.35 * opacity}
        position={[0, 1.2, 0]}
      />
      {/* Gentle fill so plates never sit in pitch black */}
      <pointLight
        position={[0, 3, 4]}
        intensity={focus ? 0.85 : 0.35}
        color={particleColor}
        distance={28}
        decay={2}
      />
      <pointLight position={[-5, 2, -3]} intensity={0.25} color="#C8B8E8" distance={20} />
      {children}
    </group>
  )
}

/**
 * Beanstalk act — illustration scales with Experience-band progress.
 * Experience orbs reveal as the stalk “grows.”
 */
export function GrowingBeanstalkPlate({
  progress,
  band,
  worldPosition = [0, 0, 0],
  src,
  skySrc,
  onSelect,
  experiences,
}) {
  const [a, b] = band
  const near = progress >= a - 0.05 && progress < b + 0.04
  const focus = progress >= a && progress < b
  const t = Math.min(1, Math.max(0, (progress - a) / Math.max(1e-6, b - a)))
  const growth = t * t * (3 - 2 * t)
  const scaleY = 0.42 + growth * 0.9
  const y = -1.4 + growth * 2.6

  if (!near) return null

  return (
    <group position={worldPosition}>
      {skySrc && (
        <Plate
          src={skySrc}
          width={28}
          height={15.75}
          position={[0, 1.4, -8]}
          parallax={0.05}
          opacity={focus ? 0.85 : 0.35}
          emissive={0.1}
        />
      )}
      <group position={[0, y, -1.5]} scale={[1.15, scaleY, 1]}>
        <Plate
          src={src}
          width={16}
          height={18}
          position={[0, 4.5, 0]}
          parallax={0.1}
          opacity={focus ? 1 : 0.4}
          emissive={0.15}
        />
      </group>
      <Sparkles
        count={focus ? 40 : 12}
        scale={[10, 14, 4]}
        size={2.6}
        speed={0.3}
        color="#C8E8A0"
        opacity={0.55}
        position={[0, 2 + growth * 3, 0]}
      />
      <pointLight position={[0, 4 + growth * 4, 3]} intensity={0.7} color="#D4B87A" distance={24} />
      {focus &&
        experiences.map((exp, i) => {
          const reveal = growth > (i + 0.25) / experiences.length
          if (!reveal) return null
          const yy = -2 + (i / Math.max(experiences.length - 1, 1)) * 7.2 * growth
          return (
            <HotOrb
              key={exp.id}
              position={[i % 2 === 0 ? -3.4 : 3.4, yy, 1.4]}
              color="#D4B87A"
              scale={0.36}
              onSelect={onSelect}
              detail={{
                kind: 'experience',
                eyebrow: exp.period,
                title: exp.role,
                subtitle: exp.company,
                list: exp.description,
                tags: exp.organization ? [exp.organization] : undefined,
              }}
            />
          )
        })}
    </group>
  )
}
