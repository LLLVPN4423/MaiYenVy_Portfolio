/**
 * Render tier. "lite" = phones, low-memory or low-core devices: half-resolution
 * art, DPR 1 and fewer particles. Override with ?film=full / ?film=lite.
 */
function detect() {
  if (typeof window === 'undefined') return 'full'
  try {
    const q = new URLSearchParams(window.location.search).get('film')
    if (q === 'full' || q === 'lite') return q
  } catch {
    /* ignore */
  }
  const nav = window.navigator || {}
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  const small = Math.min(window.screen?.width || 9999, window.screen?.height || 9999) < 700
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4
  const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4
  return coarse || small || lowMem || lowCpu ? 'lite' : 'full'
}

export const FILM_TIER = detect()
export const LITE = FILM_TIER === 'lite'
export const ART_EXT = LITE ? '.lite.webp' : '.webp'
