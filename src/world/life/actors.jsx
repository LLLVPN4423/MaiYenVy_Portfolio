import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DoubleSide } from 'three'
import {
  fairyTex,
  wingTex,
  birdTex,
  rabbitTex,
  deerTex,
  dwarfTex,
  leafTex,
  flowerTex,
  letterTex,
  horseBodyTex,
  horseLegTex,
  carriageTex,
  wheelTex,
  mailboxTex,
  windowGlowTex,
  cloudTex,
} from './canvasArt'

function SpritePlane({ map, width, height, position, rotation, opacity = 1, ...props }) {
  return (
    <mesh position={position} rotation={rotation} {...props}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={map}
        transparent
        opacity={opacity}
        side={DoubleSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

/** Fairy with flapping wings + trail points along a curved orbit. */
export function Fairy({
  center = [0, 3, 1],
  radius = 3,
  speed = 0.45,
  phase = 0,
  yAmp = 0.8,
  scale = 0.55,
}) {
  const group = useRef()
  const wingL = useRef()
  const wingR = useRef()
  const trail = useRef([])
  const body = useMemo(() => fairyTex(), [])
  const wing = useMemo(() => wingTex(), [])
  const trailMats = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        opacity: 0.5 - i * 0.08,
      })),
    []
  )

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    if (!group.current) return
    const x = center[0] + Math.cos(t) * radius
    const y = center[1] + Math.sin(t * 1.7) * yAmp
    const z = center[2] + Math.sin(t * 0.9) * radius * 0.45
    group.current.position.set(x, y, z)
    group.current.rotation.y = Math.cos(t) > 0 ? 0.2 : -0.2
    const flap = 0.55 + Math.sin(clock.elapsedTime * 18 + phase) * 0.45
    if (wingL.current) wingL.current.scale.y = flap
    if (wingR.current) wingR.current.scale.y = flap

    trail.current.push([x, y, z])
    if (trail.current.length > 5) trail.current.shift()
  })

  return (
    <group>
      <group ref={group} scale={scale}>
        <mesh ref={wingL} position={[-0.28, 0.05, -0.02]} rotation={[0, 0, 0.4]}>
          <planeGeometry args={[0.55, 0.4]} />
          <meshBasicMaterial map={wing} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
        </mesh>
        <mesh ref={wingR} position={[0.28, 0.05, -0.02]} rotation={[0, Math.PI, -0.4]}>
          <planeGeometry args={[0.55, 0.4]} />
          <meshBasicMaterial map={wing} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
        </mesh>
        <SpritePlane map={body} width={0.7} height={0.7} position={[0, 0, 0]} />
      </group>
      {trailMats.map((m, i) => (
        <TrailDot key={i} index={i} trailRef={trail} opacity={m.opacity} />
      ))}
    </group>
  )
}

