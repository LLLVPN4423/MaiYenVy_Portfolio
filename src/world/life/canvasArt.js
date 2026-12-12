/**
 * Runtime soft-illustrated sprites (canvas → CanvasTexture).
 * Independent transparent assets for living 2.5D actors — no paid packs.
 */
import * as THREE from 'three'

const cache = new Map()

function makeCanvas(w, h, draw) {
  const key = `${w}x${h}:${draw.name || 'fn'}:${draw.toString().length}`
  // Don't cache by draw.toString alone for parameterized draws — callers pass cacheKey
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

export function getArt(cacheKey, w, h, draw) {
  if (cache.has(cacheKey)) return cache.get(cacheKey)
  const tex = makeCanvas(w, h, draw)
  cache.set(cacheKey, tex)
  return tex
}

export function fairyTex() {
  return getArt('fairy', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    // glow
    const g = ctx.createRadialGradient(64, 70, 4, 64, 70, 40)
    g.addColorStop(0, 'rgba(255,236,180,0.95)')
    g.addColorStop(0.4, 'rgba(232,168,186,0.55)')
    g.addColorStop(1, 'rgba(232,168,186,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(64, 70, 40, 0, Math.PI * 2)
    ctx.fill()
    // body
    ctx.fillStyle = '#F8E8C8'
    ctx.beginPath()
    ctx.ellipse(64, 72, 8, 14, 0, 0, Math.PI * 2)
    ctx.fill()
    // head
    ctx.beginPath()
    ctx.arc(64, 52, 9, 0, Math.PI * 2)
    ctx.fill()
    // dress hint
    ctx.fillStyle = '#E8A8BA'
    ctx.beginPath()
    ctx.moveTo(56, 78)
    ctx.quadraticCurveTo(64, 98, 72, 78)
    ctx.fill()
  })
}

export function wingTex() {
  return getArt('wing', 96, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const g = ctx.createRadialGradient(30, 48, 2, 40, 48, 40)
    g.addColorStop(0, 'rgba(255,255,255,0.85)')
    g.addColorStop(0.5, 'rgba(200,184,232,0.45)')
    g.addColorStop(1, 'rgba(200,184,232,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(40, 48, 34, 22, -0.4, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function birdTex() {
  return getArt('bird2', 128, 96, (ctx) => {
    ctx.clearRect(0, 0, 128, 96)
    // soft glow
    const glow = ctx.createRadialGradient(64, 50, 4, 64, 50, 40)
    glow.addColorStop(0, 'rgba(180,210,240,0.35)')
    glow.addColorStop(1, 'rgba(180,210,240,0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(64, 50, 40, 0, Math.PI * 2)
    ctx.fill()
    const body = ctx.createLinearGradient(40, 30, 90, 70)
    body.addColorStop(0, '#9EC4E8')
    body.addColorStop(1, '#4A7AAB')
    ctx.fillStyle = body
    ctx.beginPath()
    ctx.ellipse(60, 52, 28, 16, -0.15, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(88, 44, 14, 11, 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#E8C070'
    ctx.beginPath()
    ctx.moveTo(98, 44)
    ctx.lineTo(114, 48)
    ctx.lineTo(98, 52)
    ctx.fill()
    ctx.fillStyle = 'rgba(40,70,110,0.55)'
    ctx.beginPath()
    ctx.ellipse(52, 42, 22, 10, -0.6, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function rabbitTex() {
  return getArt('rabbit', 64, 80, (ctx) => {
    ctx.clearRect(0, 0, 64, 80)
    ctx.fillStyle = '#F0E6D8'
    // ears
    ctx.beginPath()
    ctx.ellipse(24, 18, 6, 16, -0.2, 0, Math.PI * 2)
    ctx.ellipse(40, 18, 6, 16, 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#E8A8BA'
    ctx.beginPath()
    ctx.ellipse(24, 18, 3, 10, -0.2, 0, Math.PI * 2)
    ctx.ellipse(40, 18, 3, 10, 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#F0E6D8'
    ctx.beginPath()
    ctx.ellipse(32, 48, 16, 18, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(32, 32, 12, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function deerTex() {
  return getArt('deer', 120, 100, (ctx) => {
    ctx.clearRect(0, 0, 120, 100)
    ctx.fillStyle = '#C4A882'
    ctx.beginPath()
    ctx.ellipse(60, 62, 36, 18, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(92, 42, 14, 12, 0.2, 0, Math.PI * 2)
    ctx.fill()
    // antlers
    ctx.strokeStyle = '#A88860'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(88, 32)
    ctx.lineTo(82, 12)
    ctx.moveTo(88, 32)
    ctx.lineTo(98, 10)
    ctx.stroke()
    // legs
    ctx.fillStyle = '#B09070'
    ;[40, 52, 68, 80].forEach((x) => {
      ctx.fillRect(x, 74, 5, 20)
    })
  })
}

export function dwarfTex(variant = 0) {
  const colors = ['#C48A9E', '#7A9E6E', '#6A8AB0', '#C4A060', '#8A6A9E', '#9E6A6A', '#6A9E9E']
  const coat = colors[variant % colors.length]
  return getArt(`dwarf-${variant}`, 80, 100, (ctx) => {
    ctx.clearRect(0, 0, 80, 100)
    // hat
    ctx.fillStyle = coat
    ctx.beginPath()
    ctx.moveTo(40, 8)
    ctx.lineTo(18, 36)
    ctx.lineTo(62, 36)
    ctx.closePath()
    ctx.fill()
    // head
    ctx.fillStyle = '#F0D8C0'
    ctx.beginPath()
    ctx.arc(40, 42, 12, 0, Math.PI * 2)
    ctx.fill()
    // beard
    ctx.fillStyle = '#E8E0D0'
    ctx.beginPath()
    ctx.ellipse(40, 54, 10, 12, 0, 0, Math.PI * 2)
    ctx.fill()
    // body
    ctx.fillStyle = coat
    ctx.beginPath()
    ctx.ellipse(40, 72, 16, 18, 0, 0, Math.PI * 2)
    ctx.fill()
    // boots
    ctx.fillStyle = '#4A3830'
    ctx.fillRect(28, 88, 10, 8)
    ctx.fillRect(42, 88, 10, 8)
  })
}

export function leafTex() {
  return getArt('leaf', 64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64)
    ctx.fillStyle = '#5A9E4A'
    ctx.beginPath()
    ctx.ellipse(32, 34, 18, 28, 0.3, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#3E7A32'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(32, 58)
    ctx.quadraticCurveTo(36, 34, 28, 10)
    ctx.stroke()
  })
}

export function flowerTex() {
  return getArt('flower', 64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64)
    const petals = ['#E8A8BA', '#F0C8D4', '#E8B8C8']
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      ctx.fillStyle = petals[i % 3]
      ctx.beginPath()
      ctx.ellipse(32 + Math.cos(a) * 12, 32 + Math.sin(a) * 12, 10, 6, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#F0E6A0'
    ctx.beginPath()
    ctx.arc(32, 32, 8, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function letterTex() {
  return getArt('letter', 96, 64, (ctx) => {
    ctx.clearRect(0, 0, 96, 64)
    ctx.fillStyle = '#F4EAD8'
    ctx.fillRect(8, 10, 80, 44)
    ctx.strokeStyle = '#D4B87A'
    ctx.lineWidth = 2
    ctx.strokeRect(8, 10, 80, 44)
    ctx.beginPath()
    ctx.moveTo(8, 10)
    ctx.lineTo(48, 36)
    ctx.lineTo(88, 10)
    ctx.stroke()
    ctx.fillStyle = '#C48A9E'
    ctx.beginPath()
    ctx.arc(48, 34, 8, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function horseBodyTex() {
  return getArt('horse-body', 160, 100, (ctx) => {
    ctx.clearRect(0, 0, 160, 100)
    ctx.fillStyle = '#F4F0E8'
    ctx.beginPath()
    ctx.ellipse(70, 55, 48, 28, 0, 0, Math.PI * 2)
    ctx.fill()
    // neck + head
    ctx.beginPath()
    ctx.ellipse(118, 32, 16, 22, 0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(138, 22, 18, 12, 0.1, 0, Math.PI * 2)
    ctx.fill()
    // mane
    ctx.fillStyle = '#E8D4A8'
    ctx.beginPath()
    ctx.ellipse(108, 18, 10, 20, 0.4, 0, Math.PI * 2)
    ctx.fill()
    // tail
    ctx.beginPath()
    ctx.ellipse(24, 48, 12, 24, -0.6, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function horseLegTex() {
  return getArt('horse-leg', 24, 56, (ctx) => {
    ctx.clearRect(0, 0, 24, 56)
    ctx.fillStyle = '#E8E0D0'
    ctx.fillRect(6, 0, 12, 42)
    ctx.fillStyle = '#2A2420'
    ctx.fillRect(4, 40, 16, 14)
  })
}

export function carriageTex() {
  return getArt('carriage', 160, 120, (ctx) => {
    ctx.clearRect(0, 0, 160, 120)
    // pumpkin body
    const g = ctx.createRadialGradient(80, 60, 10, 80, 60, 55)
    g.addColorStop(0, '#F0A040')
    g.addColorStop(1, '#C06020')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(80, 62, 55, 42, 0, 0, Math.PI * 2)
    ctx.fill()
    // ridges
    ctx.strokeStyle = 'rgba(160,80,20,0.45)'
    ctx.lineWidth = 2
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath()
      ctx.ellipse(80 + i * 8, 62, 12, 40, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    // windows
    ctx.fillStyle = '#FFE9B0'
    ctx.beginPath()
    ctx.ellipse(62, 55, 10, 14, 0, 0, Math.PI * 2)
    ctx.ellipse(98, 55, 10, 14, 0, 0, Math.PI * 2)
    ctx.fill()
    // roof curl
    ctx.fillStyle = '#8A4020'
    ctx.beginPath()
    ctx.ellipse(80, 28, 18, 10, 0, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function wheelTex() {
  return getArt('wheel', 64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64)
    ctx.strokeStyle = '#D4B87A'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(32, 32, 26, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(32, 32, 6, 0, Math.PI * 2)
    ctx.fillStyle = '#E8D4A8'
    ctx.fill()
    ctx.strokeStyle = '#C4A060'
    ctx.lineWidth = 2
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(32, 32)
      ctx.lineTo(32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24)
      ctx.stroke()
    }
  })
}

export function mailboxTex() {
  return getArt('mailbox', 100, 140, (ctx) => {
    ctx.clearRect(0, 0, 100, 140)
    ctx.fillStyle = '#C48A9E'
    ctx.beginPath()
    ctx.roundRect?.(18, 30, 64, 90, 12)
    if (!ctx.roundRect) {
      ctx.rect(18, 30, 64, 90)
    }
    ctx.fill()
    ctx.fillStyle = '#E8D4A8'
    ctx.fillRect(28, 50, 44, 8)
    ctx.beginPath()
    ctx.arc(50, 20, 16, Math.PI, 0)
    ctx.fillStyle = '#A86880'
    ctx.fill()
    ctx.fillStyle = '#F0E6C8'
    ctx.beginPath()
    ctx.arc(50, 18, 8, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function windowGlowTex() {
  return getArt('window-glow', 32, 48, (ctx) => {
    ctx.clearRect(0, 0, 32, 48)
    const g = ctx.createRadialGradient(16, 24, 2, 16, 24, 20)
    g.addColorStop(0, 'rgba(255,233,176,0.95)')
    g.addColorStop(0.6, 'rgba(255,200,120,0.45)')
    g.addColorStop(1, 'rgba(255,180,80,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 32, 48)
  })
}

export function cloudTex() {
  return getArt('cloud', 160, 80, (ctx) => {
    ctx.clearRect(0, 0, 160, 80)
    ctx.fillStyle = 'rgba(220,228,255,0.35)'
    ;[
      [40, 45, 28],
      [70, 38, 34],
      [105, 44, 30],
      [55, 52, 22],
    ].forEach(([x, y, r]) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    })
  })
}
