import React, { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ShotLayer } from './stage'
import {
  Bird,
  Butterfly,
  CarriageRig,
  ClockHands,
  Crane,
  Deer,
  DriftCloud,
  Fairy,
  Fireflies,
  Fireworks,
  Fox,
  GlowPoints,
  LetterFlight,
  Owl,
  Pickable,
  Rabbit,
  Smoke,
  Squirrel,
} from './actors'
import { filmClock } from './filmClock'
import {
  CARRIAGE_U,
  framePoint,
  frameSize,
  PODS,
  POD_T,
  REST_DIST,
  SHARED,
  SHOTS,
  shotLocal,
} from './shots'
import { profile } from '../../content/portfolio'

export function aboutDetail() {
  return {
    kind: 'about',
    eyebrow: 'Rừng Bạch Tuyết · About',
    title: profile.name,
    subtitle: `${profile.role} · ${profile.school}`,
    body: [profile.quote, profile.heroQuote, ...profile.bio],
    tags: [...profile.gpa.map((g) => `${g.label}: ${g.value}`), ...profile.softSkills],
  }
}

const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)))

/** Shared shot shell: anchors at shot.anchorZ, hides when far from its band, exposes local t. */
function useShot(shot) {
  const group = useRef()
  const t = useRef(0)
  useFrame(() => {
    const s = filmClock.smooth
    const [a, b] = shot.band
    const near = s > a - 0.03 && s < b + 0.03
    if (group.current) group.current.visible = near
    t.current = shotLocal(shot, s)
  })
  return { group, t }
}

/** Point on a named layer of a shot, in shot-local space, nudged toward the lens. */
function onLayer(shot, key, u, v, lift = 0.05) {
  const l = shot.layers.find((x) => x.key === key)
  const p = framePoint(u, v, l.depth, l.overscan, l.k ?? 1)
  return [p[0], p[1], p[2] + lift]
}

function layerPx(shot, key, px) {
  const l = shot.layers.find((x) => x.key === key)
  return frameSize(px, l.depth) * l.overscan
}

function Layers({ shot, lightsRef }) {
  const portrait = useThree((s) => s.size.width < s.size.height)
  return shot.layers.filter((l) => !(portrait && l.portrait === false)).map((l) => (
    <ShotLayer
      key={l.key}
      url={l.url}
      art={l.art}
      depth={l.depth}
      overscan={l.overscan}
      k={l.k}
      opacity={l.opacity ?? 1}
      additive={l.additive}
      matRef={l.additive ? lightsRef : undefined}
    />
  ))
}

export function CastleShot() {
  const shot = SHOTS.opening
  const { group, t } = useShot(shot)
  const lights = useRef()
  const fireworksOn = useRef(false)

  const fw = useMemo(() => {
    const at = (u, v0, v1, delay) => {
      const a = framePoint(u, v0, 36, 1.25)
      const b = framePoint(u, v1, 36, 1.25)
      return [a[0], a[1], b[1], a[2], delay]
    }
    return [at(560, 760, 250, 0), at(1360, 760, 200, 1.7), at(960, 760, 150, 3.1)]
  }, [])

  const fairyA = useMemo(() => {
    const c = framePoint(960, 470, 21, 1.25)
    return (time) => {
      const a = time * 0.35
      return [c[0] + Math.cos(a) * 4.2, c[1] + Math.sin(a * 2) * 0.9, c[2] + Math.sin(a) * 1.2, 1 - Math.sin(a) * 0.12]
    }
  }, [])
  const fairyB = useMemo(() => {
    const c = framePoint(1100, 380, 24, 1.25)
    return (time) => {
      const a = -time * 0.27 + 2
      return [c[0] + Math.cos(a) * 3.2, c[1] + Math.sin(a * 1.5) * 0.7, c[2], 0.8]
    }
  }, [])

  useFrame(() => {
    const k = t.current
    if (lights.current) lights.current.opacity = 0.25 + 0.45 * ramp(k, 0.2, 0.6)
    fireworksOn.current = k > 0.45 || k < 0.02
  })

  const cloudA = framePoint(500, 230, 40, 1.3)
  const cloudB = framePoint(1500, 330, 40, 1.3)

  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} lightsRef={lights} />
      <DriftCloud url={SHARED.cloudA} width={9} position={[cloudA[0], cloudA[1], cloudA[2] + 0.5]} speed={0.06} span={18} opacity={0.7} />
      <DriftCloud url={SHARED.cloudB} width={7} position={[cloudB[0], cloudB[1], cloudB[2] + 0.6]} speed={0.04} span={18} opacity={0.55} />
      <Fireworks origins={fw} activeRef={fireworksOn} sortZ={REST_DIST - 36} />
      <Fairy path={fairyB} size={0.55} trailZ={REST_DIST - 24} />
      <Fairy path={fairyA} size={0.7} trailZ={REST_DIST - 21} />
      <Fireflies box={[0, -1.6, REST_DIST - 12, 12, 2.4]} count={22} size={0.18} />
    </group>
  )
}

