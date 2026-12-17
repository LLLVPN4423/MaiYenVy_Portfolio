/**
 * Mythos NEXUS progress → cinematic shot list (2.5D film, not game freecam).
 */

import { chapters as contentChapters } from '../content/portfolio'

export const ACT_Z = {
  opening: 0,
  woodland: -18,
  skills: -36,
  experience: -54,
  portfolio: -72,
  contact: -90,
}

export const ACTS = contentChapters.map((c) => ({
  id: c.id,
  at: c.at,
  label: c.label,
  hint: c.hint,
  title: c.title,
  intro: c.intro,
}))

export const INTERACT_BANDS = {
  opening: [0, 0.16],
  about: [0.16, 0.32],
  skills: [0.32, 0.48],
  experience: [0.48, 0.68],
  portfolio: [0.68, 0.86],
  contact: [0.86, 1.02],
}

export const CAMERA_KEYS = [
  // Ch01 establish → slow push-in through gate
  [0.0, [0, 1.85, 14.5], [0, 1.35, -1.2]],
  [0.03, [0.12, 1.75, 12.8], [0, 1.25, -1]],
  [0.06, [0, 1.55, 10.5], [0, 1.1, -0.4]],
  [0.09, [0, 1.35, 8.2], [0, 0.95, 0.3]],
  [0.12, [0.08, 1.15, 6.4], [0, 0.75, 0.9]],
  [0.145, [0, 0.95, 4.9], [0, 0.55, 1.35]],
  [0.16, [0, 1.2, -7.2], [0, 0.55, -18]],
  [0.2, [-0.55, 1.15, -8.4], [-0.35, 0.35, -18]],
  [0.26, [0.15, 1.05, -9.6], [0.1, 0.25, -18]],
  [0.31, [0, 1.0, -10.6], [0, 0.2, -18]],
  [0.34, [0, 1.2, -25], [0, 0.2, -36]],
  [0.42, [0.4, 1.25, -27], [0, 0.15, -36]],
  [0.46, [0, 1.1, -28], [0, 0.05, -36]],
  [0.5, [0, 1.2, -48], [0, 2.2, -54]],
  [0.56, [0.25, 2.8, -49], [0, 4.5, -54]],
  [0.62, [0, 4.6, -50], [0, 6.8, -54]],
  [0.66, [0, 6.0, -50.5], [0, 8.2, -54]],
  [0.7, [0, 1.15, -62], [0, 0.4, -72]],
  [0.78, [0.6, 1.2, -64], [0.8, 0.35, -72]],
  [0.84, [0, 1.15, -65], [0, 0.3, -72]],
  [0.88, [0, 1.15, -79], [0, 0.2, -90]],
  [0.94, [0.2, 1.2, -81], [-0.4, 0.05, -90]],
  [1.0, [0, 1.15, -82], [-0.7, -0.1, -90]],
]

export function smoothstep(t) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * x * (x * (x * 6 - 15) + 10)
}

export function sampleCamera(progress) {
  const p = Math.min(1, Math.max(0, progress))
  let i = 0
  while (i < CAMERA_KEYS.length - 2 && p > CAMERA_KEYS[i + 1][0]) i += 1
  const a = CAMERA_KEYS[i]
  const b = CAMERA_KEYS[i + 1]
  const u = smoothstep((p - a[0]) / Math.max(1e-6, b[0] - a[0]))
  return {
    position: [
      a[1][0] + (b[1][0] - a[1][0]) * u,
      a[1][1] + (b[1][1] - a[1][1]) * u,
      a[1][2] + (b[1][2] - a[1][2]) * u,
    ],
    target: [
      a[2][0] + (b[2][0] - a[2][0]) * u,
      a[2][1] + (b[2][1] - a[2][1]) * u,
      a[2][2] + (b[2][2] - a[2][2]) * u,
    ],
  }
}

export function beanstalkGrowth(progress) {
  const [a, b] = INTERACT_BANDS.experience
  return smoothstep((progress - a) / Math.max(1e-6, b - a))
}

export function inBand(progress, band) {
  return progress >= band[0] && progress < band[1]
}

export function actFor(progress) {
  let cur = ACTS[0]
  for (const a of ACTS) {
    if (progress >= a.at) cur = a
  }
  return cur
}

export function chapterT(progress, band) {
  return Math.min(1, Math.max(0, (progress - band[0]) / Math.max(1e-6, band[1] - band[0])))
}
