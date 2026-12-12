import React, { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { FairySwarm } from './atmosphere'
import { beanstalkGrowth, inBand, INTERACT_BANDS } from './path'
import { experiences, featuredProjects, profile, contact } from '../content/portfolio'

const STONE = '#C9B8A8'
const ROOF = '#6B3A4A'
const GOLD = '#D4B87A'
const IVORY = '#F5EBDD'
const LEAF = '#3F7A4E'
const STEM = '#2F5A38'
const PUMPKIN = '#D4783A'
const WOOD = '#6B4A32'

function Hot({ active, children, onSelect }) {
  return (
    <group
      onClick={(e) => {
        e.stopPropagation()
        if (active) onSelect?.()
      }}
      onPointerOver={(e) => {
        if (!active) return
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      {children}
    </group>
  )
}

/** Opening royal castle — cinematic scale */
export function RoyalCastleOpening({ progress, onSelect }) {
  const glow = progress < 0.16 ? 1.35 : 0.85
  return (
    <group position={[0, 0, 0]}>
      <Hot
        active={progress < 0.18}
        onSelect={() =>
          onSelect?.({
            kind: 'home',
            eyebrow: 'Lâu đài Hoàng gia',
            title: profile.name,
            subtitle: 'Enchanted Princess Kingdom',
            body: [profile.heroQuote, profile.role],
            tags: profile.gpa.map((g) => `${g.label} · ${g.value}`),
          })
        }
      >
        {/* Keep + wings */}
        <mesh position={[0, 5.2, 0]} castShadow>
          <boxGeometry args={[7.5, 10, 6.5]} />
          <meshStandardMaterial color={STONE} roughness={0.72} metalness={0.05} />
        </mesh>
        <mesh position={[-5.2, 4, 0]} castShadow>
          <boxGeometry args={[3.2, 7.5, 4.2]} />
          <meshStandardMaterial color="#B8A898" roughness={0.75} />
        </mesh>
        <mesh position={[5.2, 4, 0]} castShadow>
          <boxGeometry args={[3.2, 7.5, 4.2]} />
          <meshStandardMaterial color="#B8A898" roughness={0.75} />
        </mesh>
        {/* Corner towers */}
        {[
          [-4.2, -3.4],
          [4.2, -3.4],
          [-4.2, 3.4],
          [4.2, 3.4],
          [0, -4.2],
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 7.2, 0]} castShadow>
              <cylinderGeometry args={[1.15, 1.35, 14.2, 14]} />
              <meshStandardMaterial color={STONE} roughness={0.7} />
            </mesh>
            <mesh position={[0, 15.1, 0]} castShadow>
              <coneGeometry args={[1.85, 3.2, 14]} />
              <meshStandardMaterial color={ROOF} emissive={ROOF} emissiveIntensity={0.18 * glow} />
            </mesh>
            <mesh position={[0, 16.9, 0]}>
              <sphereGeometry args={[0.22, 10, 10]} />
              <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.1 * glow} metalness={0.6} />
            </mesh>
          </group>
        ))}
        {/* Gate & windows */}
        <mesh position={[0, 2.2, 3.35]} castShadow>
          <boxGeometry args={[2.4, 4.2, 0.45]} />
          <meshStandardMaterial color="#2A1814" />
        </mesh>
        <mesh position={[0, 4.6, 3.4]}>
          <torusGeometry args={[0.85, 0.1, 10, 24, Math.PI]} />
          <meshStandardMaterial color={GOLD} metalness={0.75} roughness={0.25} />
        </mesh>
        {[-2.2, 0, 2.2].map((x) =>
          [4.5, 7, 9.5].map((y) => (
            <mesh key={`${x}-${y}`} position={[x, y, 3.28]}>
              <planeGeometry args={[0.55, 0.85]} />
              <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={1.35 * glow} />
            </mesh>
          ))
        )}
        <Sparkles count={40} scale={[14, 18, 12]} size={3} speed={0.25} color="#FFE9B0" opacity={0.55} position={[0, 8, 0]} />
      </Hot>
      <FairySwarm count={14} center={[0, 10, 6]} spread={12} />
      {/* Sleeping Beauty rose beds near gate */}
      {[-3.5, 3.5].map((x) => (
        <group key={x} position={[x, 0.2, 5.5]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[Math.cos(i) * 0.5, 0.35 + i * 0.15, Math.sin(i) * 0.4]}>
              <sphereGeometry args={[0.22, 10, 10]} />
              <meshStandardMaterial color="#C45A6E" emissive="#C48A9E" emissiveIntensity={0.35} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Rapunzel tower silhouette to the west */}
      <RapunzelTower position={[-16, 0, 8]} />
    </group>
  )
}

function RapunzelTower({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 9, 0]} castShadow>
        <cylinderGeometry args={[1.6, 2.1, 18, 16]} />
        <meshStandardMaterial color="#B0A0B8" roughness={0.68} />
      </mesh>
      <mesh position={[0, 19, 0]} castShadow>
        <coneGeometry args={[2.6, 3.4, 16]} />
        <meshStandardMaterial color="#5A3A5A" emissive="#5A3A5A" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 12.5, 1.7]}>
        <circleGeometry args={[0.7, 20]} />
        <meshStandardMaterial color="#FFF0C8" emissive="#FFE9B0" emissiveIntensity={1.5} />
      </mesh>
      {/* Flowing hair cascade — original motif */}
      <mesh position={[1.35, 8, 0.4]} rotation={[0.15, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.12, 0.28, 11, 10]} />
        <meshStandardMaterial color="#E8C878" roughness={0.45} />
      </mesh>
      <FloatingLanternRing center={[0, 14, 0]} count={8} radius={4.5} />
    </group>
  )
}

