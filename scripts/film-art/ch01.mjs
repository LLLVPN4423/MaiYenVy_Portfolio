/**
 * Chapter 01 — Royal Castle Opening. Moonlit storybook palette.
 * Key light: moon upper-right → lit faces on the right of every form.
 */
import { W, H, rng, f, svgDoc, linear, radial, blur, ridgePath, fir, stars, cloud } from './lib.mjs'

const P = {
  skyTop: '#070A22',
  skyMid: '#151B47',
  skyLow: '#2F2A62',
  dusk: '#7A4F86',
  horizon: '#C98BA0',
  moon: '#FFF4DA',
  halo: '#F7E6C4',
  hazeFar: '#5A5A8C',
  hazeMid: '#45487A',
  mist: '#9A90C2',
  stoneLit: '#C9C3E0',
  stoneMid: '#8F89B6',
  stoneShade: '#5E5A8A',
  stoneDeep: '#3B3866',
  roofLit: '#E7A3BC',
  roofShade: '#9C5B85',
  gold: '#F2D58F',
  window: '#FFCF7A',
  recess: '#231F44',
  hill: '#1C2846',
  hillLit: '#34406A',
  forest: '#141F36',
  forestRim: '#3E527A',
  fg: '#0A1120',
  fgRim: '#5B6E9C',
}

export const CASTLE = {
  baseY: 720,
  towers: [
    // layer order: back → front
    { id: 'hall', x: 960, w: 380, top: 520, roof: 0, back: true },
    { id: 'innerL', x: 838, w: 92, top: 420, roof: 124, windows: 3 },
    { id: 'innerR', x: 1084, w: 98, top: 398, roof: 134, windows: 3 },
    { id: 'keep', x: 960, w: 152, top: 352, roof: 176, windows: 4, rose: true },
  ],
  front: [
    { id: 'outerL', x: 700, w: 82, top: 500, roof: 102, windows: 2 },
    { id: 'outerR', x: 1226, w: 86, top: 482, roof: 108, windows: 2 },
    { id: 'turretL', x: 612, w: 56, top: 566, roof: 72, windows: 1 },
    { id: 'turretR', x: 1312, w: 58, top: 548, roof: 74, windows: 1 },
  ],
  wall: { x0: 612, x1: 1312, top: 604 },
  gate: { x: 960, w: 74, h: 112 },
}

function windowsFor(t) {
  const out = []
  const n = t.windows || 0
  const bodyH = CASTLE.baseY - 40 - t.top
  for (let i = 0; i < n; i++) {
    const y = t.top + 34 + (i * bodyH * 0.8) / Math.max(1, n)
    const cols = t.w > 120 ? [-0.22, 0.22] : [0]
    for (const c of cols) out.push({ x: t.x + c * t.w, y, w: t.w > 120 ? 16 : 13, h: t.w > 120 ? 28 : 22 })
  }
  return out
}

export function allWindows() {
  const list = []
  for (const t of [...CASTLE.towers, ...CASTLE.front]) {
    if (t.back) continue
    list.push(...windowsFor(t))
  }
  // hall windows peeking between towers
  for (const x of [900, 1020]) list.push({ x, y: 560, w: 12, h: 20 })
  return list
}