export function WoodlandShot({ onSelect }) {
  const shot = SHOTS.woodland
  const { group, t } = useShot(shot)
  const lights = useRef()
  const glow = useRef(0.4)

  useFrame(() => {
    const k = t.current
    glow.current = 0.35 + 0.65 * ramp(k, 0.1, 0.7)
    if (lights.current) lights.current.opacity = glow.current
  })

  const deer = onLayer(shot, 'cottage', 1560, 846)
  const rabbitA = onLayer(shot, 'cottage', 840, 905, 0.06)
  const rabbitB = onLayer(shot, 'cottage', 1420, 900, 0.06)
  const chimney = onLayer(shot, 'cottage', 1293, 430, 0.02)
  const birdC = framePoint(900, 320, 30, 1.25)
  const birdD = framePoint(1300, 260, 34, 1.25)

  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} lightsRef={lights} />
      <Bird center={birdC} radius={[3.4, 0.5]} speed={0.35} width={0.42} />
      <Bird center={birdD} radius={[2.6, 0.4]} speed={0.28} phase={2.4} width={0.34} />
      <Smoke origin={chimney} size={layerPx(shot, 'cottage', 70)} />
      <Deer
        position={deer}
        width={layerPx(shot, 'cottage', 190)}
        onSelect={() => onSelect?.(aboutDetail())}
      />
      <Rabbit position={rabbitA} width={layerPx(shot, 'cottage', 96)} phase={0.7} travel={0.12} />
      <Rabbit position={rabbitB} width={layerPx(shot, 'cottage', 84)} flip phase={2.3} travel={0.1} />
      <Fireflies box={[0.5, -0.6, REST_DIST - 9, 8, 3]} count={30} size={0.16} intensityRef={glow} />
    </group>
  )
}

/** Frame pixels on the glade layer — keep in sync with scripts/film-art/ch03.mjs GLADE. */
const GLADE = {
  fox: [830, 806],
  crane: [1070, 870],
  deer: [1300, 846],
  squirrel: [1490, 806],
  rabbit: [1640, 902],
  owl: [1518, 548],
}

/** 03 — each animal is one verified skill (skillCreatures order: fox, crane, deer, owl, rabbit, squirrel). */
export function SkillsShot({ selected, onPick }) {
  const shot = SHOTS.skills
  const { group } = useShot(shot)
  const pick = (i) => () => onPick?.('skills', i)
  const at = (key, layer = 'glade', lift = 0.05) => onLayer(shot, layer, GLADE[key][0], GLADE[key][1], lift)
  const px = (n, layer = 'glade') => layerPx(shot, layer, n)
  const deer = at('deer')
  const rabbit = at('rabbit', 'glade', 0.06)
  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} />
      <Owl position={at('owl', 'mid', 0.05)} width={px(92, 'mid')} active={selected === 3} onPick={pick(3)} />
      <Bird center={framePoint(800, 260, 32, 1.25)} radius={[3.2, 0.5]} speed={0.33} width={0.4} />
      <Bird center={framePoint(1200, 330, 36, 1.25)} radius={[2.4, 0.4]} speed={0.27} phase={1.9} width={0.32} />
      <Fox position={at('fox')} width={px(150)} active={selected === 0} onPick={pick(0)} />
      <Crane position={at('crane')} width={px(120)} active={selected === 1} onPick={pick(1)} />
      <Pickable position={deer} haloY={px(110)} haloSize={px(300)} active={selected === 2}>
        <Deer position={deer} width={px(180)} flip onSelect={pick(2)} />
      </Pickable>
      <Squirrel position={at('squirrel')} width={px(96)} active={selected === 5} onPick={pick(5)} />
      <Pickable position={rabbit} haloY={px(50)} haloSize={px(200)} active={selected === 4}>
        <Rabbit position={rabbit} width={px(92)} flip phase={1.1} onSelect={pick(4)} />
      </Pickable>
      <Butterfly center={onLayer(shot, 'glade', 820, 760, 0.3)} radius={[0.8, 0.25]} width={0.16} />
      <Butterfly center={onLayer(shot, 'glade', 1380, 740, 0.3)} radius={[0.6, 0.2]} width={0.14} phase={3} />
    </group>
  )
}