function FloatingLanternRing({ center, count, radius }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    ref.current.children.forEach((c, i) => {
      const a = (i / count) * Math.PI * 2 + t * 0.12
      c.position.set(center[0] + Math.cos(a) * radius, center[1] + Math.sin(t * 0.6 + i) * 0.4, center[2] + Math.sin(a) * radius)
    })
  })
  return (
    <group ref={ref}>
      {Array.from({ length: count }).map((_, i) => (
        <group key={i}>
          <mesh>
            <cylinderGeometry args={[0.2, 0.26, 0.4, 10]} />
            <meshStandardMaterial color="#F0D0A0" emissive="#E8B878" emissiveIntensity={0.95} />
          </mesh>
          <pointLight intensity={0.28} distance={5} color="#FFE9B0" />
        </group>
      ))}
    </group>
  )
}

/** Snow White woodland — About */
export function DwarfsWoodland({ progress, onSelect }) {
  const active = inBand(progress, INTERACT_BANDS.about)
  const dwarfs = useMemo(
    () =>
      [
        { name: 'Vui vẻ', task: 'hát bên cửa sổ', color: '#C48A9E' },
        { name: 'Chăm chỉ', task: 'chẻ củi', color: '#D4B87A' },
        { name: 'Hiền lành', task: 'tưới hoa', color: '#8BC47A' },
        { name: 'Tò mò', task: 'đọc sách nhỏ', color: '#A8B8E0' },
        { name: 'Mạnh mẽ', task: 'khiêng gỗ', color: '#B87A5A' },
        { name: 'Khéo léo', task: 'sửa mái nhà', color: '#E0A878' },
        { name: 'Thầm lặng', task: 'canh cửa', color: '#8A9A8A' },
      ].map((d, i) => ({
        ...d,
        pos: [
          -15 + Math.cos((i / 7) * Math.PI * 2) * 3.2,
          0,
          -5 + Math.sin((i / 7) * Math.PI * 2) * 3.2,
        ],
      })),
    []
  )

  return (
    <group>
      {/* Dense forest ring */}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2
        const r = 9 + (i % 4) * 1.4
        return (
          <group key={i} position={[-14 + Math.cos(a) * r, 0, -5 + Math.sin(a) * r]} scale={0.75 + (i % 3) * 0.18}>
            <mesh position={[0, 1.4, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.35, 2.8, 8]} />
              <meshStandardMaterial color="#4A3220" />
            </mesh>
            <mesh position={[0, 3.6, 0]} castShadow>
              <coneGeometry args={[1.6, 3.6, 8]} />
              <meshStandardMaterial color={LEAF} roughness={0.85} />
            </mesh>
          </group>
        )
      })}

      {/* Cottage */}
      <Hot
        active={active}
        onSelect={() =>
          onSelect?.({
            kind: 'about',
            eyebrow: 'Rừng nhà lùn · Giới thiệu',
            title: profile.name,
            subtitle: profile.school,
            body: profile.bio,
            tags: profile.gpa.map((g) => `${g.label} · GPA ${g.value}`),
          })
        }
      >
        <group position={[-14.5, 0, -5]}>
          <mesh position={[0, 1.35, 0]} castShadow>
            <boxGeometry args={[4.4, 2.6, 3.6]} />
            <meshStandardMaterial color={WOOD} roughness={0.88} />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow>
            <coneGeometry args={[3.4, 2.2, 4]} />
            <meshStandardMaterial color="#5A3038" />
          </mesh>
          <mesh position={[1.7, 1.9, 0]} castShadow>
            <cylinderGeometry args={[0.55, 0.7, 1.8, 10]} />
            <meshStandardMaterial color="#5A3A28" />
          </mesh>
          <mesh position={[0.9, 1.4, 1.85]}>
            <planeGeometry args={[0.7, 0.85]} />
            <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={active ? 1.4 : 0.9} />
          </mesh>
          <mesh position={[-0.8, 1.35, 1.85]}>
            <planeGeometry args={[0.55, 0.7]} />
            <meshStandardMaterial color="#FFE9B0" emissive="#FFE9B0" emissiveIntensity={0.85} />
          </mesh>
          <Sparkles count={16} scale={[5, 3, 4]} size={2} color="#E0A8BA" opacity={0.5} position={[0, 2, 0]} />
        </group>
      </Hot>

      {dwarfs.map((d) => (
        <Hot
          key={d.name}
          active={active}
          onSelect={() =>
            onSelect?.({
              kind: 'about',
              eyebrow: `Chú lùn · ${d.name}`,
              title: d.task,
              subtitle: profile.quote,
              body: [profile.bio[0]],
              tags: [d.name, profile.role],
            })
          }
        >
          <Dwarf figure={d} active={active} />
        </Hot>
      ))}

      <WoodlandCritters active={active} />
    </group>
  )
}