function TrailDot({ index, trailRef, opacity }) {
  const ref = useRef()
  useFrame(() => {
    const p = trailRef.current[index]
    if (ref.current && p) {
      ref.current.position.set(p[0], p[1], p[2])
      ref.current.visible = true
    } else if (ref.current) ref.current.visible = false
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshBasicMaterial color="#FFE9B0" transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}

export function DriftingCloud({ position = [0, 5, -4], speed = 0.15, span = 8, scale = 1 }) {
  const ref = useRef()
  const map = useMemo(() => cloudTex(), [])
  const base = useMemo(() => [...position], [position[0], position[1], position[2]])
  useFrame(({ clock }) => {
    if (!ref.current) return
    const x = ((base[0] + clock.elapsedTime * speed) % span) - span / 2
    ref.current.position.set(x, base[1] + Math.sin(clock.elapsedTime * 0.3) * 0.15, base[2])
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <planeGeometry args={[4.5, 2.2]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export function TwinkleStar({ position, phase = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const s = 0.55 + Math.sin(clock.elapsedTime * 2.4 + phase) * 0.45
    ref.current.scale.setScalar(0.12 + s * 0.1)
    ref.current.material.opacity = 0.35 + s * 0.55
  })
  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[0.22, 0.22]} />
      <meshBasicMaterial color="#F8F0D8" transparent opacity={0.8} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export function GlowWindow({ position, scale = 1, phase = 0 }) {
  const ref = useRef()
  const map = useMemo(() => windowGlowTex(), [])
  useFrame(({ clock }) => {
    if (!ref.current) return
    const pulse = 0.65 + Math.sin(clock.elapsedTime * 1.6 + phase) * 0.35
    ref.current.material.opacity = pulse
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <planeGeometry args={[0.35, 0.5]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export function Bird({ pathCenter = [0, 3, 0], radius = 4, speed = 0.5, phase = 0 }) {
  const ref = useRef()
  const wing = useRef()
  const map = useMemo(() => birdTex(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    if (!ref.current) return
    ref.current.position.set(
      pathCenter[0] + Math.cos(t) * radius,
      pathCenter[1] + Math.sin(t * 2) * 0.4,
      pathCenter[2] + Math.sin(t) * radius * 0.3
    )
    ref.current.rotation.y = Math.cos(t) > 0 ? 0 : Math.PI
    if (wing.current) wing.current.rotation.z = Math.sin(clock.elapsedTime * 14 + phase) * 0.5
  })
  return (
    <group ref={ref}>
      <SpritePlane map={map} width={0.7} height={0.45} />
      <mesh ref={wing} position={[0, 0.05, 0.02]}>
        <planeGeometry args={[0.35, 0.15]} />
        <meshBasicMaterial color="#4A7FB0" transparent opacity={0.7} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function Rabbit({ position = [0, -2, 2], hopPhase = 0, onSelect, detail }) {
  const ref = useRef()
  const map = useMemo(() => rabbitTex(), [])
  const base = useMemo(() => [...position], [position[0], position[1], position[2]])
  useFrame(({ clock }) => {
    if (!ref.current) return
    const hop = Math.abs(Math.sin(clock.elapsedTime * 2.2 + hopPhase))
    ref.current.position.y = base[1] + hop * 0.35
    ref.current.position.x = base[0] + Math.sin(clock.elapsedTime * 0.4 + hopPhase) * 0.6
  })
  return (
    <mesh
      ref={ref}
      position={position}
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
      <planeGeometry args={[0.55, 0.7]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

export function Deer({ position = [2, -1.5, 1.5], onSelect, detail }) {
  const ref = useRef()
  const map = useMemo(() => deerTex(), [])
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.25
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.25) * 0.4
  })
  return (
    <mesh
      ref={ref}
      position={position}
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
      <planeGeometry args={[1.2, 1]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

export function Dwarf({
  position = [0, -2.2, 2],
  variant = 0,
  activity = 'walk',
  onSelect,
  detail,
}) {
  const ref = useRef()
  const map = useMemo(() => dwarfTex(variant), [variant])
  const base = useMemo(() => [...position], [position[0], position[1], position[2]])
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    if (activity === 'walk') {
      ref.current.position.x = base[0] + Math.sin(t * 0.6 + variant) * 0.12
      ref.current.position.y = base[1] + Math.abs(Math.sin(t * 4 + variant)) * 0.08
      ref.current.rotation.z = Math.sin(t * 4 + variant) * 0.05
    } else if (activity === 'hammer') {
      ref.current.rotation.z = Math.sin(t * 5 + variant) * 0.2
      ref.current.position.y = base[1] + Math.abs(Math.sin(t * 5)) * 0.05
    } else if (activity === 'wave') {
      ref.current.rotation.z = Math.sin(t * 2 + variant) * 0.15
    } else {
      ref.current.position.y = base[1] + Math.sin(t * 1.5 + variant) * 0.04
    }
  })
  return (
    <mesh
      ref={ref}
      position={position}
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
      <planeGeometry args={[0.95, 1.2]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

export function SmokePuff({ position = [0, 1, 0] }) {
  const group = useRef()
  const map = useMemo(() => cloudTex(), [])
  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.children.forEach((c, i) => {
      const age = (clock.elapsedTime * 0.35 + i * 0.4) % 2.4
      c.position.y = position[1] + age * 1.2
      c.position.x = position[0] + Math.sin(age * 2 + i) * 0.15
      c.scale.setScalar(0.35 + age * 0.35)
      c.material.opacity = Math.max(0, 0.4 - age * 0.16)
    })
  })
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={position}>
          <planeGeometry args={[0.7, 0.45]} />
          <meshBasicMaterial
            map={map}
            color="#D8E0EC"
            transparent
            opacity={0.3}
            depthWrite={false}
            toneMapped={false}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

/** Animated horse with independent leg cycle, head bob, mane/tail sway. */
export function Horse({ position = [0, -1.8, 2], facing = 1, gait = 1, scale = 1.1 }) {
  const group = useRef()
  const legs = useRef([])
  const body = useMemo(() => horseBodyTex(), [])
  const leg = useMemo(() => horseLegTex(), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 6 * gait
    legs.current.forEach((l, i) => {
      if (!l) return
      const phase = (i % 2 === 0 ? 0 : Math.PI) + (i > 1 ? 0.3 : 0)
      l.rotation.z = Math.sin(t + phase) * 0.45 * facing
    })
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(t * 0.5) * 0.03
      const head = group.current.children[0]
      if (head) head.rotation.z = Math.sin(t * 0.4) * 0.04
    }
  })

  return (
    <group ref={group} position={position} scale={[scale * facing, scale, scale]}>
      <SpritePlane map={body} width={1.6} height={1} position={[0, 0.35, 0]} />
      {[
        [-0.35, -0.15, 0.05],
        [-0.1, -0.15, 0.02],
        [0.25, -0.15, 0.02],
        [0.45, -0.15, 0.05],
      ].map((p, i) => (
        <mesh
          key={i}
          ref={(el) => {
            legs.current[i] = el
          }}
          position={p}
        >
          <planeGeometry args={[0.18, 0.5]} />
          <meshBasicMaterial map={leg} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

/** Pumpkin carriage with rotating wheels + lantern sway; moves with local progress. */
export function CarriageRig({
  localProgress = 0,
  basePosition = [-3, -1.6, 2],
  onSelect,
  detail,
}) {
  const group = useRef()
  const wheelL = useRef()
  const wheelR = useRef()
  const lantern = useRef()
  const body = useMemo(() => carriageTex(), [])
  const wheel = useMemo(() => wheelTex(), [])
  const traveled = useRef(0)

  useFrame((_, dt) => {
    if (!group.current) return
    const x = basePosition[0] + localProgress * 6
    group.current.position.set(x, basePosition[1], basePosition[2])
    traveled.current += Math.abs(localProgress) * dt * 8
    const rot = -traveled.current * 3 - localProgress * 12
    if (wheelL.current) wheelL.current.rotation.z = rot
    if (wheelR.current) wheelR.current.rotation.z = rot
    if (lantern.current) lantern.current.rotation.z = Math.sin(performance.now() * 0.004) * 0.15
  })

  return (
    <group
      ref={group}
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
      <Horse position={[-1.5, 0, 0.1]} facing={1} gait={0.8 + localProgress} scale={0.95} />
      <Horse position={[-2.2, 0, -0.15]} facing={1} gait={0.8 + localProgress} scale={0.9} />
      <SpritePlane map={body} width={1.8} height={1.35} position={[0, 0.45, 0]} />
      <mesh ref={wheelL} position={[-0.45, -0.15, 0.15]}>
        <planeGeometry args={[0.55, 0.55]} />
        <meshBasicMaterial map={wheel} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
      </mesh>
      <mesh ref={wheelR} position={[0.5, -0.15, 0.15]}>
        <planeGeometry args={[0.55, 0.55]} />
        <meshBasicMaterial map={wheel} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
      </mesh>
      <mesh ref={lantern} position={[0.15, 1.05, 0.2]}>
        <planeGeometry args={[0.16, 0.22]} />
        <meshBasicMaterial color="#FFE9B0" transparent opacity={0.95} depthWrite={false} toneMapped={false} />
        <pointLight intensity={0.45} distance={2.8} color="#FFE9B0" />
      </mesh>
    </group>
  )
}

/** Acts alias — midnight Cinderella coach (2.5D sprites, not low-poly sphere carriage). */
export function PumpkinCarriage({
  position = [-1.2, -1.55, 1.6],
  localProgress = 0,
  onSelect,
  detail,
}) {
  return (
    <CarriageRig
      basePosition={position}
      localProgress={localProgress}
      onSelect={onSelect}
      detail={detail}
    />
  )
}

export function MagicalLetter({
  from = [-2, 1, 1],
  to = [0, -1.5, 2],
  delay = 0,
  onSelect,
  detail,
}) {
  const ref = useRef()
  const map = useMemo(() => letterTex(), [])
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = ((clock.elapsedTime * 0.25 + delay) % 1)
    const s = t * t * (3 - 2 * t)
    ref.current.position.set(
      from[0] + (to[0] - from[0]) * s,
      from[1] + (to[1] - from[1]) * s + Math.sin(s * Math.PI) * 1.2,
      from[2] + (to[2] - from[2]) * s
    )
    ref.current.rotation.z = Math.sin(clock.elapsedTime + delay) * 0.3
  })
  return (
    <mesh
      ref={ref}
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
      <planeGeometry args={[0.7, 0.45]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

export function LivingMailbox({
  position = [0, -1.8, 2.2],
  open = false,
  onSelect,
  detail,
}) {
  const door = useRef()
  const map = useMemo(() => mailboxTex(), [])
  useFrame(({ clock }) => {
    if (!door.current) return
    const target = open ? -1.1 : 0
    door.current.rotation.y += (target - door.current.rotation.y) * 0.08
    door.current.position.y = Math.sin(clock.elapsedTime * 2) * 0.02
  })
  return (
    <group position={position}>
      <mesh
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
        <planeGeometry args={[1.1, 1.55]} />
        <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} side={DoubleSide} />
      </mesh>
      <mesh ref={door} position={[0.15, 0.1, 0.05]}>
        <planeGeometry args={[0.45, 0.55]} />
        <meshBasicMaterial color="#E8D4A8" transparent opacity={0.85} depthWrite={false} />
      </mesh>
    </group>
  )
}

export { leafTex, flowerTex, SpritePlane }
