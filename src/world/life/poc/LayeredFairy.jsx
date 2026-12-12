import React, { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader, SRGBColorSpace, DoubleSide } from 'three'

const BASE = `${import.meta.env.BASE_URL}fairytale/handcrafted/`

/**
 * PoC A — handcrafted layered fairy (SVG textures).
 * Independent wing flap, curved flight, magical trail.
 * No AI plate dependency. Compare vs canvasArt fairy blobs.
 */
export default function LayeredFairy({
  center = [0, 2.8, 2.4],
  radius = 3,
  speed = 0.4,
  phase = 0,
  scale = 1,
  onSelect,
  detail,
}) {
  const [bodyMap, wingMap] = useLoader(TextureLoader, [
    `${BASE}fairy-body.svg`,
    `${BASE}fairy-wing.svg`,
  ])
  const group = useRef()
  const wingL = useRef()
  const wingR = useRef()
  const trail = useRef([])

  useMemo(() => {
    ;[bodyMap, wingMap].forEach((tex) => {
      if (!tex) return
      tex.colorSpace = SRGBColorSpace
      tex.anisotropy = 4
    })
  }, [bodyMap, wingMap])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    if (!group.current) return
    const x = center[0] + Math.cos(t) * radius
    const y = center[1] + Math.sin(t * 1.65) * 0.85
    const z = center[2] + Math.sin(t * 0.9) * radius * 0.4
    group.current.position.set(x, y, z)
    group.current.rotation.y = Math.cos(t) > 0 ? 0.15 : -0.15
    const flap = 0.5 + Math.sin(clock.elapsedTime * 16 + phase) * 0.5
    if (wingL.current) {
      wingL.current.scale.y = flap
      wingL.current.rotation.z = 0.35 + (1 - flap) * 0.4
    }
    if (wingR.current) {
      wingR.current.scale.y = flap
      wingR.current.rotation.z = -(0.35 + (1 - flap) * 0.4)
    }
    trail.current.push([x, y, z])
    if (trail.current.length > 6) trail.current.shift()
  })

  return (
    <group>
      <group
        ref={group}
        scale={scale}
        onClick={(e) => {
          e.stopPropagation()
          onSelect?.(detail)
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto'
        }}
      >
        <mesh ref={wingL} position={[-0.38, 0.12, -0.04]}>
          <planeGeometry args={[0.7, 0.55]} />
          <meshBasicMaterial
            map={wingMap}
            transparent
            depthWrite={false}
            toneMapped={false}
            side={DoubleSide}
          />
        </mesh>
        <mesh ref={wingR} position={[0.38, 0.12, -0.04]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.7, 0.55]} />
          <meshBasicMaterial
            map={wingMap}
            transparent
            depthWrite={false}
            toneMapped={false}
            side={DoubleSide}
          />
        </mesh>
        <mesh>
          <planeGeometry args={[0.85, 1.05]} />
          <meshBasicMaterial
            map={bodyMap}
            transparent
            depthWrite={false}
            toneMapped={false}
            side={DoubleSide}
          />
        </mesh>
      </group>
      {Array.from({ length: 4 }).map((_, i) => (
        <TrailDot key={i} index={i} trailRef={trail} />
      ))}
    </group>
  )
}

function TrailDot({ index, trailRef }) {
  const ref = useRef()
  useFrame(() => {
    const p = trailRef.current[index]
    if (ref.current && p) {
      ref.current.visible = true
      ref.current.position.set(p[0], p[1], p[2])
      if (ref.current.material) ref.current.material.opacity = 0.5 - index * 0.07
    } else if (ref.current) ref.current.visible = false
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.045, 6, 6]} />
      <meshBasicMaterial color="#FFE9B0" transparent opacity={0.45} depthWrite={false} />
    </mesh>
  )
}
