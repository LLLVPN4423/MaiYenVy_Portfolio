# Research — cinematic 2.5D fairytale upgrade (keep full portfolio facts)

**Date:** 2026-12-13  
**Branch:** `dev/enchanted-kingdom`  
**Constraint (owner):** more cinematic + fairytale · **2.5D planes/layers** (not full 3D worlds) · every bio / GPA / skill / experience / project / contact from `src/content/portfolio.js`  
**Companion doc:** `docs/research/FAIRYTALE_TOOLING_RESEARCH.md` (OpenBone / plates / PoC)

---

## 0. Verdict (short)

| Layer | Recommendation |
|---|---|
| **World model** | Keep Mythos NEXUS (`path.js` + `CameraPath` + thin HUD). Do **not** switch to GSAP ScrollTrigger-first or full 3D room portfolios. |
| **Look** | Hand-painted / vector **layered cutouts** on planes (parallax Z) — not AI wallpaper plates, not low-poly castles. |
| **Characters** | **OpenBone** (`@openbone/three` + `@openbone/mcp`) for fairy / dwarf / Rapunzel hero motion; **drei SpriteAnimator** for birds / small loops. |
| **Authoring alt** | **Rigby2D** MCP → export **sprite sheet** → drei (no Spine runtime). |
| **Agent MCP (scene QA)** | Prefer **`r3f-mcp`** or **threejs-devtools-mcp** for live inspect — **avoid** Blender-MCP / threepilot as primary (they push full 3D GLB). |
| **Agent skills** | Keep project `enchanted-fairytale`; optionally install `cloudai-x/threejs-skills@threejs-animation` + `threejs-shaders`; **reject** Pixi / Unity sprite skills for this stack. |
| **Reference repos** | Steal **patterns** (layered planes, depth maps, scroll camera) — not their 3D aesthetic. |

---

## 1. Hard fit filter (2.5D vs full 3D)

**Keep (2.5D):**

- Illustrated PNG/SVG layers on `planeGeometry` / `SpriteAnimator` / OpenBone XY artboards  
- Camera dolly along a corridor of acts (already implemented)  
- Parallax from Z-offsets + optional pointer sway  
- HUD / `InWorldDetail` for long portfolio text (never bake long copy into textures only)

**Reject as primary look:**

- GLB castles / rooms / PBR product viewers (Blender-MCP, threepilot assets, BR3F full scenes)  
- Dual Pixi + R3F renderers  
- Official Spine runtime without license  
- AI full-bleed JPG act backgrounds as finals  

---

## 2. Best MCP servers for *this* project

