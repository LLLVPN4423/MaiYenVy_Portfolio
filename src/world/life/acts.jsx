import React, { Suspense, useMemo, useState } from 'react'
import { HotOrb } from '../plates'
import { INTERACT_BANDS, ACT_Z, beanstalkGrowth } from '../path'
import { profile, experiences, featuredProjects, contact } from '../../content/portfolio'
import LivingBeanstalk from './LivingBeanstalk'
import {
  Fairy,
  DriftingCloud,
  TwinkleStar,
  Bird,
  Rabbit,
  Deer,
  Dwarf,
  MagicalLetter,
  LivingMailbox,
} from './actors'
import { FireworksShow } from '../atmosphere'
import LayeredFairy from './poc/LayeredFairy'
import OpenBoneActor from './OpenBoneActor'
import {
  StoryStage,
  RoyalCastle,
  RapunzelTower,
  StoryPedestal,
  ProjectionCard,
  SkillFrame,
  CloudBank,
  GatherIntoLetter,
  GardenLayers,
  ContactPropLayers,
  LayerPlane,
} from './backdrops'

const HC = `${import.meta.env.BASE_URL}fairytale/handcrafted/`
/** Optional OpenBone hero — null until owner drops a .obone file. */
const FAIRY_OBONE = null

function bandFocus(progress, band) {
  return progress >= band[0] && progress < band[1]
}

function localT(progress, band) {
  return Math.min(1, Math.max(0, (progress - band[0]) / Math.max(1e-6, band[1] - band[0])))
}

/**
 * 01 — Disney-style opening: layered castle, fireworks, zoom to gate, fairies.
 */
export function CastleAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.opening)
  const focus = bandFocus(progress, INTERACT_BANDS.opening)
  const reveal = Math.min(1, t * 2.2)
  const gateOpen = Math.max(0, (t - 0.45) / 0.55)
  const stars = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => [
        -6 + (i % 5) * 2.8,
        2.8 + (i % 3) * 1.2,
        -1 - (i % 2) * 0.6,
        i * 0.7,
      ]),
    []
  )

  const introDetail = {
    kind: 'about',
    eyebrow: 'Mở đầu',
    title: profile.name,
    subtitle: `${profile.role} · ${profile.school}`,
    body: [profile.quote, profile.heroQuote],
  }

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.opening}
      worldPosition={[0, 0, ACT_Z.opening]}
      sky="night"
      particleLight="#FFE9B0"
    >
      {focus && t < 0.7 && <FireworksShow />}
      <DriftingCloud position={[-5, 4.8, -4]} speed={0.1} span={14} scale={1.1} />
      <DriftingCloud position={[4, 5.2, -5]} speed={0.07} span={12} scale={0.85} />
      {stars.map(([x, y, z, ph], i) => (
        <TwinkleStar key={i} position={[x, y, z]} phase={ph} />
      ))}

      <Suspense fallback={null}>
        <RoyalCastle reveal={reveal} gateOpen={gateOpen} />
      </Suspense>

      <Suspense fallback={null}>
        {FAIRY_OBONE ? (
          <OpenBoneActor
            src={FAIRY_OBONE}
            position={[0, 1.4, 1.8]}
            scale={0.012}
            onSelect={onSelect}
            detail={introDetail}
          />
        ) : (
          <LayeredFairy
            center={[0, 1.2 + gateOpen * 0.8, 1.8]}
            radius={1.2 + (1 - gateOpen) * 2}
            speed={0.55}
            phase={0}
            scale={0.9 + gateOpen * 0.35}
            onSelect={onSelect}
            detail={introDetail}
          />
        )}
      </Suspense>
      <Fairy center={[1.4, 2.4, 1.6]} radius={1.5} speed={0.6} phase={1.5} scale={0.55} />
      <Fairy center={[-1.1, 2.6, 1.4]} radius={1.3} speed={0.75} phase={2.4} scale={0.45} />

      {gateOpen > 0.35 && (
        <HotOrb
          position={[0, -2.2, 2.4]}
          color="#E8D4A8"
          scale={0.4}
          onSelect={onSelect}
          detail={{
            kind: 'about',
            eyebrow: 'Cổng lâu đài',
            title: profile.name,
            subtitle: `${profile.role} · ${profile.school}`,
            body: [profile.quote, profile.heroQuote, ...profile.bio],
            tags: profile.gpa.map((g) => `${g.label}: ${g.value}`),
          }}
        />
      )}
    </StoryStage>
  )
}

