import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, BufferAttribute, BufferGeometry } from 'three'
import { Cutout, useDotTexture, useFilmTexture } from './stage'
import { SHARED } from './shots'

const pointer = {
  onPointerOver: () => {
    document.body.style.cursor = 'pointer'
  },
  onPointerOut: () => {
    document.body.style.cursor = 'auto'
  },
}

/** Additive glow particles; `update(positions, colors, time)` fills the buffers each frame. */
export function GlowPoints({ count, size, update, sortZ = 0 }) {
  const dot = useDotTexture()
  const geom = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(count * 3), 3))
    return g
  }, [count])
  useFrame(({ clock }) => {
    const pos = geom.attributes.position.array
    update(pos, geom.attributes.color.array, clock.elapsedTime)
    // Points sort by object origin; sit the object at its real depth so layers occlude correctly.
    if (sortZ) for (let i = 2; i < pos.length; i += 3) pos[i] -= sortZ
    geom.attributes.position.needsUpdate = true
    geom.attributes.color.needsUpdate = true
  })
  return (
    <points geometry={geom} frustumCulled={false} position={[0, 0, sortZ]}>
      <pointsMaterial
        map={dot}
        size={size}
        vertexColors
        transparent
        depthWrite={false}
        depthTest={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
        sizeAttenuation
      />
    </points>
  )
}

const FW_COLORS = [
  [1, 0.86, 0.55],
  [1, 0.62, 0.78],
  [0.66, 0.8, 1],
  [0.95, 0.92, 0.78],
]

/** Rocket → burst → falling sparks; `origins` are [x, yLaunch, yApex, z] in shot space. */
export function Fireworks({ origins, activeRef, sortZ }) {
  const per = 36
  const count = origins.length * (per + 1)
  const dirs = useMemo(
    () =>
      Array.from({ length: per }, (_, i) => {
        const j = Math.sin(i * 12.9898) * 43758.5453
        const r = j - Math.floor(j)
        const a = (i / per) * Math.PI * 2 + r * 0.4
        const k = 0.45 + r * 0.6
        return [Math.cos(a) * k, Math.sin(a) * k]
      }),
    []
  )
  return (
    <GlowPoints
      count={count}
      size={0.9}
      sortZ={sortZ}
      update={(pos, col, time) => {
        const on = activeRef.current
        origins.forEach(([x, y0, y1, z, delay], b) => {
          const cycle = 4.6
          const age = (time + delay) % cycle
          const base = b * (per + 1)
          const c = FW_COLORS[b % FW_COLORS.length]
          const launch = 1.0
          // rocket
          const ri = base * 3
          if (on && age < launch) {
            const u = age / launch
            pos[ri] = x
            pos[ri + 1] = y0 + (y1 - y0) * (1 - (1 - u) * (1 - u))
            pos[ri + 2] = z
            col[ri] = 1
            col[ri + 1] = 0.9
            col[ri + 2] = 0.7
          } else {
            col[ri] = col[ri + 1] = col[ri + 2] = 0
          }
          const boom = age - launch
          for (let i = 0; i < per; i++) {
            const pi = (base + 1 + i) * 3
            if (!on || boom < 0) {
              col[pi] = col[pi + 1] = col[pi + 2] = 0
              continue
            }
            const r = Math.min(1, boom * 1.6) * 1.9
            pos[pi] = x + dirs[i][0] * r
            pos[pi + 1] = y1 + dirs[i][1] * r - boom * boom * 0.35
            pos[pi + 2] = z
            const fade = Math.max(0, 1 - boom / 2.4) * (0.7 + 0.3 * Math.sin(time * 30 + i))
            col[pi] = c[0] * fade
            col[pi + 1] = c[1] * fade
            col[pi + 2] = c[2] * fade
          }
        })
      }}
    />
  )
}

