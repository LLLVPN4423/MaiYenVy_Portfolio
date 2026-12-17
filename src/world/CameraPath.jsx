import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sampleCamera } from './path'
import { sampleShotCamera, shotFor, shotLocal } from './film/shots'
import { filmClock } from './film/filmClock'

const PATH_FOV = 28

/**
 * Scroll-progress driven cinematic camera (Mythos NEXUS pattern).
 * No OrbitControls — visitor steers the journey by scrolling the rail.
 * Inside a film shot band the camera follows that shot's push/pan/fov keys instead.
 */
export default function CameraPath({ progressRef, reduced = false }) {
  const { camera, size } = useThree()
  const smooth = useRef(0)
  const look = useRef(new THREE.Vector3())

  useFrame((_, dt) => {
    const target = progressRef.current ?? 0
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2)
    if (Math.abs(target - smooth.current) > 0.18) smooth.current = target
    else smooth.current += (target - smooth.current) * k
    filmClock.smooth = smooth.current

    const shot = shotFor(smooth.current)
    let position
    let aim
    let fov = PATH_FOV
    if (shot) {
      const local = shotLocal(shot, smooth.current)
      const cam = sampleShotCamera(shot, local)
      position = cam.position
      aim = cam.target
      fov = cam.fov
      const aspect = size.width / Math.max(1, size.height)
      if (aspect < 1) {
        // Portrait: open the lens a little (layers carry overscan) and centre on the shot's subject.
        fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * 1.14) * 180) / Math.PI
        const fx = typeof shot.portraitX === 'function' ? shot.portraitX(local) : shot.portraitX ?? 0
        const fy = shot.portraitY ?? 0
        position = [position[0] + fx, position[1] + fy, position[2]]
        aim = [aim[0] + fx, aim[1] + fy, aim[2]]
      }
    } else {
      const cam = sampleCamera(smooth.current)
      position = cam.position
      aim = cam.target
    }

    camera.position.set(position[0], position[1], position[2])
    look.current.set(aim[0], aim[1], aim[2])
    camera.lookAt(look.current)
    if (Math.abs(camera.fov - fov) > 1e-3) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
  })

  return null
}
