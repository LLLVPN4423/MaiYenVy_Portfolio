/**
 * Chapter 05 — Cinderella's pumpkin coach on the midnight road.
 * Key light: full moon upper LEFT (cool), warm lamp pools along the road.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, ridgePath, fir, broadleaf, stars, flower } from './lib.mjs'

/** Road centre line (frame pixels on the road layer). Wheels sit on it. */
export const roadY = (u) => 872 + Math.sin(u / 380) * 22 - u * 0.012
export const CLOCK = [1420, 286] // far layer, clock face centre
export const LAMPS = [
  [420, 640],
  [1010, 630],
  [1600, 626],
]

export function skySvg() {
  const r = rng(107)
  const defs =
    linear('sky', [[0, '#060A22'], [0.5, '#14204A'], [0.85, '#3A3A70'], [1, '#5A4A80']]) +
    radial('moon', [[0, '#FFFFFF', 1], [0.08, '#F2F4FF', 0.95], [0.11, '#DCE4FF', 0.35], [1, '#DCE4FF', 0]])
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  s += stars(r, 320, { yMax: 760 })
  s += `<circle cx="430" cy="210" r="420" fill="url(#moon)"/><circle cx="430" cy="210" r="70" fill="#FAFBFF"/>`
  s += `<circle cx="404" cy="190" r="12" fill="#E2E6F6"/><circle cx="452" cy="230" r="16" fill="#E2E6F6"/><circle cx="440" cy="180" r="7" fill="#E2E6F6"/>`
  return svgDoc(s, { px: 1280, defs })
}

