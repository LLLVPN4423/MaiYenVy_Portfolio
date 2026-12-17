/**
 * Paper-theatre shots. Every layer is parallel to the lens and sized to cover the
 * frame at its depth, so at rest a shot reads exactly like its 2D composition and
 * camera moves produce true parallax. The camera never rotates.
 */
import { INTERACT_BANDS } from '../path'
import { ART_EXT } from './tier'

export const FILM_FOV = 22
export const FRAME_W = 1920
export const FRAME_H = 1080
const TAN_HALF = Math.tan((FILM_FOV * Math.PI) / 360)

/** Distance from the shot's rest camera to its anchor plane. */
export const REST_DIST = 10

const FILM = `${import.meta.env.BASE_URL}fairytale/film/`

export function frameAt(depth) {
  const h = 2 * depth * TAN_HALF
  return { w: (h * FRAME_W) / FRAME_H, h }
}

/**
 * Frame pixel (u,v) on a layer at `depth` → local position inside a shot group.
 * `k` > 1 is a tall layer (k frames high, bottom-aligned); v counts from its top.
 */
export function framePoint(u, v, depth, overscan = 1, k = 1) {
  const { w, h } = frameAt(depth)
  return [(u / FRAME_W - 0.5) * w * overscan, h * overscan * (k - 0.5 - v / FRAME_H), REST_DIST - depth]
}

/** Frame pixel size on a layer at `depth` → world units. */
export function frameSize(px, depth) {
  return (px / FRAME_W) * frameAt(depth).w
}

const L = (ch, key, file, depth, overscan, extra = {}) => ({ key, art: `${ch}/${file}`, url: `${FILM}${ch}/${file}${ART_EXT}`, depth, overscan, ...extra })

/** Beanstalk milestone buds (frame px on the 2.4-frame stalk layer) — keep in sync with scripts/film-art/ch04.mjs. */
export const STALK = { depth: 12, overscan: 1.25, k: 2.4 }
export const PODS = [
  [1170, 2120],
  [748, 1720],
  [1180, 1320],
  [742, 920],
  [1160, 540],
]
/** Local shot time at which each experience milestone is framed. */
export const POD_T = PODS.map((_, i) => 0.12 + i * 0.19)

function stalkCameraKeys() {
  const keys = [[0, 0, 0, -0.3, 22]]
  PODS.forEach(([u, v], i) => {
    const [x, y] = framePoint(u, v, STALK.depth, STALK.overscan, STALK.k)
    keys.push([POD_T[i], x * 0.25, Math.max(0, y - 0.2), 0.4, 21])
  })
  const top = framePoint(960, 300, STALK.depth, STALK.overscan, STALK.k)[1]
  keys.push([1, 0, Math.min(8.7, top - 1.2), 0.6, 20.5])
  return keys
}

/** Projects ride the carriage: local t → frame u along the road. */
export const CARRIAGE_U = (t) => 330 + t * 1080
export const PROJECT_T = (i, n) => (i + 0.5) / n

export const SHOTS = {
  opening: {
    id: 'opening',
    band: INTERACT_BANDS.opening,
    anchorZ: 1000,
    // [localT, x, y, push, fov]
    camera: [
      [0.0, 0, 0.14, -0.6, 22],
      [0.3, 0, 0.08, 0.4, 21.5],
      [0.6, 0.15, 0.0, 1.6, 19.5],
      [0.85, 0, -0.08, 3.2, 17.5],
      [1.0, 0, -0.12, 4.4, 16.5],
    ],
    layers: [
      L('ch01', 'sky', 'sky', 70, 1.3),
      L('ch01', 'mountains', 'mountains', 46, 1.3),
      L('ch01', 'castle', 'castle', 28, 1.25),
      L('ch01', 'lights', 'castle-lights', 27.9, 1.25, { additive: true }),
      L('ch01', 'hills', 'hills', 18, 1.35),
      L('ch01', 'fg', 'foreground', 5.5, 1.36),
    ],
  },
  woodland: {
    id: 'woodland',
    band: INTERACT_BANDS.about,
    anchorZ: 700,
    portraitX: 0.35,
    portraitY: -0.5,
    camera: [
      [0.0, -0.25, 0.08, -0.5, 22],
      [0.35, -0.08, 0.0, 0.5, 21],
      [0.7, 0.18, -0.05, 1.5, 19.5],
      [1.0, 0.3, -0.1, 2.6, 18],
    ],
    layers: [
      L('ch02', 'sky', 'sky', 70, 1.3),
      L('ch02', 'far', 'far', 44, 1.3),
      L('ch02', 'mid', 'mid', 22, 1.25),
      L('ch02', 'cottage', 'cottage', 14, 1.25),
      L('ch02', 'lights', 'cottage-lights', 13.95, 1.25, { additive: true }),
      L('ch02', 'fg', 'foreground', 5, 1.36),
    ],
  },
  skills: {
    id: 'skills',
    band: INTERACT_BANDS.skills,
    anchorZ: 400,
    portraitX: 0.9,
    portraitY: -1.0,
    camera: [
      [0.0, -0.3, 0.06, -0.4, 22],
      [0.5, 0, 0, 0.6, 21],
      [1.0, 0.3, -0.05, 1.4, 19.5],
    ],
    layers: [
      L('ch03', 'sky', 'sky', 70, 1.3),
      L('ch03', 'far', 'far', 44, 1.3),
      L('ch03', 'mid', 'mid', 22, 1.25),
      L('ch03', 'glade', 'glade', 14, 1.25),
      L('ch03', 'rays', 'rays', 13, 1.25, { additive: true, opacity: 0.4 }),
      L('ch03', 'fg', 'foreground', 5, 1.36),
    ],
  },
  experience: {
    id: 'experience',
    band: INTERACT_BANDS.experience,
    anchorZ: 100,
    camera: stalkCameraKeys(),
    layers: [
      L('ch04', 'sky', 'sky', 70, 1.3, { k: 1.3 }),
      L('ch04', 'clouds', 'clouds', 34, 1.25, { k: 1.6 }),
      L('ch04', 'stalk', 'stalk', STALK.depth, STALK.overscan, { k: STALK.k }),
      L('ch04', 'lights', 'stalk-lights', STALK.depth - 0.05, STALK.overscan, { k: STALK.k, additive: true }),
      L('ch04', 'fg', 'foreground', 5, 1.36),
    ],
  },
  portfolio: {
    id: 'portfolio',
    band: INTERACT_BANDS.portfolio,
    anchorZ: -200,
    // Portrait frames are too narrow for the whole road, so the lens rides along with the coach.
    portraitX: (t) => framePoint(CARRIAGE_U(t), 870, 14, 1.25)[0] - (-0.55 + 1.1 * t),
    portraitY: -0.8,
    camera: [
      [0.0, -0.55, 0.04, -0.3, 22],
      [0.5, 0, 0, 0.3, 21],
      [1.0, 0.55, -0.04, 0.6, 20.5],
    ],
    layers: [
      L('ch05', 'sky', 'sky', 70, 1.3),
      L('ch05', 'far', 'far', 40, 1.3),
      L('ch05', 'mid', 'mid', 24, 1.25),
      L('ch05', 'road', 'road', 14, 1.25),
      L('ch05', 'lights', 'lights', 13.95, 1.25, { additive: true }),
      L('ch05', 'fg', 'foreground', 5, 1.5, { portrait: false }),
    ],
  },
  contact: {
    id: 'contact',
    band: INTERACT_BANDS.contact,
    anchorZ: -500,
    portraitX: 0.45,
    portraitY: -0.8,
    camera: [
      [0.0, 0, 0.06, -0.5, 22],
      [0.55, 0.2, 0, 1.2, 20],
      [0.85, 0.3, -0.04, 2.0, 18.8],
      [1.0, 0.3, -0.04, 2.1, 18.6],
    ],
    layers: [
      L('ch06', 'sky', 'sky', 70, 1.3),
      L('ch06', 'sun', 'lights', 66, 1.3, { additive: true }),
      L('ch06', 'far', 'far', 44, 1.3),
      L('ch06', 'mid', 'mid', 20, 1.25),
      L('ch06', 'garden', 'garden', 14, 1.25),
      L('ch06', 'fg', 'foreground', 5, 1.36),
    ],
  },
}