function tower(t) {
  const { x, w, top } = t
  const base = CASTLE.baseY
  const xL = x - w / 2
  const split = x + w * 0.08
  let s = ''
  // body: shadow left, lit right
  s += `<rect x="${f(xL)}" y="${f(top)}" width="${f(split - xL)}" height="${f(base - top)}" fill="${P.stoneShade}"/>`
  s += `<rect x="${f(split)}" y="${f(top)}" width="${f(x + w / 2 - split)}" height="${f(base - top)}" fill="${P.stoneLit}"/>`
  s += `<rect x="${f(xL)}" y="${f(top)}" width="${f(w)}" height="${f(base - top)}" fill="url(#bodyFade)"/>`
  // stone courses
  for (let y = top + 18; y < base; y += 22) {
    s += `<path d="M${f(xL)} ${f(y)} H${f(x + w / 2)}" stroke="${P.stoneDeep}" stroke-width="1" opacity="0.18"/>`
  }
  // rim light on right edge
  s += `<rect x="${f(x + w / 2 - 3)}" y="${f(top)}" width="3" height="${f(base - top)}" fill="#EFE8FF" opacity="0.55"/>`
  // corbel band
  s += `<rect x="${f(xL - 6)}" y="${f(top - 4)}" width="${f(w + 12)}" height="12" fill="${P.stoneDeep}"/>`
  s += `<rect x="${f(split)}" y="${f(top - 4)}" width="${f(x + w / 2 + 6 - split)}" height="5" fill="${P.stoneMid}"/>`
  for (const wd of windowsFor(t)) {
    s += `<path d="M${f(wd.x - wd.w / 2)} ${f(wd.y + wd.h)} V${f(wd.y + wd.w / 2)} A${f(wd.w / 2)} ${f(wd.w / 2)} 0 0 1 ${f(wd.x + wd.w / 2)} ${f(wd.y + wd.w / 2)} V${f(wd.y + wd.h)}Z" fill="${P.recess}"/>`
    s += `<path d="M${f(wd.x - wd.w / 2 + 2.5)} ${f(wd.y + wd.h)} V${f(wd.y + wd.w / 2 + 1)} A${f(wd.w / 2 - 2.5)} ${f(wd.w / 2 - 2.5)} 0 0 1 ${f(wd.x + wd.w / 2 - 2.5)} ${f(wd.y + wd.w / 2 + 1)} V${f(wd.y + wd.h)}Z" fill="${P.window}" opacity="0.55"/>`
  }
  if (t.rose) {
    const ry = top + 60
    s += `<circle cx="${x}" cy="${ry}" r="22" fill="${P.recess}"/><circle cx="${x}" cy="${ry}" r="17" fill="${P.window}" opacity="0.6"/>`
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      s += `<path d="M${x} ${ry} L${f(x + Math.cos(a) * 17)} ${f(ry + Math.sin(a) * 17)}" stroke="${P.recess}" stroke-width="2"/>`
    }
  }
  if (t.roof) {
    const rL = xL - 10
    const rR = x + w / 2 + 10
    const tip = top - 4 - t.roof
    const rb = top - 2
    s += `<path d="M${f(rL)} ${f(rb)} Q${f(x - w * 0.14)} ${f(rb - t.roof * 0.42)} ${f(x)} ${f(tip)} L${f(x)} ${f(rb)}Z" fill="${P.roofShade}"/>`
    s += `<path d="M${f(x)} ${f(tip)} Q${f(x + w * 0.14)} ${f(rb - t.roof * 0.42)} ${f(rR)} ${f(rb)} L${f(x)} ${f(rb)}Z" fill="${P.roofLit}"/>`
    s += `<path d="M${f(x)} ${f(tip)} Q${f(x + w * 0.14)} ${f(rb - t.roof * 0.42)} ${f(rR)} ${f(rb)}" stroke="#FFE3EE" stroke-width="2" fill="none" opacity="0.6"/>`
    // shingle rows
    for (let k = 1; k < 5; k++) {
      const yy = rb - (t.roof * k) / 5
      const half = ((rR - rL) / 2) * (1 - k / 5) * 1.05
      s += `<path d="M${f(x - half)} ${f(yy)} Q${f(x)} ${f(yy + 6)} ${f(x + half)} ${f(yy)}" stroke="${P.roofShade}" stroke-width="1.4" fill="none" opacity="0.5"/>`
    }
    s += `<rect x="${f(rL)}" y="${f(rb - 3)}" width="${f(rR - rL)}" height="6" fill="${P.gold}" opacity="0.85"/>`
    // finial + pennant
    s += `<path d="M${f(x)} ${f(tip)} V${f(tip - 30)}" stroke="${P.gold}" stroke-width="2.2"/>`
    s += `<circle cx="${f(x)}" cy="${f(tip - 6)}" r="3.6" fill="${P.gold}"/>`
    s += `<path d="M${f(x)} ${f(tip - 30)} Q${f(x + 22)} ${f(tip - 34)} ${f(x + 40)} ${f(tip - 24)} Q${f(x + 22)} ${f(tip - 22)} ${f(x)} ${f(tip - 18)}Z" fill="#E98FB0"/>`
  }
  return s
}