function Dwarf({ figure, active }) {
  return (
    <Float speed={1.1} floatIntensity={0.25}>
      <group position={figure.pos}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.32, 0.9, 10]} />
          <meshStandardMaterial color={figure.color} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshStandardMaterial color="#F0D8C0" />
        </mesh>
        <mesh position={[0, 1.4, 0]} castShadow>
          <coneGeometry args={[0.35, 0.45, 10]} />
          <meshStandardMaterial color={figure.color} emissive={figure.color} emissiveIntensity={active ? 0.35 : 0.1} />
        </mesh>
      </group>
    </Float>
  )
}

function WoodlandCritters({ active }) {
  const animals = [
    { pos: [-11, 0.25, -2], kind: 'rabbit' },
    { pos: [-17, 0.3, -8], kind: 'deer' },
    { pos: [-12, 1.8, -7], kind: 'bird' },
  ]
  return (
    <group>
      {animals.map((a, i) => (
        <Float key={i} speed={1.2 + i * 0.2} floatIntensity={0.3}>
          <mesh position={a.pos} castShadow>
            {a.kind === 'deer' ? (
              <cylinderGeometry args={[0.2, 0.24, 0.9, 8]} />
            ) : (
              <sphereGeometry args={[a.kind === 'bird' ? 0.16 : 0.22, 10, 10]} />
            )}
            <meshStandardMaterial
              color={a.kind === 'deer' ? '#C4A078' : a.kind === 'bird' ? '#E8D4A8' : '#F0E6E0'}
              emissive={active ? '#E0A8BA' : '#000000'}
              emissiveIntensity={active ? 0.15 : 0}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

/** Skills as living animal kingdom */
export function SkillsGlade({ progress, onSelect }) {
  const active = inBand(progress, INTERACT_BANDS.skills)
  const soft = profile.softSkills
  const tech = profile.technicalSkills
  const creatures = useMemo(() => {
    const softMap = [
      { label: soft[0], animal: 'Hươu', color: '#C4A078', pos: [2, 0.4, -15] },
      { label: soft[1], animal: 'Chim họa mi', color: '#E8D4A8', pos: [5, 1.6, -16] },
      { label: soft[2], animal: 'Thỏ rừng', color: '#F0E6E0', pos: [0.5, 0.3, -17] },
    ]
    const techMap = tech.slice(0, 6).map((label, i) => ({
      label,
      animal: ['Sóc', 'Cú', 'Nai', 'Bồ câu', 'Cáo', 'Chồn'][i],
      color: ['#D4A060', '#8A7A9A', '#B89068', '#C8C0B0', '#C4784A', '#A89078'][i],
      pos: [4 + (i % 3) * 2.2, 0.35 + (i % 2) * 0.9, -18 - Math.floor(i / 3) * 2.2],
    }))
    return [...softMap, ...techMap]
  }, [soft, tech])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4, 0.02, -17]} receiveShadow>
        <circleGeometry args={[7, 40]} />
        <meshStandardMaterial color="#243A30" roughness={0.9} />
      </mesh>
      {creatures.map((c) => (
        <Hot
          key={c.label}
          active={active}
          onSelect={() =>
            onSelect?.({
              kind: 'skills',
              eyebrow: `Thú rừng · ${c.animal}`,
              title: c.label,
              subtitle: 'Kỹ năng',
              body: [`${c.animal} canh giữ kỹ năng: ${c.label}.`],
              tags: soft.includes(c.label) ? ['Kỹ năng mềm'] : ['Kỹ năng chuyên môn'],
            })
          }
        >
          <Float speed={1.15} floatIntensity={0.35}>
            <group position={c.pos}>
              <mesh castShadow>
                <sphereGeometry args={[0.38, 14, 14]} />
                <meshStandardMaterial
                  color={c.color}
                  emissive={c.color}
                  emissiveIntensity={active ? 0.35 : 0.08}
                  roughness={0.55}
                />
              </mesh>
              {/* Soft skill beacon — label opens in HUD on click */}
              <mesh position={[0, 0.85, 0]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial color="#F5EBDD" emissive="#E8D4A8" emissiveIntensity={1.2} />
              </mesh>
            </group>
          </Float>
        </Hot>
      ))}
      <Sparkles count={30} scale={[10, 4, 8]} size={2} color="#E8D4A8" opacity={0.45} position={[4, 2, -17]} />
    </group>
  )
}

/** Growing magical beanstalk — Experience */
export function GrowingBeanstalk({ progress, onSelect }) {
  const active = inBand(progress, INTERACT_BANDS.experience)
  const growth = beanstalkGrowth(progress)
  const height = 2.5 + growth * 22
  const radius = 0.28 + growth * 0.55
  const group = useRef()

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.12) * 0.05
  })

  const leafCount = Math.floor(6 + growth * 22)
  const leaves = useMemo(() => {
    const arr = []
    for (let i = 0; i < 28; i += 1) {
      const t = i / 27
      arr.push({
        y: 1.2 + t * 22,
        a: i * 1.15,
        scale: 0.45 + t * 0.55,
      })
    }
    return arr
  }, [])

  return (
    <group ref={group} position={[12, 0, -30]}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[radius * 0.65, radius, height, 14]} />
        <meshStandardMaterial color={STEM} roughness={0.85} />
      </mesh>
      {leaves.slice(0, leafCount).map((l, i) => (
        <mesh
          key={i}
          position={[Math.cos(l.a) * (1.1 + growth), l.y * growth + 0.8 * (1 - growth), Math.sin(l.a) * (1.1 + growth)]}
          scale={l.scale * (0.35 + growth)}
          castShadow
        >
          <sphereGeometry args={[0.7, 10, 8]} />
          <meshStandardMaterial color={LEAF} roughness={0.75} />
        </mesh>
      ))}

      {experiences.map((exp, i) => {
        const t = experiences.length <= 1 ? 1 : i / (experiences.length - 1)
        const reveal = growth > t * 0.85 + 0.08
        const y = 2.2 + t * Math.max(height - 3, 2)
        const a = i * 1.35
        if (!reveal) return null
        return (
          <Hot
            key={exp.id}
            active={active}
            onSelect={() =>
              onSelect?.({
                kind: 'experience',
                eyebrow: exp.period,
                title: exp.role,
                subtitle: exp.company,
                list: exp.description,
                tags: exp.organization ? [exp.organization] : undefined,
              })
            }
          >
            <Float speed={1.2} floatIntensity={0.35}>
              <group position={[Math.cos(a) * 2.1, y, Math.sin(a) * 2.1]}>
                {/* Branch platform */}
                <mesh rotation={[0, a, 0.25]} castShadow>
                  <boxGeometry args={[2.4, 0.12, 0.7]} />
                  <meshStandardMaterial color="#4A6B40" />
                </mesh>
                <mesh position={[0, 0.45, 0]} castShadow>
                  <sphereGeometry args={[0.38, 14, 14]} />
                  <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.9} metalness={0.45} />
                </mesh>
                <mesh position={[0, 1.0, 0]}>
                  <sphereGeometry args={[0.12, 8, 8]} />
                  <meshStandardMaterial color="#F5EBDD" emissive="#FFE9B0" emissiveIntensity={1.3} />
                </mesh>
              </group>
            </Float>
          </Hot>
        )
      })}

      {growth > 0.75 && (
        <mesh position={[0, height + 1.2, 0]}>
          <sphereGeometry args={[2.2, 16, 16]} />
          <meshStandardMaterial color="#E8EEF5" transparent opacity={0.45} />
        </mesh>
      )}
      <Sparkles count={Math.floor(10 + growth * 40)} scale={[6, height, 6]} size={2.5} color={GOLD} opacity={0.5} />
    </group>
  )
}

