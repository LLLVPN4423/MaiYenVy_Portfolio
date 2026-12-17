/**
 * Chapter 04 — The Magic Beanstalk at twilight. Tall layers: the camera cranes UP.
 * Layer heights are multiples of the frame (k); v is measured from the TOP of the tall canvas.
 * Key light: last sunset glow low on the LEFT, moonlight from above as we climb.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, stars, flower } from './lib.mjs'

export const K = { sky: 1.3, clouds: 1.6, stalk: 2.4 }
const SH = Math.round(H * K.stalk)

/** Milestone buds on the stalk layer, oldest (bottom) → newest (top). */
export const PODS = [
  [1170, 2120],
  [748, 1720],
  [1180, 1320],
  [742, 920],
  [1160, 540],
]

const stalkX = (v) => 960 + Math.sin(v / 260) * 120 + Math.sin(v / 90) * 14

export function skySvg() {
  const r = rng(83)
  const vh = Math.round(H * K.sky)
  const defs =
    linear('sky', [[0, '#0E1236'], [0.45, '#2A2A66'], [0.75, '#7A5A9A'], [0.92, '#E89A8E'], [1, '#F7C29A']]) +
    radial('moon', [[0, '#FFFBEA', 1], [0.08, '#FFF4D0', 0.95], [0.1, '#FFF4D0', 0.3], [1, '#FFF4D0', 0]])
  let s = `<rect width="${W}" height="${vh}" fill="url(#sky)"/>`
  s += stars(r, 260, { yMax: vh * 0.7 })
  s += `<circle cx="1420" cy="260" r="300" fill="url(#moon)"/><circle cx="1420" cy="260" r="38" fill="#FFF8E2"/>`
  return svgDoc(s, { px: 960, vw: W, vh, defs })
}

export function cloudsSvg() {
  const r = rng(89)
  const vh = Math.round(H * K.clouds)
  const defs = blur('cb', 12) + linear('castle', [[0, '#E8E0F8'], [1, '#B8B0D8']])
  const bank = (cy, w, o, tint) => {
    let g = `<g filter="url(#cb)" opacity="${o}">`
    for (let i = 0; i < 9; i++) {
      const x = r() * W
      const rw = w * (0.5 + r() * 0.6)
      g += `<ellipse cx="${f(x)}" cy="${f(cy + (r() - 0.5) * 60)}" rx="${f(rw)}" ry="${f(rw * 0.18)}" fill="${tint}"/>`
    }
    return g + '</g>'
  }
  let s = ''
  // the giant's cloud castle, pale, at the very top
  s += `<g opacity="0.85"><path d="M760 300 V170 L790 120 L820 170 V230 H880 V120 L920 60 L960 120 V230 H1020 V160 L1050 110 L1080 160 V300Z" fill="url(#castle)"/>`
  for (const [x, y] of [[790, 200], [920, 150], [920, 200], [1050, 190]]) s += `<rect x="${x - 6}" y="${y}" width="12" height="18" rx="6" fill="#FFF0C8"/>`
  s += '</g>'
  s += bank(300, 420, 0.95, '#F2ECFA') + bank(360, 360, 0.9, '#D8D0EE')
  s += bank(700, 260, 0.55, '#C8BCE6') + bank(1100, 240, 0.45, '#D8A8C8') + bank(1450, 220, 0.4, '#F2B8A8')
  return svgDoc(s, { px: 1280, vw: W, vh, defs })
}