function curtainWall() {
  const { x0, x1, top } = CASTLE.wall
  const base = CASTLE.baseY + 10
  let s = `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${base - top}" fill="${P.stoneMid}"/>`
  s += `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${base - top}" fill="url(#wallLight)"/>`
  for (let x = x0; x < x1; x += 26) {
    s += `<rect x="${x}" y="${top - 16}" width="15" height="17" fill="${P.stoneMid}"/>`
    s += `<rect x="${x + 11}" y="${top - 16}" width="4" height="17" fill="${P.stoneLit}" opacity="0.6"/>`
  }
  for (let y = top + 16; y < base; y += 20) {
    s += `<path d="M${x0} ${y} H${x1}" stroke="${P.stoneDeep}" stroke-width="1" opacity="0.16"/>`
  }
  const g = CASTLE.gate
  const gy = CASTLE.baseY + 10
  s += `<path d="M${g.x - g.w / 2 - 12} ${gy} V${gy - g.h + 26} A${g.w / 2 + 12} ${g.w / 2 + 12} 0 0 1 ${g.x + g.w / 2 + 12} ${gy - g.h + 26} V${gy}Z" fill="${P.stoneDeep}"/>`
  s += `<path d="M${g.x - g.w / 2} ${gy} V${gy - g.h + 36} A${g.w / 2} ${g.w / 2} 0 0 1 ${g.x + g.w / 2} ${gy - g.h + 36} V${gy}Z" fill="#1A1636"/>`
  return s
}