/** Cinderella midnight carriage road — Projects */
export function CarriageRoad({ progress, onSelect }) {
  const active = inBand(progress, INTERACT_BANDS.portfolio)
  const roadZ = -48
  return (
    <group>
      {/* Moonlit road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, roadZ]} receiveShadow>
        <planeGeometry args={[6, 36]} />
        <meshStandardMaterial color="#2A3348" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Distant midnight palace */}
      <group position={[0, 0, -64]}>
        <mesh position={[0, 4, 0]} castShadow>
          <boxGeometry args={[8, 8, 5]} />
          <meshStandardMaterial color="#B8A8C0" roughness={0.65} />
        </mesh>
        {[-3, 3].map((x) => (
          <mesh key={x} position={[x, 9, 0]} castShadow>
            <cylinderGeometry args={[0.9, 1.1, 6, 12]} />
            <meshStandardMaterial color="#A898B0" />
          </mesh>
        ))}
        <mesh position={[0, 10, 0]}>
          <coneGeometry args={[2.2, 3, 4]} />
          <meshStandardMaterial color={ROOF} emissive={ROOF} emissiveIntensity={0.25} />
        </mesh>
        <Sparkles count={24} scale={[12, 10, 6]} size={2.5} color="#FFE9B0" opacity={0.5} position={[0, 6, 0]} />
      </group>

      {/* Clock motif */}
      <mesh position={[5.5, 4.5, -42]}>
        <circleGeometry args={[1.1, 24]} />
        <meshStandardMaterial color={IVORY} emissive={GOLD} emissiveIntensity={0.2} />
      </mesh>

      <PumpkinCarriage
        position={[0, 0.9, -46]}
        active={active}
        onSelect={() =>
          onSelect?.({
            kind: 'portfolio',
            eyebrow: 'Xe Bí Ngô · Nửa đêm',
            title: 'Dự án',
            subtitle: 'Chạm khung kỷ niệm trên xe',
            body: ['Những trang đã viết — chọn một kỷ niệm để xem.'],
          })
        }
      />

      {/* Load remote gallery textures only in/near this act — never block the whole kingdom */}
      {progress > 0.62 && <ProjectOrnaments active={active} onSelect={onSelect} />}
    </group>
  )
}

