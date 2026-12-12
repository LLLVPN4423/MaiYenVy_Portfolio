import React, { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * R3F wrapper for @openbone/three.
 * Loads `.obone` when `src` is set; otherwise renders nothing (sandbox-ready).
 * Call OpenBoneObject3D.update(dt) every frame.
 */
export default function OpenBoneActor({
  src = null,
  position = [0, 0, 0],
  scale = 0.01,
  stateMachine = null,
  input = null,
  onSelect,
  detail,
}) {
  const group = useRef()
  const actor = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!src) return undefined
    let cancelled = false
    ;(async () => {
      try {
        const { OpenBoneObject3D } = await import('@openbone/three')
        const opts = stateMachine ? { stateMachine } : {}
        const obj = await OpenBoneObject3D.from(src, opts)
        if (cancelled) {
          obj.parent?.remove(obj)
          return
        }
        obj.scale.setScalar(scale)
        if (group.current) group.current.add(obj)
        actor.current = obj
        if (input && typeof obj.setInput === 'function') {
          Object.entries(input).forEach(([k, v]) => obj.setInput(k, v))
        }
        setReady(true)
      } catch (err) {
        console.warn('[OpenBoneActor] load failed', src, err)
        setFailed(true)
      }
    })()
    return () => {
      cancelled = true
      if (actor.current && group.current) {
        group.current.remove(actor.current)
      }
      actor.current = null
    }
  }, [src, scale, stateMachine])

  useFrame((_, dt) => {
    if (actor.current?.update) actor.current.update(dt)
  })

  if (!src || failed) return null

  return (
    <group
      ref={group}
      position={position}
      visible={ready}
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
    />
  )
}