export function castleSvg() {
  const r = rng(11)
  const defs =
    linear('bodyFade', [[0, '#000', 0], [0.7, '#0B0A22', 0.1], [1, '#0B0A22', 0.45]]) +
    linear('wallLight', [[0, '#000', 0.25], [0.55, '#000', 0], [1, '#F2ECFF', 0.25]], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('hillG', [[0, P.hillLit], [0.35, P.hill], [1, '#0E1530']]) +
    linear('pathG', [[0, '#B9A8C8', 0.5], [1, '#5E5480', 0.9]])
  let body = ''
  // hill the castle sits on
  body += `<path d="M300 ${H} C420 860 560 760 640 728 C780 700 1140 700 1290 724 C1400 744 1520 840 1640 ${H}Z" fill="url(#hillG)"/>`
  body += `<path d="M1290 724 C1400 744 1520 840 1640 ${H}" stroke="#7D86B8" stroke-width="3" fill="none" opacity="0.4"/>`
  // rocks on the hill
  for (let i = 0; i < 26; i++) {
    const x = 520 + r() * 900
    const y = 760 + r() * 200
    if (Math.abs(x - 960) < 70) continue
    const s = 6 + r() * 16
    body += `<path d="M${f(x - s)} ${f(y)} Q${f(x - s * 0.6)} ${f(y - s * 0.9)} ${f(x)} ${f(y - s)} Q${f(x + s * 0.8)} ${f(y - s * 0.6)} ${f(x + s)} ${f(y)}Z" fill="#26304F"/>`
    body += `<path d="M${f(x)} ${f(y - s)} Q${f(x + s * 0.8)} ${f(y - s * 0.6)} ${f(x + s)} ${f(y)}" stroke="#56608E" stroke-width="1.6" fill="none" opacity="0.7"/>`
  }
  // moonlit grass tufts + meadow texture
  for (let i = 0; i < 260; i++) {
    const x = 380 + r() * 1180
    const y = 745 + Math.pow(r(), 0.8) * 320
    if (Math.abs(x - 970) < 90 + (y - 730) * 0.15) continue
    const h = 6 + r() * 12 * ((y - 700) / 380 + 0.4)
    const lit = x > 960 ? 0.55 : 0.3
    body += `<path d="M${f(x)} ${f(y)} q${f(-2)} ${f(-h * 0.6)} ${f(-4)} ${f(-h)} M${f(x)} ${f(y)} q${f(1)} ${f(-h * 0.7)} ${f(4)} ${f(-h * 0.9)}" stroke="#56628F" stroke-width="1.3" fill="none" opacity="${lit}"/>`
  }
  body += `<path d="M640 728 C780 700 1140 700 1290 724" stroke="#9AA3D0" stroke-width="2" fill="none" opacity="0.35"/>`
  // winding path from gate to viewer
  body += `<path d="M936 730 C910 800 1030 840 1000 900 C970 960 880 1000 900 ${H} L1060 ${H} C1040 1000 1110 950 1060 890 C1020 840 980 800 984 730Z" fill="url(#pathG)"/>`
  for (const t of CASTLE.towers) {
    if (t.back) {
      body += `<rect x="${t.x - t.w / 2}" y="${t.top}" width="${t.w}" height="${CASTLE.baseY - t.top}" fill="${P.stoneShade}"/>`
      body += `<rect x="${t.x}" y="${t.top}" width="${t.w / 2}" height="${CASTLE.baseY - t.top}" fill="${P.stoneMid}"/>`
      for (let x = t.x - t.w / 2; x < t.x + t.w / 2; x += 24) {
        body += `<rect x="${x}" y="${t.top - 14}" width="14" height="15" fill="${x > t.x ? P.stoneMid : P.stoneShade}"/>`
      }
    } else body += tower(t)
  }
  body += curtainWall()
  for (const t of CASTLE.front) body += tower(t)
  // ground contact shadow
  body += `<ellipse cx="960" cy="${CASTLE.baseY + 14}" rx="420" ry="16" fill="#0B0F24" opacity="0.5"/>`
  return svgDoc(body, { px: 1920, defs })
}

export function castleLightsSvg() {
  const defs =
    radial('win', [[0, '#FFE7A8', 1], [0.25, '#FFC36A', 0.75], [1, '#FF9E4A', 0]]) +
    radial('gate', [[0, '#FFF0C0', 0.95], [0.35, '#FFC878', 0.5], [1, '#FFA860', 0]]) +
    radial('lantern', [[0, '#FFF3C8', 1], [0.3, '#FFC870', 0.7], [1, '#FF9A50', 0]])
  let body = ''
  for (const wd of allWindows()) {
    body += `<circle cx="${f(wd.x)}" cy="${f(wd.y + wd.h * 0.55)}" r="${f(wd.h * 1.25)}" fill="url(#win)"/>`
    body += `<path d="M${f(wd.x - wd.w / 2 + 2.5)} ${f(wd.y + wd.h)} V${f(wd.y + wd.w / 2 + 1)} A${f(wd.w / 2 - 2.5)} ${f(wd.w / 2 - 2.5)} 0 0 1 ${f(wd.x + wd.w / 2 - 2.5)} ${f(wd.y + wd.w / 2 + 1)} V${f(wd.y + wd.h)}Z" fill="#FFE9B0"/>`
  }
  body += `<circle cx="960" cy="412" r="70" fill="url(#win)"/><circle cx="960" cy="412" r="17" fill="#FFE9B0"/>`
  body += `<ellipse cx="960" cy="690" rx="150" ry="120" fill="url(#gate)"/>`
  body += `<path d="M923 730 V654 A37 37 0 0 1 997 654 V730Z" fill="#FFE4A6" opacity="0.9"/>`
  const lanterns = [[930, 790], [1010, 840], [985, 925], [905, 990], [1070, 1010]]
  for (const [x, y] of lanterns) {
    body += `<circle cx="${x}" cy="${y}" r="34" fill="url(#lantern)"/><rect x="${x - 3}" y="${y - 6}" width="6" height="10" rx="2" fill="#FFF3C8"/>`
  }
  return svgDoc(body, { px: 1280, defs })
}

export function skySvg() {
  const r = rng(3)
  const defs =
    linear('sky', [[0, P.skyTop], [0.35, P.skyMid], [0.62, P.skyLow], [0.82, P.dusk], [0.97, P.horizon]]) +
    radial('halo', [[0, P.halo, 0.55], [0.3, P.halo, 0.18], [1, P.halo, 0]]) +
    radial('moonFace', [[0, '#FFFBEA'], [0.75, P.moon], [1, '#E8D6B4']], { cx: 0.42, cy: 0.4, r: 0.65 }) +
    linear('band', [[0, '#B9A8E8', 0], [0.5, '#B9A8E8', 0.12], [1, '#B9A8E8', 0]], { x1: 0, y1: 0, x2: 1, y2: 1 }) +
    blur('soft', 18)
  let body = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`
  body += `<path d="M-100 520 C400 300 900 160 2000 -60 L2000 140 C1000 330 500 460 -100 700Z" fill="url(#band)" filter="url(#soft)"/>`
  body += stars(r, 260, { yMax: 700 })
  body += `<circle cx="1450" cy="230" r="300" fill="url(#halo)"/>`
  body += `<circle cx="1450" cy="230" r="64" fill="url(#moonFace)"/>`
  body += `<circle cx="1432" cy="214" r="12" fill="#E9DBBC" opacity="0.5"/><circle cx="1468" cy="250" r="8" fill="#E9DBBC" opacity="0.45"/><circle cx="1470" cy="208" r="5" fill="#E9DBBC" opacity="0.4"/>`
  return svgDoc(body, { px: 1280, defs })
}

export function mountainsSvg() {
  const r = rng(7)
  const defs =
    linear('m1', [[0, '#6C6A9E'], [1, P.hazeFar]]) +
    linear('m2', [[0, '#55578A'], [1, P.hazeMid]]) +
    blur('mist', 22)
  let body = `<path d="${ridgePath(r, { baseY: 610, rough: 160 })}" fill="url(#m1)" opacity="0.85"/>`
  body += `<path d="${ridgePath(r, { baseY: 676, rough: 120 })}" fill="url(#m2)"/>`
  body += `<rect x="-50" y="690" width="${W + 100}" height="60" fill="${P.mist}" opacity="0.35" filter="url(#mist)"/>`
  // distant fir line catching moon haze
  for (let i = 0; i < 70; i++) {
    const x = r() * W
    if (Math.abs(x - 960) < 360) continue
    body += fir(r, x, 742 + r() * 16, 40 + r() * 36, '#3C3F6E')
  }
  body += `<rect x="-50" y="730" width="${W + 100}" height="${H}" fill="#3A3D6C"/>`
  return svgDoc(body, { px: 1280, defs })
}

export function hillsSvg() {
  const r = rng(21)
  const defs = linear('h', [[0, '#1E2C4C'], [1, '#0E172C']]) + blur('m', 14)
  let body = ''
  body += `<path d="M-40 ${H} L-40 800 C160 760 360 790 560 860 C660 900 760 960 820 ${H}Z" fill="url(#h)"/>`
  body += `<path d="M1960 ${H} L1960 790 C1760 760 1560 790 1380 860 C1280 900 1180 960 1120 ${H}Z" fill="url(#h)"/>`
  for (let i = 0; i < 46; i++) {
    const left = i % 2 === 0
    const x = left ? r() * 600 : 1320 + r() * 600
    const base = left ? 800 + (x / 600) * 80 + r() * 40 : 800 + ((1920 - x) / 600) * 80 + r() * 40
    body += fir(r, x, base, 120 + r() * 110, P.forest, P.forestRim)
  }
  body += `<rect x="-60" y="970" width="${W + 120}" height="80" fill="#6E6A9E" opacity="0.18" filter="url(#m)"/>`
  return svgDoc(body, { px: 1600, defs })
}

export function foregroundSvg() {
  const r = rng(33)
  const defs = linear('trunk', [[0, '#0B1222'], [1, '#121B30']], { x1: 0, y1: 0, x2: 1, y2: 0 })
  let body = ''
  const leafCluster = (cx, cy, s, n) => {
    let o = ''
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * s * 2.2
      const y = cy + (r() - 0.5) * s
      const l = 14 + r() * 18
      const a = r() * 360
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(l)}" ry="${f(l * 0.42)}" transform="rotate(${f(a)} ${f(x)} ${f(y)})" fill="${r() > 0.82 ? '#1C2A44' : P.fg}"/>`
      if (r() > 0.7) o += `<path d="M${f(x)} ${f(y - l * 0.4)} q${f(l * 0.6)} 2 ${f(l)} ${f(l * 0.3)}" stroke="${P.fgRim}" stroke-width="1.4" fill="none" opacity="0.6"/>`
    }
    return o
  }
  // left trunk + arching branch
  body += `<path d="M-40 ${H} L-40 -40 L150 -40 C120 200 110 420 150 640 C170 760 200 900 230 ${H}Z" fill="url(#trunk)"/>`
  body += `<path d="M150 -40 C120 200 110 420 150 640 C170 760 200 900 230 ${H}" stroke="${P.fgRim}" stroke-width="3" fill="none" opacity="0.35"/>`
  body += `<path d="M110 260 C260 150 420 90 640 60 L650 80 C440 118 290 190 140 310Z" fill="${P.fg}"/>`
  body += leafCluster(520, 90, 120, 60) + leafCluster(300, 150, 110, 50) + leafCluster(120, 40, 120, 60)
  // right trunk + branch
  body += `<path d="M1960 ${H} L1960 -40 L1790 -40 C1810 220 1830 420 1790 620 C1770 760 1740 900 1710 ${H}Z" fill="url(#trunk)"/>`
  body += `<path d="M1820 220 C1680 140 1520 100 1330 86 L1324 104 C1510 124 1660 170 1800 260Z" fill="${P.fg}"/>`
  body += leafCluster(1420, 100, 120, 60) + leafCluster(1640, 160, 110, 50) + leafCluster(1820, 50, 120, 60)
  // bottom bushes with moonlit roses
  const bush = (cx, cy, s) => {
    let o = ''
    for (let i = 0; i < 9; i++) {
      o += `<ellipse cx="${f(cx + (r() - 0.5) * s * 1.6)}" cy="${f(cy + (r() - 0.5) * s * 0.4)}" rx="${f(s * (0.3 + r() * 0.2))}" ry="${f(s * (0.22 + r() * 0.12))}" fill="${P.fg}"/>`
    }
    for (let i = 0; i < 7; i++) {
      const x = cx + (r() - 0.5) * s * 1.4
      const y = cy - s * 0.15 + (r() - 0.5) * s * 0.3
      const rr = 7 + r() * 6
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#C88AA8"/><circle cx="${f(x + 1.5)}" cy="${f(y - 1.5)}" r="${f(rr * 0.55)}" fill="#F3C6D8"/><path d="M${f(x - rr * 0.4)} ${f(y)} a${f(rr * 0.4)} ${f(rr * 0.4)} 0 0 1 ${f(rr * 0.8)} 0" stroke="#8E5578" stroke-width="1.2" fill="none"/>`
    }
    return o
  }
  body += bush(140, 1020, 260) + bush(1790, 1030, 260)
  return svgDoc(body, { px: 1600, defs })
}

