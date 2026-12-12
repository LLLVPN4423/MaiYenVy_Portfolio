import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sampleCamera } from './path'

/**
 * Scroll-progress driven cinematic camera (Mythos NEXUS pattern).
 * No OrbitControls — visitor steers the journey by scrolling the rail.
 */
export default function CameraPath({ progressRef, reduced = false }) {
  const { camera } = useThree()
  const smooth = useRef(0)
  const look = useRef(new THREE.Vector3())

  useFrame((_, dt) => {
    const target = progressRef.current ?? 0
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2)
    if (Math.abs(target - smooth.current) > 0.18) smooth.current = target
    else smooth.current += (target - smooth.current) * k

    const { position, target: aim } = sampleCamera(smooth.current)
    camera.position.set(position[0], position[1], position[2])
    look.current.set(aim[0], aim[1], aim[2])
    camera.lookAt(look.current)
  })

  return null
}
