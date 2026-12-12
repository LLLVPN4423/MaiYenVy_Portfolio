import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const GOLD = '#D4B87A'
const STONE = '#C9B8A0'
const ROOF = '#6B3A4A'
const IVORY = '#F5EBDD'
const LEAF = '#4F8A5B'
const STEM = '#3D6B45'
const PUMPKIN = '#D4783A'
const WATER = '#3A5A78'

export function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[48, 64]} />
        <meshStandardMaterial color="#1A2E24" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <ringGeometry args={[6, 22, 64]} />
        <meshStandardMaterial color="#243A30" roughness={0.9} />
      </mesh>
      {/* Reflecting pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 6]} receiveShadow>
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial color={WATER} metalness={0.6} roughness={0.15} transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

export function Castle({ onSelect, active }) {
  const glow = active ? 1.4 : 1
  return (
    <group position={[0, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelect?.('home') }}>
      {/* Keep */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <boxGeometry args={[4.2, 4.8, 4.2]} />
        <meshStandardMaterial color={STONE} roughness={0.75} />
      </mesh>
      {/* Towers */}
      {[[-2.4, 0, -2.4], [2.4, 0, -2.4], [-2.4, 0, 2.4], [2.4, 0, 2.4]].map((p, i) => (
        <group key={i} position={p}>
          <mesh position={[0, 3.2, 0]} castShadow>
            <cylinderGeometry args={[0.85, 0.95, 6.4, 10]} />
            <meshStandardMaterial color={STONE} roughness={0.8} />
          </mesh>
          <mesh position={[0, 6.7, 0]} castShadow>
            <coneGeometry args={[1.25, 1.8, 10]} />
            <meshStandardMaterial color={ROOF} emissive={ROOF} emissiveIntensity={0.15 * glow} />
          </mesh>
          <mesh position={[0, 7.7, 0]}>
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.8 * glow} />
          </mesh>
        </group>
      ))}
      {/* Gate */}
      <mesh position={[0, 1.1, 2.15]} castShadow>
        <boxGeometry args={[1.6, 2.2, 0.35]} />
        <meshStandardMaterial color="#2A1A14" />
      </mesh>
      <mesh position={[0, 2.4, 2.2]}>
        <torusGeometry args={[0.55, 0.08, 8, 16, Math.PI]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Lit windows */}
      {[-1.1, 0, 1.1].map((x) => (
        <mesh key={x} position={[x, 3.4, 2.12]}>
          <planeGeometry args={[0.35, 0.55]} />
          <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={1.2 * glow} />
        </mesh>
      ))}
      <Sparkles count={18} scale={[6, 8, 6]} size={2.5} speed={0.25} color="#FFE9B0" opacity={0.55} />
      <HotspotRing y={0.15} color={GOLD} active={active} />
    </group>
  )
}

export function MoonTower({ onSelect, active }) {
  return (
    <group position={[-12, 0, -4]} onClick={(e) => { e.stopPropagation(); onSelect?.('about') }}>
      <mesh position={[0, 5.5, 0]} castShadow>
        <cylinderGeometry args={[1.35, 1.7, 11, 12]} />
        <meshStandardMaterial color="#B8A8C0" roughness={0.7} />
      </mesh>
      <mesh position={[0, 11.3, 0]} castShadow>
        <coneGeometry args={[2, 2.4, 12]} />
        <meshStandardMaterial color="#7A4A6A" emissive="#7A4A6A" emissiveIntensity={active ? 0.35 : 0.12} />
      </mesh>
      {/* Balcony */}
      <mesh position={[0, 8.2, 1.2]} castShadow>
        <torusGeometry args={[1.1, 0.12, 8, 24]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} />
      </mesh>
      {/* Window glow */}
      <mesh position={[0, 8.4, 1.55]}>
        <circleGeometry args={[0.45, 16]} />
        <meshStandardMaterial color="#FFF0C8" emissive="#FFF0C8" emissiveIntensity={1.4} />
      </mesh>
      {/* Soft “hair” cascade — original motif, not a character copy */}
      <mesh position={[0.9, 5, 0.2]} rotation={[0, 0, 0.35]} castShadow>
        <cylinderGeometry args={[0.08, 0.18, 7, 8]} />
        <meshStandardMaterial color="#E8C878" roughness={0.55} />
      </mesh>
      <Float speed={1.2} floatIntensity={0.4}>
        <mesh position={[2.2, 9.5, 0]}>
          <sphereGeometry args={[0.55, 12, 12]} />
          <meshStandardMaterial color="#F0E6C8" emissive="#E8D4A8" emissiveIntensity={0.5} transparent opacity={0.7} />
        </mesh>
      </Float>
      <Sparkles count={14} scale={[3, 10, 3]} size={2} color="#E0A8BA" opacity={0.5} />
      <HotspotRing y={0.15} color="#E0A8BA" active={active} />
    </group>
  )
}

