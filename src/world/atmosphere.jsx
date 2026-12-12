import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const GOLD = '#E8D4A8'
const ROSE = '#E0A8BA'
const LAVENDER = '#C8B8E8'
const MOON = '#F4EAD8'

/**
 * Global night atmosphere — soft sky, moon, fog, ambient magic.
 * Landmark visuals live on illustrated plates; this layer only supports mood.
 */
export function KingdomSky({ fireworks = false, progress = 0 }) {
  const fogFar = 55 + progress * 40
  return (
    <>
      <color attach="background" args={['#0A1024']} />
      <fog attach="fog" args={['#0C1428', 28, fogFar + 20]} />
      <hemisphereLight intensity={0.55} color="#D4DCFF" groundColor="#1A2030" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[12, 22, 8]} intensity={0.85} color="#FFF2DC" />
      <pointLight position={[0, 16, 4]} intensity={0.4} color="#FFE9B0" distance={70} />
      <Moon />
      {fireworks ? <FireworksShow /> : null}
    </>
  )
}

function Moon() {
  return (
    <group position={[-18, 14, -30]}>
      <mesh>
        <sphereGeometry args={[2.2, 16, 16]} />
        <meshBasicMaterial color={MOON} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 1]}>
        <circleGeometry args={[3.8, 24]} />
        <meshBasicMaterial color="#FFE9C8" transparent opacity={0.1} depthWrite={false} />
      </mesh>
    </group>
  )
}

/**
 * Fireworks: launch → explode → expand → fade. Also flashes scene light.
 */
export function FireworksShow() {
  const ref = useRef()
  const flash = useRef()
  const bursts = useMemo(() => {
    const arr = []
    const colors = [GOLD, ROSE, '#A8C8F0', '#F0E6C8']
    for (let b = 0; b < 2; b += 1) {
      const origin = new THREE.Vector3((b - 0.5) * 3.5, 1.2, 3.6)
      const apex = new THREE.Vector3(origin.x + (b % 2 ? 0.35 : -0.35), 7.2 + b * 0.8, origin.z)
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2
        const elev = ((b + i) % 4) * 0.2
        arr.push({
          origin,
          apex,
          dir: new THREE.Vector3(
            Math.cos(a) * Math.cos(elev),
            Math.sin(elev + 0.45),
            Math.sin(a) * Math.cos(elev)
          ),
          delay: b * 0.7,
          color: colors[b % colors.length],
          burstIndex: b,
        })
      }
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    let flashAmt = 0
    bursts.forEach((p, i) => {
      const child = ref.current.children[i]
      if (!child) return
      const cycle = 6.2
      const age = Math.max(0, (t % cycle) - p.delay)
      const launchDur = 1.1
      if (age < 0.02) {
        child.visible = false
        return
      }
      child.visible = true
      if (age < launchDur) {
        // rocket ascent
        const u = age / launchDur
        const s = u * u
        child.position.lerpVectors(p.origin, p.apex, s)
        child.scale.setScalar(0.55)
        if (child.material) child.material.opacity = 0.9
      } else {
        const boom = age - launchDur
        if (boom < 0.08) flashAmt = Math.max(flashAmt, 1 - boom / 0.08)
        const d = Math.min(boom * 3.8, 5.5)
        child.position.set(
          p.apex.x + p.dir.x * d,
          p.apex.y + p.dir.y * d - boom * boom * 0.4,
          p.apex.z + p.dir.z * d
        )
        child.scale.setScalar(1)
        if (child.material) child.material.opacity = Math.max(0, 1 - boom / 2.3)
      }
    })
    if (flash.current) flash.current.intensity = flashAmt * 1.4
  })

  return (
    <group>
      <pointLight ref={flash} position={[0, 6, 4]} intensity={0} color="#FFE9B0" distance={40} />
      <group ref={ref}>
        {bursts.map((p, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.14, 6, 6]} />
            <meshBasicMaterial color={p.color} transparent opacity={0.95} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function FairySwarm({ count = 10, center = [0, 6, 8], spread = 8 }) {
  const group = useRef()
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        phase: i * 0.85,
        radius: 1.4 + (i % 5) * 0.65,
        speed: 0.32 + (i % 4) * 0.11,
        y: center[1] + (i % 3) * 0.7,
      })),
    [count, center]
  )

  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.elapsedTime
    group.current.children.forEach((child, i) => {
      if (i >= data.length) return
      const d = data[i]
      const a = t * d.speed + d.phase
      child.position.set(
        center[0] + Math.cos(a) * d.radius * (spread / 8),
        d.y + Math.sin(a * 1.7) * 0.55,
        center[2] + Math.sin(a) * d.radius * (spread / 8)
      )
    })
  })

  return (
    <group ref={group}>
      {data.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial
            color={ROSE}
            emissive={GOLD}
            emissiveIntensity={1.4}
            transparent
            opacity={0.92}
          />
        </mesh>
      ))}
    </group>
  )
}

export function FireflyField({ count = 16, center = [0, 1, 0] }) {
  const group = useRef()
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        phase: i * 1.1,
        ox: center[0] + ((i * 17) % 11) - 5,
        oy: center[1] + ((i * 7) % 5) * 0.4,
        oz: center[2] + ((i * 13) % 9) - 4,
        speed: 0.4 + (i % 5) * 0.08,
      })),
    [count, center]
  )

  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const d = data[i]
      if (!d) return
      child.position.set(
        d.ox + Math.sin(t * d.speed + d.phase) * 0.8,
        d.oy + Math.cos(t * d.speed * 1.3 + d.phase) * 0.5,
        d.oz + Math.cos(t * d.speed * 0.7) * 0.6
      )
      if (child.material) {
        child.material.emissiveIntensity = 0.8 + Math.sin(t * 3 + d.phase) * 0.5
      }
    })
  })

  return (
    <group ref={group}>
      {data.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  )
}