export function farSvg() {
  const r = rng(109)
  const defs =
    linear('hill', [[0, '#2A2E5A'], [1, '#161A3A']]) +
    linear('stone', [[0, '#9A9AC8'], [1, '#5A5A90']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    radial('face', [[0, '#FFF8E0'], [1, '#F2D898']]) +
    radial('winGlow', [[0, '#FFE8A8', 0.9], [1, '#FFC060', 0]])
  let s = ''
  s += `<path d="${ridgePath(r, { baseY: 600, rough: 90, depth: 6 })}" fill="#20244C"/>`
  s += `<path d="M1000 ${H} C1100 560 1700 520 1960 600 L1960 ${H}Z" fill="url(#hill)"/>`
  // palace with the clock tower
  const [cx, cy] = CLOCK
  const tower = (x, top, w, roof) =>
    `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${560 - top}" fill="url(#stone)"/><path d="M${x - w / 2 - 8} ${top} L${x} ${top - roof} L${x + w / 2 + 8} ${top}Z" fill="#4A3A7A"/>`
  s += tower(1240, 380, 70, 90) + tower(1600, 390, 70, 90) + tower(1320, 330, 60, 80) + tower(1520, 340, 60, 80)
  s += `<rect x="1230" y="440" width="380" height="130" fill="url(#stone)"/>`
  for (let x = 1230; x < 1610; x += 24) s += `<rect x="${x}" y="428" width="14" height="14" fill="#8A8AB8"/>`
  s += tower(cx, 230, 110, 130)
  s += `<circle cx="${cx}" cy="${cy}" r="44" fill="#E8C060"/><circle cx="${cx}" cy="${cy}" r="38" fill="url(#face)"/>`
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    s += `<circle cx="${f(cx + Math.cos(a) * 31)}" cy="${f(cy + Math.sin(a) * 31)}" r="2.4" fill="#5A4A3A"/>`
  }
  s += `<path d="M${cx - 30} ${cy + 70} h60 v40 h-60Z" fill="#3A2E5A"/>`
  for (const [x, y] of [[1240, 470], [1300, 500], [1380, 470], [1460, 500], [1540, 470], [1600, 500], [1320, 380], [1520, 390], [1240, 420], [1600, 430]]) {
    s += `<circle cx="${x}" cy="${y}" r="18" fill="url(#winGlow)"/><rect x="${x - 5}" y="${y - 8}" width="10" height="16" rx="5" fill="#FFE8A8"/>`
  }
  s += `<circle cx="${cx}" cy="${cy}" r="80" fill="url(#winGlow)" opacity="0.5"/>`
  // grand staircase glow
  s += `<path d="M1380 570 L1340 640 H1500 L1460 570Z" fill="#B8B0D8" opacity="0.6"/>`
  // forest band
  for (let i = 0; i < 80; i++) {
    const x = r() * W
    if (x > 1180 && x < 1660 && r() > 0.3) continue
    s += fir(r, x, 650 + r() * 30, 80 + r() * 100, '#1A1E40')
  }
  s += `<rect x="-60" y="660" width="${W + 120}" height="${H}" fill="#1A1E40"/>`
  return svgDoc(s, { px: 1600, defs })
}

export function midSvg() {
  const r = rng(113)
  let s = ''
  for (let i = 0; i < 26; i++) {
    const x = r() * W
    s += r() > 0.5
      ? fir(r, x, 760 + r() * 30, 220 + r() * 160, '#141A34')
      : broadleaf(r, x, 770 + r() * 20, 220 + r() * 120, { trunk: '#141A34', dark: '#141A34', mid: '#1E2848', light: '#36466E', lobes: 9 })
  }
  return svgDoc(s, { px: 1280 })
}

export function roadSvg() {
  const r = rng(127)
  const defs =
    linear('verge', [[0, '#2E4A4A'], [1, '#14222A']]) +
    linear('road', [[0, '#8A84A8'], [1, '#5A5478']]) +
    radial('pool', [[0, '#FFD89A', 0.55], [1, '#FFD89A', 0]])
  let s = `<path d="M-40 ${H} L-40 740 C500 720 1400 716 1960 730 L1960 ${H}Z" fill="url(#verge)"/>`
  let top = ''
  let bot = ''
  for (let u = -40; u <= W + 40; u += 40) {
    top += `${u === -40 ? 'M' : 'L'}${u} ${f(roadY(u) - 34)} `
    bot = `L${u} ${f(roadY(u) + 30)} ` + bot
  }
  s += `<path d="${top}${bot}Z" fill="url(#road)"/>`
  for (let u = 0; u < W; u += 26 + r() * 20) {
    s += `<ellipse cx="${f(u)}" cy="${f(roadY(u) + (r() - 0.5) * 50)}" rx="${f(8 + r() * 10)}" ry="${f(3 + r() * 3)}" fill="#A8A2C4" opacity="0.5"/>`
  }
  for (const [lx] of LAMPS) s += `<ellipse cx="${lx}" cy="${f(roadY(lx))}" rx="220" ry="50" fill="url(#pool)"/>`
  // lamp posts
  for (const [lx, ly] of LAMPS) {
    const base = roadY(lx) - 44
    s += `<path d="M${lx} ${f(base)} V${ly + 20}" stroke="#1A1A2A" stroke-width="8"/><path d="M${lx - 14} ${f(base)} h28" stroke="#1A1A2A" stroke-width="10"/>`
    s += `<path d="M${lx - 18} ${ly + 20} h36 l-6 -40 h-24Z" fill="#2A2A3A"/><path d="M${lx - 12} ${ly + 14} h24 l-4 -28 h-16Z" fill="#FFE6A8"/><path d="M${lx - 20} ${ly - 20} h40 l-20 -16Z" fill="#1A1A2A"/>`
  }
  // roadside flowers + grass
  for (let i = 0; i < 260; i++) {
    const x = r() * W
    const y = 760 + Math.pow(r(), 0.7) * 320
    if (Math.abs(y - roadY(x)) < 40) continue
    s += `<path d="M${f(x)} ${f(y)} q-2 -8 -5 -14 M${f(x)} ${f(y)} q1 -9 5 -12" stroke="#4A6A7A" stroke-width="1.4" fill="none" opacity="0.7"/>`
  }
  for (let i = 0; i < 50; i++) {
    const x = r() * W
    const y = 960 + r() * 110
    s += flower(x, y, 3 + r() * 3, ['#E8E0FF', '#F7A8C8', '#B8C8FF'][i % 3], '#FFE6A0')
  }
  return svgDoc(s, { px: 1920, defs })
}

export function lightsSvg() {
  const defs = radial('lamp', [[0, '#FFF4D0', 1], [0.2, '#FFD080', 0.6], [1, '#FFA050', 0]]) + radial('win', [[0, '#FFF0C0', 1], [1, '#FFC060', 0]])
  let s = ''
  for (const [lx, ly] of LAMPS) s += `<circle cx="${lx}" cy="${ly}" r="110" fill="url(#lamp)"/>`
  return svgDoc(s, { px: 1280, defs })
}

export function foregroundSvg() {
  const r = rng(131)
  let s = ''
  const hedge = (x0, x1) => {
    let o = ''
    for (let i = 0; i < 40; i++) {
      const x = x0 + r() * (x1 - x0)
      const y = 1000 + r() * 100
      const rr = 50 + r() * 50
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr)}" ry="${f(rr * 0.8)}" fill="${r() > 0.5 ? '#0E1A22' : '#14242C'}"/>`
    }
    for (let i = 0; i < 16; i++) {
      const x = x0 + r() * (x1 - x0)
      const y = 960 + r() * 90
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(9 + r() * 6)}" fill="#C83A5A"/><path d="M${f(x - 5)} ${f(y)} a5 5 0 0 1 10 0" stroke="#F27A9A" stroke-width="2" fill="none"/>`
    }
    return o
  }
  s += hedge(-60, 520) + hedge(1420, 1980)
  return svgDoc(s, { px: 1280 })
}

/** Clock hand. viewBox 20×80, pivot at (10,70). */
export function clockHandSvg(long = true) {
  const L = long ? 8 : 26
  return svgDoc(`<path d="M10 ${L} L14 70 L10 76 L6 70Z" fill="#3A2E2A"/>`, { px: 20, vw: 20, vh: 80 })
}