export function stalkSvg() {
  const r = rng(97)
  const defs =
    linear('vine', [[0, '#9AD07A'], [0.5, '#4E9A52'], [1, '#2A5A3A']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('leaf', [[0, '#A8D888'], [1, '#3E7A46']], { x1: 0, y1: 0, x2: 1, y2: 1 }) +
    linear('soil', [[0, '#6A4A34'], [1, '#2E2018']]) +
    linear('lawn', [[0, '#7AA060'], [1, '#2E4A36']]) +
    radial('bud', [[0, '#FFF6C8'], [0.6, '#F7C85A'], [1, '#D8902E']]) +
    blur('cb', 10)
  let s = ''
  // garden at the foot of the stalk
  s += `<path d="M-40 ${SH} L-40 ${SH - 200} C400 ${SH - 240} 1500 ${SH - 240} 1960 ${SH - 200} L1960 ${SH}Z" fill="url(#lawn)"/>`
  s += `<ellipse cx="960" cy="${SH - 170}" rx="220" ry="44" fill="url(#soil)"/>`
  const fence = (x0, x1, y) => {
    let o = `<path d="M${x0} ${y - 22} H${x1} M${x0} ${y - 8} H${x1}" stroke="#C8BCA8" stroke-width="5"/>`
    for (let x = x0; x <= x1; x += 20) o += `<path d="M${x} ${y} V${y - 36} l6 -8 6 8 V${y}Z" fill="#E8DCC8"/>`
    return o
  }
  s += fence(60, 640, SH - 196) + fence(1280, 1880, SH - 196)
  for (let i = 0; i < 160; i++) {
    const x = r() * W
    const y = SH - 210 + r() * 200
    s += `<path d="M${f(x)} ${f(y)} q-2 -9 -5 -15 M${f(x)} ${f(y)} q1 -10 5 -13" stroke="${x < 900 ? '#A8C880' : '#3E6248'}" stroke-width="1.4" fill="none" opacity="0.7"/>`
  }
  for (let i = 0; i < 40; i++) s += flower(r() * W, SH - 150 + r() * 140, 3 + r() * 3, ['#FFFFFF', '#F7D26A', '#F28CA8'][i % 3], '#FFD86A')
  // two strands twisting up
  const strand = (phase, width, col) => {
    let d = ''
    for (let v = SH - 160; v >= 120; v -= 20) {
      const x = stalkX(v) + Math.sin(v / 70 + phase) * 26
      d += `${v === SH - 160 ? 'M' : 'L'}${f(x)} ${v} `
    }
    return `<path d="${d}" stroke="${col}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  }
  s += strand(Math.PI, 46, '#2A5A3A') + strand(Math.PI, 34, 'url(#vine)')
  s += strand(0, 58, '#2A5A3A') + strand(0, 44, 'url(#vine)')
  s += strand(0, 8, '#C8F0A0').replace('stroke-width="8"', 'stroke-width="8" opacity="0.35" transform="translate(-12 0)"')
  // heart leaves + tendrils
  for (let v = SH - 260; v > 200; v -= 92) {
    const side = Math.round(v / 92) % 2 ? 1 : -1
    const x0 = stalkX(v) + side * 26
    const len = 90 + r() * 60
    const ex = x0 + side * len
    const ey = v - 30 - r() * 30
    s += `<path d="M${f(x0)} ${f(v)} Q${f((x0 + ex) / 2)} ${f(v + 20)} ${f(ex)} ${f(ey)}" stroke="#3E7A46" stroke-width="6" fill="none"/>`
    const lw = 46 + r() * 30
    s += `<path d="M${f(ex)} ${f(ey + lw * 0.5)} C${f(ex - lw)} ${f(ey)} ${f(ex - lw * 0.6)} ${f(ey - lw)} ${f(ex)} ${f(ey - lw * 0.45)} C${f(ex + lw * 0.6)} ${f(ey - lw)} ${f(ex + lw)} ${f(ey)} ${f(ex)} ${f(ey + lw * 0.5)}Z" fill="url(#leaf)" transform="rotate(${side * 40} ${f(ex)} ${f(ey)})"/>`
    s += `<path d="M${f(ex)} ${f(ey + lw * 0.4)} V${f(ey - lw * 0.35)}" stroke="#2E6A3A" stroke-width="2" transform="rotate(${side * 40} ${f(ex)} ${f(ey)})"/>`
    if (r() > 0.4) {
      const tx = x0 - side * 30
      s += `<path d="M${f(tx)} ${f(v - 10)} c${-side * 30} -10 ${-side * 40} -40 ${-side * 16} -50 c${side * 14} -6 ${side * 20} 10 ${side * 8} 16" stroke="#6AAA5A" stroke-width="3" fill="none"/>`
    }
  }
  // milestone buds on short branches
  for (const [px, py] of PODS) {
    const sx = stalkX(py)
    s += `<path d="M${f(sx)} ${py + 30} Q${f((sx + px) / 2)} ${py + 50} ${px} ${py + 8}" stroke="#3E7A46" stroke-width="10" fill="none" stroke-linecap="round"/>`
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      s += `<ellipse cx="${f(px + Math.cos(a) * 30)}" cy="${f(py + Math.sin(a) * 30)}" rx="26" ry="15" transform="rotate(${f((a * 180) / Math.PI)} ${f(px + Math.cos(a) * 30)} ${f(py + Math.sin(a) * 30)})" fill="#FFE9A8"/>`
    }
    s += `<circle cx="${px}" cy="${py}" r="24" fill="url(#bud)"/>`
  }
  // the stalk vanishes into cloud at the top
  s += `<g filter="url(#cb)">`
  for (let i = 0; i < 10; i++) s += `<ellipse cx="${f(700 + r() * 520)}" cy="${f(120 + r() * 120)}" rx="${f(140 + r() * 120)}" ry="${f(40 + r() * 30)}" fill="#EEE6F8"/>`
  s += '</g>'
  return svgDoc(s, { px: 1280, vw: W, vh: SH, defs })
}

export function stalkLightsSvg() {
  const r = rng(101)
  const defs = radial('glow', [[0, '#FFF2C0', 1], [0.25, '#FFD878', 0.6], [1, '#FFB050', 0]])
  let s = ''
  for (const [px, py] of PODS) s += `<circle cx="${px}" cy="${py}" r="120" fill="url(#glow)"/>`
  for (let i = 0; i < 90; i++) {
    const v = 200 + r() * (SH - 500)
    const x = stalkX(v) + (r() - 0.5) * 260
    s += `<circle cx="${f(x)}" cy="${f(v)}" r="${f(1.5 + r() * 2.5)}" fill="#FFF0C0" opacity="${f(0.4 + r() * 0.6)}"/>`
  }
  return svgDoc(s, { px: 960, vw: W, vh: SH, defs })
}

export function foregroundSvg() {
  const r = rng(103)
  let s = ''
  for (let i = 0; i < 26; i++) {
    const left = i % 2 === 0
    const x = left ? -20 + r() * 360 : 1580 + r() * 360
    const y = 980 + r() * 120
    const lw = 70 + r() * 60
    const rot = left ? -30 + r() * 40 : 170 + r() * 40
    s += `<path d="M${f(x)} ${f(y + lw * 0.5)} C${f(x - lw)} ${f(y)} ${f(x - lw * 0.6)} ${f(y - lw)} ${f(x)} ${f(y - lw * 0.45)} C${f(x + lw * 0.6)} ${f(y - lw)} ${f(x + lw)} ${f(y)} ${f(x)} ${f(y + lw * 0.5)}Z" fill="${r() > 0.5 ? '#2A5A3A' : '#1E4430'}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})"/>`
  }
  return svgDoc(s, { px: 1280 })
}
