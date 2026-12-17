import React, { useEffect, useLayoutEffect, useMemo } from 'react'
import { useLoader, useThree } from '@react-three/fiber'
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  LinearFilter,
  Loader,
  SRGBColorSpace,
  Texture,
  TextureLoader,
} from 'three'
import { frameAt, REST_DIST } from './shots'
import BOUNDS from './bounds.json'

const HAS_BITMAP = typeof createImageBitmap === 'function'

/**
 * Loads art as a Texture backed by an ImageBitmap: the image is decoded off the main
 * thread, so the GPU upload does not stall a frame. Falls back to TextureLoader.
 */
export class FilmLoader extends Loader {
  load(url, onLoad, onProgress, onError) {
    if (!HAS_BITMAP) return new TextureLoader(this.manager).load(url, onLoad, onProgress, onError)
    const tex = new Texture()
    this.manager.itemStart(url)
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${url}`)
        return r.blob()
      })
      .then((blob) =>
        createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
      )
      .then((bitmap) => {
        tex.image = bitmap
        tex.flipY = false
        tex.needsUpdate = true
        onLoad?.(tex)
        this.manager.itemEnd(url)
      })
      .catch((err) => {
        onError?.(err)
        this.manager.itemError(url)
        this.manager.itemEnd(url)
      })
    return tex
  }
}

// Warm-up uploads are spread one per animation frame so mounting a set never pays
// for all of its textures in a single frame (anything drawn earlier uploads on draw).
const uploads = []
let uploadRaf = 0
function queueUpload(gl, tex) {
  uploads.push([gl, tex])
  if (uploadRaf) return
  const step = () => {
    const next = uploads.shift()
    if (next) {
      try {
        next[0].initTexture(next[1])
      } catch {
        /* uploads on first draw instead */
      }
    }
    uploadRaf = uploads.length ? requestAnimationFrame(step) : 0
  }
  uploadRaf = requestAnimationFrame(step)
}

/**
 * Film texture. Full-frame layers (`layer`) skip mipmaps — they are drawn near 1:1 —
 * upload as soon as they mount (so the next chapter is warm before we cut to it),
 * and release GPU memory when their shot unmounts.
 */
export function useFilmTexture(url, { layer = false } = {}) {
  const tex = useLoader(FilmLoader, url)
  const gl = useThree((s) => s.gl)
  useLayoutEffect(() => {
    tex.colorSpace = SRGBColorSpace
    if (layer) {
      tex.generateMipmaps = false
      tex.minFilter = LinearFilter
    } else {
      tex.anisotropy = 2
    }
    tex.needsUpdate = true
    queueUpload(gl, tex)
  }, [tex, gl, layer])
  useEffect(
    () =>
      layer
        ? () => {
            const i = uploads.findIndex((u) => u[1] === tex)
            if (i >= 0) uploads.splice(i, 1)
            tex.dispose()
          }
        : undefined,
    [tex, layer]
  )
  return tex
}

/**
 * Quads covering only the parts of a layer that hold pixels. `bounds.json` (written
 * by scripts/film-art/rasterize.mjs) gives the crop box the texture was cut to and an
 * 8×8 occupancy grid inside it, so empty sky/centre regions cost no fill rate.
 */
function layerGeometry(art, width, height) {
  const entry = BOUNDS[art] || { b: [0, 0, 1, 1] }
  const [x0, y0, x1, y1] = entry.b
  const grid = entry.g
  const N = grid ? Math.round(Math.sqrt(grid.length)) : 1
  const pos = []
  const uv = []
  const idx = []
  const quad = (c0, c1, r0, r1) => {
    const fx0 = x0 + (c0 / N) * (x1 - x0)
    const fx1 = x0 + (c1 / N) * (x1 - x0)
    const fy0 = y0 + (r0 / N) * (y1 - y0)
    const fy1 = y0 + (r1 / N) * (y1 - y0)
    const X0 = (fx0 - 0.5) * width
    const X1 = (fx1 - 0.5) * width
    const Y0 = (0.5 - fy0) * height
    const Y1 = (0.5 - fy1) * height
    const base = pos.length / 3
    pos.push(X0, Y0, 0, X1, Y0, 0, X0, Y1, 0, X1, Y1, 0)
    uv.push(c0 / N, 1 - r0 / N, c1 / N, 1 - r0 / N, c0 / N, 1 - r1 / N, c1 / N, 1 - r1 / N)
    idx.push(base, base + 2, base + 1, base + 2, base + 3, base + 1)
  }
  for (let r = 0; r < N; r++) {
    let c = 0
    while (c < N) {
      if (grid && grid[r * N + c] !== '1') {
        c += 1
        continue
      }
      let e = c + 1
      while (e < N && (!grid || grid[r * N + e] === '1')) e += 1
      quad(c, e, r, r + 1)
      c = e
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  return geo
}

/** Lens-parallel layer sized to cover the frame at its depth; `k` > 1 = k frames tall, bottom-aligned. */
export function ShotLayer({ url, art, depth, overscan = 1.25, k = 1, additive = false, matRef, opacity = 1 }) {
  const map = useFilmTexture(url, { layer: true })
  const { w, h } = frameAt(depth)
  const H = h * overscan
  const geometry = useMemo(() => layerGeometry(art, w * overscan, H * k), [art, w, overscan, H, k])
  useEffect(() => () => geometry.dispose(), [geometry])
  const opaque = !additive && opacity >= 1 && (BOUNDS[art]?.opaque ?? /\/sky$/.test(art || ''))
  return (
    <mesh position={[0, ((k - 1) / 2) * H, REST_DIST - depth]} geometry={geometry}>
      <meshBasicMaterial
        transparent={!opaque}
        ref={matRef}
        map={map}
        opacity={opacity}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
        fog={false}
        blending={additive ? AdditiveBlending : undefined}
      />
    </mesh>
  )
}

/** Textured sprite plane with a pivot expressed in its own SVG pixel space. */
export function Cutout({ map, width, aspect, pivot = [0.5, 0.5], position = [0, 0, 0], matRef, ...rest }) {
  const height = width / aspect
  const offset = [(0.5 - pivot[0]) * width, (pivot[1] - 0.5) * height, 0]
  return (
    <group position={position} {...rest}>
      <mesh position={offset}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          ref={matRef}
          map={map}
          transparent
          depthWrite={false}
          depthTest={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>
    </group>
  )
}

let dotTexture = null
/** Soft round glow used for sparks, trails and fireflies. */
export function useDotTexture() {
  return useMemo(() => {
    if (dotTexture) return dotTexture
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.25, 'rgba(255,255,255,0.75)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
    dotTexture = new CanvasTexture(c)
    dotTexture.colorSpace = SRGBColorSpace
    return dotTexture
  }, [])
}
