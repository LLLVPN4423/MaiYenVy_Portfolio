/**
 * Chapter 02 — Snow White Enchanted Woodland at golden dusk.
 * Key light: low sun behind trees, centre-left → lit faces on the LEFT.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, ridgePath, fir, broadleaf, stars, flower, fern } from './lib.mjs'

const P = {
  skyTop: '#2B2552',
  skyMid: '#5D3F78',
  skyLow: '#B86A86',
  horizon: '#F2A88A',
  sun: '#FFE2A8',
  hazeFar: '#8A6E92',
  hazeMid: '#64587F',
  leafDark: '#24403F',
  leafMid: '#335A4C',
  leafLight: '#6F9A62',
  trunk: '#3F2C26',
  grassLit: '#7C9A5A',
  grass: '#4A6A4A',
  grassShade: '#2C463D',
  plaster: '#F0DFC2',
  plasterShade: '#C2A88E',
  timber: '#5A3B2A',
  thatchLit: '#D09A5E',
  thatch: '#9C6B3F',
  thatchShade: '#6B472C',
  moss: '#7C9460',
  stone: '#8C8098',
  stoneShade: '#5E5470',
  glass: '#FFC978',
  shutter: '#8A6AA0',
  door: '#4E6B4A',
}

export const COTTAGE = {
  cx: 1120,
  base: 780,
  windows: [
    { x: 990, y: 666, w: 62, h: 56 },
    { x: 1250, y: 666, w: 62, h: 56 },
  ],
  dormer: { x: 1120, y: 524, r: 26 },
  door: { x: 1120, w: 72, h: 124 },
  chimneyTop: [1293, 436],
  lantern: [1176, 700],
}

export function skySvg() {
  const r = rng(41)
  const defs =
    linear('sky', [[0, P.skyTop], [0.3, P.skyMid], [0.62, P.skyLow], [0.86, P.horizon]]) +
    radial('sun', [[0, '#FFF6D8', 1], [0.12, P.sun, 0.85], [0.45, '#FFB98A', 0.35], [1, '#FFB98A', 0]]) +
    blur('c', 14)
  let body = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  body += stars(r, 50, { yMax: 260, color: '#FFF0E0' })
  body += `<circle cx="760" cy="600" r="520" fill="url(#sun)"/>`
  const puff = (cx, cy, w, o) =>
    `<g filter="url(#c)" opacity="${o}"><ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${w * 0.14}" fill="#F7B9A8"/><ellipse cx="${cx + w * 0.2}" cy="${cy - w * 0.08}" rx="${w * 0.45}" ry="${w * 0.12}" fill="#FFD8C0"/><ellipse cx="${cx}" cy="${cy + w * 0.06}" rx="${w * 0.8}" ry="${w * 0.06}" fill="#8E5E88"/></g>`
  body += puff(420, 250, 300, 0.75) + puff(1450, 190, 360, 0.6) + puff(1100, 340, 220, 0.5)
  return svgDoc(body, { px: 1280, defs })
}

export function farSvg() {
  const r = rng(43)
  const defs =
    linear('shaft', [[0, '#FFE0B0', 0.32], [1, '#FFE0B0', 0]], { x1: 0, y1: 0, x2: 0.4, y2: 1 }) +
    blur('mist', 20) +
    blur('sh', 8)
  let body = ''
  body += `<path d="${ridgePath(r, { baseY: 640, rough: 70, depth: 6 })}" fill="${P.hazeFar}" opacity="0.7"/>`
  for (let i = 0; i < 60; i++) {
    const x = r() * W
    body += r() > 0.4 ? fir(r, x, 700 + r() * 20, 90 + r() * 90, P.hazeFar) : broadleaf(r, x, 700 + r() * 20, 110 + r() * 60, { trunk: P.hazeFar, dark: P.hazeFar, mid: '#9A7EA0', lobes: 7 })
  }
  for (let i = 0; i < 50; i++) {
    const x = r() * W
    body += fir(r, x, 740 + r() * 20, 120 + r() * 110, P.hazeMid)
  }
  body += `<rect x="-60" y="720" width="${W + 120}" height="${H}" fill="${P.hazeMid}"/>`
  body += `<rect x="-60" y="690" width="${W + 120}" height="70" fill="#E8B4B0" opacity="0.35" filter="url(#mist)"/>`
  // god rays from the low sun
  for (const [x0, w0, o] of [[560, 90, 0.9], [700, 60, 0.7], [820, 110, 0.6], [980, 70, 0.5]]) {
    body += `<path d="M${x0} 380 L${x0 + w0} 380 L${x0 + w0 * 5 + 200} ${H} L${x0 + w0 * 2 + 120} ${H}Z" fill="url(#shaft)" opacity="${o}" filter="url(#sh)"/>`
  }
  return svgDoc(body, { px: 1280, defs })
}

export function midSvg() {
  const r = rng(47)
  const defs = linear('trunkL', [[0, '#7A5440'], [0.35, P.trunk], [1, '#22191A']], { x1: 0, y1: 0, x2: 1, y2: 0 })
  let body = ''
  const bigTree = (x, w, lean) => {
    let s = `<path d="M${x - w} ${H + 20} C${x - w * 0.8} 900 ${x - w * 0.5 + lean} 560 ${x - w * 0.35 + lean} 160 L${x + w * 0.35 + lean} 160 C${x + w * 0.5 + lean} 560 ${x + w * 0.8} 900 ${x + w} ${H + 20}Z" fill="url(#trunkL)"/>`
    for (let i = 0; i < 6; i++) {
      const y = 300 + i * 120 + r() * 40
      s += `<path d="M${f(x - w * 0.3 + lean * (1 - y / H))} ${f(y)} q${f(w * 0.2)} ${f(30)} ${f(w * 0.1)} ${f(80)}" stroke="#2A1E1C" stroke-width="3" fill="none" opacity="0.6"/>`
    }
    return s
  }
  const canopy = (cx, cy, s) => {
    let o = ''
    for (let i = 0; i < 28; i++) {
      const x = cx + (r() - 0.5) * s * 2.4
      const y = cy + (r() - 0.5) * s * 0.9
      const rr = s * (0.16 + r() * 0.14)
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr * 1.2)}" ry="${f(rr)}" fill="${P.leafDark}"/>`
    }
    for (let i = 0; i < 18; i++) {
      const x = cx + (r() - 0.5) * s * 2.0
      const y = cy + (r() - 0.2) * s * 0.7
      const rr = s * (0.1 + r() * 0.1)
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr * 1.2)}" ry="${f(rr)}" fill="${P.leafMid}"/>`
      if (x > 400 && x < 1500) o += `<ellipse cx="${f(x - rr * 0.3)}" cy="${f(y - rr * 0.3)}" rx="${f(rr * 0.6)}" ry="${f(rr * 0.4)}" fill="${P.leafLight}" opacity="0.8"/>`
    }
    return o
  }
  body += bigTree(150, 120, 30) + bigTree(1790, 130, -40) + bigTree(380, 60, 10) + bigTree(1560, 70, -10)
  body += canopy(220, 80, 380) + canopy(1700, 70, 400) + canopy(560, 20, 260) + canopy(1380, 10, 260)
  // mid bushes at the clearing edge
  for (let i = 0; i < 20; i++) {
    const left = i % 2 === 0
    const x = left ? 200 + r() * 420 : 1440 + r() * 380
    body += broadleaf(r, x, 860 + r() * 40, 90 + r() * 60, { trunk: P.trunk, dark: P.leafDark, mid: P.leafMid, light: left ? P.leafLight : null, lobes: 8 })
  }
  return svgDoc(body, { px: 1600, defs })
}

export function cottageSvg() {
  const r = rng(53)
  const c = COTTAGE
  const defs =
    linear('meadow', [[0, P.grassLit], [0.45, P.grass], [1, P.grassShade]]) +
    linear('wall', [[0, P.plaster], [0.62, P.plaster], [0.63, P.plasterShade], [1, '#A68C78']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('thatch', [[0, P.thatchLit], [0.5, P.thatch], [1, P.thatchShade]], { x1: 0, y1: 0, x2: 1, y2: 0.3 }) +
    linear('path', [[0, '#C9B28E'], [1, '#8A7462']]) +
    radial('sunPool', [[0, '#FFD9A0', 0.45], [1, '#FFD9A0', 0]])
  let s = ''
  // clearing
  s += `<path d="M-40 ${H} L-40 760 C300 720 700 700 1000 706 C1400 712 1700 740 1960 770 L1960 ${H}Z" fill="url(#meadow)"/>`
  s += `<ellipse cx="760" cy="790" rx="520" ry="90" fill="url(#sunPool)"/>`
  // stone path from door to the viewer
  let px = c.cx
  let py = c.base + 14
  for (let i = 0; i < 12; i++) {
    const t = i / 11
    px = c.cx - Math.sin(t * 1.6) * 260 - t * 90
    py = c.base + 16 + t * t * 300
    const sz = 16 + t * 34
    s += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(sz * 1.5)}" ry="${f(sz * 0.55)}" fill="url(#path)"/>`
    s += `<path d="M${f(px - sz * 1.3)} ${f(py - sz * 0.2)} q${f(sz * 1.2)} ${f(-sz * 0.4)} ${f(sz * 2.4)} 0" stroke="#F2DFC0" stroke-width="2" fill="none" opacity="0.5"/>`
  }
  // wishing well (left)
  s += `<ellipse cx="760" cy="806" rx="62" ry="16" fill="#3A3348" opacity="0.5"/>`
  s += `<path d="M704 806 V752 H816 V806Z" fill="${P.stone}"/><path d="M760 752 H816 V806 H760Z" fill="${P.stoneShade}" opacity="0.6"/>`
  for (let y = 762; y < 806; y += 14) s += `<path d="M704 ${y} H816" stroke="#4A4058" stroke-width="1.4" opacity="0.6"/>`
  s += `<ellipse cx="760" cy="752" rx="58" ry="12" fill="#6E6280"/><ellipse cx="760" cy="752" rx="46" ry="8" fill="#1E2430"/>`
  s += `<path d="M712 752 V672 M808 752 V672" stroke="${P.timber}" stroke-width="7"/>`
  s += `<path d="M690 684 L760 640 L830 684Z" fill="${P.thatch}"/><path d="M690 684 L760 640 L760 684Z" fill="${P.thatchLit}"/>`
  s += `<path d="M712 700 H808" stroke="${P.timber}" stroke-width="4"/><path d="M760 700 V728" stroke="#8A7462" stroke-width="2"/><rect x="750" y="726" width="20" height="18" rx="3" fill="#7A5A44"/>`
  // cottage shadow + foundation
  s += `<ellipse cx="${c.cx + 40}" cy="${c.base + 8}" rx="300" ry="26" fill="#22302C" opacity="0.55"/>`
  s += `<path d="M900 ${c.base} V${c.base - 24} H1340 V${c.base}Z" fill="${P.stone}"/>`
  for (let x = 904; x < 1340; x += 34) s += `<ellipse cx="${x + 16}" cy="${c.base - 12}" rx="15" ry="9" fill="${x < 1120 ? '#A89CB2' : P.stoneShade}" opacity="0.8"/>`
  // walls
  s += `<rect x="910" y="606" width="420" height="${c.base - 24 - 606}" fill="url(#wall)"/>`
  // timber frame
  for (const x of [912, 1006, 1234, 1322]) s += `<rect x="${x}" y="606" width="10" height="${c.base - 24 - 606}" fill="${P.timber}"/>`
  s += `<rect x="910" y="700" width="420" height="8" fill="${P.timber}"/>`
  s += `<path d="M922 700 L1006 612 M1234 612 L1322 700" stroke="${P.timber}" stroke-width="8"/>`
  // windows with shutters + flower boxes
  for (const wd of c.windows) {
    s += `<rect x="${wd.x - wd.w / 2 - 22}" y="${wd.y - 4}" width="20" height="${wd.h + 8}" rx="3" fill="${P.shutter}"/>`
    s += `<rect x="${wd.x + wd.w / 2 + 2}" y="${wd.y - 4}" width="20" height="${wd.h + 8}" rx="3" fill="${P.shutter}" opacity="0.8"/>`
    s += `<path d="M${wd.x - wd.w / 2} ${wd.y + wd.h} V${wd.y + 14} Q${wd.x} ${wd.y - 12} ${wd.x + wd.w / 2} ${wd.y + 14} V${wd.y + wd.h}Z" fill="#3A2A30"/>`
    s += `<path d="M${wd.x - wd.w / 2 + 5} ${wd.y + wd.h - 4} V${wd.y + 16} Q${wd.x} ${wd.y - 4} ${wd.x + wd.w / 2 - 5} ${wd.y + 16} V${wd.y + wd.h - 4}Z" fill="${P.glass}" opacity="0.7"/>`
    s += `<path d="M${wd.x} ${wd.y + 2} V${wd.y + wd.h} M${wd.x - wd.w / 2} ${wd.y + wd.h * 0.55} H${wd.x + wd.w / 2}" stroke="#3A2A30" stroke-width="4"/>`
    s += `<rect x="${wd.x - wd.w / 2 - 8}" y="${wd.y + wd.h}" width="${wd.w + 16}" height="16" rx="3" fill="#7A5440"/>`
    for (let i = 0; i < 7; i++) {
      s += `<ellipse cx="${wd.x - wd.w / 2 + i * 11}" cy="${wd.y + wd.h - 2}" rx="8" ry="6" fill="${P.leafMid}"/>`
      s += flower(wd.x - wd.w / 2 + i * 11 + 2, wd.y + wd.h - 8, 3.4, i % 2 ? '#F28CA8' : '#FFFFFF', '#FFD86A')
    }
  }
  // door
  const d = c.door
  const dy = c.base - 24
  s += `<path d="M${d.x - d.w / 2 - 8} ${dy} V${dy - d.h + 28} A${d.w / 2 + 8} ${d.w / 2 + 8} 0 0 1 ${d.x + d.w / 2 + 8} ${dy - d.h + 28} V${dy}Z" fill="${P.timber}"/>`
  s += `<path d="M${d.x - d.w / 2} ${dy} V${dy - d.h + 36} A${d.w / 2} ${d.w / 2} 0 0 1 ${d.x + d.w / 2} ${dy - d.h + 36} V${dy}Z" fill="${P.door}"/>`
  for (let i = 1; i < 4; i++) s += `<path d="M${d.x - d.w / 2 + (i * d.w) / 4} ${dy - d.h + 10} V${dy}" stroke="#3A5238" stroke-width="2"/>`
  s += `<circle cx="${d.x + d.w / 2 - 14}" cy="${dy - 52}" r="4.5" fill="#F2D58F"/>`
  s += `<path d="M${d.x - 14} ${dy - d.h + 38} a14 14 0 0 1 28 0Z" fill="${P.glass}" opacity="0.6"/>`
  // chimney
  s += `<path d="M1268 590 V448 H1318 V560Z" fill="${P.stone}"/><path d="M1294 448 H1318 V560 L1294 572Z" fill="${P.stoneShade}"/>`
  for (let y = 460; y < 580; y += 16) s += `<path d="M1268 ${y} H1318" stroke="#4A4058" stroke-width="1.4" opacity="0.5"/>`
  s += `<rect x="1262" y="436" width="62" height="14" rx="3" fill="#6E6280"/>`
  // thatched roof
  s += `<path d="M872 650 C892 566 1000 452 1120 418 C1240 452 1348 566 1368 650 C1300 670 940 670 872 650Z" fill="url(#thatch)"/>`
  for (let i = 0; i < 90; i++) {
    const t = r()
    const x0 = 880 + t * 480
    const top = 420 + Math.abs(x0 - 1120) * 0.55 + r() * 30
    s += `<path d="M${f(x0)} ${f(top)} q${f((x0 - 1120) * 0.04)} ${f(40)} ${f((x0 - 1120) * 0.06)} ${f(80 + r() * 60)}" stroke="${x0 < 1120 ? '#E8B878' : '#5A3C26'}" stroke-width="1.6" fill="none" opacity="0.45"/>`
  }
  s += `<path d="M872 650 C940 676 1300 676 1368 650" stroke="#5A3C26" stroke-width="7" fill="none"/>`
  const mr = rng(77)
  for (const [mx, my, sz] of [[960, 604, 30], [1050, 506, 22], [1284, 622, 34], [1180, 476, 18]]) {
    for (let k = 0; k < 9; k++) {
      const x = mx + (mr() - 0.5) * sz * 2.6
      const y = my + (mr() - 0.5) * sz * 0.7
      const r0 = sz * (0.22 + mr() * 0.25)
      s += `<ellipse cx="${f(x)}" cy="${f(y + 2)}" rx="${f(r0 * 1.3)}" ry="${f(r0 * 0.7)}" fill="#4F6640" opacity="0.5"/>`
      s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r0 * 1.15)}" ry="${f(r0 * 0.55)}" fill="${P.moss}" opacity="0.55"/>`
      s += `<ellipse cx="${f(x - r0 * 0.3)}" cy="${f(y - r0 * 0.2)}" rx="${f(r0 * 0.5)}" ry="${f(r0 * 0.22)}" fill="#A9BE7E" opacity="0.5"/>`
    }
  }
  // dormer
  const dm = c.dormer
  s += `<path d="M${dm.x - 46} ${dm.y + 30} C${dm.x - 40} ${dm.y - 34} ${dm.x + 40} ${dm.y - 34} ${dm.x + 46} ${dm.y + 30}Z" fill="${P.thatchShade}"/>`
  s += `<circle cx="${dm.x}" cy="${dm.y + 4}" r="${dm.r}" fill="#3A2A30"/><circle cx="${dm.x}" cy="${dm.y + 4}" r="${dm.r - 5}" fill="${P.glass}" opacity="0.65"/>`
  s += `<path d="M${dm.x - dm.r + 5} ${dm.y + 4} H${dm.x + dm.r - 5} M${dm.x} ${dm.y - dm.r + 9} V${dm.y + dm.r - 1}" stroke="#3A2A30" stroke-width="3"/>`
  // lantern hook by the door
  s += `<path d="M1176 668 H1194 V676" stroke="#2A2020" stroke-width="3" fill="none"/><rect x="1168" y="680" width="16" height="22" rx="3" fill="#3A2A30"/>`
  // garden beds + picket fence
  for (let i = 0; i < 44; i++) {
    const x = 900 + r() * 450
    if (Math.abs(x - c.cx) < 60) continue
    s += `<ellipse cx="${f(x)}" cy="${f(c.base + 2)}" rx="16" ry="10" fill="${P.leafMid}"/>`
    s += flower(x + (r() - 0.5) * 10, c.base - 4, 4, ['#F28CA8', '#FFFFFF', '#F7D26A', '#B79BE8'][i % 4], '#FFD86A')
  }
  const fence = (x0, x1, y) => {
    let o = `<path d="M${x0} ${y - 22} H${x1} M${x0} ${y - 8} H${x1}" stroke="#E8DCC8" stroke-width="5"/>`
    for (let x = x0; x <= x1; x += 18) o += `<path d="M${x} ${y} V${y - 34} l6 -8 6 8 V${y}Z" fill="#F2E8D6"/><path d="M${x + 6} ${y - 42} l6 8 V${y} h-6Z" fill="#C8B8A4"/>`
    return o
  }
  s += fence(820, 960, 840) + fence(1290, 1460, 842)
  // grass tufts across the clearing
  for (let i = 0; i < 320; i++) {
    const x = r() * W
    const y = 730 + Math.pow(r(), 0.7) * 340
    const h = 6 + r() * 16 * ((y - 700) / 380 + 0.3)
    const lit = x < 1100
    s += `<path d="M${f(x)} ${f(y)} q-2 ${f(-h * 0.6)} -5 ${f(-h)} M${f(x)} ${f(y)} q1 ${f(-h * 0.7)} 5 ${f(-h * 0.9)}" stroke="${lit ? '#A8C07A' : '#3E5A44'}" stroke-width="1.4" fill="none" opacity="0.7"/>`
  }
  for (let i = 0; i < 40; i++) {
    const x = 200 + r() * 1500
    const y = 800 + r() * 240
    s += flower(x, y, 3 + r() * 3, ['#FFFFFF', '#F7D26A', '#F28CA8'][i % 3], '#FFD86A')
  }
  return svgDoc(s, { px: 1920, defs })
}

export function cottageLightsSvg() {
  const c = COTTAGE
  const defs =
    radial('win', [[0, '#FFF0C0', 1], [0.3, '#FFC870', 0.7], [1, '#FF9A50', 0]]) +
    radial('lan', [[0, '#FFF6D0', 1], [0.25, '#FFD080', 0.75], [1, '#FFA050', 0]])
  let s = ''
  for (const wd of c.windows) {
    s += `<ellipse cx="${wd.x}" cy="${wd.y + wd.h * 0.5}" rx="${wd.w * 1.4}" ry="${wd.h * 1.2}" fill="url(#win)"/>`
    s += `<path d="M${wd.x - wd.w / 2 + 5} ${wd.y + wd.h - 4} V${wd.y + 16} Q${wd.x} ${wd.y - 4} ${wd.x + wd.w / 2 - 5} ${wd.y + 16} V${wd.y + wd.h - 4}Z" fill="#FFE7A8"/>`
    s += `<path d="M${wd.x} ${wd.y + 2} V${wd.y + wd.h} M${wd.x - wd.w / 2} ${wd.y + wd.h * 0.55} H${wd.x + wd.w / 2}" stroke="#3A2A30" stroke-width="4"/>`
  }
  const dm = c.dormer
  s += `<circle cx="${dm.x}" cy="${dm.y + 4}" r="${dm.r * 2.2}" fill="url(#win)"/><circle cx="${dm.x}" cy="${dm.y + 4}" r="${dm.r - 5}" fill="#FFE7A8"/>`
  s += `<path d="M${dm.x - dm.r + 5} ${dm.y + 4} H${dm.x + dm.r - 5} M${dm.x} ${dm.y - dm.r + 9} V${dm.y + dm.r - 1}" stroke="#3A2A30" stroke-width="3"/>`
  const [lx, ly] = c.lantern
  s += `<circle cx="${lx}" cy="${ly}" r="60" fill="url(#lan)"/><rect x="${lx - 5}" y="${ly - 9}" width="10" height="16" rx="2" fill="#FFF3C8"/>`
  s += `<ellipse cx="${c.cx}" cy="${c.base - 40}" rx="70" ry="60" fill="url(#win)" opacity="0.6"/>`
  return svgDoc(s, { px: 1280, defs })
}

export function foregroundSvg() {
  const r = rng(59)
  const defs = linear('cap', [[0, '#E86A6A'], [1, '#A83C4C']]) + linear('stem', [[0, '#FFF2E0'], [1, '#D8C2A8']], { x1: 0, y1: 0, x2: 1, y2: 0 })
  let s = ''
  // overhanging leaves top corners
  const spray = (cx, cy, n, dir) => {
    let o = ''
    for (let i = 0; i < n; i++) {
      const x = cx + r() * 380 * dir
      const y = cy + r() * 150
      const l = 26 + r() * 26
      const a = dir > 0 ? 20 + r() * 50 : 110 + r() * 50
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(l)}" ry="${f(l * 0.4)}" transform="rotate(${f(a)} ${f(x)} ${f(y)})" fill="${r() > 0.7 ? '#2C4A3C' : '#1A2E28'}"/>`
    }
    return o
  }
  s += spray(-40, -40, 70, 1) + spray(1960, -40, 70, -1)
  // ferns bottom corners
  for (let i = 0; i < 6; i++) s += fern(r, 40 + i * 50, H + 10, 240 + r() * 120, 1, '#1E3A30', '#3E6A4C')
  for (let i = 0; i < 6; i++) s += fern(r, 1880 - i * 50, H + 10, 240 + r() * 120, -1, '#1E3A30', '#3E6A4C')
  // toadstools bottom-left
  const shroom = (x, y, sz) => {
    let o = `<path d="M${f(x - sz * 0.18)} ${f(y)} C${f(x - sz * 0.22)} ${f(y - sz * 0.5)} ${f(x - sz * 0.12)} ${f(y - sz * 0.8)} ${f(x)} ${f(y - sz * 0.85)} C${f(x + sz * 0.12)} ${f(y - sz * 0.8)} ${f(x + sz * 0.2)} ${f(y - sz * 0.5)} ${f(x + sz * 0.18)} ${f(y)}Z" fill="url(#stem)"/>`
    o += `<path d="M${f(x - sz * 0.6)} ${f(y - sz * 0.78)} C${f(x - sz * 0.55)} ${f(y - sz * 1.35)} ${f(x + sz * 0.55)} ${f(y - sz * 1.35)} ${f(x + sz * 0.6)} ${f(y - sz * 0.78)} C${f(x + sz * 0.3)} ${f(y - sz * 0.7)} ${f(x - sz * 0.3)} ${f(y - sz * 0.7)} ${f(x - sz * 0.6)} ${f(y - sz * 0.78)}Z" fill="url(#cap)"/>`
    for (let i = 0; i < 6; i++) {
      o += `<ellipse cx="${f(x + (r() - 0.5) * sz * 0.8)}" cy="${f(y - sz * (0.95 + r() * 0.2))}" rx="${f(sz * 0.07)}" ry="${f(sz * 0.05)}" fill="#FFF4E8"/>`
    }
    return o
  }
  s += shroom(250, 1040, 150) + shroom(360, 1050, 90) + shroom(170, 1060, 70)
  s += shroom(1700, 1050, 110)
  return svgDoc(s, { px: 1600, defs })
}