export function MagicalBeanstalk({ onSelect, active, experienceCount = 5 }) {
  const group = useRef()
  useFrame(({ clock }) => {
    if (group.current && !active) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.15) * 0.04
    }
  })

  const leaves = useMemo(() => {
    const arr = []
    for (let i = 0; i < 18; i += 1) {
      const y = 1 + i * 1.05
      const a = i * 1.1
      arr.push({
        key: i,
        position: [Math.cos(a) * 1.4, y, Math.sin(a) * 1.4],
        rotation: [0.4, a, 0.3],
      })
    }
    return arr
  }, [])

  const beans = useMemo(
    () =>
      Array.from({ length: experienceCount }, (_, i) => ({
        y: 2.5 + i * (12 / Math.max(experienceCount - 1, 1)),
        a: i * 1.3,
      })),
    [experienceCount]
  )

  return (
    <group
      ref={group}
      position={[11, 0, -6]}
      onClick={(e) => { e.stopPropagation(); onSelect?.('experience') }}
    >
      <mesh position={[0, 8, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.7, 16, 10]} />
        <meshStandardMaterial color={STEM} roughness={0.85} />
      </mesh>
      {leaves.map((l) => (
        <mesh key={l.key} position={l.position} rotation={l.rotation} castShadow>
          <sphereGeometry args={[0.55, 8, 6]} />
          <meshStandardMaterial color={LEAF} roughness={0.7} />
        </mesh>
      ))}
      {beans.map((b, i) => (
        <mesh
          key={i}
          position={[Math.cos(b.a) * 1.1, b.y, Math.sin(b.a) * 1.1]}
          castShadow
        >
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.65} metalness={0.4} />
        </mesh>
      ))}
      {/* Cloud crown */}
      <mesh position={[0, 16.5, 0]}>
        <sphereGeometry args={[1.6, 12, 12]} />
        <meshStandardMaterial color="#E8EEF5" transparent opacity={0.55} />
      </mesh>
      <HotspotRing y={0.15} color="#8BC47A" active={active} />
    </group>
  )
}

export function PumpkinCarriageGallery({ onSelect, active }) {
  return (
    <group position={[8, 0, 10]} onClick={(e) => { e.stopPropagation(); onSelect?.('portfolio') }}>
      {/* Gallery pavilion */}
      <mesh position={[0, 1.6, -2.5]} castShadow>
        <boxGeometry args={[5.5, 3.2, 3.2]} />
        <meshStandardMaterial color={IVORY} roughness={0.65} />
      </mesh>
      <mesh position={[0, 3.5, -2.5]} castShadow>
        <boxGeometry args={[5.9, 0.35, 3.6]} />
        <meshStandardMaterial color={GOLD} metalness={0.45} roughness={0.4} />
      </mesh>
      {/* Framed “plates” on facade */}
      {[-1.5, 0, 1.5].map((x) => (
        <mesh key={x} position={[x, 1.7, -0.85]}>
          <planeGeometry args={[1.1, 1.3]} />
          <meshStandardMaterial color="#D4B87A" emissive="#D4B87A" emissiveIntensity={0.25} />
        </mesh>
      ))}
      {/* Carriage */}
      <group position={[-0.2, 0.9, 1.8]}>
        <mesh castShadow>
          <sphereGeometry args={[1.05, 16, 12]} />
          <meshStandardMaterial color={PUMPKIN} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.5, 10]} />
          <meshStandardMaterial color="#5A3020" />
        </mesh>
        {[[-0.85, -0.55, 0.7], [0.85, -0.55, 0.7], [-0.85, -0.55, -0.5], [0.85, -0.55, -0.5]].map((p, i) => (
          <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.38, 0.08, 8, 16]} />
            <meshStandardMaterial color={GOLD} metalness={0.6} />
          </mesh>
        ))}
      </group>
      <Sparkles count={12} scale={[6, 3, 4]} size={2} color="#FFE9B0" opacity={0.45} />
      <HotspotRing y={0.12} color={GOLD} active={active} />
    </group>
  )
}