/** Fairy cutout with foreshortened wing flaps and a glowing trail. `path(time)` → [x,y,z,scale]. */
export function Fairy({ path, size = 1, onSelect, trailZ = 0 }) {
  const body = useFilmTexture(SHARED.fairyBody)
  const wing = useFilmTexture(SHARED.fairyWing)
  const g = useRef()
  const wl = useRef()
  const wr = useRef()
  const trail = useRef([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const [x, y, z, s = 1] = path(t)
    if (g.current) {
      g.current.position.set(x, y, z)
      g.current.scale.setScalar(size * s)
      g.current.rotation.z = Math.sin(t * 1.3) * 0.08
    }
    const flap = 0.3 + 0.7 * Math.abs(Math.sin(t * 13))
    if (wl.current) wl.current.scale.x = -flap
    if (wr.current) wr.current.scale.x = flap
    trail.current.unshift([x, y - 0.05 * size * s, z])
    if (trail.current.length > 28) trail.current.pop()
  })
  return (
    <group>
      <group ref={g} onClick={(e) => (e.stopPropagation(), onSelect?.())} {...pointer}>
        <group ref={wl} position={[-0.02, 0.06, 0]}>
          <Cutout map={wing} width={0.62} aspect={1} pivot={[0.03, 0.55]} />
        </group>
        <group ref={wr} position={[0.02, 0.06, 0]}>
          <Cutout map={wing} width={0.62} aspect={1} pivot={[0.03, 0.55]} />
        </group>
        <Cutout map={body} width={0.9} aspect={1} />
      </group>
      <GlowPoints
        count={28}
        size={0.4 * size}
        sortZ={trailZ}
        update={(pos, col, time) => {
          for (let i = 0; i < 28; i++) {
            const p = trail.current[i]
            const k = p ? (1 - i / 28) * (0.6 + 0.4 * Math.sin(time * 20 + i)) : 0
            if (p) {
              pos[i * 3] = p[0] + Math.sin(i * 1.7) * 0.02 * i * size
              pos[i * 3 + 1] = p[1] - i * 0.004 * size
              pos[i * 3 + 2] = p[2]
            }
            col[i * 3] = k
            col[i * 3 + 1] = 0.88 * k
            col[i * 3 + 2] = 0.62 * k
          }
        }}
      />
    </group>
  )
}

/** Slow parallax cloud drifting across a sky band, wrapping at ±span. */
export function DriftCloud({ url, width, position, speed = 0.05, span = 30, opacity = 0.8 }) {
  const map = useFilmTexture(url)
  const g = useRef()
  useFrame(({ clock }) => {
    if (!g.current) return
    const x = ((position[0] + clock.elapsedTime * speed + span) % (span * 2)) - span
    g.current.position.set(x, position[1], position[2])
  })
  const matRef = useRef()
  useFrame(() => {
    if (matRef.current) matRef.current.opacity = opacity
  })
  return (
    <group ref={g}>
      <Cutout map={map} width={width} aspect={1000 / 360} matRef={matRef} />
    </group>
  )
}

/** Fawn: body breathes, head grazes on a cycle, looks up when clicked. */
export function Deer({ position, width = 2, flip = false, onSelect }) {
  const body = useFilmTexture(SHARED.deerBody)
  const head = useFilmTexture(SHARED.deerHead)
  const bodyG = useRef()
  const headG = useRef()
  const alertUntil = useRef(0)
  const now = useRef(0)
  const H = (width * 360) / 400
  const socket = [((126 - 210) / 400) * width, ((340 - 150) / 360) * H, 0.001]
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    now.current = t
    if (bodyG.current) bodyG.current.scale.y = 1 + Math.sin(t * 1.8) * 0.012
    const cycle = (t % 9) / 9
    let target = cycle > 0.25 && cycle < 0.75 ? 0.55 : -0.04
    if (t < alertUntil.current) target = -0.12
    if (headG.current) {
      const cur = headG.current.rotation.z
      headG.current.rotation.z = cur + (target + Math.sin(t * 5) * (target > 0.3 ? 0.03 : 0) - cur) * 0.05
    }
  })
  return (
    <group
      position={position}
      scale={[flip ? -1 : 1, 1, 1]}
      onClick={(e) => {
        e.stopPropagation()
        alertUntil.current = now.current + 2.6
        onSelect?.()
      }}
      {...pointer}
    >
      <group ref={bodyG}>
        <Cutout map={body} width={width} aspect={400 / 360} pivot={[210 / 400, 340 / 360]} />
      </group>
      <group ref={headG} position={socket}>
        <Cutout map={head} width={(width * 220) / 400} aspect={220 / 260} pivot={[170 / 220, 240 / 260]} />
      </group>
    </group>
  )
}

