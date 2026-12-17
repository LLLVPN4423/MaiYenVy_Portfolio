# Root-cause research — why the 2.5D film still looks weak

**Date:** 2026-12-17 · **Branch:** `dev/cinematic-film` · **No code changed in this pass**

## 1. Verdict

The problem is **art supply**, not rendering code. Every visible element is either
drawn procedurally by code or a 1–3 KB SVG written by an agent. No amount of
camera, parallax or shader tuning turns those into a hand-painted fairytale film.

Award-level 2.5D sites use simple tech and **real illustration, layered from the start**.

## 2. Evidence from this repo

| Element | Current source | Problem |
|---|---|---|
| Fairy, bird, rabbit, deer, dwarf, horse, carriage, wheel, mailbox, letter, cloud | `life/canvasArt.js` — ~20–30 lines of Canvas 2D each | Reads as clip-art / placeholder |
| Castle, gate, sky, cottage, trees, foliage, vine, road | `public/fairytale/handcrafted/**/*.svg` (0.4–3.6 KB) | Flat geometric silhouettes, no texture, light or atmosphere |
| Primitive meshes | sphere/cylinder/cone/torus still in `atmosphere.jsx`, `actors.jsx`, `backdrops.jsx`, `plates.jsx` (+ unused `regions.jsx`/`meshes.jsx`) | "3D game" signal |
| Chapter layout | Acts placed 18 units apart on Z; camera dollies through empty space | Transitions show void instead of a continuous painted world |
| Text | Canvas-texture parchment cards inside the 3D scene | Small, soft, competes with art |

## 3. What professional references actually do

| Reference | Art | Tech | Lesson |
|---|---|---|---|
| **KPR** (Resn, Awwwards Site of the Year 2022) | Concept-art paintings split into layers | three.js; each illustration = layered planes at depths; **FOV ≈ 23°** (long lens); sprite-sheet loops for light/energy at 15–60 fps; KTX2 textures in 3 device tiers; DOM handles text/layout | Long lens + few rich layers + looping sprite FX. Text stays in DOM. |
| **The Neverlands** (ActiveColor, Indigo Gold) | Hand-painted by an illustrator, **layered from the start** for parallax | Simple parallax engine + custom scroll choreography | Most effort went into story pacing, not engine. |
| **Hillside After Dark** (GreenWeb) | 5 paintings → cut-out sheets (houses lit/unlit, plants, sky) | three.js paper theatre + scroll camera; ~200 KB on mobile | "Evening haze does the heavy lifting" — atmosphere via fading far layers, not detail. Lit/unlit twin sprites for reactions. |
| **Frontify × Rive** | Vector characters authored in Rive | Rive state machine driven by a `scroll` number | Rigged 2D characters + reactions are authored in a tool, not coded. |

## 4. Asset sources found (license must be checked by owner before purchase)

**Painterly fairytale packs (non-pixel, transparent PNG, commercial use):**

| Pack | Content relevant to our 6 chapters | Price | AI |
|---|---|---|---|
| Colored Pencil Fairy Tales (The Hungry JPEG) | Storybook castle, castle gatehouse, **pumpkin carriage**, **magic beanstalk**, thatched cottage, wishing well, bluebird, lantern, storybook, golden key | bundle | Hand-made |
| Once Upon A Time (prettylittlelines) | 248 digitally hand-painted: princesses, 32 fairies, birds, foxes, bears, cottages, forest elements, 4 backgrounds | $29 | Stated hand-painted |
| Old Old Fairy Tale watercolor (Creative Market) | Castle constructor (29 tower/wall parts), 4 horses, trees, bushes, banners | $25 | Hand-painted watercolor |

Mixing packs breaks style consistency — pick **one primary pack** and only fill gaps.

**Rejected:** pixel-art parallax packs (wrong style), SmartKit watercolor (AI-derived), Spine runtime (license).

**Characters:** Rive Marketplace files are **CC BY** (credit required) — rabbit, bird exist; deer/fox/fairy would need authoring. Alternative: sprite sheets cut from the chosen pack + simple bone/tween motion.

## 5. Recommended rendering model (keep R3F, change composition)

1. **One painted "shot" per chapter**, 5–8 layers (sky → far haze → mid → hero → near → foreground frame).
2. Camera moves **inside** the shot (push-in, pan, rise) with **FOV ~20–23°**; chapters connect by a foreground wipe / fog / matched cut, never by flying through empty space.
3. Atmosphere from **haze and colour grading per layer** (far layers desaturated toward sky colour).
4. Life = **looping sprite FX** (fireworks, smoke, fireflies, lit/unlit windows) + 1–3 rigged characters per chapter.
5. **All readable content in DOM** (chapter card + detail panel), not canvas textures.
6. Remove all primitive meshes from visible scenes.

The Mythos interaction (wheel/touch/keys → progress → camera) and `portfolio.js` stay unchanged.

## 6. Decision needed before more code

Art source: buy a hand-painted pack / commission or paint layers / AI-assisted paintings cut into layers (Hillside method — conflicts with the "no AI backgrounds" brief) / keep vector but hire a real illustration pass.
Characters: Rive vs sprite sheets.