export function cloudSvg(seed) {
  const r = rng(seed)
  const defs = blur('cb', 10)
  const body =
    cloud(r, 500, 200, 620, { fill: '#7E77AE', shade: '#2C2A5A', filter: 'cb' }) +
    `<g filter="url(#cb)"><ellipse cx="540" cy="160" rx="240" ry="30" fill="#D9CBEA" opacity="0.35"/></g>`
  return svgDoc(body, { px: 800, vw: 1000, vh: 360, defs })
}

export function fairyBodySvg() {
  const defs =
    radial('aura', [[0, '#FFF3D0', 0.9], [0.35, '#FFD7E6', 0.35], [1, '#FFD7E6', 0]]) +
    linear('dress', [[0, '#FBD2E2'], [1, '#E58FB0']]) +
    linear('hair', [[0, '#F7D58A'], [1, '#D9A44E']])
  const body = `
<circle cx="128" cy="132" r="120" fill="url(#aura)"/>
<path d="M128 112 C110 128 92 170 84 206 C104 214 152 214 172 206 C164 170 146 128 128 112Z" fill="url(#dress)"/>
<path d="M84 206 C96 198 108 210 118 202 C128 212 140 200 150 208 C160 200 166 210 172 206" stroke="#FFF0F6" stroke-width="3" fill="none" opacity="0.8"/>
<path d="M116 104 h24 l6 22 h-36Z" fill="#F6B8CE"/>
<path d="M116 110 C102 118 96 130 92 142" stroke="#F6D9C4" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M140 110 C156 104 166 92 172 80" stroke="#F6D9C4" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M172 80 L188 56" stroke="#F2D58F" stroke-width="3" stroke-linecap="round"/>
<path d="M188 44 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1Z" fill="#FFF0B0"/>
<circle cx="128" cy="86" r="18" fill="#F6D9C4"/>
<path d="M110 84 C110 62 146 60 147 84 C140 74 120 72 110 84Z" fill="url(#hair)"/>
<circle cx="128" cy="62" r="9" fill="url(#hair)"/>
<circle cx="121" cy="88" r="2" fill="#5A3A4A"/><circle cx="135" cy="88" r="2" fill="#5A3A4A"/>
<path d="M124 96 q4 3 8 0" stroke="#C76E86" stroke-width="1.6" fill="none"/>
<circle cx="116" cy="94" r="3.5" fill="#F4A6B8" opacity="0.6"/><circle cx="140" cy="94" r="3.5" fill="#F4A6B8" opacity="0.6"/>`
  return svgDoc(body, { px: 256, vw: 256, vh: 256, defs })
}

export function fairyWingSvg() {
  const defs = linear('wing', [[0, '#E6F3FF', 0.85], [0.6, '#C7B8F0', 0.55], [1, '#F6C8E0', 0.35]], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `
<path d="M8 140 C40 40 160 0 236 30 C250 80 180 128 8 140Z" fill="url(#wing)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2"/>
<path d="M8 146 C60 170 150 230 210 222 C226 190 150 160 8 146Z" fill="url(#wing)" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2"/>
<path d="M8 140 C80 100 150 60 220 40 M8 142 C90 120 160 110 210 100 M8 148 C90 170 150 200 200 214" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.4" fill="none"/>`
  return svgDoc(body, { px: 256, vw: 256, vh: 256, defs })
}
