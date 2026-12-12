import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { SpriteAnimator } from '@react-three/drei'
import { CanvasTexture, NearestFilter, SRGBColorSpace } from 'three'

/** Build a 4-frame horizontal bird sheet for drei SpriteAnimator. */
function makeBirdSheet() {
  const fw = 64
  const fh = 48
  const frames = 4
  const canvas = document.createElement('canvas')
  canvas.width = fw * frames
  canvas.height = fh
  const ctx = canvas.getContext('2d')
  for (let i = 0; i < frames; i++) {
    const ox = i * fw
    ctx.clearRect(ox, 0, fw, fh)
    const flap = i % 2 === 0 ? -10 : 12
    ctx.fillStyle = '#4A7FB0'
    ctx.beginPath()
    ctx.ellipse(ox + 32, 28, 18, 10, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#E8D4A8'
    ctx.beginPath()
    ctx.moveTo(ox + 48, 28)
    ctx.lineTo(ox + 58, 26)
    ctx.lineTo(ox + 48, 32)
    ctx.fill()
    ctx.fillStyle = '#6A9FD0'
    ctx.beginPath()
    ctx.ellipse(ox + 28, 22 + flap * 0.15, 16, 5, (-20 + flap) * (Math.PI / 180), 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(ox + 28, 34 - flap * 0.15, 16, 5, (20 - flap) * (Math.PI / 180), 0, Math.PI * 2)
    ctx.fill()
  }
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  tex.minFilter = NearestFilter
  tex.magFilter = NearestFilter
  tex.needsUpdate = true

  const framesMeta = {}
  for (let i = 0; i < frames; i++) {
    framesMeta[`bird_${i}`] = {
      frame: { x: i * fw, y: 0, w: fw, h: fh },
      rotated: false,
      trimmed: false,
      spriteSourceSize: { x: 0, y: 0, w: fw, h: fh },
      sourceSize: { w: fw, h: fh },
    }
  }
  const spriteData = {
    frames: framesMeta,
    meta: { size: { w: fw * frames, h: fh }, scale: '1' },
    animations: { flap: Array.from({ length: frames }, (_, i) => `bird_${i}`) },
  }
  return { spriteTexture: tex, spriteData }
}

/**
 * Bird with SpriteAnimator flap cycle (2.5D).
 */
export default function BirdFlap({
  pathCenter = [0, 2.6, 1],
  radius = 3.5,
  speed = 0.45,
  phase = 0,
}) {
  const group = useRef()
  const dataset = useMemo(() => makeBirdSheet(), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase
    if (!group.current) return
    group.current.position.set(
      pathCenter[0] + Math.cos(t) * radius,
      pathCenter[1] + Math.sin(t * 2) * 0.4,
      pathCenter[2] + Math.sin(t) * radius * 0.3
    )
    group.current.rotation.y = Math.cos(t) > 0 ? 0 : Math.PI
  })

  return (
    <group ref={group}>
      <SpriteAnimator
        scale={0.85}
        position={[0, 0, 0]}
        autoPlay
        loop
        fps={8}
        frameName="flap"
        animationNames={['flap']}
        spriteDataset={dataset}
        alphaTest={0.1}
        asSprite={false}
      />
    </group>
  )
}