export function LetterPavilion({ onSelect, active }) {
  return (
    <group position={[-9, 0, 9]} onClick={(e) => { e.stopPropagation(); onSelect?.('contact') }}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[2.2, 2.4, 0.35, 8]} />
        <meshStandardMaterial color={STONE} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 1.8, 2.2, Math.sin(a) * 1.8]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 2.6, 8]} />
            <meshStandardMaterial color={IVORY} />
          </mesh>
        )
      })}
      <mesh position={[0, 3.6, 0]} castShadow>
        <coneGeometry args={[2.6, 1.4, 8]} />
        <meshStandardMaterial color={ROOF} />
      </mesh>
      {/* Giant sealed letter */}
      <mesh position={[0, 1.9, 0.4]} castShadow rotation={[-0.2, 0.3, 0]}>
        <boxGeometry args={[1.6, 1.1, 0.12]} />
        <meshStandardMaterial color="#F5EBDD" />
      </mesh>
      <mesh position={[0, 1.9, 0.48]}>
        <circleGeometry args={[0.22, 16]} />
        <meshStandardMaterial color="#C48A9E" emissive="#C48A9E" emissiveIntensity={0.4} />
      </mesh>
      <HotspotRing y={0.12} color="#C48A9E" active={active} />
    </group>
  )
}

export function EnchantedForest() {
  const trees = useMemo(() => {
    const list = []
    for (let i = 0; i < 28; i += 1) {
      const a = (i / 28) * Math.PI * 2
      const r = 26 + (i % 5) * 2.2
      list.push({
        key: i,
        position: [Math.cos(a) * r, 0, Math.sin(a) * r],
        scale: 0.7 + (i % 4) * 0.2,
      })
    }
    return list
  }, [])

  return (
    <group>
      {trees.map((t) => (
        <group key={t.key} position={t.position} scale={t.scale}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.28, 2.4, 6]} />
            <meshStandardMaterial color="#4A3220" />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow>
            <coneGeometry args={[1.4, 3.2, 7]} />
            <meshStandardMaterial color="#2F5A3C" />
          </mesh>
        </group>
      ))}
      {/* Dwarfs' cottage + garden ring */}
      <group position={[-18, 0, 14]}>
        <mesh position={[0, 1.1, 0]} castShadow>
          <boxGeometry args={[3.6, 2.2, 3]} />
          <meshStandardMaterial color="#8B6A4A" roughness={0.9} />
        </mesh>
        <mesh position={[0, 2.7, 0]} castShadow>
          <coneGeometry args={[2.8, 1.9, 4]} />
          <meshStandardMaterial color="#5A3030" />
        </mesh>
        <mesh position={[1.5, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 1.4, 8]} />
          <meshStandardMaterial color="#6A4A38" />
        </mesh>
        <mesh position={[0.95, 1.15, 1.55]}>
          <planeGeometry args={[0.55, 0.65]} />
          <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[-0.7, 1.15, 1.55]}>
          <planeGeometry args={[0.45, 0.55]} />
          <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={0.9} />
        </mesh>
        {/* Garden mushrooms / stones — original fairytale props */}
        {[[1.8, 0.2, 1.6], [2.4, 0.15, 0.4], [-2.2, 0.18, 1.2]].map((p, i) => (
          <group key={i} position={p}>
            <mesh castShadow>
              <sphereGeometry args={[0.28 + i * 0.04, 8, 8]} />
              <meshStandardMaterial color={i % 2 ? '#C48A9E' : '#E8D4A8'} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.08, 0.1, 0.25, 6]} />
              <meshStandardMaterial color="#F5EBDD" />
            </mesh>
          </group>
        ))}
        <Sparkles count={10} scale={[5, 3, 5]} size={2} color="#E0A8BA" opacity={0.45} position={[0, 1.5, 0]} />
      </group>
    </group>
  )
}