/**
 * 02 — About garden: animals + projection pedestal (bio / GPA / soft skills).
 */
export function WoodlandAct({ progress, onSelect }) {
  const focus = bandFocus(progress, INTERACT_BANDS.about)
  const cards = useMemo(
    () => [
      {
        title: profile.name,
        lines: [profile.role, profile.school, profile.quote],
        detail: {
          kind: 'about',
          eyebrow: 'Vườn About',
          title: profile.name,
          subtitle: `${profile.role} · ${profile.school}`,
          body: [profile.quote, profile.heroQuote, ...profile.bio],
          tags: profile.gpa.map((g) => `${g.label}: ${g.value}`),
        },
      },
      {
        title: 'Học tập',
        lines: profile.gpa.map((g) => `${g.label}: ${g.value}`),
        detail: {
          kind: 'about',
          eyebrow: 'GPA',
          title: 'Kết quả học tập',
          body: profile.bio,
          tags: profile.gpa.map((g) => `${g.label}: ${g.value}`),
        },
      },
      {
        title: 'Kỹ năng mềm',
        lines: profile.softSkills,
        detail: {
          kind: 'about',
          eyebrow: 'Soft skills',
          title: 'Phẩm chất',
          tags: profile.softSkills,
          body: [profile.heroQuote, ...profile.bio.slice(0, 1)],
        },
      },
    ],
    []
  )
  const cardIndex = focus
    ? Math.min(cards.length - 1, Math.floor(localT(progress, INTERACT_BANDS.about) * cards.length))
    : 0
  const card = cards[cardIndex]

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.about}
      worldPosition={[0, 0, ACT_Z.woodland]}
      sky="garden"
      particleLight="#E0A8BA"
    >
      <Suspense fallback={null}>
        <GardenLayers />
      </Suspense>
      <StoryPedestal>
        <ProjectionCard title={card.title} lines={card.lines} onSelect={onSelect} detail={card.detail} />
      </StoryPedestal>

      <Deer position={[-3.2, -1.8, 1.2]} onSelect={onSelect} detail={cards[0].detail} />
      <Deer position={[3.0, -1.9, 1.0]} onSelect={onSelect} detail={cards[1].detail} />
      <Rabbit position={[-1.8, -2.3, 2.2]} hopPhase={0} onSelect={onSelect} detail={cards[2].detail} />
      <Bird pathCenter={[0, 2.6, 1]} radius={3.5} speed={0.45} phase={0} />
    </StoryStage>
  )
}

/**
 * 03 — Skills: dwarfs carry skill frames (technicalSkills) + soft-skills orb.
 */