/** Rabbit that sits, twitches and hops on its own rhythm; hops immediately when poked. */
export function Rabbit({ position, width = 0.8, flip = false, phase = 0, travel = 0, onSelect }) {
  const map = useFilmTexture(SHARED.rabbit)
  const g = useRef()
  const kick = useRef(-10)
  const now = useRef(0)
  useFrame(({ clock }) => {
    now.current = clock.elapsedTime
    const t = clock.elapsedTime + phase
    if (!g.current) return
    const local = t % 4.2
    let hop = local < 0.55 ? local / 0.55 : -1
    const poke = clock.elapsedTime - kick.current
    if (poke >= 0 && poke < 0.55) hop = poke / 0.55
    const lift = hop >= 0 ? Math.sin(hop * Math.PI) : 0
    const squash = hop >= 0 ? 1 + Math.sin(hop * Math.PI) * 0.08 : 1 + Math.sin(t * 6) * 0.01
    const step = Math.floor(t / 4.2) % 4
    const dx = travel * (step < 2 ? step : 4 - step) + (hop >= 0 ? travel * hop * (step < 2 ? 1 : -1) : 0)
    g.current.position.set(position[0] + dx, position[1] + lift * width * 0.45, position[2])
    g.current.scale.set((flip ? -1 : 1) * (2 - squash), squash, 1)
  })
  return (
    <group
      ref={g}
      onClick={(e) => {
        e.stopPropagation()
        kick.current = now.current
        onSelect?.()
      }}
      {...pointer}
    >
      <Cutout map={map} width={width} aspect={240 / 220} pivot={[0.5, 206 / 220]} />
    </group>
  )
}

/** Bluebird flying an ellipse; faces its travel direction. */
export function Bird({ center, radius = [3, 0.8], speed = 0.4, phase = 0, width = 0.5 }) {
  const body = useFilmTexture(SHARED.birdBody)
  const wing = useFilmTexture(SHARED.birdWing)
  const g = useRef()
  const w = useRef()
  const H = (width * 120) / 160
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    if (!g.current) return
    const x = center[0] + Math.cos(t) * radius[0]
    const y = center[1] + Math.sin(t * 2) * radius[1]
    g.current.position.set(x, y, center[2])
    const vx = -Math.sin(t)
    g.current.scale.x = vx >= 0 ? 1 : -1
    if (w.current) {
      const f = Math.sin(clock.elapsedTime * 16 + phase)
      w.current.rotation.z = f * 0.7
      w.current.scale.y = 0.6 + Math.abs(f) * 0.4
    }
  })
  return (
    <group ref={g}>
      <Cutout map={body} width={width} aspect={160 / 120} />
      <group ref={w} position={[((78 - 80) / 160) * width, ((60 - 56) / 120) * H, 0.001]}>
        <Cutout map={wing} width={(width * 120) / 160} aspect={120 / 80} pivot={[10 / 120, 64 / 80]} />
      </group>
    </group>
  )
}

