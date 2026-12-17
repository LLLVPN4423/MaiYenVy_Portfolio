/**
 * Chapter 03 — Magical Animal Kingdom, early morning glade.
 * Key light: morning sun from the upper RIGHT → lit faces on the right, cool shade left.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, ridgePath, fir, broadleaf, flower, fern } from './lib.mjs'

const P = {
  skyTop: '#6FA6D8',
  skyMid: '#A8CDE6',
  skyLow: '#E8E2D8',
  horizon: '#FCE2BE',
  mtFar: '#9DB0D0',
  mtNear: '#7E95BC',
  hazeTree: '#7F9DB0',
  leafDark: '#2E5642',
  leafMid: '#4C7E52',
  leafLight: '#9CC46E',
  trunk: '#5A4030',
  grassLit: '#A6C870',
  grass: '#6E9A56',
  grassShade: '#3E6648',
  water: '#7EC0D8',
  rock: '#9A98A8',
  rockShade: '#6A6A80',
}

/** Where each skill animal stands (frame pixels on the glade layer unless noted). */
export const GLADE = {
  fox: [830, 806],
  crane: [1070, 870],
  deer: [1300, 846],
  squirrel: [1490, 806],
  rabbit: [1640, 902],
  owl: [1518, 548], // on the mid layer (oak hollow)
}

export function skySvg() {
  const r = rng(61)
  const defs =
    linear('sky', [[0, P.skyTop], [0.45, P.skyMid], [0.75, P.skyLow], [0.92, P.horizon]]) +
    radial('sun', [[0, '#FFFBEA', 1], [0.1, '#FFF2C8', 0.9], [0.4, '#FFE6B0', 0.35], [1, '#FFE6B0', 0]]) +
    blur('c', 12)
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  s += `<circle cx="1500" cy="180" r="560" fill="url(#sun)"/>`
  const puff = (cx, cy, w, o) =>
    `<g filter="url(#c)" opacity="${o}"><ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${w * 0.16}" fill="#FFFFFF"/><ellipse cx="${cx - w * 0.25}" cy="${cy - w * 0.1}" rx="${w * 0.4}" ry="${w * 0.16}" fill="#FFFFFF"/><ellipse cx="${cx + w * 0.2}" cy="${cy + w * 0.07}" rx="${w * 0.75}" ry="${w * 0.06}" fill="#B8C8E0"/></g>`
  for (let i = 0; i < 6; i++) s += puff(150 + r() * 1600, 120 + r() * 260, 160 + r() * 200, 0.55 + r() * 0.35)
  return svgDoc(s, { px: 1280, defs })
}

export function farSvg() {
  const r = rng(67)
  const defs =
    linear('fall', [[0, '#FFFFFF', 0.95], [1, '#CDE8F4', 0.7]]) +
    linear('mtLit', [[0, '#C8D4E8'], [1, P.mtFar]], { x1: 1, y1: 0, x2: 0, y2: 1 }) +
    blur('mist', 18)
  let s = ''
  s += `<path d="${ridgePath(r, { baseY: 470, rough: 260, depth: 7 })}" fill="url(#mtLit)"/>`
  s += `<path d="${ridgePath(r, { baseY: 600, rough: 120, depth: 6 })}" fill="${P.mtNear}"/>`
  // waterfall down the cliff on the left
  s += `<path d="M420 520 C426 600 418 660 430 740 L470 740 C462 660 470 600 458 520Z" fill="url(#fall)"/>`
  for (let i = 0; i < 8; i++) s += `<path d="M${426 + i * 4} 520 V740" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/>`
  s += `<ellipse cx="446" cy="744" rx="70" ry="18" fill="#FFFFFF" opacity="0.7" filter="url(#mist)"/>`
  for (let i = 0; i < 70; i++) {
    const x = r() * W
    s += r() > 0.5 ? fir(r, x, 720 + r() * 30, 70 + r() * 80, P.hazeTree) : broadleaf(r, x, 730 + r() * 20, 80 + r() * 60, { trunk: P.hazeTree, dark: P.hazeTree, mid: '#93B0BE', lobes: 7 })
  }
  s += `<rect x="-60" y="740" width="${W + 120}" height="${H}" fill="${P.hazeTree}"/>`
  s += `<rect x="-60" y="700" width="${W + 120}" height="80" fill="#F2F0E6" opacity="0.4" filter="url(#mist)"/>`
  return svgDoc(s, { px: 1280, defs })
}

