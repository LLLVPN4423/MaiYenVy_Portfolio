/**
 * Mythos NEXUS-style progress → camera through story acts (no AI plates).
 */

export const ACT_Z = {
  opening: 0,
  woodland: -18,
  skills: -36,
  experience: -54,
  portfolio: -72,
  contact: -90,
}

export const ACTS = [
  { id: 'opening', at: 0, label: '01 · Lâu đài Hoàng gia', hint: 'Pháo hoa → zoom cổng → tiên nhỏ' },
  { id: 'woodland', at: 0.16, label: '02 · Vườn About', hint: 'Động vật quanh bệ chiếu — bio thật' },
  { id: 'skills', at: 0.32, label: '03 · Chú lùn & khung skill', hint: 'Dwarf mang khung kỹ năng' },
  { id: 'experience', at: 0.48, label: '04 · Cây Đậu Thần', hint: 'Cuộn để mầm lớn — kinh nghiệm' },
  { id: 'portfolio', at: 0.68, label: '05 · Tháp Tóc Mây', hint: 'Rapunzel — dự án & hoa vàng' },
  { id: 'contact', at: 0.86, label: '06 · Lá thư & hòm thư', hint: 'Gom thế giới → liên hệ thật' },
]

export const INTERACT_BANDS = {
  opening: [0, 0.16],
  about: [0.16, 0.32],
  skills: [0.32, 0.48],
  experience: [0.48, 0.68],
  portfolio: [0.68, 0.86],
  contact: [0.86, 1.02],
}

/** Opening: establish castle → fireworks → dolly into gate (cinematic). */
export const CAMERA_KEYS = [
  [0.0, [0, 3.0, 17], [0, 2.2, 0]],
  [0.03, [0.5, 2.6, 15], [0, 2.0, -0.5]],
  [0.06, [0, 2.2, 13], [0, 1.7, -1]],
  [0.1, [-0.2, 1.6, 9.5], [0, 1.1, 0.2]],
  [0.13, [0, 1.1, 6.8], [0, 0.7, 0.8]],
  [0.155, [0, 0.85, 5.2], [0, 0.45, 1.3]],
  // garden about
  [0.18, [0, 1.35, -7], [0, 0.55, -18]],
  [0.26, [0.45, 1.45, -9], [0, 0.4, -18]],
  [0.3, [0, 1.25, -10], [0, 0.3, -18]],
  // skills dwarfs
  [0.34, [0, 1.25, -25], [0, 0.25, -36]],
  [0.42, [0.55, 1.35, -27], [0, 0.15, -36]],
  [0.46, [0, 1.15, -28], [0, 0.05, -36]],
  // beanstalk climb
  [0.5, [0, 1.3, -48], [0, 2.4, -54]],
  [0.56, [0.35, 2.9, -49], [0, 4.6, -54]],
  [0.62, [0, 4.8, -50], [0, 7.0, -54]],
  [0.66, [0, 6.2, -50.5], [0, 8.4, -54]],
  // Rapunzel tower
  [0.7, [0, 1.5, -61], [1.3, 2.7, -72]],
  [0.78, [0.45, 1.9, -63], [1.6, 3.2, -72]],
  [0.84, [0, 1.55, -64], [0.9, 2.3, -72]],
  // letter / mailbox
  [0.88, [0, 1.25, -79], [0, 0.25, -90]],
  [0.94, [0.25, 1.35, -81], [-0.5, 0.05, -90]],
  [1.0, [0, 1.25, -82], [-0.85, -0.15, -90]],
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
