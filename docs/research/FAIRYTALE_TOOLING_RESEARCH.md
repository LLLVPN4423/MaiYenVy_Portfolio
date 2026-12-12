# Fairytale tooling research — Enchanted Princess Kingdom

**Date:** 2026-12-13  
**Branch:** `dev/enchanted-kingdom`  
**Status:** Research + selective PoC (not full scene rewrite)  
**Rule:** Verified facts vs assumptions are labeled. Nothing is marked “works in this repo” unless tested here.

---

## 0. Problem statement (current codebase)

| Layer | Path | Assessment |
|---|---|---|
| Mythos interaction | `src/world/KingdomExperience.jsx`, `CameraPath.jsx`, `path.js` | **Reuse** — wheel/touch/keys + camera path + HUD |
| Atmosphere plates | `public/fairytale/act-*-bg.jpg` | **Visually inadequate as finals** — read as generic AI/fantasy wallpapers; owner forbids this look |
| Canvas actors | `src/world/life/canvasArt.js`, `actors.jsx` | **Logic reusable, art inadequate** — soft blobs ≠ art-directed cutouts |
| Procedural beanstalk | `src/world/life/LivingBeanstalk.jsx` | **Keep concept** — grow-by-progress; replace look with illustrated vine/leaf assets |
| Portfolio content | `src/content/portfolio.js` | **Preserve** |
| Postprocessing | `@react-three/postprocessing` installed | **Do not re-enable yet** — previously caused transparent canvas |

**Art direction hard rule:** AI-generated full-scene backgrounds are not final production assets. Prefer hand-painted / vector layered artwork, transparent cutouts, sprite sheets, and (later) skeletal rigs.

---

## 1. Best candidate repositories

### 1.1 Character animation — **OpenBone (primary candidate)**