function PumpkinCarriage({ position, active, onSelect }) {
  return (
    <Hot active={active} onSelect={onSelect}>
      <group position={position}>
        <mesh castShadow>
          <sphereGeometry args={[1.35, 24, 18]} />
          <meshStandardMaterial color={PUMPKIN} roughness={0.45} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.4, 0.55, 0.55, 12]} />
          <meshStandardMaterial color="#5A3020" />
        </mesh>
        {[
          [-1.05, -0.7, 0.85],
          [1.05, -0.7, 0.85],
          [-1.05, -0.7, -0.65],
          [1.05, -0.7, -0.65],
        ].map((p, i) => (
          <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.45, 0.1, 10, 20]} />
            <meshStandardMaterial color={GOLD} metalness={0.65} roughness={0.3} />
          </mesh>
        ))}
        {/* Horses */}
        {[-1.1, 1.1].map((x) => (
          <group key={x} position={[x * 0.15, -0.1, 2.4]}>
            <mesh position={[x, 0.55, 0]} castShadow>
              <cylinderGeometry args={[0.26, 0.3, 1.1, 10]} />
              <meshStandardMaterial color="#F0E6E0" />
            </mesh>
            <mesh position={[x, 1.15, 0.35]}>
              <sphereGeometry args={[0.28, 12, 12]} />
              <meshStandardMaterial color="#F0E6E0" />
            </mesh>
          </group>
        ))}
        <Sparkles count={18} scale={[4, 3, 5]} size={2} color="#FFE9B0" opacity={0.55} />
      </group>
    </Hot>
  )
}

