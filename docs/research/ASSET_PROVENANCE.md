# Asset provenance — Enchanted Princess Kingdom

Every file under `public/fairytale/` (and future kingdom art) must have a row here before it is treated as a **final** production asset.

Status legend: `TEMP` = temporary / replace · `FINAL` = approved production · `REF` = reference only (not shipped look)

| Path | Status | Source | License | Attribution | Notes |
|---|---|---|---|---|---|
| `public/fairytale/act-*.jpg` / `act-fg-frame.*` | **RETIRED** | AI generative plates | — | — | Not loaded by kingdom. Keep until owner deletes. |
| `public/fairytale/handcrafted/fairy-body.svg` | TEMP→candidate | Hand-authored SVG | Project | Mai Yến Vy portfolio | Layered fairy body |
| `public/fairytale/handcrafted/fairy-wing.svg` | TEMP→candidate | Hand-authored SVG | Project | Mai Yến Vy portfolio | Wing |
| `public/fairytale/handcrafted/opening/sky-moon.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Opening sky/moon layer |
| `public/fairytale/handcrafted/opening/castle-mid.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Castle mid |
| `public/fairytale/handcrafted/opening/gate-fg.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Gate/fg glow |
| `public/fairytale/handcrafted/about/foliage.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Garden fg |
| `public/fairytale/handcrafted/about/trees.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Garden mid |
| `public/fairytale/handcrafted/skills/dwarf.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Dwarf sprite |
| `public/fairytale/handcrafted/experience/leaf.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Beanstalk leaf |
| `public/fairytale/handcrafted/experience/vine.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Beanstalk vine (lightweight) |
| `public/fairytale/handcrafted/portfolio/tower.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Rapunzel tower |
| `public/fairytale/handcrafted/portfolio/gold-flower.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Longevity flower |
| `public/fairytale/handcrafted/contact/mailbox.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Mailbox prop |
| `public/fairytale/handcrafted/contact/letter.svg` | TEMP→candidate | Agent SVG cutout | Project | — | Letter prop |
| `src/world/life/canvasArt.js` textures | TEMP | Runtime canvas | — | — | Fallback until painted/rigged |
| OpenBone `.obone` (future) | — | — | MIT tooling | Owner art | Drop into `handcrafted/` and set `FAIRY_OBONE` |

## Rules

1. No new `act-*-bg.jpg` generative wallpaper without owner sign-off.
2. Prefer PNG/SVG with real alpha; never JPEG “transparent” checkerboards.
3. Record license **before** commit. If unclear → do not ship.
4. Owner may replace any TEMP SVG with Krita PNG at the **same path**.
5. OpenBone `.obone` exports: MIT tooling; art rights remain with the illustrator (owner).
