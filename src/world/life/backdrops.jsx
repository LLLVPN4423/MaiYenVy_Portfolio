import React, { useMemo, useRef } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { TextureLoader, SRGBColorSpace, DoubleSide, ShaderMaterial, Color } from 'three'
import { getArt } from './canvasArt'

const BASE = `${import.meta.env.BASE_URL}fairytale/handcrafted/`

/** Textured 2.5D plane — owner may swap SVG/PNG at same path. */
export function LayerPlane({
  url,
  position = [0, 0, 0],
  scale = [1, 1, 1],
  size = [8, 8],
  opacity = 1,
  renderOrder = 0,
}) {
  const map = useLoader(TextureLoader, url)
  useMemo(() => {
    if (!map) return
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 2
    map.needsUpdate = true
    // SVG-as-texture can report 0×0 until attributes exist; force refresh after decode.
    const img = map.image
    if (img && (!img.width || !img.height) && typeof img.decode === 'function') {
      img.decode?.().then(() => {
        map.needsUpdate = true
      }).catch(() => {})
    }
  }, [map])
  return (
    <mesh position={position} scale={scale} renderOrder={renderOrder}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        map={map}
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
        side={DoubleSide}
      />
    </mesh>
  )
}

/** Pointer sway for layered acts — intensity capped for GPU/comfort. */
export function ParallaxGroup({ intensity = 0.12, children }) {
  const ref = useRef()
  const { pointer } = useThree()
  useFrame(() => {
    if (!ref.current) return
    const t = Math.min(0.22, Math.max(0.04, intensity))
    ref.current.position.x += (pointer.x * t * 1.2 - ref.current.position.x) * 0.06
    ref.current.position.y += (pointer.y * t * 0.7 - ref.current.position.y) * 0.06
  })
  return <group ref={ref}>{children}</group>
}

