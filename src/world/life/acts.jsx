import React, { Suspense, useMemo, useState } from 'react'
import { HotOrb } from '../plates'
import { INTERACT_BANDS, ACT_Z, beanstalkGrowth } from '../path'
import {
  profile,
  experiences,
  featuredProjects,
  contact,
  skillCreatures,
} from '../../content/portfolio'
import LivingBeanstalk from './LivingBeanstalk'
import {
  Fairy,
  DriftingCloud,
  TwinkleStar,
  Bird,
  Rabbit,
  Deer,
  MagicalLetter,
  LivingMailbox,
  PumpkinCarriage,
  SmokePuff,
} from './actors'
import { FireworksShow } from '../atmosphere'
import LayeredFairy from './poc/LayeredFairy'
import OpenBoneActor from './OpenBoneActor'
import {
  StoryStage,
  RoyalCastle,
  StoryPedestal,
  ProjectionCard,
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
 * 01 — Royal Castle opening film: establish → fireworks → dolly gate → fairies.
 * Content via fairy / title plate — no floating orb clutter.
 */
export function CastleAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.opening)
  const focus = bandFocus(progress, INTERACT_BANDS.opening)
  // Establish shot already shows castle; dolly deepen + gate later.
  const reveal = Math.min(1, Math.max(0.35, t / 0.28))
  const gateOpen = Math.max(0, (t - 0.42) / 0.55)
  const showFireworks = focus && t > 0.08 && t < 0.7
  const showFairies = t > 0.28

  const introDetail = {
    kind: 'about',
    eyebrow: 'Đêm khai màn',
    title: profile.name,
    subtitle: `${profile.role} · ${profile.school}`,
    body: [profile.quote, profile.heroQuote, ...profile.bio],
    tags: profile.gpa.map((g) => `${g.label}: ${g.value}`),
  }

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.opening}
      worldPosition={[0, 0, ACT_Z.opening]}
      sky="night"
      particleLight="#FFE9B0"
    >
      {showFireworks && <FireworksShow />}
      <DriftingCloud position={[-5.5, 4.6, -5]} speed={0.08} span={14} scale={1.15} />
      <DriftingCloud position={[5, 5.0, -6]} speed={0.06} span={12} scale={0.9} />
      <TwinkleStar position={[-4, 3.8, -2]} phase={0} />
      <TwinkleStar position={[3.5, 4.2, -1.5]} phase={1.1} />
      <TwinkleStar position={[0.5, 5.0, -3]} phase={2.2} />

      <Suspense fallback={null}>
        <RoyalCastle reveal={reveal} gateOpen={gateOpen} />
      </Suspense>

      {showFairies && (
        <Suspense fallback={null}>
          {FAIRY_OBONE ? (
            <OpenBoneActor
              src={FAIRY_OBONE}
              position={[0, 1.3, 1.9]}
              scale={0.012}
              onSelect={onSelect}
              detail={introDetail}
            />
          ) : (
            <LayeredFairy
              center={[0, 1.15 + gateOpen * 0.7, 1.9]}
              radius={1.0 + (1 - gateOpen) * 1.6}
              speed={0.5}
              phase={0}
              scale={0.85 + gateOpen * 0.3}
              onSelect={onSelect}
              detail={introDetail}
            />
          )}
          <Fairy center={[1.5, 2.3, 1.5]} radius={1.3} speed={0.55} phase={1.4} scale={0.5} />
        </Suspense>
      )}
    </StoryStage>
  )
}

/**
 * 02 — Snow White enchanted woodland: cottage clearing + living About storybook.
 */