export const SHOT_ORDER = ['opening', 'woodland', 'skills', 'experience', 'portfolio', 'contact']

const S = (name) => `${FILM}shared/${name}${ART_EXT}`
export const SHARED = {
  fairyBody: S('fairy-body'),
  fairyWing: S('fairy-wing'),
  deerBody: S('deer-body'),
  deerHead: S('deer-head'),
  rabbit: S('rabbit'),
  birdBody: S('bird-body'),
  birdWing: S('bird-wing'),
  smoke: S('smoke'),
  foxBody: S('fox-body'),
  foxTail: S('fox-tail'),
  crane: S('crane'),
  owl: S('owl'),
  squirrelBody: S('squirrel-body'),
  squirrelTail: S('squirrel-tail'),
  carriage: S('carriage'),
  wheel: S('wheel'),
  horseBody: S('horse-body'),
  horseLeg: S('horse-leg'),
  letter: S('letter'),
  butterflyWing: S('butterfly-wing'),
  mailFlag: S('mail-flag'),
  cloudA: `${FILM}ch01/cloud-a${ART_EXT}`,
  cloudB: `${FILM}ch01/cloud-b${ART_EXT}`,
  handLong: `${FILM}ch05/hand-long${ART_EXT}`,
  handShort: `${FILM}ch05/hand-short${ART_EXT}`,
}

/** Boot-critical textures for the first shot. */
export const OPENING_PRELOAD = [
  ...SHOTS.opening.layers.map((l) => l.url),
  SHARED.fairyBody,
  SHARED.fairyWing,
  SHARED.cloudA,
  SHARED.cloudB,
]

function smooth(t) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

export function shotFor(progress) {
  for (const id of SHOT_ORDER) {
    const s = SHOTS[id]
    if (progress >= s.band[0] && progress < s.band[1]) return s
  }
  return progress >= 1 ? SHOTS.contact : SHOTS.opening
}

export function shotIndex(progress) {
  return SHOT_ORDER.indexOf(shotFor(progress).id)
}

export function shotLocal(shot, progress) {
  const [a, b] = shot.band
  const end = Math.min(b, 1)
  return Math.min(1, Math.max(0, (progress - a) / (end - a)))
}

/** Inverse of shotLocal: local t inside a shot → global progress. */
export function shotProgress(shot, t) {
  const [a, b] = shot.band
  return a + t * (Math.min(b, 1) - a)
}

/** Camera for a shot at local t: position, straight-ahead target, fov. */
export function sampleShotCamera(shot, t) {
  const keys = shot.camera
  let i = 0
  while (i < keys.length - 2 && t > keys[i + 1][0]) i += 1
  const a = keys[i]
  const b = keys[i + 1]
  const u = smooth((t - a[0]) / Math.max(1e-6, b[0] - a[0]))
  const lerp = (k) => a[k] + (b[k] - a[k]) * u
  const x = lerp(1)
  const y = lerp(2)
  const z = shot.anchorZ + REST_DIST - lerp(3)
  return { position: [x, y, z], target: [x, y, z - 10], fov: lerp(4) }
}