/** Chimney smoke: puffs rise, drift with the breeze, swell and fade. */
export function Smoke({ origin, size = 0.5, count = 5 }) {
  const map = useFilmTexture(SHARED.smoke)
  const puffs = useRef([])
  const mats = useRef([])
  useFrame(({ clock }) => {
    for (let i = 0; i < count; i++) {
      const p = puffs.current[i]
      const m = mats.current[i]
      if (!p || !m) continue
      const age = (clock.elapsedTime * 0.22 + i / count) % 1
      p.position.set(origin[0] + age * size * 1.6 + Math.sin(age * 6 + i) * size * 0.12, origin[1] + age * size * 2.4, origin[2])
      p.scale.setScalar(0.4 + age * 1.5)
      m.opacity = Math.min(1, age * 8) * (1 - age) * 0.7
    }
  })
  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <group key={i} ref={(el) => (puffs.current[i] = el)}>
          <Cutout map={map} width={size} aspect={1} matRef={(el) => (mats.current[i] = el)} />
        </group>
      ))}
    </group>
  )
}

const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)))

/** Soft pulsing glow behind a picked character. */
export function Halo({ position, size = 1.4, active }) {
  const on = useRef(0)
  return (
    <GlowPoints
      count={1}
      size={size}
      sortZ={position[2] - 0.02}
      update={(pos, col, time) => {
        on.current += ((active ? 1 : 0) - on.current) * 0.08
        pos[0] = position[0]
        pos[1] = position[1]
        pos[2] = position[2] - 0.02
        const k = on.current * (0.55 + 0.15 * Math.sin(time * 3))
        col[0] = k
        col[1] = 0.86 * k
        col[2] = 0.55 * k
      }}
    />
  )
}

function pickProps(onPick) {
  return {
    onClick: (e) => {
      e.stopPropagation()
      onPick?.()
    },
    ...pointer,
  }
}

/** Sitting fox; tail sways, breathes. Faces right. */
export function Fox({ position, width = 1, active, onPick }) {
  const body = useFilmTexture(SHARED.foxBody)
  const tail = useFilmTexture(SHARED.foxTail)
  const g = useRef()
  const tg = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (tg.current) tg.current.rotation.z = Math.sin(t * 2.2) * 0.14 + 0.04
    if (g.current) {
      const s = active ? 1.06 : 1
      g.current.scale.set(s, s * (1 + Math.sin(t * 1.9) * 0.012), 1)
    }
  })
  return (
    <group position={position} {...pickProps(onPick)}>
      <Halo position={[0, width * 0.4, 0]} size={width * 1.6} active={active} />
      <group ref={g}>
        <group ref={tg} position={[((88 - 130) / 260) * width, ((250 - 232) / 260) * width, -0.002]}>
          <Cutout map={tail} width={(width * 220) / 260} aspect={220 / 140} pivot={[200 / 220, 108 / 140]} />
        </group>
        <Cutout map={body} width={width} aspect={1} pivot={[0.5, 250 / 260]} />
      </group>
    </group>
  )
}

/** Crane standing in the pond; sways and dips to drink. Faces left. */
export function Crane({ position, width = 1, active, onPick }) {
  const map = useFilmTexture(SHARED.crane)
  const g = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!g.current) return
    const cycle = (t % 7) / 7
    const dip = cycle > 0.6 && cycle < 0.85 ? Math.sin(((cycle - 0.6) / 0.25) * Math.PI) * 0.22 : 0
    g.current.rotation.z = dip + Math.sin(t * 0.9) * 0.02
    const s = active ? 1.06 : 1
    g.current.scale.set(s, s, 1)
  })
  return (
    <group position={position} {...pickProps(onPick)}>
      <Halo position={[0, width * 0.8, 0]} size={width * 2} active={active} />
      <group ref={g}>
        <Cutout map={map} width={width} aspect={200 / 320} pivot={[110 / 200, 312 / 320]} />
      </group>
    </group>
  )
}

