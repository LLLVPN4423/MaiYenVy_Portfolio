/** Shared helpers for the vector film art generator (deterministic output). */

export const W = 1920
export const H = 1080

export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const f = (n) => Math.round(n * 10) / 10

/** Wrap content in an SVG document whose raster size is `px` wide (keeps 16:9 frame). */
export function svgDoc(body, { px = 1920, vw = W, vh = H, defs = '' } = {}) {
  const ph = Math.round((px * vh) / vw)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${ph}" viewBox="0 0 ${vw} ${vh}">
<defs>${defs}</defs>
${body}
</svg>
`
}

export function linear(id, stops, { x1 = 0, y1 = 0, x2 = 0, y2 = 1 } = {}) {
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join('')}</linearGradient>`
}

export function radial(id, stops, { cx = 0.5, cy = 0.5, r = 0.5 } = {}) {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
    .join('')}</radialGradient>`
}

export function blur(id, sd) {
  return `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`
}

/** Midpoint-displacement ridge from x0..x1 around baseY; returns closed path to bottom. */
export function ridgePath(r, { x0 = -40, x1 = W + 40, baseY, rough = 120, depth = 7, bottom = H + 40 }) {
  let pts = [
    [x0, baseY + (r() - 0.5) * rough],
    [x1, baseY + (r() - 0.5) * rough],
  ]
  let amp = rough
  for (let d = 0; d < depth; d++) {
    const next = []
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i]
      const [bx, by] = pts[i + 1]
      next.push([ax, ay], [(ax + bx) / 2, (ay + by) / 2 + (r() - 0.5) * amp])
    }
    next.push(pts[pts.length - 1])
    pts = next
    amp *= 0.52
  }
  return `M${f(x0)} ${bottom} ${pts.map(([x, y]) => `L${f(x)} ${f(y)}`).join(' ')} L${f(x1)} ${bottom}Z`
}

/** Layered conifer silhouette (storybook fir). */
export function fir(r, x, baseY, h, color, rim = null) {
  const tiers = 4 + Math.floor(r() * 2)
  const w = h * (0.36 + r() * 0.08)
  let d = ''
  let rimD = ''
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers
    const ty = baseY - h * (0.18 + t0 * 0.82)
    const by = baseY - h * Math.max(0.04, t0 * 0.82 - 0.06)
    const half = (w / 2) * (1 - t0 * 0.72)
    const droop = half * 0.18
    d += `M${f(x)} ${f(ty)} Q${f(x - half * 0.4)} ${f((ty + by) / 2)} ${f(x - half)} ${f(by)} Q${f(x)} ${f(by - droop)} ${f(x + half)} ${f(by)} Q${f(x + half * 0.4)} ${f((ty + by) / 2)} ${f(x)} ${f(ty)}Z `
    if (rim) {
      rimD += `M${f(x + half * 0.08)} ${f(ty + (by - ty) * 0.08)} Q${f(x + half * 0.42)} ${f((ty + by) / 2)} ${f(x + half * 0.9)} ${f(by - 1)} `
    }
  }
  d += `M${f(x - h * 0.025)} ${f(baseY)} h${f(h * 0.05)} v${f(-h * 0.14)} h${f(-h * 0.05)}Z`
  let out = `<path d="${d}" fill="${color}"/>`
  if (rim) {
    out += `<path d="${rimD}" stroke="${rim}" stroke-width="${f(Math.max(1, h * 0.01))}" fill="none" opacity="0.6" stroke-linecap="round"/>`
  }
  return out
}

/** Round-canopy broadleaf tree built from overlapping lobes. */
export function broadleaf(r, x, baseY, h, { trunk, dark, mid, light, lobes = 9 }) {
  const cw = h * 0.62
  const cy = baseY - h * 0.62
  let out = `<path d="M${f(x - h * 0.04)} ${f(baseY)} Q${f(x - h * 0.02)} ${f(baseY - h * 0.3)} ${f(x - h * 0.05)} ${f(cy)} L${f(x + h * 0.05)} ${f(cy)} Q${f(x + h * 0.03)} ${f(baseY - h * 0.3)} ${f(x + h * 0.06)} ${f(baseY)}Z" fill="${trunk}"/>`
  const lobe = (col, scale, dx, dy) => {
    let s = ''
    for (let i = 0; i < lobes; i++) {
      const a = (i / lobes) * Math.PI * 2 + r() * 0.4
      const rr = cw * 0.22 * scale * (0.8 + r() * 0.4)
      const px = x + dx + Math.cos(a) * cw * 0.3 * scale
      const py = cy + dy + Math.sin(a) * cw * 0.22 * scale
      s += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(rr * 1.15)}" ry="${f(rr)}" fill="${col}"/>`
    }
    return s
  }
  out += lobe(dark, 1.05, 0, 0)
  out += lobe(mid, 0.8, cw * 0.06, -cw * 0.06)
  if (light) out += lobe(light, 0.45, cw * 0.14, -cw * 0.14)
  return out
}