export function midSvg() {
  const r = rng(71)
  const defs =
    linear('oak', [[0, '#3A2A22'], [0.6, P.trunk], [1, '#9A7454']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    radial('hollow', [[0, '#120C0A'], [1, '#3A2A22']])
  let s = ''
  const canopy = (cx, cy, sz, lightSide = 1) => {
    let o = ''
    for (let i = 0; i < 30; i++) {
      const x = cx + (r() - 0.5) * sz * 2.4
      const y = cy + (r() - 0.5) * sz * 0.9
      const rr = sz * (0.16 + r() * 0.14)
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr * 1.2)}" ry="${f(rr)}" fill="${P.leafDark}"/>`
    }
    for (let i = 0; i < 22; i++) {
      const x = cx + (r() - 0.5 + lightSide * 0.15) * sz * 2.0
      const y = cy + (r() - 0.6) * sz * 0.7
      const rr = sz * (0.1 + r() * 0.1)
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr * 1.2)}" ry="${f(rr)}" fill="${P.leafMid}"/>`
      o += `<ellipse cx="${f(x + rr * 0.3 * lightSide)}" cy="${f(y - rr * 0.3)}" rx="${f(rr * 0.6)}" ry="${f(rr * 0.4)}" fill="${P.leafLight}" opacity="0.85"/>`
    }
    return o
  }
  // great oak on the right with the owl's hollow (shifted inward so the owl stays in frame)
  s += '<g transform="translate(-130 0)">'
  s += `<path d="M1540 ${H + 20} C1570 900 1590 700 1580 420 C1570 300 1540 240 1500 200 L1820 200 C1760 260 1730 330 1720 430 C1712 700 1740 900 1790 ${H + 20}Z" fill="url(#oak)"/>`
  s += `<path d="M1590 420 C1520 380 1440 360 1380 300 M1712 430 C1780 380 1860 360 1940 320" stroke="${P.trunk}" stroke-width="34" fill="none" stroke-linecap="round"/>`
  for (let i = 0; i < 7; i++) {
    const y = 600 + i * 70
    s += `<path d="M${1600 + r() * 20} ${y} q${10 + r() * 20} 30 ${r() * 10} 70" stroke="#2A1E18" stroke-width="3" fill="none" opacity="0.5"/>`
  }
  s += `<ellipse cx="1648" cy="510" rx="62" ry="78" fill="#2A1E18"/><ellipse cx="1648" cy="514" rx="52" ry="68" fill="url(#hollow)"/>`
  s += `<path d="M1586 548 C1610 560 1690 560 1712 548 L1712 566 C1690 578 1610 578 1586 566Z" fill="#7A5A40"/>`
  s += '</g>'
  s += canopy(1560, 150, 420, -1)
  // birches on the left
  const birch = (x, h, w) => {
    let o = `<path d="M${x - w} ${H + 20} C${x - w * 0.8} 800 ${x - w * 0.6} 400 ${x - w * 0.4} ${H - h} L${x + w * 0.4} ${H - h} C${x + w * 0.6} 400 ${x + w * 0.8} 800 ${x + w} ${H + 20}Z" fill="#E8E4DC"/>`
    o += `<path d="M${x + w * 0.2} ${H - h} C${x + w * 0.5} 400 ${x + w * 0.7} 800 ${x + w} ${H + 20} L${x + w * 0.2} ${H + 20}Z" fill="#B8B4B0" opacity="0.6"/>`
    for (let i = 0; i < 16; i++) {
      const y = H - h + 40 + r() * (h - 60)
      o += `<path d="M${f(x - w * 0.6)} ${f(y)} h${f(w * (0.4 + r() * 0.6))}" stroke="#3A3434" stroke-width="${f(2 + r() * 3)}" stroke-linecap="round"/>`
    }
    return o
  }
  s += birch(120, 1100, 34) + birch(250, 1000, 22) + birch(70, 900, 16)
  s += canopy(200, 120, 300, 1)
  // bushes at the glade edge
  for (let i = 0; i < 22; i++) {
    const left = i % 2 === 0
    const x = left ? 60 + r() * 560 : 1300 + r() * 600
    s += broadleaf(r, x, 780 + r() * 40, 80 + r() * 60, { trunk: P.trunk, dark: P.leafDark, mid: P.leafMid, light: P.leafLight, lobes: 8 })
  }
  return svgDoc(s, { px: 1600, defs })
}

