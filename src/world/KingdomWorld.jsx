import React, { Component, memo, Suspense, useEffect, useState } from 'react'
import {
  BeanstalkShot,
  CarriageShot,
  CastleShot,
  MailboxShot,
  SkillsShot,
  WoodlandShot,
} from './film/scenes'
import { SHOT_ORDER, SHOTS, shotFor, shotIndex, shotLocal } from './film/shots'

class SoftBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err) {
    console.warn('[KingdomWorld] shot failed:', this.props.name, err)
  }
  render() {
    if (this.state.failed) {
      return (
        <mesh position={this.props.fallbackPos || [0, 1, 0]}>
          <planeGeometry args={[8, 4]} />
          <meshBasicMaterial color="#1A2440" />
        </mesh>
      )
    }
    return this.props.children
  }
}

/**
 * Which film sets should hold GPU textures: the current one, plus the neighbour the
 * visitor is heading towards once they are within the last/first 22% of a chapter.
 * Returns a string so React only re-renders the world when the window changes.
 */
export function mountKey(progress) {
  const cur = shotIndex(progress)
  const t = shotLocal(shotFor(progress), progress)
  let near = -1
  if (t > 0.7 && cur < SHOT_ORDER.length - 1) near = cur + 1
  else if (t < 0.22 && cur > 0) near = cur - 1
  return `${cur}:${near}`
}

/**
 * Six paper-theatre film sets (one per chapter). Rendering is keyed on `mount`
 * (see mountKey), not on scroll progress — scenes animate from the shared film clock.
 */
function KingdomWorld({ mount, onSelectDetail, skillIndex, onPick }) {
  const [cur, near] = mount.split(':').map(Number)
  // Mounted sets. Sets that are no longer wanted are released at once; a new current
  // set mounts after a short dwell (a chapter flicked past in a fast scroll never
  // uploads), and the neighbour is warmed only once the visitor has settled.
  const [active, setActive] = useState(() => [cur])
  useEffect(() => {
    const wanted = (i) => i === cur || i === near
    setActive((a) => (a.every(wanted) ? a : a.filter(wanted)))
    const timers = []
    const add = (i, ms) =>
      timers.push(setTimeout(() => setActive((a) => (a.includes(i) ? a : [...a, i])), ms))
    add(cur, 140)
    if (near >= 0) add(near, 600)
    return () => timers.forEach(clearTimeout)
  }, [cur, near])
  const visible = (i) => active.includes(i)

  const shots = {
    opening: <CastleShot />,
    woodland: <WoodlandShot onSelect={onSelectDetail} />,
    skills: <SkillsShot selected={skillIndex} onPick={onPick} />,
    experience: <BeanstalkShot onPick={onPick} />,
    portfolio: <CarriageShot />,
    contact: <MailboxShot />,
  }
  return (
    <>
      <color attach="background" args={['#070B16']} />
      {SHOT_ORDER.map((id, i) =>
        visible(i) ? (
          <SoftBoundary key={id} name={id} fallbackPos={[0, 0, SHOTS[id].anchorZ]}>
            <Suspense fallback={null}>{shots[id]}</Suspense>
          </SoftBoundary>
        ) : null
      )}
    </>
  )
}

export default memo(KingdomWorld)
