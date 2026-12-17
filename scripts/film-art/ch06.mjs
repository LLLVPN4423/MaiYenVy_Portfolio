/**
 * Chapter 06 — Dawn garden with the enchanted mailbox. The night is over.
 * Key light: sunrise low on the RIGHT behind the hills → warm rims on the right.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, ridgePath, broadleaf, flower, fern } from './lib.mjs'

export const MAILBOX = { x: 1060, base: 870, slot: [1060, 640], hinge: [1146, 612] }

export function skySvg() {
  const r = rng(137)
  const defs =
    linear('sky', [[0, '#5A6AA8'], [0.35, '#A88AB8'], [0.7, '#F2B4A0'], [0.9, '#FFD8A8']]) +
    radial('sun', [[0, '#FFFBEA', 1], [0.12, '#FFE6B0', 0.9], [0.45, '#FFC490', 0.35], [1, '#FFC490', 0]]) +
    blur('c', 14)
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  s += `<circle cx="1480" cy="640" r="560" fill="url(#sun)"/>`
  const puff = (cx, cy, w, o) =>
    `<g filter="url(#c)" opacity="${o}"><ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${w * 0.12}" fill="#FFD2C0"/><ellipse cx="${cx + w * 0.2}" cy="${cy - w * 0.06}" rx="${w * 0.4}" ry="${w * 0.1}" fill="#FFF0E0"/><ellipse cx="${cx}" cy="${cy + w * 0.05}" rx="${w * 0.8}" ry="${w * 0.05}" fill="#9A7AA8"/></g>`
  for (let i = 0; i < 6; i++) s += puff(100 + r() * 1700, 120 + r() * 300, 180 + r() * 200, 0.5 + r() * 0.4)
  return svgDoc(s, { px: 1280, defs })
}

export function farSvg() {
  const r = rng(139)
  const defs = linear('hz', [[0, '#C8A8C0'], [1, '#9A86A8']])
  let s = ''
  s += `<path d="${ridgePath(r, { baseY: 660, rough: 80, depth: 6 })}" fill="url(#hz)" opacity="0.9"/>`
  // the castle from chapter one, tiny and far: the journey's beginning
  const cx = 520
  const t = (x, top, w) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${640 - top}" fill="#B898B8"/><path d="M${x - w / 2 - 4} ${top} L${x} ${top - w * 1.4} L${x + w / 2 + 4} ${top}Z" fill="#D8A0B8"/>`
  s += t(cx - 60, 560, 22) + t(cx + 60, 560, 22) + t(cx - 26, 520, 26) + t(cx + 26, 524, 26) + t(cx, 480, 34)
  s += `<rect x="${cx - 80}" y="590" width="160" height="50" fill="#B898B8"/>`
  s += `<path d="${ridgePath(r, { baseY: 730, rough: 60, depth: 6 })}" fill="#8A7A9A"/>`
  for (let i = 0; i < 40; i++) {
    const x = r() * W
    s += broadleaf(r, x, 760 + r() * 20, 70 + r() * 50, { trunk: '#7A6A8A', dark: '#7A6A8A', mid: '#8E7E9C', lobes: 7 })
  }
  s += `<rect x="-60" y="770" width="${W + 120}" height="${H}" fill="#7A6A8A"/>`
  return svgDoc(s, { px: 1280, defs })
}

export function midSvg() {
  const r = rng(149)
  let s = ''
  // rose arch over the garden path (left of the mailbox)
  const ax = 560
  s += `<path d="M${ax - 170} 920 V560 C${ax - 170} 380 ${ax + 170} 380 ${ax + 170} 560 V920" stroke="#E8E0D8" stroke-width="16" fill="none"/>`
  s += `<path d="M${ax - 150} 920 V566 C${ax - 150} 410 ${ax + 150} 410 ${ax + 150} 566 V920" stroke="#C8BCB4" stroke-width="6" fill="none"/>`
  for (let i = 0; i < 110; i++) {
    const t = r()
    const a = Math.PI * t
    const onArch = r() > 0.35
    const x = onArch ? ax - Math.cos(a) * 165 : ax + (r() > 0.5 ? 1 : -1) * 165
    const y = onArch ? 560 - Math.sin(a) * 170 : 560 + r() * 360
    const rr = 12 + r() * 14
    s += `<ellipse cx="${f(x + (r() - 0.5) * 30)}" cy="${f(y + (r() - 0.5) * 30)}" rx="${f(rr * 1.3)}" ry="${f(rr)}" fill="${r() > 0.5 ? '#3E6A4A' : '#2E5240'}"/>`
    if (r() > 0.55) s += `<circle cx="${f(x + (r() - 0.5) * 30)}" cy="${f(y + (r() - 0.5) * 30)}" r="${f(7 + r() * 6)}" fill="${['#F27A9A', '#FFB8C8', '#E85A7A'][i % 3]}"/>`
  }
  // trees framing right
  s += broadleaf(r, 1800, 860, 640, { trunk: '#4A3830', dark: '#2E4A3E', mid: '#3E6248', light: '#86A866', lobes: 12 })
  s += broadleaf(r, 120, 860, 520, { trunk: '#4A3830', dark: '#2A4238', mid: '#36584A', light: null, lobes: 11 })
  return svgDoc(s, { px: 1600 })
}

export function gardenSvg() {
  const r = rng(151)
  const m = MAILBOX
  const defs =
    linear('lawn', [[0, '#B8C880'], [0.4, '#7A9A60'], [1, '#3E5A44']]) +
    linear('path', [[0, '#E8D2B8'], [1, '#A88A78']]) +
    linear('box', [[0, '#5A6AA8'], [0.6, '#7A8AC8'], [1, '#A8B4E8']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('post', [[0, '#5A4030'], [1, '#9A7050']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    radial('sunPool', [[0, '#FFE6B8', 0.55], [1, '#FFE6B8', 0]])
  let s = `<path d="M-40 ${H} L-40 800 C400 770 1300 770 1960 790 L1960 ${H}Z" fill="url(#lawn)"/>`
  s += `<ellipse cx="1300" cy="860" rx="700" ry="120" fill="url(#sunPool)"/>`
  // stepping path from the arch to the viewer
  for (let i = 0; i < 11; i++) {
    const t = i / 10
    const x = 560 + t * t * 260
    const y = 900 + t * 180
    const sz = 22 + t * 40
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sz * 1.5)}" ry="${f(sz * 0.5)}" fill="url(#path)"/>`
  }
  // mailbox
  s += `<ellipse cx="${m.x}" cy="${m.base}" rx="90" ry="14" fill="#2E4A3A" opacity="0.45"/>`
  s += `<rect x="${m.x - 14}" y="660" width="28" height="${m.base - 660}" fill="url(#post)"/>`
  s += `<path d="M${m.x - 110} 680 V610 C${m.x - 110} 540 ${m.x + 110} 540 ${m.x + 110} 610 V680Z" fill="url(#box)"/>`
  s += `<path d="M${m.x - 110} 680 V610 C${m.x - 110} 560 ${m.x - 60} 548 ${m.x - 40} 548" stroke="#C8D0F4" stroke-width="5" fill="none" opacity="0.7"/>`
  s += `<path d="M${m.x - 116} 684 h232" stroke="#E8C060" stroke-width="6"/>`
  s += `<rect x="${m.slot[0] - 50}" y="${m.slot[1] - 8}" width="100" height="14" rx="7" fill="#2A2E50"/>`
  s += `<path d="M${m.x - 36} 600 h72" stroke="#E8C060" stroke-width="3"/>`
  s += `<circle cx="${m.x}" cy="580" r="10" fill="#F7A8C8"/>`
  for (let i = 0; i < 12; i++) {
    const a = r() * Math.PI
    s += `<ellipse cx="${f(m.x - 14 + Math.cos(a) * 30)}" cy="${f(760 - Math.sin(a) * 60 + 60)}" rx="12" ry="7" fill="#3E7A46" transform="rotate(${f(r() * 180)} ${f(m.x - 14 + Math.cos(a) * 30)} ${f(820 - Math.sin(a) * 60)})"/>`
  }
  s += `<circle cx="${m.x - 22}" cy="720" r="9" fill="#F27A9A"/><circle cx="${m.x + 18}" cy="760" r="8" fill="#FFB8C8"/>`
  // picket fence across the garden
  let fence = `<path d="M-20 840 H${m.x - 160} M${m.x + 160} 846 H1960 M-20 818 H${m.x - 160} M${m.x + 160} 824 H1960" stroke="#F2E8D8" stroke-width="6"/>`
  for (let x = -10; x < 1960; x += 22) {
    if (Math.abs(x - m.x) < 160) continue
    fence += `<path d="M${x} 860 V806 l7 -10 7 10 V860Z" fill="#FFF8EC"/><path d="M${x + 7} 796 l7 10 V860 h-7Z" fill="#E2D2BE"/>`
  }
  s += fence
  for (let i = 0; i < 300; i++) {
    const x = r() * W
    const y = 800 + Math.pow(r(), 0.7) * 280
    const h = 6 + r() * 16
    s += `<path d="M${f(x)} ${f(y)} q-2 ${f(-h * 0.6)} -5 ${f(-h)} M${f(x)} ${f(y)} q1 ${f(-h * 0.7)} 5 ${f(-h * 0.9)}" stroke="${x > 1000 ? '#D8E09A' : '#5A7A52'}" stroke-width="1.4" fill="none" opacity="0.7"/>`
  }
  for (let i = 0; i < 90; i++) {
    const x = r() * W
    const y = 840 + r() * 230
    s += flower(x, y, 3 + r() * 4, ['#FFFFFF', '#F7D26A', '#F28CA8', '#B79BE8', '#FFB8C8'][i % 5], '#FFD86A')
  }
  return svgDoc(s, { px: 1920, defs })
}

export function lightsSvg() {
  const defs = radial('g', [[0, '#FFF2C8', 0.9], [0.3, '#FFD8A0', 0.5], [1, '#FFC080', 0]])
  return svgDoc(`<circle cx="1480" cy="660" r="420" fill="url(#g)"/>`, { px: 960, defs })
}

export function foregroundSvg() {
  const r = rng(157)
  let s = ''
  for (let i = 0; i < 6; i++) s += fern(r, 40 + i * 50, H + 10, 220 + r() * 120, 1, '#2A4A3A', '#5A8A5A')
  const roses = (x0, x1) => {
    let o = ''
    for (let i = 0; i < 30; i++) {
      const x = x0 + r() * (x1 - x0)
      const y = 990 + r() * 110
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(40 + r() * 30)}" ry="${f(26 + r() * 20)}" fill="${r() > 0.5 ? '#24402F' : '#2E5038'}"/>`
    }
    for (let i = 0; i < 14; i++) {
      const x = x0 + r() * (x1 - x0)
      const y = 960 + r() * 90
      const rr = 12 + r() * 8
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#E85A7A"/><path d="M${f(x - rr * 0.6)} ${f(y)} a${f(rr * 0.6)} ${f(rr * 0.6)} 0 0 1 ${f(rr * 1.2)} 0 M${f(x - rr * 0.3)} ${f(y - 2)} a${f(rr * 0.3)} ${f(rr * 0.3)} 0 0 1 ${f(rr * 0.6)} 0" stroke="#FFB8C8" stroke-width="2" fill="none"/>`
    }
    return o
  }
  s += roses(1380, 1980)
  return svgDoc(s, { px: 1280 })
}