export function gladeSvg() {
  const r = rng(73)
  const g = GLADE
  const defs =
    linear('meadow', [[0, P.grassLit], [0.4, P.grass], [1, P.grassShade]]) +
    linear('pond', [[0, '#BCE4F0'], [0.6, P.water], [1, '#4E8EA8']]) +
    linear('rock', [[0, P.rockShade], [0.6, P.rock], [1, '#C8C6D2']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('stump', [[0, '#5A3E2C'], [0.7, '#8A6444'], [1, '#B08A64']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    radial('sunPool', [[0, '#FFF0C0', 0.5], [1, '#FFF0C0', 0]])
  let s = ''
  s += `<path d="M-40 ${H} L-40 770 C300 730 700 720 1000 726 C1400 732 1700 750 1960 780 L1960 ${H}Z" fill="url(#meadow)"/>`
  s += `<ellipse cx="1200" cy="820" rx="640" ry="110" fill="url(#sunPool)"/>`
  // pond
  s += `<ellipse cx="${g.crane[0] + 20}" cy="${g.crane[1] + 10}" rx="146" ry="36" fill="#3E6648" opacity="0.5"/>`
  s += `<ellipse cx="${g.crane[0] + 20}" cy="${g.crane[1] + 4}" rx="134" ry="30" fill="url(#pond)"/>`
  for (let i = 0; i < 4; i++) s += `<path d="M${g.crane[0] - 70 + i * 42} ${g.crane[1] - 2 + (i % 2) * 12} h${24 + r() * 24}" stroke="#FFFFFF" stroke-width="2" opacity="0.6" stroke-linecap="round"/>`
  for (const [lx, ly] of [[g.crane[0] + 96, g.crane[1] + 6], [g.crane[0] - 70, g.crane[1] + 12]]) {
    s += `<ellipse cx="${lx}" cy="${ly}" rx="20" ry="7" fill="#5E9A5A"/>` + flower(lx + 4, ly - 4, 5, '#F7C6D6', '#FFE07A')
  }
  for (let i = 0; i < 10; i++) {
    const x = g.crane[0] - 150 + r() * 30
    s += `<path d="M${f(x)} ${g.crane[1] + 10} q${f(-4 + r() * 8)} -40 ${f(-8 + r() * 16)} -${f(50 + r() * 40)}" stroke="#4E7A44" stroke-width="3" fill="none"/>`
  }
  // fox rock
  const [rx, ry] = g.fox
  s += `<ellipse cx="${rx}" cy="${ry + 56}" rx="130" ry="16" fill="#2E4A3A" opacity="0.5"/>`
  s += `<path d="M${rx - 120} ${ry + 56} C${rx - 120} ${ry + 10} ${rx - 70} ${ry - 4} ${rx} ${ry - 2} C${rx + 70} ${ry} ${rx + 118} ${ry + 16} ${rx + 120} ${ry + 56}Z" fill="url(#rock)"/>`
  s += `<path d="M${rx - 40} ${ry + 2} C${rx + 20} ${ry - 2} ${rx + 80} ${ry + 10} ${rx + 104} ${ry + 30}" stroke="#E2E0EA" stroke-width="4" fill="none" opacity="0.7"/>`
  s += `<path d="M${rx - 110} ${ry + 40} C${rx - 80} ${ry + 30} ${rx - 50} ${ry + 46} ${rx - 20} ${ry + 40}" stroke="#7E9A5A" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.8"/>`
  // squirrel stump
  const [sx, sy] = g.squirrel
  s += `<ellipse cx="${sx}" cy="${sy + 58}" rx="90" ry="12" fill="#2E4A3A" opacity="0.5"/>`
  s += `<path d="M${sx - 62} ${sy + 58} L${sx - 54} ${sy + 4} L${sx + 54} ${sy + 4} L${sx + 66} ${sy + 58} C${sx + 30} ${sy + 64} ${sx - 30} ${sy + 64} ${sx - 62} ${sy + 58}Z" fill="url(#stump)"/>`
  s += `<ellipse cx="${sx}" cy="${sy + 4}" rx="55" ry="13" fill="#D8B48A"/><ellipse cx="${sx}" cy="${sy + 4}" rx="40" ry="9" fill="none" stroke="#A88058" stroke-width="2"/><ellipse cx="${sx}" cy="${sy + 4}" rx="22" ry="5" fill="none" stroke="#A88058" stroke-width="2"/>`
  s += `<path d="M${sx - 64} ${sy + 58} c-20 4 -34 0 -40 6 M${sx + 66} ${sy + 58} c22 2 34 -2 42 6" stroke="#5A3E2C" stroke-width="8" fill="none" stroke-linecap="round"/>`
  // mushroom ring and wild flowers
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const x = g.deer[0] + Math.cos(a) * 130
    const y = g.deer[1] + 18 + Math.sin(a) * 22
    s += `<path d="M${f(x - 3)} ${f(y)} v-12 h6 v12Z" fill="#F4ECE0"/><path d="M${f(x - 11)} ${f(y - 11)} a11 8 0 0 1 22 0Z" fill="${i % 2 ? '#E86A6A' : '#F2B04E'}"/>`
  }
  for (let i = 0; i < 360; i++) {
    const x = r() * W
    const y = 740 + Math.pow(r(), 0.7) * 340
    const h = 6 + r() * 16 * ((y - 700) / 380 + 0.3)
    const lit = x > 800
    s += `<path d="M${f(x)} ${f(y)} q-2 ${f(-h * 0.6)} -5 ${f(-h)} M${f(x)} ${f(y)} q1 ${f(-h * 0.7)} 5 ${f(-h * 0.9)}" stroke="${lit ? '#C8E08A' : '#4E7A52'}" stroke-width="1.4" fill="none" opacity="0.7"/>`
  }
  for (let i = 0; i < 70; i++) {
    const x = r() * W
    const y = 780 + r() * 280
    s += flower(x, y, 3 + r() * 3.5, ['#FFFFFF', '#F7D26A', '#F28CA8', '#B79BE8'][i % 4], '#FFD86A')
  }
  return svgDoc(s, { px: 1920, defs })
}

export function raysSvg() {
  const defs = linear('ray', [[0, '#FFF2C8', 0.55], [1, '#FFF2C8', 0]], { x1: 1, y1: 0, x2: 0, y2: 1 }) + blur('rb', 10)
  let s = ''
  for (const [x0, w0, o] of [[1250, 70, 0.7], [1380, 110, 0.55], [1520, 60, 0.6], [1120, 50, 0.4]]) {
    s += `<path d="M${x0} 0 L${x0 + w0} 0 L${x0 - 520 + w0 * 3} ${H} L${x0 - 700} ${H}Z" fill="url(#ray)" opacity="${o}" filter="url(#rb)"/>`
  }
  return svgDoc(s, { px: 1280, defs })
}

export function foregroundSvg() {
  const r = rng(79)
  let s = ''
  for (let i = 0; i < 7; i++) s += fern(r, 30 + i * 46, H + 10, 220 + r() * 140, 1, '#2C5A3E', '#5E9A5A')
  for (let i = 0; i < 7; i++) s += fern(r, 1890 - i * 46, H + 10, 220 + r() * 140, -1, '#2C5A3E', '#6EAA62')
  // overhanging oak leaves top-right
  for (let i = 0; i < 70; i++) {
    const x = 1960 - r() * 420
    const y = -40 + r() * 170
    const l = 26 + r() * 26
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(l)}" ry="${f(l * 0.42)}" transform="rotate(${f(110 + r() * 60)} ${f(x)} ${f(y)})" fill="${r() > 0.6 ? '#4C7E52' : '#2E5642'}"/>`
  }
  for (let i = 0; i < 24; i++) {
    const x = 80 + r() * 1760
    const y = 1030 + r() * 60
    s += flower(x, y, 7 + r() * 6, ['#FFFFFF', '#F7D26A', '#F28CA8'][i % 3], '#FFD86A')
  }
  return svgDoc(s, { px: 1600 })
}