/** Owl in the oak hollow; tilts its head, bobs. */
export function Owl({ position, width = 1, active, onPick }) {
  const map = useFilmTexture(SHARED.owl)
  const g = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!g.current) return
    const tilt = Math.sin(t * 0.7) > 0.6 ? 0.18 : Math.sin(t * 0.7) < -0.7 ? -0.14 : 0
    g.current.rotation.z += (tilt - g.current.rotation.z) * 0.08
    const s = active ? 1.08 : 1
    g.current.scale.set(s, s * (1 + Math.sin(t * 2.4) * 0.015), 1)
  })
  return (
    <group position={position} {...pickProps(onPick)}>
      <Halo position={[0, width * 0.5, 0]} size={width * 1.8} active={active} />
      <group ref={g}>
        <Cutout map={map} width={width} aspect={180 / 200} pivot={[0.5, 198 / 200]} />
      </group>
    </group>
  )
}

/** Squirrel on its stump nibbling an acorn; tail flicks. Faces left. */
export function Squirrel({ position, width = 1, active, onPick }) {
  const body = useFilmTexture(SHARED.squirrelBody)
  const tail = useFilmTexture(SHARED.squirrelTail)
  const g = useRef()
  const tg = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (tg.current) tg.current.rotation.z = Math.sin(t * 3.1) * 0.1 + (Math.sin(t * 0.8) > 0.8 ? 0.15 : 0)
    if (g.current) {
      const nib = Math.abs(Math.sin(t * 7)) * (Math.sin(t * 0.5) > 0 ? 0.02 : 0)
      const s = active ? 1.08 : 1
      g.current.scale.set(s, s * (1 - nib), 1)
    }
  })
  return (
    <group position={position} {...pickProps(onPick)}>
      <Halo position={[0, width * 0.45, 0]} size={width * 1.8} active={active} />
      <group ref={g}>
        <group ref={tg} position={[((134 - 100) / 200) * width, ((196 - 182) / 200) * width, -0.002]}>
          <Cutout map={tail} width={(width * 160) / 200} aspect={160 / 220} pivot={[30 / 160, 196 / 220]} />
        </group>
        <Cutout map={body} width={width} aspect={1} pivot={[0.5, 196 / 200]} />
      </group>
    </group>
  )
}

/** Pickable wrapper with a halo for reused cutout actors (deer, rabbit). */
export function Pickable({ position, haloY = 0.5, haloSize = 1.5, active, children }) {
  return (
    <group>
      <Halo position={[position[0], position[1] + haloY, position[2]]} size={haloSize} active={active} />
      {children}
    </group>
  )
}

/**
 * Pumpkin coach + white horse travelling along a road. `placeRef.current(t)` → [x,y,z] of
 * the coach's wheel baseline. Horse gallops only while the coach is moving.
 */