export function FloatingLanterns({ count = 16 }) {
  const group = useRef()
  const lanterns = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (i * 7.3) % 30 - 15,
        z: (i * 5.1) % 28 - 14,
        y: 4 + (i % 5) * 1.3,
        speed: 0.3 + (i % 4) * 0.1,
        phase: i * 0.7,
      })),
    [count]
  )

  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const L = lanterns[i]
      child.position.y = L.y + Math.sin(t * L.speed + L.phase) * 0.55
    })
  })

  return (
    <group ref={group}>
      {lanterns.map((L, i) => (
        <group key={i} position={[L.x, L.y, L.z]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.22, 0.35, 8]} />
            <meshStandardMaterial color="#F0D0A0" emissive="#E8B878" emissiveIntensity={0.85} transparent opacity={0.9} />
          </mesh>
          <pointLight color="#FFE9B0" intensity={0.35} distance={4} />
        </group>
      ))}
    </group>
  )
}

export function Fireworks({ playing }) {
  const ref = useRef()
  const bursts = useMemo(() => {
    const arr = []
    for (let b = 0; b < 5; b += 1) {
      for (let i = 0; i < 24; i += 1) {
        const a = (i / 24) * Math.PI * 2
        const elev = (b % 3) * 0.4
        arr.push({
          origin: [(b - 2) * 3.5, 10 + b, -8 + b],
          dir: new THREE.Vector3(Math.cos(a) * Math.cos(elev), Math.sin(elev + 0.6), Math.sin(a) * Math.cos(elev)),
          delay: b * 0.55,
          color: b % 2 === 0 ? '#FFE9B0' : '#E0A8BA',
        })
      }
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!playing || !ref.current) return
    const t = clock.elapsedTime
    const positions = ref.current.geometry.attributes.position
    bursts.forEach((p, i) => {
      const age = Math.max(0, (t % 4) - p.delay)
      const d = Math.min(age * 3.2, 4.5)
      positions.setXYZ(
        i,
        p.origin[0] + p.dir.x * d,
        p.origin[1] + p.dir.y * d - age * age * 0.35,
        p.origin[2] + p.dir.z * d
      )
    })
    positions.needsUpdate = true
  })

  const positions = useMemo(() => new Float32Array(bursts.length * 3), [bursts.length])

  if (!playing) return null
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.22} color="#FFE9B0" transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}

function HotspotRing({ y = 0.1, color = GOLD, active }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.elapsedTime * 0.4
      const s = active ? 1.15 + Math.sin(clock.elapsedTime * 3) * 0.05 : 1
      ref.current.scale.setScalar(s)
    }
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <ringGeometry args={[1.6, 1.85, 32]} />
      <meshBasicMaterial color={color} transparent opacity={active ? 0.85 : 0.35} />
    </mesh>
  )
}

export function NightSky() {
  return (
    <>
      <color attach="background" args={['#070B16']} />
      <fog attach="fog" args={['#0A1020', 28, 70]} />
      <hemisphereLight intensity={0.35} color="#C8D4F0" groundColor="#1A2E24" />
      <ambientLight intensity={0.25} />
      <directionalLight
        castShadow
        position={[12, 22, 10]}
        intensity={0.85}
        color="#FFF2D8"
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[0, 8, 4]} intensity={0.55} color="#FFE9B0" distance={30} />
      <Sparkles count={60} scale={[50, 30, 50]} size={1.8} speed={0.2} color="#FFE9B0" opacity={0.35} />
    </>
  )
}