| Field | Verified |
|---|---|
| Repo / site | https://github.com/UXCentury/open-bone · https://openbone.io/ |
| npm | `@openbone/three@0.4.20` MIT; peer `three >= 0.160.0` (**our three is 0.170 — compatible**) |
| MCP | `@openbone/mcp@0.4.20` MIT |
| Three.js API | `OpenBoneObject3D.from(url)` → `THREE.Group`; call `update(dt)` each frame ([docs](https://openbone.io/packages/three/)) |
| MCP smoke test (this machine) | `npx -y @openbone/mcp --help` → **verified:** prints `MCP server ready on stdio` + live bridge `ws://127.0.0.1:7717` |
| R3F integration | **Not tested in this repo yet.** Assumption: wrap `OpenBoneObject3D` in a `useFrame` component |
| Maturity | Young (v0.4.x) but has published npm packages, docs, conformance claims, live web demos |

**Why it wins for us:** MIT editor + runtime + **Three.js package** + **MCP for agents** + AutoRig from layered parts. Avoids Spine editor cost and Spine runtime license ambiguity.

**What it does not replace:** Mythos camera path, portfolio HUD, beanstalk growth logic.

---

### 1.2 Bone 2D — **editor option / export caution**

| Field | Verified |
|---|---|
| Repo | https://github.com/iamgatz/Bone-2D (~98★, MIT, created 2026-11) |
| Editor | Browser-based; Spine 4.3 export; DragonBones import; parity tests vs official `spine-core` |
| npm runtime | No first-party Three.js runtime; exports Spine format |
| Shipping risk | **Verified concern from third-party analysis:** official `@esotericsoftware/spine-*` runtimes are tied to Spine Editor licensing. Free to author in Bone 2D ≠ free to ship official Spine players without a Spine license |

**Recommendation:** Useful as a **free authoring sandbox**. Prefer exporting to formats OpenBone can import (skeleton JSON / DragonBones) or render to spritesheet/GIF for drei — **do not adopt `@esotericsoftware/spine-threejs` without owner approval of Spine licensing**.

---

### 1.3 IceBones — **rejected for now**

| Field | Verified |
|---|---|
| Repo README | Claims `@icebones/core` + `@icebones/pixi`, MIT, PixiJS 8 |
| npm (this machine) | **`npm view @icebones/core` → 404 Not Found** · same for `@icebones/pixi` |
| Three.js | Not claimed |

**Rejected:** packages not installable from npm as documented; Pixi-centric; immature for this R3F stack.

---

### 1.4 Rigby2D — **watch / later**

| Field | Verified |
|---|---|
| Docs | https://rigby2d.com/docs — public beta; AutoRig from PSD/SVG; MCP claimed; film workspace |
| npm / Three runtime | Not verified in this session |
| Status | Moving quickly (beta) |

**Hold:** promising for PSD→rig + MCP, but do not adopt until a Three.js or sprite-sheet export path is proven in a PoC.

---

### 1.5 Cinematic timelines — Theatre.js vs keep custom path

| Tool | Verified | Fit |
|---|---|---|
| **Current `path.js` + `CameraPath.jsx`** | Works with Mythos progress model | **Keep as source of truth for journey progress** |
| **Theatre.js** `@theatre/core@0.7.2` Apache-2.0; studio AGPL; ~13k★ | Mature motion design; `@theatre/r3f` marked **pre-release / dragons**; public repo quieter since ~2024 while 1.0 incubated privately | Optional later for **intra-act** choreography (camera dolly, light pulses) — not for replacing scroll progress |
| **GSAP** `gsap@3.15.1` “Standard no charge” license (not OSI OSS) | Excellent DOM timelines; skill packs exist | **Reject for kingdom 3D** — duplicates Framer Motion for HUD; license not OSS; little gain over Theatre/`useFrame` for R3F |

---

### 1.6 Rendering — stay on current stack

| Already in repo | Use for |
|---|---|
| `three` + `@react-three/fiber` + `@react-three/drei` | Foundation — **do not replace** |
| `drei` `SpriteAnimator` / `useSpriteLoader` | Frame-based walk/fly cycles from PNG sheets (**already available**, zero new deps) |
| `drei` `Svg` | Vector cutouts in R3F (**already available**) |
| `drei` `Sparkles`, `Trail`, `Billboard` | Atmosphere / trails — use sparingly (owner rejects particle-as-filler) |
| `@react-three/postprocessing` | Installed but disabled after alpha wipe — only reintroduce after opaque FBO test |

Official Three.js examples remain the reference for fog, particles, and camera — no package add required: https://threejs.org/examples/

---

## 2. MCP servers

| MCP | Verified capability | Action |
|---|---|---|
| **`@openbone/mcp`** | Starts locally; docs list project/edit/auto_rig/export/render_frame/simulate_state_machine tools; Cursor config: `npx -y @openbone/mcp` | **Adopt after first hand-painted character parts exist** — wire into Cursor MCP config with owner approval |
| Cursor browser MCP (already available) | Visual QA screenshots / console | Keep using for scene QA |
| Generic “SVG MCP” / image MCP | **Not found installed** in this environment | Prefer local Inkscape/Krita + OpenBone `process_image` tools when MCP is connected |

**Not verified:** end-to-end “agent builds fairy.obone and it plays in KingdomWorld” — requires MCP connected in Cursor + art parts + R3F wrapper PoC.

---

## 3. Reusable skills and Cursor rules

### Found via `npx skills find` (install counts as of research date)

| Skill | Installs | Relevance |
|---|---|---|
| `anthropics/skills@frontend-design` | ~1.2M | Already present locally — anti-generic-AI UI guidance |
| `cloudai-x/threejs-skills@threejs-*` | ~34–43K each | Fundamentals / animation / shaders / postprocessing |
| `enzed/r3f-skills@r3f-*` | ~2.5–3.8K | R3F-specific animation / interaction |
| `greensock/gsap-skills@*` | ~100K+ | **Skip** unless DOM-only motion needed |

### Project-specific (created this research)

| Artifact | Purpose |
|---|---|
| `.cursor/skills/enchanted-fairytale/SKILL.md` | Art direction, asset rules, animation conventions, Mythos constraints, anti-AI-wallpaper policy |
| `docs/research/ASSET_PROVENANCE.md` | License + source register for every kingdom asset |

Prefer these over re-explaining the brief each session (token savings).

---

## 4. Asset-production pipeline (recommended)

```
1. Concept (sketch / photo refs) — AI OK as temporary reference only
2. Paint layered scene OR character parts in Krita / Inkscape
   - Separate: sky, far hills, mid architecture, near foliage, props, characters
   - Export PNG with real alpha (never JPEG “fake transparency”)
3. Character parts → OpenBone AutoRig (or Bone 2D → import path) → idle/walk/fly
   OR short sprite sheets for birds/small creatures → drei SpriteAnimator
4. Optimize: oxipng / squoosh; atlas via OpenBone pack_atlas when skeletal
5. Place in public/fairytale/handcrafted/<act>/ with provenance entry
6. Integrate as R3F layers (z-offsets) + Mythos progress bands
7. Browser QA (desktop + mobile DPR)
```

### Local tools (free)

| Tool | Role |
|---|---|
| **Krita** | Hand-painted layered environments / characters |
| **Inkscape** | Vector props, flourishes, clean SVG cutouts |
| **Blender** | Optional selective 3D props; export stills or simple meshes — not default look |
| **OpenBone editor** (browser/desktop) | Rig + animate + MCP |
| **oxipng / Squoosh** | PNG optimize |

### Asset libraries

| Source | License (verified) | Use in this project |
|---|---|---|
| **Kenney** | CC0 (kenney.nl/support) | Prototypes / placeholders only — style is generic game pack, clashes with princess film art direction |
| **OpenGameArt** | Per-asset (often CC0/CC-BY) | Check each page before commit; never assume pack license |
| **Unsplash** (current portfolio mocks) | Existing TD-10 debt | Not fairytale kingdom art |

---

## 5. License and maintenance summary

| Tool | License | Maintenance note |
|---|---|---|
| OpenBone | MIT (claimed site + npm) | Active docs Dec 2026; v0.4.x — pin versions |
| Bone 2D | MIT editor | Young; Spine export path has **runtime license caveat** |
| IceBones | MIT README | npm packages missing — reject |
| Rigby2D | OSS claimed | Public beta — watch |
| Theatre.js core | Apache-2.0 | Studio AGPL; r3f extension pre-release |
| GSAP | Proprietary “no charge” | Avoid for kingdom |
| Spine runtimes | Esoteric EULA | Avoid without paid Spine license |
| drei / three / R3F | MIT | Keep |

---

## 6. Integration compatibility with this repository

| Keep | Improve in place | Replace later |
|---|---|---|
| KingdomExperience controls | Actor art quality | AI JPG plates as sole act look |
| path.js / CameraPath | ActStage as **atmosphere only** with hand-painted layers | canvasArt default characters |
| InWorldDetail + portfolio.js | Data-driven hotspots | — |
| LivingBeanstalk growth math | Visual vine/leaf assets | Scaled tree photo |
| life/acts.jsx composition | Swap canvas Fairy → LayeredFairy / OpenBone | Full rewrite of acts |

**Do not:** add Pixi alongside R3F; add GSAP + Theatre + Framer for the same motion; force Spine runtime; enable postprocessing without opaque clear test.

---

## 7. Performance implications

| Choice | Impact |
|---|---|
| Many canvas textures + sparks | Already risked WebGL context loss — **cap concurrent acts / particle counts** |
| OpenBone skeletal mesh | Likely heavier than 2–3 planes; use for hero characters only (fairy, dwarf lead, horses) |
| Sprite sheets | Cheap; good for birds/fireflies/small loops |
| Full-bleed AI plates | Large JPG decode cost + style debt — replace with smaller layered PNGs |

---

## 8. Token / time savings

| Practice | Savings |
|---|---|
| Project `enchanted-fairytale` skill | Avoid re-pasting art direction each chat |
| OpenBone MCP (once wired) | Agent can rig/key/export without manual JSON editing |
| drei SpriteAnimator (already installed) | No new dependency for frame cycles |
| Data-driven act defs + shared actors | Don’t rewrite Fairy/Horse per scene |
| Reject competing animation stacks | Less docs thrash and ERESOLVE fights |

---

## 9. Recommended technology choices (decision)

### Adopt now (this research cycle)

1. **Art policy:** no AI full-scene backgrounds as finals; provenance file required.
2. **Pipeline skill + provenance docs** (this PR of work).
3. **Handcrafted layered SVG/PNG actors** via existing drei (`Svg` / textured planes) — PoC fairy.
4. **drei `SpriteAnimator`** for next small creature cycle when a sheet exists.
5. **Keep Mythos path** as navigation.

### Adopt next (after first painted character parts)

6. **`@openbone/three` + `@openbone/mcp`** for skeletal fairy/dwarf/horse.
7. Optional **Bone 2D** as free authoring UI if export→OpenBone/spritesheet is clean.

### Defer

8. Theatre.js for intra-act polish.
9. `@react-three/postprocessing` re-enable.
10. Rigby2D until Three/sprite export proven.

### Reject

11. IceBones (npm 404).
12. GSAP for kingdom 3D.
13. Official Spine runtime without license plan.
14. Kenney packs as final princess art direction.
15. Multiple skeletal systems at once.

---

## 10. Explicitly rejected tools (why)

| Tool | Why |
|---|---|
| IceBones | Documented npm packages do not exist (404) |
| GSAP in R3F kingdom | Non-OSS license; overlaps Framer Motion; weak need |
| Spine threejs runtime | License coupling to Spine Editor |
| New low-poly mesh castles | Owner already rejected |
| AI wallpaper plates as finals | Owner critical requirement |
| Full Theatre.js migration | Would fight Mythos progress model; r3f package unstable |
| PixiJS parallel renderer | Second WebGL stack — cost without benefit |

---

## 11. Proof-of-concept status

| PoC | Goal | Status |
|---|---|---|
| **A. Layered fairy** | Handcrafted SVG body+wings, flap, curved path, trail — no AI plate | **Done** — `src/world/life/poc/LayeredFairy.jsx` + `public/fairytale/handcrafted/*.svg`; mounted in opening act beside canvas fairies for A/B compare |
| **B. Woodland walk cycle** | Sprite sheet or OpenBone | **Not started** — needs painted parts |
| **C. Cinematic castle layers** | Hand-separated sky/castle/fg + fireworks | **Not started** — needs painted layers; fireworks code already exists |

**OpenBone MCP:** process start **verified** on this machine (`MCP server ready on stdio`). Full Cursor MCP wiring + `.obone` in-scene playback **not** verified yet (needs owner MCP approve + art parts).

Compare PoC A visually against `canvasArt.js` fairy in the same opening act.

---

## 12. Links (primary)

- OpenBone: https://openbone.io/ · Three package: https://openbone.io/packages/three/ · MCP: https://openbone.io/reference/mcp/
- Bone 2D: https://github.com/iamgatz/Bone-2D · Editor: https://iamgatz.github.io/Bone-2D/
- Theatre.js: https://github.com/theatre-js/theatre
- drei SpriteAnimator: https://drei.docs.pmnd.rs/misc/sprite-animator
- Kenney license: https://kenney.nl/support
- Three examples: https://threejs.org/examples/

---

## 13. Next actions (ordered)

1. Owner reviews this document + PoC fairy in browser.
2. Approve OpenBone MCP addition to Cursor config (optional).
3. Produce first hand-painted layered character (fairy or dwarf) in Krita/Inkscape.
4. AutoRig in OpenBone → play in a isolated R3F sandbox scene.
5. Only then replace canvas actors act-by-act; replace AI plates with painted layer sets.
6. Do not commit/push until owner approval.