export function CarriageRig({ tRef, place, width = 2.4 }) {
  const coach = useFilmTexture(SHARED.carriage)
  const wheel = useFilmTexture(SHARED.wheel)
  const horse = useFilmTexture(SHARED.horseBody)
  const leg = useFilmTexture(SHARED.horseLeg)
  const g = useRef()
  const w1 = useRef()
  const w2 = useRef()
  const body = useRef()
  const legs = useRef([])
  const last = useRef(null)
  const speed = useRef(0)
  const gait = useRef(0)
  const trail = useRef([])
  const px = width / 420
  const Wh = width * 0.72
  const hx = Wh / 300
  const wheelR = 56 * px

  useFrame(({ clock }, dt) => {
    const [x, y, z] = place(tRef.current)
    if (last.current) {
      const dx = x - last.current[0]
      const v = Math.abs(dx) / Math.max(1e-3, dt)
      speed.current += (Math.min(1, v * 0.9) - speed.current) * 0.12
      const roll = dx / wheelR
      if (w1.current) w1.current.rotation.z -= roll
      if (w2.current) w2.current.rotation.z -= roll
    }
    last.current = [x, y, z]
    gait.current += dt * (4 + speed.current * 10)
    const t = clock.elapsedTime
    const bob = Math.abs(Math.sin(gait.current)) * 0.03 * (0.3 + speed.current)
    if (g.current) g.current.position.set(x, y + Math.sin(t * 6) * 0.004, z)
    if (body.current) body.current.position.y = bob
    legs.current.forEach((l, i) => {
      if (l) l.rotation.z = Math.sin(gait.current + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) * 0.55 * speed.current
    })
    trail.current.unshift([x - width * 0.45, y + width * 0.25 + Math.sin(t * 3) * 0.03, z - 0.01])
    if (trail.current.length > 40) trail.current.pop()
  })

  const legSockets = [100, 206, 122, 226]
  return (
    <>
      <group ref={g}>
        <group position={[width * 0.62, 0, 0.01]}>
          {legSockets.map((sx, i) => (
            <group
              key={sx}
              ref={(el) => (legs.current[i] = el)}
              position={[(sx - 150) * hx, (254 - 150) * hx, i < 2 ? -0.003 : 0.003]}
            >
              <Cutout map={leg} width={30 * hx} aspect={30 / 110} pivot={[0.5, 6 / 110]} />
            </group>
          ))}
          <group ref={body}>
            <Cutout map={horse} width={Wh} aspect={300 / 240} pivot={[0.5, 254 / 240]} />
          </group>
        </group>
        <Cutout map={coach} width={width} aspect={420 / 320} pivot={[0.5, 318 / 320]} />
        <group ref={w1} position={[(112 - 210) * px, (318 - 262) * px, 0.002]}>
          <Cutout map={wheel} width={120 * px} aspect={1} />
        </group>
        <group ref={w2} position={[(322 - 210) * px, (318 - 262) * px, 0.002]}>
          <Cutout map={wheel} width={120 * px} aspect={1} />
        </group>
      </group>
      <GlowPoints
        count={40}
        size={0.22}
        sortZ={place(0)[2]}
        update={(pos, col, time) => {
          for (let i = 0; i < 40; i++) {
            const p = trail.current[i]
            if (!p) {
              col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0
              continue
            }
            pos[i * 3] = p[0] - i * 0.03 + Math.sin(i * 2.1 + time * 2) * 0.05
            pos[i * 3 + 1] = p[1] + i * 0.012 + Math.cos(i * 1.7 + time * 2) * 0.05
            pos[i * 3 + 2] = p[2]
            const k = (1 - i / 40) * (0.5 + 0.5 * Math.sin(time * 18 + i))
            col[i * 3] = k
            col[i * 3 + 1] = 0.85 * k
            col[i * 3 + 2] = 0.95 * k
          }
        }}
      />
    </>
  )
}

/** Clock hands creeping to midnight as the chapter plays. `scale` = world units per frame px. */
export function ClockHands({ position, scale, tRef }) {
  const long = useFilmTexture(SHARED.handLong)
  const short = useFilmTexture(SHARED.handShort)
  const m = useRef()
  const h = useRef()
  useFrame(() => {
    const t = tRef.current
    const minute = 50 + t * 10
    if (m.current) m.current.rotation.z = -(minute / 60) * Math.PI * 2
    if (h.current) h.current.rotation.z = -((11 + minute / 60) / 12) * Math.PI * 2
  })
  return (
    <group position={position}>
      <group ref={h}>
        <Cutout map={short} width={20 * scale} aspect={20 / 80} pivot={[0.5, 70 / 80]} />
      </group>
      <group ref={m} position={[0, 0, 0.001]}>
        <Cutout map={long} width={20 * scale} aspect={20 / 80} pivot={[0.5, 70 / 80]} />
      </group>
    </group>
  )
}

