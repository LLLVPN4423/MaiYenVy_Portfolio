// Pre-rasterise the generated film SVGs into WebP so the browser never has to
// rasterise complex vector art on the main thread during a texture upload.
//
//   node scripts/film-art/rasterize.mjs
//
// Writes next to every SVG under public/fairytale/film/:
//   <name>.webp       full tier  (layers 1.0×, skies 0.75×)
//   <name>.lite.webp  lite tier  (layers 0.55×, skies 0.45×) for phones / weak GPUs
// Needs a local Chrome (override with CHROME=path).
import { spawn } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'

const ROOT = join(process.cwd(), 'public', 'fairytale', 'film')
const CHROME = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9341
const GRID = 8

const files = []
;(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (f.endsWith('.svg')) files.push(p)
  }
})(ROOT)

function scales(name, w) {
  const isLayer = w >= 900
  if (!isLayer) return { full: 1, lite: 0.75 }
  if (/sky|clouds/.test(name)) return { full: 0.75, lite: 0.45 }
  return { full: 1, lite: 0.55 }
}

const proc = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'film-raster-'))}`,
  'about:blank',
])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let page
for (let i = 0; i < 60 && !page; i++) {
  try {
    page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page')
  } catch {}
  if (!page) await sleep(250)
}
if (!page) throw new Error('Chrome did not start')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m)
    pending.delete(m.id)
  }
})
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id
    pending.set(i, r)
    ws.send(JSON.stringify({ id: i, method, params }))
  })

// Layers are cropped to the bounding box of their visible pixels; the crop (as
// fractions of the full frame) goes to src/world/film/bounds.json so the runtime
// only draws quads over pixels that actually have content.
await send('Runtime.evaluate', {
  expression: `window.raster = async (svg, w, h, list, crop) => {
    const img = new Image()
    img.src = 'data:image/svg+xml;base64,' + svg
    await img.decode()
    let box = [0, 0, 1, 1]
    if (crop) {
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      const g = c.getContext('2d', { willReadFrequently: true })
      g.drawImage(img, 0, 0, w, h)
      const a = g.getImageData(0, 0, w, h).data
      let x0 = w, y0 = h, x1 = -1, y1 = -1
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (a[(y * w + x) * 4 + 3] > 3) {
            if (x < x0) x0 = x
            if (x > x1) x1 = x
            if (y < y0) y0 = y
            if (y > y1) y1 = y
          }
        }
      }
      if (x1 >= 0) {
        const pad = 2
        x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad)
        x1 = Math.min(w, x1 + 1 + pad); y1 = Math.min(h, y1 + 1 + pad)
        box = [x0 / w, y0 / h, x1 / w, y1 / h]
        // occupancy grid (row-major, top row first) inside the crop box
        const N = ${GRID}
        const cells = new Array(N * N).fill(0)
        for (let y = y0; y < y1; y++) {
          const gy = Math.min(N - 1, Math.floor(((y - y0) / (y1 - y0)) * N))
          for (let x = x0; x < x1; x++) {
            if (a[(y * w + x) * 4 + 3] > 3) cells[gy * N + Math.min(N - 1, Math.floor(((x - x0) / (x1 - x0)) * N))] = 1
          }
        }
        window.__grid = cells.join('')
      }
    }
    const out = []
    for (const s of list) {
      const sx = box[0] * w, sy = box[1] * h, sw = (box[2] - box[0]) * w, sh = (box[3] - box[1]) * h
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.round(sw * s))
      c.height = Math.max(1, Math.round(sh * s))
      const g = c.getContext('2d')
      g.imageSmoothingQuality = 'high'
      g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height)
      out.push(c.toDataURL('image/webp', 0.86).split(',')[1])
    }
    const grid = window.__grid || ''
    window.__grid = ''
    return { out, box, grid }
  }`,
})

const bounds = {}

let before = 0
let full = 0
let lite = 0
for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const m = text.slice(0, 400).match(/width="(\d+)" height="(\d+)"/)
  if (!m) {
    console.warn('skip (no size)', relative(ROOT, file))
    continue
  }
  const [w, h] = [+m[1], +m[2]]
  const s = scales(file, w)
  const crop = w >= 900
  const r = await send('Runtime.evaluate', {
    expression: `raster(${JSON.stringify(Buffer.from(text).toString('base64'))}, ${w}, ${h}, [${s.full}, ${s.lite}], ${crop})`,
    awaitPromise: true,
    returnByValue: true,
  })
  const val = r.result?.result?.value
  if (!val) {
    console.error('failed', relative(ROOT, file), JSON.stringify(r.result?.exceptionDetails?.exception?.description))
    continue
  }
  const base = file.slice(0, -4)
  if (crop) {
    const entry = { b: val.box.map((n) => +n.toFixed(5)) }
    if (val.grid && val.grid.includes('0')) entry.g = val.grid
    bounds[relative(ROOT, base).split('\\').join('/')] = entry
  }
  const a = Buffer.from(val.out[0], 'base64')
  const b = Buffer.from(val.out[1], 'base64')
  writeFileSync(`${base}.webp`, a)
  writeFileSync(`${base}.lite.webp`, b)
  before += text.length
  full += a.length
  lite += b.length
}
const lines = Object.entries(bounds).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
writeFileSync(join(process.cwd(), 'src', 'world', 'film', 'bounds.json'), `{\n${lines.join(',\n')}\n}\n`)
const kb = (n) => `${Math.round(n / 1024)} KB`
console.log(`${files.length} files · svg ${kb(before)} → webp ${kb(full)} / lite ${kb(lite)}`)
ws.close()
proc.kill()
process.exit(0)