export function SkillsAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.skills)
  const skills = profile.technicalSkills
  const march = Math.min(1, t * 1.4)

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.skills}
      worldPosition={[0, 0, ACT_Z.skills]}
      sky="dawn"
      particleLight="#A8C8F0"
    >
      <Suspense fallback={null}>
        <LayerPlane
          url={`${HC}skills/dwarf.svg`}
          position={[-4.2, -1.6, 1.2]}
          size={[1.4, 1.75]}
          opacity={0.9}
        />
      </Suspense>
      {skills
        .map((skill, i) => ({ skill, i }))
        .filter(({ i }) => march > (i / Math.max(skills.length - 1, 1)) * 0.7)
        .slice(-3)
        .map(({ skill, i }) => {
          const x = -5.5 + march * (2.2 + i * 1.55)
          const detail = {
            kind: 'skills',
            eyebrow: 'Khung kỹ năng · Dwarf',
            title: skill,
            body: [
              'Kỹ năng chuyên môn từ hồ sơ gốc.',
              i < 2 ? 'Nhóm ngôn ngữ' : i < 4 ? 'Thiết kế & dựng phim' : 'Sản xuất nội dung',
            ],
            tags: [skill],
          }
          return (
            <group key={skill}>
              <Dwarf
                variant={i}
                activity="walk"
                position={[x - 0.15, -2.25, 2.0]}
                onSelect={onSelect}
                detail={detail}
              />
              <SkillFrame
                label={skill}
                position={[x + 0.55, -1.35, 2.15]}
                lift={Math.sin(i + march * 4) * 0.05}
                onSelect={onSelect}
                detail={detail}
              />
            </group>
          )
        })}

      <HotOrb
        position={[-2.2, -3.0, 2.5]}
        color="#A8C8F0"
        scale={0.38}
        onSelect={onSelect}
        detail={{
          kind: 'skills',
          eyebrow: 'Technical skills',
          title: 'Năng lực chuyên môn',
          body: ['Tổng hợp kỹ thuật từ portfolio gốc.'],
          tags: [...skills],
        }}
      />
      <HotOrb
        position={[2.2, -3.0, 2.5]}
        color="#E0A8BA"
        scale={0.38}
        onSelect={onSelect}
        detail={{
          kind: 'skills',
          eyebrow: 'Soft skills',
          title: 'Phẩm chất mềm',
          body: [profile.heroQuote],
          tags: [...profile.softSkills],
        }}
      />
    </StoryStage>
  )
}

/**
 * 04 — Beanstalk: growth + experience platforms with full descriptions.
 */
export function BeanstalkAct({ progress, onSelect }) {
  const growth = beanstalkGrowth(progress)
  const focus = bandFocus(progress, INTERACT_BANDS.experience)

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.experience}
      worldPosition={[0, 0, ACT_Z.experience]}
      sky="night"
      particleLight="#C8E8A0"
    >
      <Suspense fallback={null}>
        <group position={[0, 1.4, 2.0]} scale={1.1}>
          <LivingBeanstalk growth={Math.max(growth, 0.12)} experiences={experiences} onSelect={onSelect} />
        </group>
      </Suspense>
      {growth > 0.5 && focus && <CloudBank count={2} y0={3 + growth * 2.5} spread={3} />}

      {focus && (
        <HotOrb
          position={[-3.2, -2.2, 2.1]}
          color="#D4B87A"
          scale={0.36}
          onSelect={onSelect}
          detail={{
            kind: 'experience',
            eyebrow: 'Cây Đậu Thần · Experience',
            title: 'Hành trình kinh nghiệm',
            subtitle: `${experiences.length} cột mốc thật`,
            body: experiences.map((e) => `${e.period}: ${e.role} — ${e.company}`),
            list: experiences.flatMap((e) => e.description.slice(0, 1)),
          }}
        />
      )}
    </StoryStage>
  )
}

/**
 * 05 — Rapunzel tower + golden flower + featured projects.
 */