export function WoodlandAct({ progress, onSelect }) {
  const focus = bandFocus(progress, INTERACT_BANDS.about)
  const t = localT(progress, INTERACT_BANDS.about)
  const cards = useMemo(
    () => [
      {
        title: profile.name,
        lines: [profile.role, profile.school, profile.quote],
        detail: {
          kind: 'about',
          eyebrow: 'Rừng Bạch Tuyết · About',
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
  const cardIndex = focus ? Math.min(cards.length - 1, Math.floor(t * cards.length)) : 0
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
        <LayerPlane
          url={`${HC}about/cottage.svg`}
          position={[0.35, 0.55, -0.6]}
          size={[5.8, 4.35]}
          opacity={0.96}
          renderOrder={1}
        />
      </Suspense>

      <SmokePuff position={[2.05, 2.05, -0.35]} />

      {/* Storybook sits clear of cottage mass — readable About path */}
      <group position={[-2.35, 0.15, 1.55]} scale={0.86}>
        <StoryPedestal>
          <ProjectionCard title={card.title} lines={card.lines} onSelect={onSelect} detail={card.detail} />
        </StoryPedestal>
      </group>

      <Deer position={[-3.6, -1.85, 1.2]} onSelect={onSelect} detail={cards[0].detail} />
      <Rabbit position={[1.8, -2.2, 2.0]} hopPhase={0} onSelect={onSelect} detail={cards[2].detail} />
      <Rabbit position={[3.1, -2.35, 1.7]} hopPhase={1.4} onSelect={onSelect} detail={cards[1].detail} />
      <Bird pathCenter={[0.2, 2.4, 0.9]} radius={2.8} speed={0.4} phase={0} />
      <DriftingCloud position={[2.5, 3.8, -2.5]} speed={0.07} span={9} scale={0.75} />
    </StoryStage>
  )
}

/**
 * 03 — Magical Animal Kingdom: creatures ↔ verified technical skills (+ soft storybook).
 */
export function SkillsAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.skills)
  const focus = bandFocus(progress, INTERACT_BANDS.skills)
  const reveal = Math.min(1, t * 1.35)
  const activeIdx = Math.min(
    skillCreatures.length - 1,
    Math.floor(Math.max(0, t) * skillCreatures.length)
  )
  const active = skillCreatures[activeIdx]
  const activeDetail = {
    kind: 'skills',
    eyebrow: `${active.animal} · Kỹ năng`,
    title: active.skill,
    body: [active.blurb, 'Tên kỹ năng lấy từ hồ sơ gốc — không bịa metric.'],
    tags: [active.skill, ...profile.softSkills.slice(0, 1)],
  }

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
          url={`${HC}about/trees.svg`}
          position={[0, 1.4, -3.2]}
          size={[14, 9]}
          opacity={0.55}
          renderOrder={0}
        />
      </Suspense>
      <DriftingCloud position={[-3, 3.5, -2]} speed={0.06} span={10} scale={0.7} />

      {focus && (
        <group position={[0.1, 0.55, 1.5]} scale={0.88}>
          <StoryPedestal>
            <ProjectionCard
              title={active.skill}
              lines={[active.animal, active.blurb]}
              onSelect={onSelect}
              detail={activeDetail}
            />
          </StoryPedestal>
        </group>
      )}

      {skillCreatures.map((c, i) => {
        if (reveal < (i + 0.12) / skillCreatures.length) return null
        const x = -4.0 + i * 1.5
        const detail = {
          kind: 'skills',
          eyebrow: `${c.animal} · Kỹ năng`,
          title: c.skill,
          body: [c.blurb, 'Tên kỹ năng lấy từ hồ sơ gốc — không bịa metric.'],
          tags: [c.skill],
        }
        if (i % 3 === 0) {
          return <Deer key={c.id} position={[x, -1.85, 1.6]} onSelect={onSelect} detail={detail} />
        }
        if (i % 3 === 1) {
          return (
            <Rabbit key={c.id} position={[x, -2.25, 1.9]} hopPhase={i} onSelect={onSelect} detail={detail} />
          )
        }
        return (
          <Bird
            key={c.id}
            pathCenter={[x, 1.6, 1.2]}
            radius={0.85}
            speed={0.5}
            phase={i}
          />
        )
      })}

      {focus && (
        <group position={[2.6, -2.4, 2.2]}>
          <Rabbit
            hopPhase={2.2}
            onSelect={onSelect}
            detail={{
              kind: 'skills',
              eyebrow: 'Soft skills',
              title: 'Phẩm chất mềm',
              body: [profile.heroQuote],
              tags: [...profile.softSkills],
            }}
          />
        </group>
      )}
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
 * 05 — Cinderella midnight carriage (verified projects only — no Rapunzel tower).
 */
export function CarriageAct({ progress, onSelect }) {
  const t = localT(progress, INTERACT_BANDS.portfolio)
  const focus = bandFocus(progress, INTERACT_BANDS.portfolio)

  return (
    <StoryStage
      progress={progress}
      band={INTERACT_BANDS.portfolio}
      worldPosition={[0, 0, ACT_Z.portfolio]}
      sky="night"
      particleLight="#FFE9B0"
    >
      <Suspense fallback={null}>
        <LayerPlane
          url={`${HC}portfolio/carriage-road.svg`}
          position={[0, 1.1, -4]}
          size={[16, 9]}
          opacity={0.92}
          renderOrder={0}
        />
      </Suspense>
      <TwinkleStar position={[-3.5, 3.8, -1]} phase={0} />
      <TwinkleStar position={[2.8, 4.2, -2]} phase={1.4} />
      <DriftingCloud position={[-2, 3.6, -3]} speed={0.08} span={11} scale={0.85} />

      <PumpkinCarriage
        position={[-3.2, -1.55, 1.6]}
        localProgress={t}
        onSelect={onSelect}
        detail={{
          kind: 'project',
          eyebrow: 'Xe bí ngô · Projects',
          title: 'Hành trình dự án',
          body: ['Dự án thật từ hồ sơ — không gồm mock TikTok/Instagram/Unsplash design.'],
          tags: featuredProjects.map((p) => p.title),
        }}
      />

      {featuredProjects.map((p, i) => {
        if (!focus || t < (i + 0.25) / featuredProjects.length) return null
        const x = -3 + i * 1.15
        return (
          <HotOrb
            key={p.id}
            position={[x, -0.9 + (i % 2) * 0.35, 2.1]}
            color="#F0E6C8"
            scale={0.3}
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