function ProjectOrnaments({ active, onSelect }) {
  const plates = featuredProjects.slice(0, 6)
  const urls = plates.map((p) => p.thumbnail)
  return (
    <React.Suspense fallback={null}>
      <ProjectTextures plates={plates} urls={urls} active={active} onSelect={onSelect} />
    </React.Suspense>
  )
}

function ProjectTextures({ plates, urls, active, onSelect }) {
  const textures = useLoader(THREE.TextureLoader, urls)
  const list = Array.isArray(textures) ? textures : [textures]
  return (
    <group>
      {plates.map((project, i) => {
        const side = i % 2 === 0 ? -3.2 : 3.2
        const z = -40 - i * 2.8
        return (
          <Hot
            key={project.id}
            active={active}
            onSelect={() =>
              onSelect?.({
                kind: 'project',
                eyebrow: project.category,
                title: project.title,
                body: [project.description],
                image: project.thumbnail,
              })
            }
          >
            <mesh position={[side, 1.6, z]} castShadow>
              <planeGeometry args={[1.5, 1.7]} />
              <meshStandardMaterial
                map={list[i]}
                emissive="#D4B87A"
                emissiveIntensity={active ? 0.22 : 0.06}
              />
            </mesh>
          </Hot>
        )
      })}
    </group>
  )
}

/** Enchanted mailbox — Contact (+ mermaid pond + rose accents) */
export function MailboxGarden({ progress, onSelect }) {
  const active = inBand(progress, INTERACT_BANDS.contact)
  return (
    <group position={[0, 0, -76]}>
      {/* Pearl / mermaid lagoon accent */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5, 0.05, 2]} receiveShadow>
        <circleGeometry args={[3.2, 40]} />
        <meshStandardMaterial color="#3A5A78" metalness={0.55} roughness={0.2} transparent opacity={0.85} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <Float key={i} speed={1.4} floatIntensity={0.4}>
          <mesh position={[4 + Math.cos(i) * 1.2, 0.35, 2 + Math.sin(i) * 1.2]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#F5EBDD" emissive="#E8D4A8" emissiveIntensity={0.5} metalness={0.7} />
          </mesh>
        </Float>
      ))}

      {/* Rose garden */}
      {[-3, -1.5, 0, 1.5].map((x, i) => (
        <mesh key={x} position={[x, 0.45, -1.5]}>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshStandardMaterial color={i % 2 ? '#C45A6E' : '#E0A8BA'} emissive="#C48A9E" emissiveIntensity={0.3} />
        </mesh>
      ))}

      <Hot
        active={active}
        onSelect={() =>
          onSelect?.({
            kind: 'contact',
            eyebrow: 'Hòm thư phép',
            title: 'Lời mời',
            subtitle: 'Hãy cùng viết tiếp câu chuyện',
            body: [contact.letter],
          })
        }
      >
        <group position={[-1.5, 0, 1]}>
          <mesh position={[0, 1.1, 0]} castShadow>
            <boxGeometry args={[1.4, 1.8, 0.9]} />
            <meshStandardMaterial color="#6B3A4A" roughness={0.55} metalness={0.15} />
          </mesh>
          <mesh position={[0, 2.15, 0]} castShadow>
            <boxGeometry args={[1.55, 0.35, 1.05]} />
            <meshStandardMaterial color={GOLD} metalness={0.5} />
          </mesh>
          <mesh position={[0, 1.3, 0.48]}>
            <circleGeometry args={[0.28, 16]} />
            <meshStandardMaterial color="#C48A9E" emissive="#C48A9E" emissiveIntensity={active ? 0.7 : 0.35} />
          </mesh>
          <Float speed={1.3} floatIntensity={0.5}>
            <mesh position={[0.9, 2.4, 0.2]} rotation={[-0.3, 0.4, 0.2]} castShadow>
              <boxGeometry args={[1.1, 0.75, 0.08]} />
              <meshStandardMaterial color={IVORY} />
            </mesh>
          </Float>
          <Sparkles count={20} scale={[4, 4, 3]} size={2.2} color="#E0A8BA" opacity={0.55} position={[0, 2, 0]} />
          <pointLight intensity={active ? 0.6 : 0.3} color="#E0A8BA" distance={10} position={[0, 2, 1]} />
        </group>
      </Hot>
    </group>
  )
}