export function CarriageAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.portfolio)
  const focus = bandFocus(progress, INTERACT_BANDS.portfolio)

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.portfolio}
      worldPosition={[0, 0, ACT_Z.portfolio]}
      sky="tower"
      particleLight="#FFE9B0"
    >
      <Suspense fallback={null}>
        <RapunzelTower bloom={0.6 + t * 0.5} />
      </Suspense>
      <TwinkleStar position={[-3, 4, -1]} phase={0} />
      <TwinkleStar position={[1, 5, -2]} phase={1.2} />
      <DriftingCloud position={[-2, 4.5, -3]} speed={0.09} span={11} />

      <HotOrb
        position={[-2.4, -2.0, 2.2]}
        color="#FFE9B0"
        scale={0.45}
        onSelect={onSelect}
        detail={{
          kind: 'project',
          eyebrow: 'Hoa vàng · Projects',
          title: 'Bộ dự án nổi bật',
          body: ['Chạm orb quanh tháp để xem từng dự án (ảnh + mô tả từ portfolio gốc).'],
          tags: featuredProjects.map((p) => p.title),
        }}
      />

      {featuredProjects.map((p, i) => {
        if (!focus || t < (i + 0.2) / featuredProjects.length) return null
        const ang = (i / featuredProjects.length) * Math.PI * 1.2 - 0.4
        return (
          <HotOrb
            key={p.id}
            position={[Math.cos(ang) * 3.2, -0.6 + (i % 3) * 0.7, 2.3]}
            color="#F0E6C8"
            scale={0.32}
            onSelect={onSelect}
            detail={{
              kind: 'project',
              eyebrow: `Dự án · ${p.category}`,
              title: p.title,
              subtitle: p.category,
              body: [p.description],
              image: p.thumbnail,
            }}
          />
        )
      })}
    </StoryStage>
  )
}

/**
 * 06 — Gather into letter + mailbox + full contact channels.
 */
export function MailboxAct({ progress, onSelect }) {
  const focus = bandFocus(progress, INTERACT_BANDS.contact)
  const [opened, setOpened] = useState(false)
  const contactDetail = {
    kind: 'contact',
    eyebrow: 'Hòm thư · Contact',
    title: 'Liên hệ với Yến Vy',
    subtitle: contact.area,
    body: [contact.letter],
  }

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.contact}
      worldPosition={[0, 0, ACT_Z.contact]}
      sky="night"
      particleLight="#E0A8BA"
    >
      <GatherIntoLetter active={focus} progress={progress} />
      <Suspense fallback={null}>
        <ContactPropLayers />
      </Suspense>

      <LivingMailbox
        position={[-1.4, -1.7, 2.2]}
        open={opened || focus}
        onSelect={(d) => {
          setOpened(true)
          onSelect?.(d)
        }}
        detail={contactDetail}
      />

      <MagicalLetter
        from={[3, 3, 0]}
        to={[-1.2, -1.1, 2.3]}
        delay={0}
        onSelect={onSelect}
        detail={contactDetail}
      />
      <MagicalLetter
        from={[-3, 2.5, -1]}
        to={[-1.0, -1.0, 2.2]}
        delay={0.35}
        onSelect={onSelect}
        detail={{
          kind: 'contact',
          eyebrow: 'Email',
          title: contact.email,
          body: [contact.letter],
        }}
      />
      <MagicalLetter
        from={[0, 4, -2]}
        to={[-1.5, -0.9, 2.1]}
        delay={0.65}
        onSelect={onSelect}
        detail={{
          kind: 'contact',
          eyebrow: 'Điện thoại',
          title: contact.phone,
          body: [`Khu vực: ${contact.area}`],
        }}
      />
      <MagicalLetter
        from={[2.5, 2.2, 1]}
        to={[-0.8, -0.85, 2.0]}
        delay={0.9}
        onSelect={onSelect}
        detail={{
          kind: 'contact',
          eyebrow: 'Khu vực',
          title: contact.area,
          body: [contact.letter, `Email: ${contact.email}`, `Điện thoại: ${contact.phone}`],
        }}
      />

      {focus && (
        <HotOrb
          position={[1.6, -1.8, 2.3]}
          color="#C48A9E"
          scale={0.48}
          onSelect={onSelect}
          detail={contactDetail}
        />
      )}
      <Fairy center={[2.2, 1.6, 1.5]} radius={1.1} speed={0.45} phase={1} scale={0.5} />
    </StoryStage>
  )
}