/** Glow on the milestone bud currently in frame + an escorting fairy. */
function PodBeacon({ points, tRef }) {
  const cur = useRef(points[0].slice())
  const fairyPath = useMemo(
    () => (time) => {
      const [x, y, z] = cur.current
      const a = time * 0.9
      return [x + Math.cos(a) * 0.9, y + Math.sin(a * 2) * 0.35 + 0.2, z + 0.1 + Math.sin(a) * 0.2, 0.9]
    },
    []
  )
  return (
    <>
      <GlowPointsBridge
        sortZ={points[0][2] - 0.02}
        update={(pos, col, time) => {
          const t = tRef.current
          let best = 0
          POD_T.forEach((pt, i) => {
            if (Math.abs(pt - t) < Math.abs(POD_T[best] - t)) best = i
          })
          const target = points[best]
          for (let j = 0; j < 3; j++) cur.current[j] += (target[j] - cur.current[j]) * 0.06
          pos[0] = cur.current[0]
          pos[1] = cur.current[1]
          pos[2] = cur.current[2] - 0.02
          const k = 0.75 + 0.2 * Math.sin(time * 3)
          col[0] = k
          col[1] = 0.85 * k
          col[2] = 0.5 * k
        }}
      />
      <Fairy path={fairyPath} size={0.5} trailZ={points[0][2] + 0.1} />
    </>
  )
}

function GlowPointsBridge(props) {
  return <GlowPoints count={1} size={2.6} {...props} />
}

/** 04 — beanstalk climb: oldest experience at the roots, newest in the clouds. */
export function BeanstalkShot({ onPick }) {
  const shot = SHOTS.experience
  const { group, t } = useShot(shot)
  const lights = useRef()
  const pods = useMemo(() => PODS.map(([u, v]) => onLayer(shot, 'stalk', u, v, 0.06)), [shot])
  const r = layerPx(shot, 'stalk', 60)
  useFrame(({ clock }) => {
    if (lights.current) lights.current.opacity = 0.75 + Math.sin(clock.elapsedTime * 1.3) * 0.1
  })
  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} lightsRef={lights} />
      {pods.map((p, i) => (
        <mesh
          key={i}
          position={p}
          onClick={(e) => {
            e.stopPropagation()
            onPick?.('experience', i)
          }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = 'auto')}
        >
          <circleGeometry args={[r, 20]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
      <PodBeacon points={pods} tRef={t} />
      <Bird center={onLayer(shot, 'stalk', 600, 1500, 0.3)} radius={[2.2, 0.4]} speed={0.3} width={0.32} />
      <Bird center={onLayer(shot, 'stalk', 1300, 700, 0.3)} radius={[2, 0.3]} speed={0.25} phase={2} width={0.28} />
    </group>
  )
}

const roadY = (u) => 872 + Math.sin(u / 380) * 22 - u * 0.012

/** 05 — the pumpkin coach carries the projects past the palace as midnight nears. */
export function CarriageShot() {
  const shot = SHOTS.portfolio
  const { group, t } = useShot(shot)
  const road = shot.layers.find((l) => l.key === 'road')
  const far = shot.layers.find((l) => l.key === 'far')
  const place = useMemo(
    () => (k) => {
      const u = CARRIAGE_U(k)
      const p = framePoint(u, roadY(u) + 10, road.depth, road.overscan)
      return [p[0], p[1], p[2] + 0.08]
    },
    [road]
  )
  const clock = framePoint(1420, 286, far.depth, far.overscan)
  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} />
      <ClockHands position={[clock[0], clock[1], clock[2] + 0.02]} scale={frameSize(1, far.depth) * far.overscan} tRef={t} />
      <CarriageRig tRef={t} place={place} width={layerPx(shot, 'road', 300)} />
      <Fireflies box={[0, -0.4, REST_DIST - 10, 10, 2.6]} count={26} size={0.15} />
    </group>
  )
}

/** 06 — dawn: a letter flies into the mailbox, the flag goes up. */
export function MailboxShot() {
  const shot = SHOTS.contact
  const { group, t } = useShot(shot)
  const from = onLayer(shot, 'garden', 200, 220, 0.3)
  const to = onLayer(shot, 'garden', 1060, 632, 0.08)
  const hinge = onLayer(shot, 'garden', 1150, 612, 0.04)
  return (
    <group ref={group} position={[0, 0, shot.anchorZ]}>
      <Layers shot={shot} />
      <Bird center={framePoint(700, 300, 30, 1.25)} radius={[3, 0.5]} speed={0.3} width={0.4} />
      <Bird center={framePoint(1300, 220, 36, 1.25)} radius={[2.4, 0.4]} speed={0.24} phase={2.2} width={0.3} />
      <Butterfly center={onLayer(shot, 'garden', 760, 720, 0.4)} radius={[0.9, 0.3]} width={0.18} />
      <Butterfly center={onLayer(shot, 'garden', 1400, 760, 0.4)} radius={[0.7, 0.25]} width={0.15} phase={2.5} />
      <LetterFlight
        from={from}
        to={to}
        width={layerPx(shot, 'garden', 110)}
        tRef={t}
        hinge={hinge}
        flagWidth={layerPx(shot, 'garden', 90)}
      />
    </group>
  )
}