/** Soft vignette plane locked to camera — no EffectComposer. */
export function SoftVignette({ strength = 0.42 }) {
  const ref = useRef()
  const { camera } = useThree()
  const mat = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uStrength: { value: strength },
          uColor: { value: new Color('#050814') },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uStrength;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float d = length(p * vec2(1.1, 1.2));
            float a = smoothstep(0.35, 1.25, d) * uStrength;
            gl_FragColor = vec4(uColor, a);
          }
        `,
      }),
    [strength]
  )
  useFrame(() => {
    if (!ref.current) return
    ref.current.quaternion.copy(camera.quaternion)
    ref.current.position.copy(camera.position)
    ref.current.translateZ(-1.15)
  })
  return (
    <mesh ref={ref} frustumCulled={false} renderOrder={998}>
      <planeGeometry args={[2.8, 1.7]} />
      <primitive object={mat} attach="material" />
    </mesh>
  )
}

/** Soft gradient night / garden skies — no AI wallpaper plates. */
function skyTex(key, top, mid, bot) {
  return getArt(key, 8, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, top)
    g.addColorStop(0.45, mid)
    g.addColorStop(1, bot)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

function groundTex(key, c0, c1) {
  return getArt(key, 256, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, c0)
    g.addColorStop(1, c1)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,255,255,0.04)'
    for (let i = 0; i < 40; i++) {
      ctx.fillRect((i * 37) % w, (i * 19) % h, 3, 2)
    }
  })
}

/**
 * Act shell without AI plates: gradient sky + ground + optional fog mood.
 */
export function StoryStage({
  progress,
  band,
  worldPosition = [0, 0, 0],
  sky = 'night',
  children,
  particleLight = '#E8D4A8',
}) {
  const [a, b] = band
  const mid = (a + b) / 2
  // Tight near window — only ~1 act mounted (protects WebGL budget)
  const near = progress >= a - 0.012 && progress < b + 0.008
  const focus = progress >= a && progress < b
  const dist = Math.abs(progress - mid)
  const opacity = near ? Math.min(1, Math.max(0.3, 1 - dist * 4)) : 0

  const skyMap = useMemo(() => {
    if (sky === 'garden') return skyTex('sky-garden', '#1A2A48', '#3A4A68', '#2A4838')
    if (sky === 'dawn') return skyTex('sky-dawn', '#1A1840', '#4A3868', '#6A4860')
    if (sky === 'tower') return skyTex('sky-tower', '#0E1830', '#2A2850', '#1A2038')
    return skyTex('sky-night', '#070B18', '#121A38', '#1A2440')
  }, [sky])

  const groundMap = useMemo(() => {
    if (sky === 'garden') return groundTex('gnd-garden', '#2A4830', '#1A3020')
    return groundTex('gnd-night', '#1A2430', '#0E141C')
  }, [sky])

  if (!near || opacity < 0.08) return null

  return (
    <group position={worldPosition}>
      {/* Illustrated sky only — no visible ground plane / game floor grid */}
      <mesh position={[0, 3.2, -12]} renderOrder={-2}>
        <planeGeometry args={[40, 24]} />
        <meshBasicMaterial map={skyMap} transparent opacity={opacity} toneMapped={false} depthWrite={false} />
      </mesh>
      {/* Soft atmospheric ground wash (vertical gradient strip, not a 3D floor) */}
      <mesh position={[0, -2.1, -1]} renderOrder={-1}>
        <planeGeometry args={[22, 5]} />
        <meshBasicMaterial map={groundMap} transparent opacity={opacity * 0.55} toneMapped={false} depthWrite={false} />
      </mesh>
      {focus && (
        <pointLight position={[0, 3.2, 2]} intensity={0.4} color={particleLight} distance={18} />
      )}
      <group visible={opacity > 0.15}>{children}</group>
    </group>
  )
}

/** Stylized royal castle — layered handcrafted SVG planes (2.5D film plate). */
export function RoyalCastle({ reveal = 1, gateOpen = 0 }) {
  const s = 0.82 + reveal * 0.28
  return (
    <ParallaxGroup intensity={0.08}>
      <group position={[0, 0.15, -1.2]} scale={[s, s, 1]}>
        <LayerPlane
          url={`${BASE}opening/sky-moon.svg`}
          position={[0, 2.6, -3.2]}
          size={[18, 11]}
          opacity={0.7 + reveal * 0.3}
          renderOrder={0}
        />
        <LayerPlane
          url={`${BASE}opening/castle-mid.svg`}
          position={[0, 1.15, 0]}
          size={[13.5, 10]}
          opacity={0.72 + reveal * 0.28}
          renderOrder={1}
        />
        <LayerPlane
          url={`${BASE}opening/gate-fg.svg`}
          position={[0, 0.35, 2.1]}
          size={[6.2, 6.2]}
          scale={[1, 0.5 + gateOpen * 0.55, 1]}
          opacity={0.55 + gateOpen * 0.45}
          renderOrder={2}
        />
        <mesh position={[0, -0.35, 2.35]} scale={[1, 0.3 + gateOpen * 0.8, 1]}>
          <planeGeometry args={[1.7, 2.6]} />
          <meshBasicMaterial color="#FFE9B0" transparent opacity={0.1 + gateOpen * 0.45} depthWrite={false} />
        </mesh>
      </group>
    </ParallaxGroup>
  )
}

/** Sleeping Beauty garden mid/fg layers. */
export function GardenLayers() {
  return (
    <ParallaxGroup intensity={0.14}>
      <LayerPlane
        url={`${BASE}about/trees.svg`}
        position={[0, 1.2, -3]}
        size={[14, 9]}
        opacity={0.85}
        renderOrder={0}
      />
      <LayerPlane
        url={`${BASE}about/foliage.svg`}
        position={[0, -1.6, 0.4]}
        size={[16, 4]}
        opacity={0.95}
        renderOrder={2}
      />
    </ParallaxGroup>
  )
}

/** Rapunzel tower + golden flower — handcrafted SVG layers. */
export function RapunzelTower({ bloom = 1 }) {
  const flowerRef = useRef()
  useFrame(({ clock }) => {
    if (!flowerRef.current) return
    const p = 0.9 + Math.sin(clock.elapsedTime * 2) * 0.1
    flowerRef.current.scale.setScalar(bloom * p)
  })
  return (
    <group>
      <LayerPlane
        url={`${BASE}portfolio/tower.svg`}
        position={[2.2, 2.5, -1]}
        size={[4.5, 9]}
        opacity={1}
        renderOrder={1}
      />
      <group ref={flowerRef} position={[-2.4, -1.2, 1.5]}>
        <LayerPlane
          url={`${BASE}portfolio/gold-flower.svg`}
          position={[0, 0, 0]}
          size={[1.8, 1.8]}
          opacity={1}
          renderOrder={2}
        />
      </group>
    </group>
  )
}

export function ContactPropLayers() {
  return (
    <group>
      <LayerPlane
        url={`${BASE}contact/mailbox.svg`}
        position={[-1.5, -1.2, 1.6]}
        size={[2.2, 2.5]}
        opacity={0.95}
        renderOrder={2}
      />
      <LayerPlane
        url={`${BASE}contact/letter.svg`}
        position={[0.2, -0.4, 2.0]}
        size={[1.8, 1.25]}
        opacity={0.9}
        renderOrder={3}
      />
    </group>
  )
}

/** Storybook pedestal / projection dais (Sleeping Beauty garden staging). */
/** Storybook mount — flat illustrated wash (no cylinder pedestal / game plinth). */
export function StoryPedestal({ children }) {
  return (
    <group position={[0, -0.35, 1.5]}>
      <mesh position={[0, -0.85, -0.05]}>
        <planeGeometry args={[3.2, 1.1]} />
        <meshBasicMaterial color="#1A2438" transparent opacity={0.45} depthWrite={false} toneMapped={false} />
      </mesh>
      <group position={[0, 0.15, 0.05]}>{children}</group>
    </group>
  )
}

/** Floating parchment card showing portfolio text on the pedestal. */
export function ProjectionCard({ title, lines = [], onSelect, detail }) {
  const map = useMemo(
    () =>
      getArt(`proj-${title}`.slice(0, 40), 512, 320, (ctx, w, h) => {
        ctx.fillStyle = '#F4EAD8'
        ctx.fillRect(0, 0, w, h)
        ctx.strokeStyle = '#D4B87A'
        ctx.lineWidth = 8
        ctx.strokeRect(8, 8, w - 16, h - 16)
        ctx.fillStyle = '#4A3050'
        ctx.font = 'bold 28px Georgia, serif'
        ctx.fillText(String(title).slice(0, 28), 36, 56)
        ctx.font = '18px Georgia, serif'
        ctx.fillStyle = '#3A3040'
        let y = 100
        lines.slice(0, 6).forEach((line) => {
          const t = String(line)
          const chunk = t.length > 42 ? `${t.slice(0, 42)}…` : t
          ctx.fillText(chunk, 36, y)
          y += 28
        })
      }),
    [title, lines]
  )
  return (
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
      <planeGeometry args={[2.8, 1.75]} />
      <meshBasicMaterial map={map} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

/** Skill frame carried by dwarfs. */
export function SkillFrame({ label, position, onSelect, detail, lift = 0 }) {
  const map = useMemo(
    () =>
      getArt(`skill-fr-${label}`.slice(0, 36), 256, 160, (ctx, w, h) => {
        ctx.fillStyle = '#1A2038'
        ctx.fillRect(0, 0, w, h)
        ctx.strokeStyle = '#E8D4A8'
        ctx.lineWidth = 6
        ctx.strokeRect(10, 10, w - 20, h - 20)
        ctx.fillStyle = '#E8D4A8'
        ctx.font = 'bold 22px Georgia, serif'
        const words = String(label).split(' ')
        let y = 70
        words.forEach((wrd) => {
          ctx.fillText(wrd.slice(0, 16), 28, y)
          y += 28
        })
      }),
    [label]
  )
  return (
    <mesh
      position={[position[0], position[1] + lift, position[2]]}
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
      <planeGeometry args={[1.6, 1]} />
      <meshBasicMaterial map={map} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

/** Soft clouds for beanstalk heights. */
export function CloudBank({ count = 4, y0 = 2, spread = 4 }) {
  const clouds = useMemo(
    () =>
      Array.from({ length: Math.min(count, 5) }, (_, i) => ({
        x: -4 + (i % 4) * 2.8,
        y: y0 + (i % 3) * 1.2,
        z: -1 - (i % 2),
        s: 1.4 + (i % 3) * 0.35,
        sp: 0.08 + (i % 4) * 0.03,
      })),
    [count, y0]
  )
  const group = useRef()
  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.children.forEach((c, i) => {
      const d = clouds[i]
      if (!d) return
      c.position.x = d.x + Math.sin(clock.elapsedTime * d.sp + i) * spread * 0.15
    })
  })
  return (
    <group ref={group}>
      {clouds.map((d, i) => (
        <mesh key={i} position={[d.x, d.y, d.z]} scale={[d.s, d.s * 0.4, 1]}>
          <planeGeometry args={[2.2, 1.1]} />
          <meshBasicMaterial color="#D8E0F8" transparent opacity={0.26} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

/** End gathering: orbs converge into an envelope. */
export function GatherIntoLetter({ active, progress }) {
  const group = useRef()
  const bits = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        ox: ((i % 4) - 1.5) * 3,
        oy: Math.floor(i / 4) * 1.2 + 0.5,
        oz: (i % 3) * 0.4,
        hue: i % 2 ? '#E8D4A8' : '#E0A8BA',
      })),
    []
  )
  useFrame(() => {
    if (!group.current) return
    const t = active ? Math.min(1, Math.max(0, (progress - 0.86) / 0.12)) : 0
    const s = t * t * (3 - 2 * t)
    group.current.children.forEach((c, i) => {
      const b = bits[i]
      if (!b) return
      c.position.set(b.ox * (1 - s), b.oy * (1 - s) + s * (-1.2), b.oz * (1 - s) + s * 2)
      c.scale.setScalar(0.2 + (1 - s) * 0.25)
    })
  })
  return (
    <group ref={group}>
      {bits.map((b, i) => (
        <mesh key={i} position={[b.ox, b.oy, b.oz]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshBasicMaterial color={b.hue} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}
