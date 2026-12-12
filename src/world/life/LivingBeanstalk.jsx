import React, { Suspense, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { LayerPlane } from './backdrops'

const VINE = `${import.meta.env.BASE_URL}fairytale/handcrafted/experience/vine.svg`
const LEAF = `${import.meta.env.BASE_URL}fairytale/handcrafted/experience/leaf.svg`

/**
 * Living beanstalk: SVG vine grows with Experience progress; platforms = real experiences.
 * Lightweight 2.5D (no large canvas textures) to protect WebGL budget.
 */
export default function LivingBeanstalk({ growth = 0, experiences = [], onSelect }) {
  const g = Math.min(1, Math.max(0.08, growth))
  const vineH = 4 + g * 9
  const vine = useRef()

  const leaves = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        i,
        side: i % 2 === 0 ? -1 : 1,
        height: 0.18 + (i / 5) * 0.75,
        size: 0.7 + (i % 2) * 0.2,
      })),
    []
  )

  useFrame(({ clock }) => {
    if (vine.current) {
      vine.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.025
    }
  })

  return (
    <group>
      <Suspense fallback={null}>
        <group ref={vine}>
          <LayerPlane
            url={VINE}
            position={[0, vineH * 0.5, 0]}
            size={[2.8, vineH / Math.max(g, 0.12)]}
            scale={[1, g, 1]}
            opacity={0.95}
            renderOrder={1}
          />
          {leaves.map((L) => {
            const need = L.height * 0.7
            if (g < need) return null
            const unfold = Math.min(1, (g - need) * 5)
            const y = L.height * vineH
            return (
              <group
                key={L.i}
                position={[L.side * (0.65 + unfold * 0.5), y, 0.2]}
                scale={[unfold * L.size, unfold * L.size, 1]}
              >
                <LayerPlane url={LEAF} position={[0, 0, 0]} size={[1, 1]} opacity={0.95} />
              </group>
            )
          })}
        </group>
      </Suspense>

      {experiences.map((exp, i) => {
        const slot = (i + 0.28) / experiences.length
        if (g < slot) return null
        const y = slot * vineH * 0.95
        const side = i % 2 === 0 ? -1 : 1
        const extend = Math.min(1, (g - slot) * 4)
        return (
          <group key={exp.id} position={[side * extend * 2.2, y, 0.55]}>
            <mesh
              scale={extend}
              onClick={(e) => {
                e.stopPropagation()
                onSelect?.({
                  kind: 'experience',
                  eyebrow: exp.period,
                  title: exp.role,
                  subtitle: exp.company,
                  list: exp.description,
                  tags: exp.organization ? [exp.organization] : undefined,
                })
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto'
              }}
            >
              <circleGeometry args={[0.38, 16]} />
              <meshBasicMaterial color="#E8D4A8" toneMapped={false} />
            </mesh>
            <mesh position={[0, 0, 0.02]} scale={extend * 0.7}>
              <circleGeometry args={[0.2, 12]} />
              <meshBasicMaterial color="#F8F0D8" toneMapped={false} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}