/** A sealed letter that flutters in and slips into the mailbox slot; then the flag goes up. */
export function LetterFlight({ from, to, width = 0.5, tRef, hinge, flagWidth = 0.4 }) {
  const letter = useFilmTexture(SHARED.letter)
  const flag = useFilmTexture(SHARED.mailFlag)
  const l = useRef()
  const fl = useRef()
  useFrame(({ clock }) => {
    const t = tRef.current
    const time = clock.elapsedTime
    const p = ramp(t, 0.08, 0.55)
    const e = p * p * (3 - 2 * p)
    if (l.current) {
      const x = from[0] + (to[0] - from[0]) * e + Math.sin(e * Math.PI * 3) * 0.25 * (1 - e)
      const y = from[1] + (to[1] - from[1]) * e + Math.sin(e * Math.PI) * 0.6
      l.current.position.set(x, y, to[2])
      l.current.rotation.z = Math.sin(time * 2.4) * 0.18 * (1 - e)
      const s = p >= 1 ? 0 : 1 - ramp(p, 0.9, 1) * 0.8
      l.current.scale.setScalar(Math.max(0.001, s))
    }
    if (fl.current) {
      const up = ramp(t, 0.55, 0.66)
      fl.current.rotation.z = up * (Math.PI / 2) + Math.sin(time * 8) * 0.03 * up * (1 - up)
    }
  })
  return (
    <>
      <group ref={l}>
        <Cutout map={letter} width={width} aspect={160 / 110} />
      </group>
      <group ref={fl} position={hinge}>
        <Cutout map={flag} width={flagWidth} aspect={3} pivot={[8 / 120, 0.5]} />
      </group>
    </>
  )
}

/** Butterfly wandering around a point; wings flap by foreshortening. */
export function Butterfly({ center, radius = [1, 0.4], width = 0.24, phase = 0 }) {
  const wing = useFilmTexture(SHARED.butterflyWing)
  const g = useRef()
  const a = useRef()
  const b = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase
    if (g.current) {
      g.current.position.set(
        center[0] + Math.sin(t * 0.5) * radius[0] + Math.sin(t * 1.7) * 0.1,
        center[1] + Math.sin(t * 0.8) * radius[1] + Math.cos(t * 2.3) * 0.06,
        center[2]
      )
    }
    const flap = 0.2 + 0.8 * Math.abs(Math.sin(t * 11))
    if (a.current) a.current.scale.x = flap
    if (b.current) b.current.scale.x = -flap
  })
  return (
    <group ref={g}>
      <group ref={a}>
        <Cutout map={wing} width={width} aspect={1} pivot={[6 / 80, 0.5]} />
      </group>
      <group ref={b}>
        <Cutout map={wing} width={width} aspect={1} pivot={[6 / 80, 0.5]} />
      </group>
    </group>
  )
}

/** Fireflies drifting in a box [cx,cy,z, w,h]. `intensityRef` 0..1 fades them in. */
export function Fireflies({ box, count = 26, size = 0.14, intensityRef }) {
  const sortZ = box[2]
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => [(i * 0.618) % 1, (i * 0.377) % 1, i * 1.3]), [count])
  return (
    <GlowPoints
      count={count}
      size={size}
      sortZ={sortZ}
      update={(pos, col, time) => {
        const k0 = intensityRef ? intensityRef.current : 1
        const [cx, cy, z, w, h] = box
        seeds.forEach(([a, b, ph], i) => {
          pos[i * 3] = cx + (a - 0.5) * w + Math.sin(time * 0.4 + ph) * 0.25
          pos[i * 3 + 1] = cy + (b - 0.5) * h + Math.cos(time * 0.55 + ph) * 0.18
          pos[i * 3 + 2] = z
          const k = k0 * Math.max(0, Math.sin(time * 1.7 + ph)) ** 2
          col[i * 3] = k
          col[i * 3 + 1] = 0.85 * k
          col[i * 3 + 2] = 0.45 * k
        })
      }}
    />
  )
}