| Priority | MCP | Why it fits 2.5D fairytale | Risk |
|---|---|---|---|
| **P0** | **`@openbone/mcp`** | AutoRig layered parts, key animations, `render_frame`, export `.obone` — native **2D skeletal** into Three via `@openbone/three` | Young v0.4.x; need stencil if clipping masks; not wired in Cursor yet |
| **P1** | **`r3f-mcp`** ([r3f-mcp/r3f-mcp](https://github.com/r3f-mcp/r3f-mcp)) | Live scene graph, move layers, screenshots, animation seek — agents polish **placement** without guessing | Needs `<MCPProvider>` + `preserveDrawingBuffer`; young repo |
| **P1** | **`threejs-devtools-mcp`** ([DmitriyGolub/threejs-devtools-mcp](https://github.com/dmitriygolub/threejs-devtools-mcp)) | Zero/low code inject; material/camera/perf inspect; `pending_changes` → paste code | Extra browser bridge; heavier than r3f-mcp |
| **P2** | **Rigby2D MCP** ([docs](https://rigby2d.com/docs/mcp.html)) | PSD/SVG AutoRig + **`export_sprite_sheet`** → drei `SpriteAnimator` | Beta; no first-party Three bone runtime — sheets only |
| **Avoid as core** | `@three-ws/blender-mcp`, **threepilot-mcp** | Great for GLB / Forge 3D — fights 2.5D art direction | Use only if one tiny prop mesh is ever needed |
| **Keep** | Cursor **browser** MCP | Visual QA of kingdom acts | Already available |

**Suggested Cursor config (owner approve before install):**

```json
{
  "mcpServers": {
    "openbone": { "command": "npx", "args": ["-y", "@openbone/mcp"] },
    "r3f-mcp": { "command": "npx", "args": ["r3f-mcp-server", "--port", "3333"] }
  }
}
```

OpenBone was previously smoke-tested here (`MCP server ready on stdio`). r3f-mcp / Rigby2D MCP **not** smoke-tested in this session.

---

## 3. Agent skills (skills.sh / GitHub)

| Skill | Installs (approx.) | Use for kingdom? |
|---|---|---|
| **Project** `.cursor/skills/enchanted-fairytale` | local | **Yes — primary** art + Mythos + portfolio.js rules |
| `anthropics/skills@frontend-design` | ~1.2M | HUD / classic fallback polish only |
| `cloudai-x/threejs-skills@threejs-animation` | ~43K | Camera / mixer / keyframe patterns |
| `cloudai-x/threejs-skills@threejs-shaders` | ~37K | Soft vignette / paper-cut edge / depth-parallax shaders (2.5D) |
| `cloudai-x/threejs-skills@threejs-postprocessing` | ~34K | **Defer** — we already broke canvas with EffectComposer |
| `cesartevisual/threejs-skills` (`threejs-r3f`) | community | Optional alternate R3F skill pack |
| `joeyjoker/agent-sprite-forge` / `generate2dsprite` | — | Optional **temp** sprite sheets; art must pass provenance (not final AI wallpaper) |
| `pixijs/pixijs-skills@*` | — | **No** — second WebGL stack |
| `unity-technologies/skills@sprite-*` | — | **No** — wrong engine |
| GSAP skill packs | high | **No** for kingdom — keep Framer Motion for DOM HUD only |

Install example (owner approve):

```bash
npx skills add cloudai-x/threejs-skills --skill threejs-animation --agent cursor
npx skills add cloudai-x/threejs-skills --skill threejs-shaders --agent cursor
```

---

## 4. Reference repositories (steal patterns, not full 3D look)

| Repo / project | Pattern to copy | Do **not** copy |
|---|---|---|
| [GalaxyIgor/portifolio](https://github.com/GalaxyIgor/portifolio) | Image + **depth map** shader parallax; progressive enhance; reduced-motion fallback | Dark-fantasy knight poster (wrong fairy tale) |
| [avijit-thawani/portfolio-room](https://github.com/avijit-thawani/portfolio-room) | Single illustration + depth; **HTML hotspots** glued to depth for content | “Room” framing; AI-heavy art pipeline without provenance |
| [gireeshkumarreddy/cinematic-portofilo](https://github.com/gireeshkumarreddy/cinematic-portofilo) | **Layer extraction** from master art → sprites + occlusion-aware cards | Vanilla WebGL rewrite of our Mythos stack |
| [BBaysinger/bb-portfolio](https://github.com/BBaysinger/bb-portfolio) | Multi-strategy **sprite sheet** player; parallax carousel | Fluxel / physics grid noise |
| Devpost **A Little Tomorrow** | One continuous scroll world; chapter nav; reduced motion | Heavy procedural full-3D props if it fights illustration look |
| [dgexplores/nexus-3d-hackathon](https://github.com/dgexplores/nexus-3d-hackathon) | Waypoint camera + chapter HUD (same interaction family as us) | Bloom / asteroid / full 3D multiverse aesthetic |
| [ravi-arnan/apex-stradale](https://github.com/ravi-arnan/apex-stradale) | Scroll → camera keyframes + damping | Product-car GLB focus |
| Judit Calero Medium (R3F 2D planes) | **Cardboard layers** along Z + cursor parallax | Pixel-art LucasArts vernish (unless desired) |

**Already in-repo (use harder before adding deps):**

- `drei` `SpriteAnimator` / `useSpriteLoader` / `Svg` / `Billboard` / `Trail`  
- `path.js` CAMERA_KEYS + `LivingBeanstalk` growth  
- `life/backdrops.jsx` StoryStage (procedural sky — upgrade to painted layers)  
- `life/poc/LayeredFairy.jsx`  

---

## 5. Content architecture (full portfolio, cinematic shell)

```
portfolio.js  ──►  act hotspots / ProjectionCard / SkillFrame / InWorldDetail
                     ▲
                     │ never invent facts
                     │
story acts (2.5D layers + OpenBone/sprites)  ◄── Mythos progress 0→1
```

| Act | Visual upgrade target | Where facts show |
|---|---|---|
| Opening castle | Layered painted sky/castle/gate + fireworks + OpenBone fairies | Intro orb → name, school, quote |
| About garden | Pedestal + animals as cutouts/sprites | Projection cards cycle bio / GPA / soft skills |
| Skills dwarfs | OpenBone or sprite walk + SkillFrame | Each `technicalSkills[]` + soft skills orb |
| Beanstalk | Illustrated vine growth + cloud cutouts | Experience platforms / orb list |
| Rapunzel | Tower + hair + golden flower layers | Project orbs → thumbnail + description |
| Letter / mailbox | Gather FX + mailbox props | Email, phone, area, letter text |

Long text stays in **HUD**, not only on tiny parchment textures.

---

## 6. Recommended upgrade ladder (ordered)

### Phase A — zero new deps (1–2 sessions)

1. Replace procedural blobs with **handcrafted layered PNG/SVG** per act (sky / mid / fg).  
2. Wire **drei SpriteAnimator** for 1 bird + 1 dwarf walk once a sheet exists.  
3. Enrich `CAMERA_KEYS` easing (more dolly / rise on beanstalk) — still Mythos progress.  
4. Cap lights/particles (already learned WebGL context loss).

### Phase B — OpenBone (after first painted parts)

5. Add `@openbone/three` + Cursor MCP `@openbone/mcp`.  
6. AutoRig fairy → fly/idle; dwarf → walk/carry; play in opening + skills.  
7. Note: OpenBone Three path may need `gl={{ stencil: true }}` if using clipping masks.

### Phase C — cinematic polish (still 2.5D)

8. Optional **depth-map parallax** on one hero plate (GalaxyIgor / portfolio-room pattern) for opening only.  
9. Soft custom shaders (paper edge, moonlight rim) via threejs-shaders skill — **not** full EffectComposer until opaque FBO proven.  
10. Optional **r3f-mcp** for agent layout passes.

### Explicitly later / no

- Theatre.js full migration · GSAP ScrollTrigger as progress source · Blender-first kingdom · Pixi overlay  

---

## 7. License / maturity cheat sheet

| Tool | License / note |
|---|---|
| OpenBone | MIT (npm + docs) |
| Rigby2D | OSS beta; sprite export path preferred |
| Bone 2D | MIT editor; Spine **runtime** still Esoteric-licensed — avoid shipping `@esotericsoftware/spine-*` |
| r3f-mcp | Check repo license before prod dependency |
| threejs-devtools-mcp | Check repo license |
| drei / three / R3F | MIT |
| GSAP | Proprietary “no charge” — skip for kingdom |

---

## 8. What we verified this session

| Claim | Status |
|---|---|
| skills.sh lists `cloudai-x/threejs-skills@threejs-*` | **Verified** via `npx skills find` |
| OpenBone MCP + Three API docs for AutoRig / `OpenBoneObject3D` | **Verified** via openbone.io docs |
| Rigby2D MCP `autorig` + `export_sprite_sheet` | **Verified** via rigby2d.com docs |
| r3f-mcp provider pattern | **Verified** via GitHub README (repo star count low — treat as early) |
| Blender / threepilot MCP | Documented; **rejected as primary** for 2.5D brief |
| IceBones npm | Previously **404** — still reject |
| End-to-end OpenBone in this Canvas | **Not done** this session |

---

## 9. Owner decision checklist

- [ ] Approve **OpenBone MCP** in Cursor?  
- [ ] Approve **r3f-mcp** live bridge (needs code wrap + `preserveDrawingBuffer`)?  
- [ ] Approve install `threejs-animation` + `threejs-shaders` skills?  
- [ ] First art deliverable: fairy parts **or** castle layer set?  
- [ ] Confirm: still **no commit/push** until you say so  

---

## 10. Links

- OpenBone MCP: https://openbone.io/reference/mcp/ · Three: https://openbone.io/packages/three/  
- Rigby2D MCP: https://rigby2d.com/docs/mcp.html  
- r3f-mcp: https://github.com/r3f-mcp/r3f-mcp  
- threejs-devtools-mcp: https://github.com/dmitriygolub/threejs-devtools-mcp  
- drei SpriteAnimator: https://drei.docs.pmnd.rs/misc/sprite-animator  
- threejs-skills: https://github.com/cesartevisual/threejs-skills · cloudai-x on https://skills.sh/  
- Depth-parallax refs: https://github.com/GalaxyIgor/portifolio · https://github.com/avijit-thawani/portfolio-room  
