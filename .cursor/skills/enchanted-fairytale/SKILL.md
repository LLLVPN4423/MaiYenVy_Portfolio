---
name: enchanted-fairytale
description: Art direction, asset pipeline, and animation conventions for Mai Yến Vy Enchanted Princess Kingdom (R3F 2.5D + Mythos NEXUS). Use when editing src/world, fairytale assets, kingdom animation, or cinematic scenes.
---

# Enchanted Princess Kingdom — production skill

## Hard art rules

- Final look = **handcrafted / art-directed** fairytale illustration — not generic AI wallpapers.
- Do **not** add new full-scene AI-generated JPG backgrounds as production assets.
- AI images may be temporary **references only**; log them as `TEMP` in `docs/research/ASSET_PROVENANCE.md`.
- Prefer: layered PNG/SVG cutouts, sprite sheets, OpenBone skeletal `.obone`, selective 3D only when it helps.
- Coherent cast: same palette and line quality across acts (midnight navy, royal blue, lavender, blush, champagne gold, moonlight silver, forest green).
- Particles/sparkles are accents, never a substitute for scene content.

## Architecture (do not reverse)

- Interaction = Mythos NEXUS continuous world: `KingdomExperience` + `path.js` + `CameraPath` + thin `InWorldDetail`.
- Do not return to scroll SPA vignettes, orbit+ContentChamber, or low-poly mesh landmarks as primary art.
- Portfolio facts only from `src/content/portfolio.js` — never invent bio/GPA/projects.
- Branch: work on `dev/enchanted-kingdom`. No commit/push/deploy without owner approval.
- Base URL: `/MaiYenVy_Portfolio/`.

## Asset pipeline

1. Paint/draw layers in Krita or Inkscape (separate sky / mid / fg / characters).
2. Export real-alpha PNG or SVG; optimize.
3. Characters: OpenBone AutoRig when parts exist; small loops via drei `SpriteAnimator`.
4. Register every file in `docs/research/ASSET_PROVENANCE.md`.
5. Integrate as independent R3F layers with z-depth; keep progress bands in `path.js`.
6. Browser-verify motion + portfolio picks — build alone is not done.

## Animation conventions

- Each important element animates independently (wings, legs, smoke, letters, vine growth).
- Beanstalk: procedural/illustrated growth tied to Experience band — never only scale a tree photo.
- Cap particle/actor counts; this project has already hit WebGL context loss.
- Prefer `meshBasicMaterial` / unlit sprites for 2.5D readability at night.

## Research source of truth

Read before adding libraries / MCP / skills:

1. `docs/research/CINEMATIC_25D_UPGRADE_RESEARCH.md` — 2.5D cinematic upgrade ladder (preferred)
2. `docs/research/FAIRYTALE_TOOLING_RESEARCH.md` — OpenBone / plates / PoC detail
3. `docs/research/CONTENT_HOTSPOT_AUDIT.md` — portfolio.js → hotspot map

Hard constraint: **2.5D layered illustration**, not full-3D GLB worlds. Portfolio facts only from `portfolio.js`.

## Upgrade checklist (CHANGE-035)

- [x] Phase 0: LayerPlane / ParallaxGroup / SoftVignette / OpenBoneActor / MCP / skills
- [x] Phase 1–6: layered acts + content hotspots
- [ ] Owner QA full walk + swap TEMP SVG → painted PNG
- [ ] Drop `.obone` and set `FAIRY_OBONE` in `acts.jsx` when ready
- [ ] No commit/push without owner approval
