import React, { Component, Suspense } from 'react'
import { KingdomSky } from './atmosphere'
import {
  CastleAct,
  WoodlandAct,
  SkillsAct,
  BeanstalkAct,
  CarriageAct,
  MailboxAct,
} from './life/acts'
import { ACT_Z } from './path'

class SoftBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err) {
    console.warn('[KingdomWorld] act failed:', this.props.name, err)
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
 * Living cinematic kingdom — Mythos NEXUS path + independently animated life layers.
 * Background plates = atmosphere only; characters/objects animate on their own.
 */
export default function KingdomWorld({ progress, onSelectDetail }) {
  return (
    <>
      <KingdomSky fireworks={false} progress={progress} />

      <SoftBoundary name="castle" fallbackPos={[0, 1, ACT_Z.opening]}>
        <Suspense fallback={null}>
          <CastleAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>

      <SoftBoundary name="woodland" fallbackPos={[0, 1, ACT_Z.woodland]}>
        <Suspense fallback={null}>
          <WoodlandAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>

      <SoftBoundary name="skills" fallbackPos={[0, 1, ACT_Z.skills]}>
        <Suspense fallback={null}>
          <SkillsAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>

      <SoftBoundary name="beanstalk" fallbackPos={[0, 2, ACT_Z.experience]}>
        <Suspense fallback={null}>
          <BeanstalkAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>

      <SoftBoundary name="carriage" fallbackPos={[0, 1, ACT_Z.portfolio]}>
        <Suspense fallback={null}>
          <CarriageAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>

      <SoftBoundary name="mailbox" fallbackPos={[0, 1, ACT_Z.contact]}>
        <Suspense fallback={null}>
          <MailboxAct progress={progress} onSelect={onSelectDetail} />
        </Suspense>
      </SoftBoundary>
    </>
  )
}
