# Visual QA — Cinematic vertical slice (Ch01–02)

**Branch:** `dev/cinematic-film` · **Date:** 2026-12-13  
**Scope:** Castle opening → woodland About · Mythos wheel camera · verified `portfolio.js` only  
**Commit/push:** none (owner approval required)

Screenshots: `docs/research/qa-cinematic/`

| File | Chapter | Notes |
|---|---|---|
| `qa-ch01-castle-v2.png` | 01 Castle | Establish shot after SVG width/height fix |
| `qa-ch02-woodland-v2.png` | 02 early | Cottage + card clipped by cylinder pedestal (fixed after) |
| `qa-ch02-final.png` | 02 mid | Readable About card + cottage + trees |
| `qa-ch05-carriage.png` | 05 remap check | Carriage road + coach (not Rapunzel) |

---

## Pass / fail summary

| Check | Result | Evidence |
|---|---|---|
| Mythos continuous path (wheel/keys) | PASS | PageDown advances chapters; HUD updates |
| Chapter HUD title + intro | PASS | Ch01–05 labels match `chapters` in portfolio.js |
| Ch01 castle visible (not empty void) | PASS | After SVG intrinsic size fix |
| Ch01 no HotOrb spam | PASS | Fairy/title path only |
| Ch02 About from real profile | PASS | Name / role / school / quote on ProjectionCard |
| Ch05 not RapunzelTower | PASS | `PumpkinCarriage` + `carriage-road.svg` |
| Mocks removed from classic Portfolio | PASS | TikTok/IG/Unsplash mocks gone |
| Film-quality hand-painted look | **FAIL** | Still TEMP handcrafted SVG silhouettes |
| No obvious 3D primitives | **PARTIAL** | Pedestal cylinders removed; HotOrbs remain in later acts |
| Desktop + mobile QA | **PARTIAL** | Desktop browser only this pass |
| Full `npm run build` | PENDING | Large `public/` copy still running locally |

---

## Issues (specific)

1. **SVG textures blank without `width`/`height`** — Three `TextureLoader` decoded 0×0; fixed all `public/fairytale/handcrafted/**/*.svg`.
2. **Castle too small/far at first cut** — raised reveal floor, closer establish camera (`path.js` FOV 28 keys), denser `castle-mid.svg`.
3. **StoryPedestal cylinders** — read as low-poly game plinths; replaced with flat wash planes.
4. **Woodland framing** — oversized cottage occluded About card; downsized cottage, moved storybook left.
5. **Gate copy stale** — still said dwarfs + Rapunzel; rewritten to animals + Cinderella carriage.
6. **Art fidelity gap** — SVGs are readable placeholders, not cinematic painted layers. Next art pass: Krita/Procreate layered PNG at same paths (opacity/atmosphere/character sheets).
7. **Ch03 animals** — remapped off dwarfs, but still reuse Deer/Rabbit/Bird sprites (not unique creature art per skill).
8. **Ch05 carriage** — coach+horses canvas sprites + road SVG; project HotOrbs still present (reduce after art pass).
9. **Opening title overlay** — large centered “Mai Yến Vy” competes with castle establish (film credits language TBD).
10. **FLAG content** — drama audience metrics remain in `claimsToConfirm` (not deleted; not invented).

---

## Vertical slice verdict

**Interaction + content path:** good enough to continue.  
**Cinematic art direction:** not yet — needs painted layered assets + shot polish before expanding Ch03–06 art.

**Recommended next (after owner review):**
1. Paint Ch01 castle + Ch02 cottage/forest layered PNGs (replace SVG paths).
2. Unique skill-creature cutouts for Ch03.
3. Carriage environment + lantern road polish for Ch05.
4. Mobile viewport pass + kill remaining HotOrb clutter.
5. Owner approve → commit on `dev/cinematic-film` only (keep `main` production safe).