export function stars(r, n, { yMax = 620, color = '#FFF4DA' } = {}) {
  let s = ''
  for (let i = 0; i < n; i++) {
    const x = r() * W
    const y = Math.pow(r(), 1.6) * yMax
    const rad = 0.6 + Math.pow(r(), 3) * 2.4
    const o = 0.35 + r() * 0.65
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${color}" opacity="${f(o)}"/>`
    if (rad > 2.2) {
      s += `<path d="M${f(x - rad * 4)} ${f(y)} H${f(x + rad * 4)} M${f(x)} ${f(y - rad * 4)} V${f(y + rad * 4)}" stroke="${color}" stroke-width="0.8" opacity="${f(o * 0.6)}"/>`
    }
  }
  return s
}

/** Soft cumulus made of blurred ellipses (needs a blur filter id). */
export function cloud(r, cx, cy, w, { fill, shade, filter }) {
  let s = `<g filter="url(#${filter})">`
  const n = 7
  for (let i = 0; i < n; i++) {
    const px = cx - w / 2 + (i / (n - 1)) * w
    const bump = Math.sin((i / (n - 1)) * Math.PI)
    const rx = w * (0.12 + r() * 0.06)
    const ry = w * (0.05 + bump * 0.08 + r() * 0.03)
    s += `<ellipse cx="${f(px)}" cy="${f(cy - bump * w * 0.05)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"/>`
  }
  s += `<ellipse cx="${f(cx)}" cy="${f(cy + w * 0.06)}" rx="${f(w * 0.5)}" ry="${f(w * 0.05)}" fill="${shade}"/>`
  return s + '</g>'
}

/** Small five-petal flower. */
export function flower(x, y, s, petal, center) {
  let out = ''
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2
    out += `<ellipse cx="${f(x + Math.cos(a) * s)}" cy="${f(y + Math.sin(a) * s)}" rx="${f(s * 0.75)}" ry="${f(s * 0.55)}" transform="rotate(${f((a * 180) / Math.PI)} ${f(x + Math.cos(a) * s)} ${f(y + Math.sin(a) * s)})" fill="${petal}"/>`
  }
  return out + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.45)}" fill="${center}"/>`
}

/** Fern frond curling from (x,y) upward with direction dir (1 right, -1 left). */
export function fern(r, x, y, len, dir, color, highlight) {
  const tipX = x + dir * len * 0.55
  const tipY = y - len
  let out = `<path d="M${f(x)} ${f(y)} Q${f(x + dir * len * 0.05)} ${f(y - len * 0.6)} ${f(tipX)} ${f(tipY)}" stroke="${color}" stroke-width="${f(len * 0.018)}" fill="none" stroke-linecap="round"/>`
  const leaves = 14
  for (let i = 1; i < leaves; i++) {
    const t = i / leaves
    const px = x + (tipX - x) * t * t + dir * len * 0.05 * (1 - t)
    const py = y + (tipY - y) * t
    const ll = len * 0.2 * (1 - t * 0.8)
    for (const side of [-1, 1]) {
      const ex = px + side * ll * 0.9
      const ey = py - ll * 0.35
      out += `<path d="M${f(px)} ${f(py)} Q${f((px + ex) / 2)} ${f(ey - ll * 0.25)} ${f(ex)} ${f(ey)} Q${f((px + ex) / 2)} ${f(ey + ll * 0.2)} ${f(px)} ${f(py)}Z" fill="${side === dir ? highlight : color}"/>`
    }
  }
  return out
}
