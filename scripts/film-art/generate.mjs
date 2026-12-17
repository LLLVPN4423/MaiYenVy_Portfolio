/**
 * Generates vector film layers into public/fairytale/film/.
 * Run: node scripts/film-art/generate.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as ch01 from './ch01.mjs'
import * as ch02 from './ch02.mjs'
import * as chars from './characters.mjs'
import * as ch03 from './ch03.mjs'
import * as ch04 from './ch04.mjs'
import * as ch05 from './ch05.mjs'
import * as ch06 from './ch06.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'fairytale', 'film')

function out(rel, svg) {
  const p = join(root, rel)
  mkdirSync(dirname(p), { recursive: true })
  writeFileSync(p, svg)
  console.log('wrote', rel, `${(svg.length / 1024).toFixed(1)} KB`)
}

out('ch01/sky.svg', ch01.skySvg())
out('ch01/mountains.svg', ch01.mountainsSvg())
out('ch01/castle.svg', ch01.castleSvg())
out('ch01/castle-lights.svg', ch01.castleLightsSvg())
out('ch01/hills.svg', ch01.hillsSvg())
out('ch01/foreground.svg', ch01.foregroundSvg())
out('ch01/cloud-a.svg', ch01.cloudSvg(5))
out('ch01/cloud-b.svg', ch01.cloudSvg(9))
out('shared/fairy-body.svg', ch01.fairyBodySvg())
out('shared/fairy-wing.svg', ch01.fairyWingSvg())

out('ch02/sky.svg', ch02.skySvg())
out('ch02/far.svg', ch02.farSvg())
out('ch02/mid.svg', ch02.midSvg())
out('ch02/cottage.svg', ch02.cottageSvg())
out('ch02/cottage-lights.svg', ch02.cottageLightsSvg())
out('ch02/foreground.svg', ch02.foregroundSvg())
out('shared/deer-body.svg', chars.deerBodySvg())
out('shared/deer-head.svg', chars.deerHeadSvg())
out('shared/rabbit.svg', chars.rabbitSvg())
out('shared/bird-body.svg', chars.birdBodySvg())
out('shared/bird-wing.svg', chars.birdWingSvg())
out('shared/smoke.svg', chars.smokeSvg())
out('shared/fox-body.svg', chars.foxBodySvg())
out('shared/fox-tail.svg', chars.foxTailSvg())
out('shared/crane.svg', chars.craneSvg())
out('shared/owl.svg', chars.owlSvg())
out('shared/squirrel-body.svg', chars.squirrelBodySvg())
out('shared/squirrel-tail.svg', chars.squirrelTailSvg())
out('shared/carriage.svg', chars.carriageSvg())
out('shared/wheel.svg', chars.wheelSvg())
out('shared/horse-body.svg', chars.horseBodySvg())
out('shared/horse-leg.svg', chars.horseLegSvg())
out('shared/letter.svg', chars.letterSvg())
out('shared/butterfly-wing.svg', chars.butterflyWingSvg())
out('shared/mail-flag.svg', chars.mailFlagSvg())

out('ch03/sky.svg', ch03.skySvg())
out('ch03/far.svg', ch03.farSvg())
out('ch03/mid.svg', ch03.midSvg())
out('ch03/glade.svg', ch03.gladeSvg())
out('ch03/rays.svg', ch03.raysSvg())
out('ch03/foreground.svg', ch03.foregroundSvg())

out('ch04/sky.svg', ch04.skySvg())
out('ch04/clouds.svg', ch04.cloudsSvg())
out('ch04/stalk.svg', ch04.stalkSvg())
out('ch04/stalk-lights.svg', ch04.stalkLightsSvg())
out('ch04/foreground.svg', ch04.foregroundSvg())

out('ch05/sky.svg', ch05.skySvg())
out('ch05/far.svg', ch05.farSvg())
out('ch05/mid.svg', ch05.midSvg())
out('ch05/road.svg', ch05.roadSvg())
out('ch05/lights.svg', ch05.lightsSvg())
out('ch05/foreground.svg', ch05.foregroundSvg())
out('ch05/hand-long.svg', ch05.clockHandSvg(true))
out('ch05/hand-short.svg', ch05.clockHandSvg(false))

out('ch06/sky.svg', ch06.skySvg())
out('ch06/far.svg', ch06.farSvg())
out('ch06/mid.svg', ch06.midSvg())
out('ch06/garden.svg', ch06.gardenSvg())
out('ch06/lights.svg', ch06.lightsSvg())
out('ch06/foreground.svg', ch06.foregroundSvg())

const stack = (ch, layers) => `<!doctype html><meta charset="utf-8"><title>${ch} preview</title>
<style>body{margin:0;background:#000}.f{position:relative;width:100vw;aspect-ratio:16/9}.f img{position:absolute;inset:0;width:100%;height:100%}</style>
<div class="f">${layers.map((l) => `<img src="${l}">`).join('')}</div>`

out(
  '_preview-ch01.html',
  stack('ch01', ['ch01/sky.svg', 'ch01/mountains.svg', 'ch01/castle.svg', 'ch01/castle-lights.svg', 'ch01/hills.svg', 'ch01/foreground.svg'])
)
out(
  '_preview-ch02.html',
  stack('ch02', ['ch02/sky.svg', 'ch02/far.svg', 'ch02/mid.svg', 'ch02/cottage.svg', 'ch02/cottage-lights.svg', 'ch02/foreground.svg'])
)
out('_preview-ch03.html', stack('ch03', ['ch03/sky.svg', 'ch03/far.svg', 'ch03/mid.svg', 'ch03/glade.svg', 'ch03/rays.svg', 'ch03/foreground.svg']))
out('_preview-ch05.html', stack('ch05', ['ch05/sky.svg', 'ch05/far.svg', 'ch05/mid.svg', 'ch05/road.svg', 'ch05/lights.svg', 'ch05/foreground.svg']))
out('_preview-ch06.html', stack('ch06', ['ch06/sky.svg', 'ch06/far.svg', 'ch06/mid.svg', 'ch06/garden.svg', 'ch06/lights.svg', 'ch06/foreground.svg']))
out(
  '_preview-ch04.html',
  `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#000}.f{position:relative;width:40vw}.f img{position:absolute;left:0;bottom:0;width:100%}</style><div class="f" style="aspect-ratio:1920/2592"><img src="ch04/sky.svg" style="height:${(100 * 1.3) / 2.4}%"><img src="ch04/clouds.svg" style="height:${(100 * 1.6) / 2.4}%"><img src="ch04/stalk.svg" style="height:100%"><img src="ch04/stalk-lights.svg" style="height:100%;mix-blend-mode:screen"></div>`
)
out(
  '_preview-chars.html',
  `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#4A6A4A;display:flex;gap:24px;flex-wrap:wrap;padding:24px">${[
    'deer-body', 'deer-head', 'rabbit', 'bird-body', 'bird-wing', 'smoke', 'fairy-body', 'fairy-wing',
    'fox-body', 'fox-tail', 'crane', 'owl', 'squirrel-body', 'squirrel-tail', 'carriage', 'wheel', 'horse-body', 'horse-leg', 'letter', 'butterfly-wing', 'mail-flag',
  ].map((n) => `<img src="shared/${n}.svg" style="background:#3A5A4A">`).join('')}</body>`
)
