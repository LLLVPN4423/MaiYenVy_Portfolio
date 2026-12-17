# PROJECT CONTEXT — Mai Yến Vy Portfolio

> **This file is the authoritative long-term project memory.** Every AI coding agent MUST read it before starting work and MUST update it after every meaningful change. See `MANDATORY AI AGENT OPERATING RULES` at the bottom.
>
> Detailed audit evidence lives in `docs/project-intelligence/` (14 documents). This file summarizes verified state and tracks change history — it intentionally does not duplicate those docs.
>
> **Last verified:** 2026-12-13 · **Last context update:** 2026-12-13 (CHANGE-036 cinematic film overhaul vertical slice — branch `dev/cinematic-film`, not pushed)

---

## A. PROJECT IDENTITY

| Field | Value |
|---|---|
| Project name | `portfolio-website` (repo: `MaiYenVy_Portfolio`) |
| Purpose | Personal portfolio SPA for **Mai Yến Vy**, Communications / Cultural Studies student (ĐH KHXH&NV – ĐHQG TP.HCM) |
| Product description | Enchanted Princess Kingdom (Mythos NEXUS-style continuous 3D journey) + classic Midnight Royal SPA fallback. Static content only — no backend/DB/auth/forms. |
| Target audience | Recruiters, professors, collaborators, event organizers |
| Main technologies | React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, Three.js + R3F 8 + drei, lucide-react, GitHub Pages + Actions |
| Repository structure | Flat Vite project: `index.html`, `src/` (components + `world/` + `content/`), `public/` (media), configs at root, `docs/` |
| Production URL | `https://LLLVPN4423.github.io/MaiYenVy_Portfolio/` |
| Deployment platform | GitHub Pages via `.github/workflows/deploy.yml` |
| Development stage | Cinematic film overhaul on `dev/cinematic-film` (CHANGE-036 vertical slice); production `main` remains classic Midnight Royal |

## B. SYSTEM ARCHITECTURE

```mermaid
graph TD
    V[Visitor] -->|HTTPS| GP[GitHub Pages /MaiYenVy_Portfolio/]
    GP -->|static dist/| SPA[React SPA]
    SPA -->|React.lazy sections| SEC[Hero/About/Experience/Portfolio/Contact]
    SPA -->|runtime image fetch| RAW[raw.githubusercontent.com/.../main/public/*]
    ACT[GitHub Actions] -->|push to main| GP
```

- **Entry chain:** `index.html` → `src/main.jsx` → `src/App.jsx` → default **KingdomExperience** (Mythos NEXUS continuous world) OR classic scroll SPA.
- **Kingdom (NEXUS + living 2.5D):** one R3F scene; Mythos wheel/touch/keys drive camera (`path.js`). Atmosphere plates + independent life layers (`src/world/life/*`): fairies/fireworks/clouds, dwarfs/animals/smoke, procedural growing vine beanstalk, horse leg-cycle carriage, flying letters/mailbox. Picks → `InWorldDetail` with real `portfolio.js` content.
- **Content:** shared `src/content/portfolio.js` feeds kingdom HUD + classic About/Experience/Contact.
- **Fallback:** `prefers-reduced-motion` / WebGL fail / “Cổ điển” → Intro+Navbar+sections. Mode in `localStorage['portfolio-view-mode-v2']`.
- **Legacy unused:** `KingdomApp.jsx` / `ContentChamber.jsx` / `KingdomScene.jsx` / `regions.jsx` (low-poly acts) — superseded by plates; `src/depth/` removed.
- **Routing:** none — kingdom uses progress; classic uses anchors.
- **State:** local `useState` only.
- **Styling:** Tailwind midnight/royal + R3F 2.5D illustrated plates (fairytale art direction, not film IP copies).
- **Asset management — CRITICAL:** Images are NOT bundled. All thumbnails/full images/portrait are fetched at runtime from `https://raw.githubusercontent.com/LLLVPN4423/MaiYenVy_Portfolio/main/public/<flat-filename>`. The 18 photos exist as flat files at `public/` root specifically so these URLs resolve; duplicates also exist under `public/media-selected/`. `public/media/` (~1.1 GB, 300 files) and `public/videos/` (~1.3 GB) are **gitignored** — local-only.
- **Build:** `vite build` copies ALL of `public/` → `dist/` (2.5 GB locally → ~3m36s build). CI never sees untracked dirs.
- **Deploy:** push/PR-merge to `main` (or manual `workflow_dispatch`/`repository_dispatch`) → `npm ci` → `npm run build` → redundant root-image copy step → `actions/deploy-pages`.
- **External runtime deps:** raw.githubusercontent.com (all imagery — single point of failure), images.unsplash.com (4 mock thumbs), Google Fonts, placeholder social URLs.
- Full detail: `docs/project-intelligence/ARCHITECTURE.md`, `DATA_FLOW.md`, `API_REFERENCE.md`.

## C. FEATURE STATUS

| Feature | Status | Notes | Last Updated |
|---|---|---|---|
| Hero section | COMPLETE | Soft princess midnight: starfield/moon/castle, soft parchment opening page, soft-frame portrait; anims gated on intro completion | 2026-11-05 |
| Navbar + anchor nav | COMPLETE | Midnight navy, crest wordmark, scroll-spy, champagne/blush hairlines | 2026-11-05 |
| About / bio / skills | COMPLETE | No portrait; full-width StorybookPage + quote; row of contact / soft / technical panels | 2026-12-03 |
| Experience timeline | COMPLETE | Soft gold spine + glowing round medallions, parchment RoyalPanel cards | 2026-11-05 |
| Portfolio filtering | COMPLETE | Soft pill filters; "Tất cả" still caps 2/category (TD-05) | 2026-11-05 |
| Portfolio pagination | COMPLETE | Soft royal controls | 2026-11-05 |
| Lazy image loading | COMPLETE | + onError fallback | 2026-11-05 |
| Image lightbox | COMPLETE | Soft-frame modal on midnight overlay, Esc-close, scroll-lock, fireflies | 2026-11-05 |
| Video playback | **BROKEN** | `public/videos/` gitignored → 404 on Pages; works locally; error UI wired | 2026-11-05 |
| Video intro | COMPLETE | Deployable `public/midnight-royal-intro-desktop.mp4`; bloom + auto handoff; 10s load timeout → error UI (no spinner hang). No dedicated 9:16 mobile cut | 2026-11-05 |
| Portfolio section UI | COMPLETE | Midnight Royal Vintage Storybook plates: soft-frame + filigree, manuscript captions, chapter ribbon filters, storybook lightbox | 2026-11-05 |
| Contact info | COMPLETE | Royal letter panel; mailto/tel/address verified channels only | 2026-11-05 |
| Mythos NEXUS kingdom | COMPLETE (local branch) | Continuous world + wheel camera path + in-world HUD; princess identity | 2026-12-12 |
| 2.5D illustrated plates | COMPLETE (local branch) | Fairytale JPG plates as atmosphere behind life layers | 2026-12-12 |
| Living act animation layers | COMPLETE (local branch) | `src/world/life/` actors + procedural beanstalk; portfolio wired into picks | 2026-12-12 |
| Cinematic film (6 chapters) | COMPLETE (local branch, uncommitted) | `src/world/film/` paper-theatre shots + DOM chapter panels; desktop + mobile headless QA clean (CHANGE-038) | 2026-12-17 |
| 2.5D scroll vignettes | REMOVED | Wrong DirectionStage-style approach deleted (`src/depth/`) | 2026-12-12 |
| Orbit + ContentChamber | SUPERSEDED | Legacy files remain unused on disk | 2026-12-12 |
| Social links | NOT IMPLEMENTED | Placeholder `yourprofile` links REMOVED (were fake); re-add only with real URLs | 2026-11-05 |
| Creator/design portfolio items | PARTIAL | Still Unsplash mockups, now badged "Minh họa" | 2026-11-05 |
| SEO/meta | PARTIAL | Title fixed, favicon + description added; no OG/Twitter tags | 2026-11-05 |
| Accessibility | PARTIAL | Modals now Esc-close + scroll-lock + aria; focus trap still absent | 2026-11-05 |
| Backend/API/DB | NOT IMPLEMENTED | By design — static site | 2026-11-05 |
| Tests/lint/tooling | NOT IMPLEMENTED | No test framework, ESLint, or Prettier | 2026-11-05 |

## D. CURRENT PROJECT STATE

- **Git branch:** work done on `dev/cinematic-film`, fast-forwarded into `main` and pushed (CHANGE-039, owner-approved)
- **HEAD commit:** cinematic film commit on `main` (see `git log`)
- **Working tree:** clean except intentionally untracked local-only items (`.agents/`, `skills-lock.json`, retired `public/fairytale/act-*.jpg`, backup/media dirs)
- **Latest completed phase:** CHANGE-038 — all six chapters as film shots with real content panels; WebGL context-loss fixes; portrait framing
- **Implementation state:** Mythos path + film HUD; handcrafted SVG layers (TEMP); AI wallpaper plates retired; mocks removed from classic Portfolio
- **Known bugs:** portfolio video modal 404 in production (TD-02); SVG art fidelity below film bar (see VISUAL_QA)
- **Outstanding issues:** painted PNG layers; unique skill creatures; HotOrb reduction; mobile QA; full build validate
- **Blockers:** owner approval before commit/push/deploy; painted art pipeline
- **Last successful validation:** 2026-12-18 CHANGE-039 — real-GPU scroll stress 0 context losses; build exit 0. Earlier: 2026-12-17 CHANGE-038 — headless desktop + mobile QA of all six chapters clean; `npx vite build` exit 0 (3m41s, chunk-size warning only).
- **Next recommended task:** owner scrolls the full film locally (desktop + phone) → approve commit (delete `public/fairytale/film/_preview-*.html` first) → polish horse gait / mobile Ch03 owl

## E. TECHNICAL CONVENTIONS

Verified from source:

- **Language:** plain JSX (no TypeScript, no PropTypes). ES modules (`"type": "module"`).
- **Components:** functional, `export default`, PascalCase files in `src/components/`.
- **Styling:** Tailwind utility classes only; midnight/royal tokens; headings `font-display` (EB Garamond), script `font-script` (Great Vibes), body `font-sans` (Source Sans 3) — all Vietnamese-capable.
- **Animation pattern:** Framer Motion — `initial`/`whileInView`/`viewport={{ once: true }}` for sections; `whileHover`/`whileTap` for buttons; `AnimatePresence` for modals/menus.
- **Icons:** `lucide-react`, sized via `size={n}` prop.
- **Content editing:** all copy lives in `config`/`projects`/`experiences` arrays inside each component — edit JSX constants, commit, push to deploy.
- **Adding images:** place flat file at `public/` root, add filename to the matching array in `Portfolio.jsx` (URL template is fixed — see Section B). Videos currently NOT deployable.
- **Commits:** short imperative messages ("Add Experience section…", "Fix media files copy step…").
- **Commands:** `npm run dev` (port 3000, auto-open), `npm run build`, `npm run preview`. No test/lint scripts exist.
- **Gitignore conventions:** `public/media/`, `public/videos/`, `src_backup`, `components_corrupted_ignore`, `dist`, `node_modules` are ignored; `media-selected/` and root images are explicitly un-ignored.
- **Error handling:** minimal — no error boundaries, no global handler; `LazyImage` shows gray pulse until `onLoad`.

## F. IMPORTANT FILES AND MODULES

| File | Responsibility | Edit carefully? |
|---|---|---|
| `index.html` | Shell, fonts, title (has `[brackets]` bug) | Yes — `lang`, fonts, title |
| `src/main.jsx` | Mount root | Rarely |
| `src/App.jsx` | Mode switch: KingdomExperience vs classic SPA | Yes — Suspense / mode key |
| `src/content/portfolio.js` | Shared verified profile/experiences/contact/featured | **Content edits start here** |
| `src/world/KingdomExperience.jsx` | NEXUS host: scroll rail, boot, HUD, Canvas | Yes — interaction core |
| `src/world/CameraPath.jsx` / `path.js` | Scroll→camera keyframes + interact bands | Yes — journey feel |
| `src/world/KingdomWorld.jsx` | Continuous scene graph + in-world picks | Medium |
| `src/world/InWorldDetail.jsx` | Thin detail HUD | Low |
| `src/world/meshes.jsx` | Procedural fairytale landmarks | Medium — visual |
| `src/world/KingdomApp.jsx` etc. | Legacy orbit+chamber (unused) | Do not remount without ADR |
| `src/index.css` | Tailwind directives, base typography, scrollbar | Styling changes |
| `tailwind.config.js` | Palette + content globs (excludes corrupted dirs) | Yes — missing glob = unstyled classes |
| `vite.config.js` | `base` path, dev port, watch ignores | **YES — `base` is load-bearing for Pages** |
| `src/components/Navbar.jsx` | Nav + mobile menu (classic) | Low risk |
| `src/components/Hero.jsx` | Classic hero | Content |
| `src/components/About.jsx` | Bio/skills from content module | Content |
| `src/components/Experience.jsx` | Timeline from content module | Content |
| `src/components/Portfolio.jsx` | Filters, pagination, modals, ALL project data + image URL templates | **Highest-risk file — media architecture lives here** |
| `src/components/Contact.jsx` | Contact from content module | Content |
| `.github/workflows/deploy.yml` | Pages pipeline | Yes — verify deploy after edits |
| `.gitignore` | Controls what media reaches git/CI | Yes — determines deployable assets |
| `public/` root images | Canonical images for raw GitHub URLs | Do not rename/move without updating all URL references |
| `docs/project-intelligence/` | 14-doc audit knowledge base | Reference, keep in sync |

Untracked local-only dirs (`src_backup/`, `src_new/` empty, `components_corrupted_ignore/`, `public/media/`, `public/videos/`, `dist/`, `node_modules/`) — do not commit or delete casually.

## G. ARCHITECTURAL DECISIONS

| ID | Date | Context | Decision | Reason | Alternatives | Consequences |
|---|---|---|---|---|---|---|
| ADR-001 | 2026-07-27 | Images too large / Pages deployment issues | Serve images via `raw.githubusercontent.com` hotlinks to files committed at `public/` root | "Bypass deployment issues" (commit 256ee4e) | Bundle into dist; external CDN | Repo-coupling SPOF; works today |
| ADR-002 | 2026-07-27 | Repo-name deployment | `base: '/MaiYenVy_Portfolio/'` in vite config | GitHub Pages project-site subpath | Custom domain / user-site root | All asset URLs prefixed; required |
| ADR-003 | project start | Content management | Hardcoded JSX constants, no CMS/backend | Personal portfolio scale | Headless CMS, markdown | Content edits require code commits |
| ADR-004 | project start | Styling | Tailwind utility-first + custom palette tokens | Rapid styling, small bundle | CSS modules/styled-components | Consistent look; palette centralized in config |
| ADR-005 | 2026-07-27 | Media curation | Only 18 "selected" images committed (~84 MB); full archive stays local/gitignored | GitHub repo size practicality | Commit everything | Raw URLs only cover selected set; videos undeployable |
| ADR-006 | 2026-08-25 | Content expansion | Experience section as vertical timeline component | Showcase work history | Merge into About | New section + nav item added |
| ADR-007 | 2026-12-12 | Misread “2.5” / Mythos as DimensionStage vignettes | Primary UX = classic scroll + per-section ScrollStage | Seemed to match Lý Thanh Lợi 2.5D site layer | Continuous NEXUS `/3d` world | **REVERSED by ADR-008** — vignettes removed |
| ADR-008 | 2026-12-12 | Owner clarified MYTHOS NEXUS = immersive continuous world (`/3d`), not DimensionStage plates; rejected scroll SPA+plates and landmark→panel | Primary = `KingdomExperience`: one world, scroll-driven camera path, in-world HUD; classic SPA fallback only | Real Mythos NEXUS interaction philosophy + princess art | Keep vignettes; free-roam WASD; ContentChamber overlays | Branch `dev/enchanted-kingdom`; production `main` untouched until approve |
| ADR-009 | 2026-12-12 | Owner rejected low-poly primitive landmarks; demanded cinematic 2.5D illustrated fairytale | Major landmarks = illustrated depth plates (`plates.jsx` + `public/fairytale/`); selective 3D only for orbs/particles/atmosphere; Mythos path unchanged | Polished princess-film look + NEXUS interaction | Keep procedural mesh castles/trees as primary art | CHANGE-030; `regions.jsx` unused |

## H. KNOWN ISSUES AND TECHNICAL DEBT

Active issues (mirrors `docs/project-intelligence/TECHNICAL_DEBT.md`; remove only after verified fix — keep resolution history):

| ID | Description | Severity | Files | Status | Resolution |
|---|---|---|---|---|---|
| TD-01 | ~2.5 GB local `public/` → 3m36s builds copying to dist | MEDIUM | `public/`, `vite.config.js` | OPEN | Move archives out of publicDir |
| TD-02 | Videos gitignored → 404 on production | HIGH | `Portfolio.jsx:189,198`, `.gitignore` | OPEN | External host or remove category |
| TD-03 | Project generators duplicated; images stored twice (root + media-selected) | MEDIUM | `Portfolio.jsx:117-145` | OPEN | Single generator + canonical dir |
| TD-04 | All imagery depends on raw.githubusercontent.com | MEDIUM | `Portfolio.jsx`, `About.jsx` | OPEN | Same-origin paths after size strategy |
| TD-05 | "Tất cả" filter caps 2/category | LOW | `Portfolio.jsx:221-235` | OPEN | Show all or add view-more |
| TD-06 | Dead dirs: `src_backup/`, `src_new/`, `components_corrupted_ignore/` | LOW | repo root | OPEN | Archive/delete (untracked) |
| TD-07 | README stale (template-era docs) | LOW | `README.md` | OPEN | Update or point to docs/ |
| TD-08 | ~~Title has `[Mai Yến Vy]` brackets~~ | — | `index.html` | **RESOLVED 2026-11-05** | Title now "Mai Yến Vy — Portfolio" |
| TD-09 | ~~Social links are `yourprofile` placeholders~~ | — | `Contact.jsx` | **RESOLVED 2026-11-05** | Placeholders removed; only verified mailto/tel/address remain. Re-add real URLs when provided |
| TD-10 | Unsplash mockups w/ fake metrics as real work | MEDIUM | `Portfolio.jsx` | OPEN (mitigated) | Now badged "Minh họa"; still needs real content or removal |
| TD-11 | ~~`videoError` state unused~~ | — | `Portfolio.jsx` | **RESOLVED 2026-11-05** | Wired to `<video onError>`; shows "Video tạm thời không khả dụng" fallback panel |
| TD-12 | Experience not reverse-chronological | LOW | `Experience.jsx` | OPEN | Reorder |
| TD-13 | No lint/format/test tooling | MEDIUM | repo root | OPEN | Add ESLint/Prettier + smoke test |
| TD-14 | Redundant media-copy step in deploy.yml | LOW | `.github/workflows/deploy.yml:40-45` | OPEN | Remove after verifying |
| TD-15 | No error boundary; OG tags absent (favicon + description added) | LOW | `App.jsx`, `index.html` | OPEN (partial) | Add boundary + OG meta |
| TD-16 | Intro video was inside gitignored `public/media/` → 404 / spinner hang on Pages | HIGH (for deploy) | `public/media/`, `.gitignore` | **RESOLVED (CHANGE-019)** | Canonical asset now `public/midnight-royal-intro-desktop.mp4` (~6.1 MB) + `!public/*.mp4`; Intro points at `${BASE}midnight-royal-intro-desktop.mp4` + 10s load timeout |
| TD-17 | New intro video assets missing: `public/media/midnight-royal-intro-desktop.mp4` (16:9) and `-mobile.mp4` (9:16) do not exist | HIGH (for feature) | `Intro.jsx`, `public/media/` | PARTIALLY RESOLVED | Desktop asset now exists (copied from owner's `gemini_generated_video_a35a9bd3.mp4`); NO dedicated 9:16 mobile cut — same 16:9 film letterboxed on mobile. If owner supplies a portrait cut, add `public/media/midnight-royal-intro-mobile.mp4` and point `MOBILE_SRC` at it |

## I. DEVELOPMENT ROADMAP

**Completed:** initial build, GitHub Pages deploy, media migration to raw-URL strategy, Experience section, full audit docs.

**Current:** CHANGE-038 full six-chapter cinematic film on `dev/cinematic-film` — await owner QA; no commit/push.

**Pending (priority order — detail in `docs/project-intelligence/ROADMAP.md`):**

- **P0:** Owner QA of kingdom journey · TD-02 video fix · real social URLs · TD-10 mock content
- **P1:** TD-01 media reorg · TD-04 same-origin images · error boundary · delete legacy KingdomApp/ContentChamber · Portfolio still dual-source vs content module
- **P2:** modal a11y · "Tất cả" UX · OG tags · experience ordering
- **P3:** lint/format/tests · dead-dir cleanup · dedupe generators · SHA-pin Actions

**Blocked:** none. Owner input needed for: commit/merge of kingdom branch, real social URLs, video hosting.

## J. AGENT CHANGE HISTORY

<!-- Append-only. Format per entry below. Never delete or rewrite entries; corrections are new entries. -->

### CHANGE-001 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Full project discovery & technical audit (user-requested master prompt)
- **Type:** Documentation / Investigation
- **Status:** COMPLETED
- **Files created:** `docs/project-intelligence/` — 14 files (PROJECT_OVERVIEW, ARCHITECTURE, CODEBASE_MAP, FEATURE_INVENTORY, DATA_FLOW, DATABASE_AND_STORAGE, API_REFERENCE, SECURITY_AUDIT, QUALITY_AND_TEST_REPORT, TECHNICAL_DEBT, DEVELOPMENT_HISTORY, ROADMAP, AGENT_HANDOVER, EVIDENCE_REGISTER)
- **Changes:** Read all source, configs, git history; ran `npm run build` (PASS, ~3m36s) and `npm audit --omit=dev` (0 vulnerabilities). No source code modified.
- **Key findings:** video playback broken in production (gitignored assets); all imagery hotlinked from raw.githubusercontent.com; placeholder social links; Unsplash mock projects; 2.5 GB untracked local media; no tests/lint.
- **Validation:** build PASS; audit clean; git state verified clean on `main` @ `5b0010c`.
- **Remaining issues:** all TD-01…TD-15 OPEN; P0 batch recommended next.
- **Related roadmap tasks:** establishes baseline for all.

### CHANGE-002 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Create permanent project context & cross-IDE agent memory system
- **Type:** Documentation / Tooling
- **Status:** COMPLETED
- **Files created:** `PROJECT_CONTEXT.md` (this file), `AGENTS.md`
- **Changes:** Consolidated audit findings into living project memory; added mandatory agent operating rules; established append-only change history format.
- **Validation:** git status verified; no application source files modified.
- **Remaining issues:** none for this task.
- **Related roadmap tasks:** enables all future work tracking.

### CHANGE-003 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Enchanted Storybook → Royal Enchanted Storybook full UI redesign (two user commissions, same session)
- **Type:** Feature / Visual Redesign
- **Status:** COMPLETED locally — awaiting owner visual review; NOT pushed/deployed
- **Files created:** `src/components/Intro.jsx`, `src/components/decor/Ornaments.jsx`, `public/media/fairytale-intro.mp4` (copied from `D:\download\gemini_generated_video_a35a9bd3.mp4`, 5.4 MB, original untouched)
- **Files modified:** `index.html` (fonts Cormorant Garamond + Great Vibes, title fix, favicon, meta), `tailwind.config.js` (Royal palette: ivory #F5EBDD, cream #EADCCB, petal #C88FA8, sky #AFC8E0, lilac #B7A4D0, gold #C6A15B, gold-dark #A98242, bronze #76533D, rose #A96F8D, ink #57434C), `src/index.css` (engraved texture, gold-shimmer, reduced-motion), `src/App.jsx` (Intro mount, royal footer), `Navbar.jsx` (scroll-spy, gold rules), `Hero.jsx` (crown, framed portrait, deeper atmosphere), `About.jsx` (RoyalPanel cards), `Experience.jsx` (royal timeline), `Portfolio.jsx` (antique frame cards, framed modals, mock badges, Esc/scroll-lock/a11y, videoError UI, image onError fallback), `Contact.jsx` (royal letter panel, placeholder socials removed)
- **Changes:** Complete visual redesign to Royal Enchanted Storybook (Rococo × Regency × Fairytale). Intro video plays once/session inside ornate gold frame with pastel rose/blue backdrop; skip + reduced-motion + autoplay-fallback preserved.
- **Reason:** Owner-requested premium fairytale redesign; deeper, richer palette per second commission.
- **Validation:** All modules transform cleanly via dev server (HTTP 200 ×9); HMR clean, no errors. `npm run build` PASS (vite 5.4.21, 1835 modules, ~3m13s); `dist/media/fairytale-intro.mp4` confirmed copied. Visual/browser QA pending owner review — interactions verified by code inspection only.
- **Remaining issues:** TD-16 (intro video gitignored — must relocate before deploy); portfolio videos still 404 in prod (TD-02); mock items badged but still Unsplash; no OG tags; no error boundary.
- **Related roadmap tasks:** supersedes P0-3/P0-4 (done); P0-2 partially (socials removed, real URLs still needed).

### CHANGE-004 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Midnight Royal Fairytale redesign — evolve Royal Storybook into dark royal-palace theme with antique parchment content panels
- **Type:** Feature / Visual Redesign
- **Status:** COMPLETED locally — awaiting owner visual review; NOT pushed/deployed. Intro BLOCKED: new video assets missing (see TD-17)
- **Files created:** none new (reused `Intro.jsx`, `decor/Ornaments.jsx` heavily extended)
- **Files modified:** `tailwind.config.js` (midnight palette: midnight #090B16, navy #10182B, royal #192944, moon #263B5B, gold #C6A15B, champagne #E2CA91, rose/pink/lavender accents, ivory/cream parchment, ink #4A352A paper text, night #EDEAF2 dark-surface text), `src/index.css` (parchment material, paper-edge vignette, starfield, firefly/petal animations), `src/components/decor/Ornaments.jsx` (rewritten: AntiqueParchment/RoyalManuscript/StorybookPage/RoyalLetter/IllustratedPaperFrame/AntiquePhotoFrame, RoyalCrest/CrownMark/CastleSilhouette, FireflyField/DriftingPetals/MoonGlow/NightBackdrop, dual-surface RoyalPanel/SectionHeading), `src/components/Intro.jsx` (responsive `<source media>` desktop/mobile, midnight backdrop, fade-to-black ending, `onComplete` callback, new session key `midnight-intro-seen`), `src/App.jsx` (midnight shell, introComplete state → Hero, midnight footer), all 6 section components restyled.
- **Changes:** Global theme flipped to midnight royal navy/black; all content surfaces became antique parchment panels (paper grain, aged-tone gradients, double gold borders, corner flourishes, drop-cap bio). Added starfields, moon glows, golden fireflies, drifting petals, castle silhouette, royal crest/crown motifs. Portfolio cards = antique illustrated frames + parchment caption slips. Hero gates its reveal on intro completion.
- **Reason:** Owner-requested evolution to Midnight Royal Fairytale (antique book × classic princess × enchanted palace).
- **Validation:** All 9 modules transform cleanly (HTTP 200). Intro video files confirmed ABSENT (TD-17 — dev-server 200s were SPA HTML fallback, Content-Type text/html). `npm run build` PASS (vite 5.4.21, 1835 modules, ~3m08s). Visual QA pending owner review.
- **Remaining issues:** TD-17 (intro assets missing — owner action); TD-16 (gitignored media dir blocks deploy); TD-02 (portfolio videos 404 in prod); TD-10 mock badges remain; no OG tags; no error boundary.
- **Related roadmap tasks:** visual redesign phase; P0-2/P0-3 done; media issues remain.

### CHANGE-005 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** "Living Antique Princess Storybook" refinement — chapter storytelling + storybook control components on the midnight base
- **Type:** Feature / Visual Refinement
- **Status:** COMPLETED locally — awaiting owner visual review; NOT pushed/deployed. Intro still BLOCKED (TD-17)
- **Files created:** none
- **Files modified:** `src/components/decor/Ornaments.jsx` (new `RoyalButton` gold/parchment/night variants, `RoyalBadge`, `ChapterDivider`; `SectionHeading` gained `subtitle` prop), `src/App.jsx` (ChapterDivider scene-breaks between all sections), `Hero.jsx` (CTAs → RoyalButton), `Portfolio.jsx` (filter chips → parchment/royal storybook style, category+mock badges → RoyalBadge, pagination → RoyalButton, lightbox now stores project and shows parchment title slip), `Experience.jsx` (period labels → RoyalBadge night), `Contact.jsx` (eyebrow "chương cuối" + subtitle, CTA → RoyalButton)
- **Changes:** Storytelling layer added on top of midnight base — sections now read as chapters (opening → chương một → hai → ba → cuối), with ornamental gold/diamond scene dividers between them. Buttons, badges, filters and pagination converted to reusable royal storybook controls. Lightbox gained a parchment caption slip.
- **Reason:** Owner-requested second-pass refinement emphasizing chapter narrative, unified storybook component language, and parchment confined strictly to content components (verified: all section backgrounds remain dark navy/midnight).
- **Validation:** All edited modules transform cleanly (HTTP 200 ×6). `npm run build` PASS (vite 5.4.21, 1835 modules, ~2m52s). Visual QA pending owner review.
- **Remaining issues:** TD-17 intro assets still missing; TD-16 media gitignore; TD-02 portfolio videos; TD-10 mock badges remain; no OG tags; no error boundary.
- **Related roadmap tasks:** visual redesign phase; media issues remain.

### CHANGE-006 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Fix intro playback flow (portfolio opened before video finished) + deepen vintage parchment material
- **Type:** Bug Fix / Visual Refinement
- **Status:** COMPLETED locally — awaiting owner visual review; NOT pushed/deployed
- **Files created:** `public/media/midnight-royal-intro-desktop.mp4` (copy of owner's `gemini_generated_video_a35a9bd3.mp4`; original untouched)
- **Files modified:** `src/components/Intro.jsx` (rewritten as explicit state machine), `src/index.css` (parchment: deeper antique base #F1E4C9, laid-fiber layer, foxing spots, top-light sheen + stronger edge vignette), `src/components/Hero.jsx` (opening panel now uses shared `StorybookPage` material)
- **Changes:** ROOT CAUSE of intro bug: `Intro.jsx` pointed at `midnight-royal-intro-{desktop,mobile}.mp4` which did not exist → video `error` event fired `finish()` instantly → portfolio revealed immediately. Rewrote Intro as event-driven state machine: loading → ready (canplay) → playing ('playing' event) → transition (ONLY on 'ended' or Skip; fade driven by onAnimationComplete, no fixed timeout) → done → onComplete. Session marked seen ONLY on ended/skip — not on mount/load/autoplay-block/error. Autoplay rejection → "Xem intro" tap button; media error → fallback panel with "Thử lại"/"Vào trang ngay" (never a dead end); Skip always keyboard-accessible; guards against duplicate transitions via finishedRef.
- **Reason:** Owner reported intro skipped too early + parchment panels looked flat/modern in screenshot.
- **Validation:** Video serves 200 video/mp4 under base path; module transforms 200 ×3 + css 200. `npm run build` PASS (vite 5.4.21, 1835 modules, ~3m17s). Browser playback QA pending owner review.
- **Remaining issues:** TD-16 (media dir gitignored — intro won't deploy until relocated); no 9:16 mobile cut (TD-17 partial); TD-02 portfolio videos; TD-10 mocks; no OG tags; no error boundary.
- **Related roadmap tasks:** visual redesign phase; P0 intro correctness.

### CHANGE-007 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Fix false intro error state — video kept playing behind the error fallback
- **Type:** Bug Fix
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `src/components/Intro.jsx` only
- **Changes:** `handleError` now ignores transient errors (`video.error === null` — e.g. one `<source>` failing while another succeeds) and pauses the element on fatal error; `beginTransition` pauses the video on Skip/ended-transition so playback never continues behind the fade or fallback.
- **Reason:** Owner reported error message shown while video still played behind the intro.
- **Validation:** Module transforms 200. Runtime playback QA pending owner review (hard refresh / clear `midnight-intro-seen` to replay).
- **Remaining issues:** unchanged (TD-16 deploy blocker, TD-17 partial mobile cut, TD-02, TD-10).

### CHANGE-008 — 2026-11-05
- **Agent/IDE:** Devin Desktop (SWE-2 Flash)
- **Task:** Update intro video asset (owner regenerated) + soften rigid geometry across all components
- **Type:** Asset Update / Visual Refinement
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files created/modified:** `public/media/midnight-royal-intro-desktop.mp4` + `fairytale-intro.mp4` overwritten with new owner render (6,354,598 bytes, md5 61b808e5…; original `D:\download\gemini_generated_video_a35a9bd3.mp4` untouched); `src/components/decor/Ornaments.jsx` (all paper/frame components rounded-[3px]/[4px] → rounded-2xl, inner rules → rounded-xl, RoyalButton → rounded-xl, RoyalBadge → rounded-full pill, diamond dividers → ring-and-dot motifs); `src/components/Portfolio.jsx` (cards rounded-2xl, image mat rounded-xl/inner rounded-lg); `src/components/Experience.jsx` (timeline node diamond → round medallion, bullet diamonds → dots)
- **Changes:** New intro video in place (same state machine, no code change needed). Geometry softened: no more sharp-cornered boxes — panels/cards/frames now have large soft radii while keeping double gold borders and filigree.
- **Reason:** Owner requested updated intro video and complained components/details felt "cứng nhắc" (rigid).
- **Validation:** All edited modules transform 200; video serves 200 video/mp4; `npm run build` PASS (vite 5.4.21, 1835 modules, ~2m59s). Visual QA pending owner review.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-009 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Soft Disney-princess style pass + intro fullscreen bloom at firefly/black ending
- **Type:** Feature / Visual Redesign
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `tailwind.config.js` (softer pearl-gold/blush/lavender palette, `rounded-soft`/`softer`, `shadow-princess`/`glow`), `src/index.css` (softer parchment, `.soft-frame`, blush glow, gentler foxing), `src/components/Intro.jsx` (new phases expanding→immersing→transition: ~3.4s before end frame dissolves + film blooms to cover viewport + firefly immersion hold → fade into portfolio), `src/components/decor/Ornaments.jsx` (all frames → rounded-softer + soft pearl/blush borders; soft-frame photo frames; pill buttons), `Portfolio.jsx` / `Contact.jsx` / `Hero.jsx` / `About.jsx` / `Experience.jsx` / `Navbar.jsx` / `App.jsx` / `index.html` (remove remaining square radii, soft shadows)
- **Changes:** Colors no longer harsh antique-gold boxes; organic soft radii + blush mist. Intro no longer stays boxed at the firefly ending — expands fullscreen then reveals portfolio.
- **Reason:** Owner: frames still too square, colors too crude; wants to be "sucked into" the firefly realm at intro end before portfolio appears.
- **Validation:** `npm run build` PASS (vite 5.4.21, 1835 modules, ~3m02s). No automated tests/lint. Browser playback QA pending owner (clear `midnight-intro-seen` session key to replay).
- **Remaining issues:** TD-16 (media gitignore blocks deploy); TD-17 partial (no 9:16 mobile cut); TD-02; TD-10.
- **Related roadmap tasks:** visual redesign phase.

### CHANGE-010 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Fix intro gold-gradient flash + long stall after video ends
- **Type:** Bug Fix
- **Status:** COMPLETED locally — NOT pushed/deployed (superseded by CHANGE-011 for handoff)
- **Files modified:** `src/components/Intro.jsx` only
- **Changes:** Hollow soft-frame (padding band). Shorter immersion/fade timers.
- **Reason:** Owner screenshot showed solid gold→pink gradient before playback; reported long hang after video.
- **Validation:** code inspection.
- **Remaining issues:** post-end freeze could still occur via timer cleanup bug (fixed in CHANGE-011).

### CHANGE-039 — 2026-12-18
- **Agent/IDE:** Cursor (Auto)
- **Task:** Owner: "WebGL still breaks when I scroll; make the info clearer; optimise — it lags, weak devices won't show anything" → then "push it alongside the original; the interactive film is primary, classic is secondary via the Cổ điển button"
- **Type:** Bug Fix / Performance / Deploy
- **Status:** COMPLETED — committed and pushed to `main` with owner approval (GitHub Actions deploys Pages)
- **Root cause of scroll context loss:** `KingdomExperience` called `useRef(detectWebGL())`, which re-ran the probe on every render. Scrolling re-renders every frame, so each frame created a new WebGL context until Chrome's live-context limit evicted the film's own context. `App.jsx` had the same per-render probe. Both are now probed once per page, and the probe context is released (`WEBGL_lose_context`). Real-GPU stress (AMD Radeon iGPU, full film scrolled both ways in about 10 s): context losses went from 12 to 0.
- **Performance:**
  - `scripts/film-art/rasterize.mjs` (new) pre-rasterises every film SVG to WebP in two tiers: full, plus `.lite.webp` at about 55% for phones and weak devices.
  - Layers are cropped to their visible pixels. An 8×8 occupancy grid goes to `src/world/film/bounds.json`; `ShotLayer` builds quads only over occupied cells, so empty sky and centre regions cost no fill rate. Sky layers are opaque.
  - `FilmLoader` decodes images off the main thread (`createImageBitmap`), and uploads are queued one per frame.
  - `src/world/film/tier.js` picks the tier (lite = coarse pointer, small screen, ≤4 GB RAM or ≤4 cores; override `?film=full|lite`). Lite uses DPR 1.
  - `KingdomWorld` is memoised on a mount key (current shot plus the neighbour once within the last 30% / first 22%), not on scroll progress. A new shot mounts after a 140 ms dwell, so chapters flicked past are never uploaded.
- **Readability:** chapter and detail panels dropped `backdrop-blur` (costly over a live canvas), with near-opaque backgrounds and larger, higher-contrast text. Ch05 foreground bush is hidden in portrait (`portrait: false` layer flag).
- **Primary/secondary:** the film is the default for every new visit; choosing "Cổ điển" now persists only for the tab session (sessionStorage), not forever (localStorage).
- **Files:** `src/App.jsx`, `src/world/{KingdomExperience,KingdomWorld,InWorldDetail}.jsx`, `src/world/film/{stage.jsx,shots.js,scenes.jsx,ChapterPanels.jsx,tier.js,bounds.json}`, `scripts/film-art/rasterize.mjs`, `public/fairytale/film/**/*.webp`, `.gitignore` (ignore generator previews only)
- **Validation:**
  - Headless Chrome on the real GPU, all 6 chapters desktop + mobile: 0 errors, about 120 fps at rest.
  - Scroll stress against the production build: 0 context losses. Cold-cache p99 frame time was 67–75 ms; warm-cache p99 was 42 ms.
  - SwiftShader mobile stress: 0 context losses.
  - `npx vite build` exit 0 (3m28s, existing chunk-size warning only). No tests/lint exist.
- **Remaining issues:** first-visit hitches from shader compiles and uploads; horse gait stiff; owl hidden on mobile Ch03; legacy `src/world/life/*` and `plates.jsx` no longer rendered (cleanup candidate); AI plates `public/fairytale/act-*.jpg` left untracked.
- **Art pipeline:** `node scripts/film-art/generate.mjs && node scripts/film-art/rasterize.mjs` (needs local Chrome).

### CHANGE-038 — 2026-12-17
- **Agent/IDE:** Cursor (Auto)
- **Task:** Owner: "homepage is OK but scrolling further is broken — continue and finish" (cinematic film, all six chapters)
- **Type:** Feature / Bug Fix
- **Status:** COMPLETED locally — NOT committed / pushed / deployed (owner approval required)
- **Files created:** `scripts/film-art/{ch03,ch04,ch05,ch06}.mjs` (vector-polish generators: morning glade, beanstalk, midnight road, dawn garden); `src/world/film/ChapterPanels.jsx` (DOM panels: About, Skills, Experience stepper, Projects stepper, Contact + ending line); `public/fairytale/film/ch03…ch06/**` (generated SVG layers + sprites); `public/fairytale/film/thumbs/{,lg/}IMG_*.jpg` (480 px / 1280 px resized copies of the 5 project photos, via ffmpeg)
- **Files modified:** `scripts/film-art/{characters,generate}.mjs` (fox, crane, owl, squirrel, carriage, wheel, horse, letter, butterfly, mail-flag sprites); `src/world/film/{shots.js,stage.jsx,actors.jsx,scenes.jsx}`; `src/world/KingdomWorld.jsx` (film shots only; current shot mounts first, neighbours after 700 ms of stability); `src/world/CameraPath.jsx` (portraitX may be a function of shot time, new portraitY); `src/world/KingdomExperience.jsx` (per-chapter panels, skill/experience/project steppers, context-restored clears the WebGL banner)
- **Changes:** Every chapter is now a paper-theatre film shot (old acts no longer rendered; files untouched). Ch03 animals moved out from behind the panel, oak/owl hollow shifted into frame, light rays at 0.4 opacity. Ch05 carriage range narrowed so coach + horse stay in frame. Portrait framing per shot (Ch05 lens follows the coach). Project panel uses resized thumbnails instead of 2–10 MB originals (`portfolio.js` untouched — mapping in `ChapterPanels.jsx`). Skills chips scroll horizontally on mobile.
- **Root cause of "scrolling breaks":** WebGL context loss — too many full-res textures alive at once (fixed earlier this session by the ±1 mount window, no mipmaps, dispose on unmount) plus simultaneous mounting of three sets on a fast jump and full-res photo decodes over the canvas (fixed here).
- **Validation:** headless Chrome (SwiftShader) CDP pass at progress 0 / .2 / .38 / .55 / .7 / .84 / .97 — desktop 1440×810 and mobile 390×844: all panels show real `portfolio.js` data, 0 console errors, 0 WebGL losses. Before the thumbnail + staggered-mount fix the mobile pass lost context at Ch05. `npx vite build` exit 0 in 3m41s (only the existing >500 kB chunk warning for `KingdomExperience`). No tests/lint exist.
- **Remaining issues:** generated preview files `public/fairytale/film/_preview-*.html` must be deleted before commit; horse leg motion is stiff; mobile Ch03 still hides the owl (top-right) and part of the fox; real-device GPU QA not done (only SwiftShader).
- **Related roadmap tasks:** P0 owner QA of kingdom journey.

### CHANGE-037 — 2026-12-17
- **Agent/IDE:** Cursor (Auto)
- **Task:** Owner: "still very ineffective — research thoroughly before fixing"
- **Type:** Research / Docs
- **Status:** COMPLETED locally — no code changed, not committed
- **Deliverable:** `docs/research/CINEMATIC_ROOT_CAUSE_RESEARCH.md`
- **Finding:** root cause = art supply (procedural Canvas 2D characters in `canvasArt.js` + tiny agent-written SVGs), not engine. References (KPR, The Neverlands, Hillside After Dark, Frontify×Rive) all rely on real layered illustration + long lens (~23° FOV) + sprite FX + DOM text.
- **Blocker:** owner decision on art source and character pipeline before further visual code.

### CHANGE-036 — 2026-12-13
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** CINEMATIC ART DIRECTION OVERHAUL — vertical slice Ch01–02 + content audit + chapter remaps
- **Type:** Feature / Visual / Content / Architecture
- **Status:** COMPLETED locally on `dev/cinematic-film` — NOT committed/pushed/deployed
- **Content:** `portfolio.js` SSoT (chrono experiences, skillCreatures, verified featuredProjects); mocks removed from Portfolio.jsx; `CONTENT_AUDIT_CINEMATIC.md` + flags for drama metrics
- **Film system:** FOV 28 establish→dolly camera keys; chapter HUD title/intro; StoryStage without ground grid; SVG `width`/`height` for TextureLoader; flat StoryPedestal (no cylinders)
- **Acts:** CastleAct cinematic (no orbs); WoodlandAct cottage+About storybook; SkillsAct animals↔skills; CarriageAct PumpkinCarriage (Rapunzel removed)
- **Assets:** denser castle SVG; cottage.svg; carriage-road.svg; intrinsic sizes on all handcrafted SVGs
- **Validation:** local Vite browser screenshots Ch01/02/05 in `docs/research/qa-cinematic/`; report `VISUAL_QA_CINEMATIC_SLICE.md`. Art fidelity still TEMP SVG — film bar not met. No commit per owner.
- **Remaining:** painted PNGs; unique creatures; mobile QA; full build; owner approve commit

### CHANGE-035 — 2026-12-13
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Implement cinematic 2.5D Fairytale Kingdom upgrade plan (phases 0–7)
- **Type:** Feature / Visual / Architecture
- **Status:** COMPLETED locally — NOT committed/pushed
- **Stack:** `@openbone/three` + OpenBone MCP config; LayerPlane/ParallaxGroup/SoftVignette; BirdFlap SpriteAnimator; handcrafted SVG per act; threejs-animation + threejs-shaders skills
- **Content:** soft-skills orb; experience platforms; project thumbnails; contact email/phone/area
- **Validation:** full act walk 01→06 no WebGL error after GPU budget (tight StoryStage near, max 3 skill frames, SVG vine, CSS vignette). Contact/mailbox screenshot OK.
- **Note:** `FAIRY_OBONE` null until owner provides `.obone`; BirdFlap helper kept for later; TEMP SVG replaceable by Krita PNG at same paths

### CHANGE-034 — 2026-12-13
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Research repos / MCP / skills for cinematic 2.5D fairytale upgrade (full portfolio.js facts)
- **Type:** Research / Docs
- **Status:** COMPLETED locally — NOT committed/pushed
- **Deliverable:** `docs/research/CINEMATIC_25D_UPGRADE_RESEARCH.md`; skill pointer updated in `.cursor/skills/enchanted-fairytale/SKILL.md`
- **Picks:** OpenBone MCP+Three (P0), r3f-mcp / threejs-devtools (P1 scene QA), Rigby2D→spritesheets (P2); skills `cloudai-x/threejs-animation` + `threejs-shaders`; reject Blender/threepilot/Pixi/Spine as primary
- **Refs:** GalaxyIgor depth-parallax, portfolio-room hotspots, cinematic-portofilo layer extract, NEXUS camera pattern only
- **Validation:** skills.sh queries verified; OpenBone/Rigby2D docs verified; no new deps installed this change

### CHANGE-033 — 2026-12-13
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Remove AI gen backgrounds; rebuild story beats from portfolio + owner Vietnamese brief
- **Type:** Narrative / Visual / Architecture
- **Status:** COMPLETED locally — NOT committed/pushed
- **Story:** Opening castle reveal+fireworks+gate zoom+fairies → About garden pedestal+animals → Skills dwarfs carry skill frames → Beanstalk+clouds+experiences → Rapunzel tower+golden flower+projects → gather-into-letter+mailbox contact
- **Files:** `life/backdrops.jsx` (new), rewritten `life/acts.jsx`, `path.js`, `KingdomExperience.jsx` (no AI plate preload/boot), `portfolio.js` chapters, ASSET_PROVENANCE retired AI plates
- **Content:** All HUD picks from `portfolio.js` only
- **Validation:** boot + opening castle verified in browser; GPU budget trimmed (lights/fireworks/dpr) after WebGL context loss on fast scroll. Full act walk QA still for owner.
- **Remaining:** art polish (hand-paint upgrade), OpenBone later

### CHANGE-032 — 2026-12-13
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Research open-source animation tools, MCP, skills, asset pipeline; anti-AI-wallpaper policy; PoC layered fairy
- **Type:** Research / Tooling / PoC
- **Status:** COMPLETED locally on `dev/enchanted-kingdom` — NOT committed/pushed
- **Deliverables:** `docs/research/FAIRYTALE_TOOLING_RESEARCH.md`, `docs/research/ASSET_PROVENANCE.md`, `.cursor/skills/enchanted-fairytale/SKILL.md`, PoC `public/fairytale/handcrafted/*.svg` + `src/world/life/poc/LayeredFairy.jsx` (opening act)
- **Verified:** `@openbone/three` / `@openbone/mcp` on npm MIT 0.4.20; MCP process starts; IceBones npm 404 (rejected); Bone 2D MIT but Spine runtime license caveat; drei SpriteAnimator/Svg already available; Theatre.js optional later; GSAP rejected for kingdom 3D
- **Recommendation:** Keep Mythos path; replace AI plates with hand-painted layers; OpenBone for skeletal heroes after painted parts; no broad install yet
- **Validation:** MCP smoke test PASS; research links checked; PoC wired (browser QA of SVG fairy pending owner). No commit/push.
- **Remaining issues:** castle layered paint; OpenBone in-scene PoC; owner MCP approve

### CHANGE-031 — 2026-12-12
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** CRITICAL — living cinematic fairytale world (not static illustrated wallpapers)
- **Type:** Architecture / Animation / Content
- **Status:** COMPLETED locally on `dev/enchanted-kingdom` — NOT committed/pushed
- **ADR:** ADR-009 continued; audit in `src/world/life/AUDIT.md`
- **Files created:** `src/world/life/canvasArt.js`, `actors.jsx`, `acts.jsx`, `LivingBeanstalk.jsx`, `AUDIT.md`
- **Files rewritten:** `KingdomWorld.jsx` (compose living acts), `atmosphere.jsx` (launch→explode fireworks + flash), `InWorldDetail.jsx` (richer portfolio/contact), `path.js` (beanstalk camera), `KingdomExperience.jsx` (boot copy)
- **Behavior:** Independent animated layers — fairies+wings+trails, drifting clouds, twinkle stars, window glow, dwarfs activities, birds/rabbits/deer, chimney smoke, procedural growing vine + leaf unfold + experience platforms, horse leg cycles + carriage wheels + lantern sway, flying letters + mailbox open. Real `portfolio.js` content on character/orb picks (bio, GPA, skills, experiences, project thumbs, mailto/tel).
- **Reason:** Owner: parallax+sparkles on flat plates ≠ living animated world; portfolio must remain discoverable
- **Validation:** `npm run build` PASS (2452 modules, ~3m44s; KingdomExperience ~878 kB / 238 kB gzip). Browser QA of acts 01–04 with living overlays. No automated tests/lint.
- **Remaining issues:** hand-painted transparent character sheets would raise cohesion; watch WebGL memory on low-end GPUs; owner QA; no commit/push

### CHANGE-030 — 2026-12-12
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** MAJOR art-direction correction — Three.js 2.5D cinematic illustrated plates (not low-poly landmarks)
- **Type:** Architecture / Visual / Feature
- **Status:** COMPLETED locally on `dev/enchanted-kingdom` — NOT committed/pushed
- **ADR:** continues ADR-008 (Mythos NEXUS interaction); supersedes CHANGE-029 low-poly region visuals
- **Files created:** `src/world/plates.jsx`; `public/fairytale/act-*.jpg` + `act-fg-frame.png` (alpha hole)
- **Files rewritten:** `KingdomWorld.jsx` (ActStage plates), `path.js` (ACT_Z corridor), `atmosphere.jsx` (mood only), `KingdomExperience.jsx` (cinematic boot + texture preload)
- **Deps:** `@react-three/postprocessing@2.16.7` added (composer tried then removed from scene — caused transparent canvas); plates use unlit `meshBasicMaterial`
- **World:** Illustrated acts — castle / woodland / skills / growing beanstalk / carriage / mailbox; hot-orbs → HUD; beanstalk scale tied to Experience band
- **Fixes:** checkerboard from JPEG “fake alpha” frame plate; EffectComposer alpha wipe; SoftHorizon dark bands covering plates
- **Reason:** Owner rejected low-poly prototype look; required 2.5D cinematic fairytale + Mythos interaction
- **Validation:** `npm run build` PASS (vite 5.4.21, 2448 modules, ~3m50s; KingdomExperience ~854 kB / 232 kB gzip). Browser QA: all 6 acts render illustrated plates. No automated tests/lint.
- **Remaining issues:** optional re-enable PNG frame; richer midground plates; further cinematic camera polish; owner QA; no commit/push

### CHANGE-029 — 2026-12-12
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Fairytale cinematic world redesign (creative direction) — linear journey + richer regions
- **Type:** Visual / Narrative / Feature
- **Status:** SUPERSEDED visually by CHANGE-030 (low-poly regions → illustrated plates); architecture retained
- **Files created/rewritten:** `src/world/atmosphere.jsx`, `regions.jsx`; rewritten `path.js`, `KingdomWorld.jsx`; updated `KingdomExperience.jsx`, `content/portfolio.js`, PROJECT_CONTEXT
- **World acts:** Castle fireworks opening → Dwarfs woodland (About) → Animal skills glade → Growing beanstalk (Experience) → Midnight carriage road (Projects) → Mailbox garden (Contact) + Rapunzel tower / roses / pearl lagoon accents
- **Interaction:** Mythos-style wheel/scroll camera path retained; beanstalk growth tied to Experience band; in-world picks → HUD
- **Reason:** Owner: current low-poly diorama ≠ princess film opening / coherent fairytale storytelling
- **Validation:** `npm run build` PASS (vite 5.4.21, 2448 modules, ~3m50s; KingdomExperience ~867 kB / 235 kB gzip). No automated tests/lint.
- **Remaining issues:** superseded by CHANGE-030 plate engine

### CHANGE-028 — 2026-12-12
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Correct direction to MYTHOS NEXUS continuous kingdom (princess fairytale) — not scroll vignettes
- **Type:** Architecture / Feature / Visual
- **Status:** SUPERSEDED visually by CHANGE-029 (architecture retained); completed locally on `dev/enchanted-kingdom` — NOT committed/pushed (owner approval required)
- **ADR:** ADR-008 (reverses ADR-007)
- **Reference:** `LyThanhLoi_Porfolio/public/3d/index.html` (scroll-progress camera path + in-world picks)
- **Files created:** `src/content/portfolio.js`, `src/world/KingdomExperience.jsx`, `CameraPath.jsx`, `KingdomWorld.jsx`, `InWorldDetail.jsx`, `path.js`
- **Files modified:** `App.jsx` (kingdom default + classic fallback), `meshes.jsx`, `landmarks.js`, About/Experience/Contact (content module), `README.md`, `PROJECT_CONTEXT.md`
- **Removed:** `src/depth/` (ScrollStage vignettes)
- **Left unused:** `KingdomApp.jsx`, `ContentChamber.jsx`, `KingdomScene.jsx` (orbit+overlay legacy)
- **UX:** boot → scroll through one world → chapter HUD → raycast beans/plates/tower/letter → thin detail sheet
- **Reason:** Owner: NEXUS interaction philosophy + cohesive princess world; rejected presentation SPA and hotspot→panel
- **Validation:** `npm run build` PASS (vite 5.4.21, 2447 modules, ~3m54s; KingdomExperience ~856 kB / 232 kB gzip). No automated tests/lint. Browser QA pending owner. Locked empty `src/depth/` dir may remain on disk (ACL); tailwind content globs avoid scanning it.
- **Remaining issues:** owner QA; TD-02/TD-10; Portfolio.jsx still owns full project list separately; do not push until approved.

### CHANGE-027 — 2026-12-12
- **Agent/IDE:** Cursor (Composer / Auto)
- **Task:** Pivot from free-roam kingdom to Mythos-style 2.5D scroll interaction (keep princess concept)
- **Type:** Architecture / Feature / Visual
- **Status:** SUPERSEDED by CHANGE-028 / ADR-008 (wrong Mythos surface — DimensionStage not NEXUS `/3d`)
- **ADR:** ADR-007 (reversed)
- **Files created:** `src/depth/ScrollStage.jsx`, `src/depth/scenes.jsx` (later deleted in CHANGE-028)
- **Files modified:** `src/App.jsx`, section components, `README.md`, `PROJECT_CONTEXT.md`
- **Reason:** Misread owner “2.5” note as DimensionStage vignettes
- **Validation:** `npm run build` PASS at the time; approach rejected by owner clarification
- **Remaining issues:** n/a — replaced by CHANGE-028

### CHANGE-026 — 2026-12-12
- **Agent/IDE:** Cursor (Composer)
- **Task:** Transform into Enchanted Princess Kingdom (interactive 3D) — preserve real content
- **Type:** Architecture / Feature / Visual
- **Status:** SUPERSEDED for primary UX by CHANGE-027 (roam demoted; files retained on disk)
- **Stack added:** `three@0.170`, `@react-three/fiber@8.17` (React 18), `@react-three/drei@9.117`
- **Files created:** `src/world/landmarks.js`, `meshes.jsx`, `KingdomScene.jsx`, `KingdomApp.jsx`, `ContentChamber.jsx`
- **Files modified:** `src/App.jsx` (kingdom default + classic fallback), `package.json` / lockfile, `PROJECT_CONTEXT.md`
- **World map:** Home=Castle, About=Moon Tower, Experience=Beanstalk (golden beans = experience nodes), Portfolio=Pumpkin carriage + gallery, Contact=Letter pavilion; forest + cottage + lanterns + intro fireworks
- **Content integrity:** chambers lazy-load existing Hero/About/Experience/Portfolio/Contact — no invented bio/GPA/projects
- **A11y / perf:** skip intro; reduced-motion → classic; WebGL fail → classic; dpr capped; kingdom code-split
- **Reason:** Owner TRANS brief — immersive explorable fairytale kingdom (MYTHOS-like ambition), not themed CSS only
- **Validation:** `npm run build` PASS (~3m39s). Browser QA pending owner.
- **Remaining issues:** polish LOD/mobile touch; optional GLTF assets later; TD-02/TD-10 unchanged; do not push until approved.

### CHANGE-025 — 2026-12-08
- **Agent/IDE:** Cursor (Composer)
- **Task:** Refresh README + GitHub repo description/homepage/topics
- **Type:** Docs / Repo metadata
- **Status:** COMPLETED — committing & pushing to origin/main
- **Files modified:** `README.md` (rewritten for Midnight Royal product), `PROJECT_CONTEXT.md`
- **Remote:** `gh repo edit` — description, homepage `https://LLLVPN4423.github.io/MaiYenVy_Portfolio/`, topics: portfolio, react, vite, tailwindcss, github-pages, framer-motion, vietnamese
- **Reason:** Owner: README and GitHub description were outdated vs current product.
- **Validation:** `gh repo view` after edit; README content matches live sections/stack.
- **Remaining issues:** TD-02, TD-10.

### CHANGE-024 — 2026-12-03
- **Agent/IDE:** Cursor (Composer)
- **Task:** Design refinement & experience polish (preserve identity — no redesign)
- **Type:** Visual Refinement / UX
- **Status:** COMPLETED — committing & pushing to origin/main
- **Direction:** Keep ~85% Midnight Royal / princess storybook; refine execution only.
- **Files modified:** `Hero.jsx` (restored portrait + parchment composition with warm tone), `About.jsx` (GPA badges; skills as tags without fake % bars; email-only quick link), `Experience.jsx` (vine connectors + spacing; beanstalk preserved), `Contact.jsx` (area-level location only), `Intro.jsx` (clearer Skip), `App.jsx` (fewer ambient particles: 22 flies / 3 spirits), `PROJECT_CONTEXT.md`
- **Reason:** Owner brief: refine/enhance/polish — do not redesign; do not deploy without permission.
- **Validation:** code review of section refinements; browser QA pending owner review / optional preview.
- **Remaining issues:** TD-02, TD-10.

### CHANGE-023 — 2026-12-03
- **Agent/IDE:** Cursor (Composer)
- **Task:** Remove remaining portrait (Hero) — About already portrait-free
- **Type:** Content / Layout
- **Status:** SUPERSEDED in part by CHANGE-024 (Hero portrait restored per refinement brief)
- **Files modified:** `src/components/Hero.jsx` (temporarily removed portrait), `PROJECT_CONTEXT.md`
- **Reason:** Owner reported chapter-1 photo still present.
- **Validation:** later restored — refinement brief requires portrait+intro composition.
- **Remaining issues:** see CHANGE-024.

### CHANGE-022 — 2026-12-03
- **Agent/IDE:** Cursor (Composer)
- **Task:** Soften square frames + richer princess ornamentation
- **Type:** Visual Refinement
- **Status:** COMPLETED — committing & pushing to origin/main
- **Files modified:** `tailwind.config.js` (softer radii; blush shadows), `src/index.css` (blush parchment; pearl-pink gilt frames; princess-sheen), `Ornaments.jsx` (rose-bud CornerFlourish; FrameCorners; StorybookPage/Letter/Panel/Photo double soft rails + sheen; CardOrnament heart-rose; soft pill buttons), `Portfolio.jsx` / `Hero.jsx` / `Intro.jsx` (rounded plates + larger flourishes), `PROJECT_CONTEXT.md`
- **Reason:** Owner: frames too square / components too plain — want softer princess quality.
- **Validation:** style pass; deploy follows. No full build this pass.
- **Remaining issues:** TD-02, TD-10.

### CHANGE-021 — 2026-12-03
- **Agent/IDE:** Cursor (Composer)
- **Task:** Replace intro MP4 + elevate portfolio to Midnight Editorial Manuscript + deploy
- **Type:** Content / Visual Refinement / Deploy
- **Status:** COMPLETED — committing & pushing to origin/main
- **Direction:** Keep distinctive midnight-royal storybook identity; elevate typography, spacing, hierarchy; reduce ornamental noise / backdrop-blur / pill chrome — not a generic SaaS rebuild.
- **Files modified:** `public/midnight-royal-intro-desktop.mp4` (owner Gemini render ~5.7 MB), `Intro.jsx` (src cache-bust `?v=20261203`; session key `midnight-intro-seen-v2`), `Hero.jsx` (brand-first name scale; warm portrait tone overlay; quieter CTAs), `Navbar.jsx` (solid scrolled bar, no blur), `About.jsx` (portrait removed + rearrange from CHANGE-020), `Contact.jsx` (letter list channels, not 3 equal cards), `Portfolio.jsx` (quieter filters), `Ornaments.jsx` (section heading spacing; RoyalButton gallery radius), `App.jsx` (footer/ambient counts), `index.css` (focus-visible; quieter glass), `PROJECT_CONTEXT.md`
- **Preserved:** all content, anchors, portfolio media architecture, beanstalk experience, intro state machine, ambient spirits/fireflies
- **Reason:** Owner supplied new intro video and requested premium elevation then deploy.
- **Validation:** `npm run build` PASS (~3m22s). No automated tests/lint.
- **Remaining issues:** TD-02, TD-10.

### CHANGE-020 — 2026-12-03
- **Agent/IDE:** Cursor (Composer)
- **Task:** Remove About portrait photo + rearrange section; provide intro video prompt
- **Type:** Content / Layout
- **Status:** SUPERSEDED by CHANGE-021 deploy
- **Files modified:** `src/components/About.jsx` (removed About portrait; full-width story + skills row), `PROJECT_CONTEXT.md`
- **Reason:** Owner screenshot — ID-style blue portrait clashed with midnight theme.
- **Validation:** folded into CHANGE-021 build.
- **Remaining issues:** see CHANGE-021.

### CHANGE-019 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Fix github.io intro hang (video 404 / endless spinner)
- **Type:** Bug Fix / Deploy
- **Status:** COMPLETED — committing & pushing to origin/main
- **Files modified:** `public/midnight-royal-intro-desktop.mp4` (copied from gitignored `public/media/`, ~6.1 MB), `.gitignore` (`!public/*.mp4`), `src/components/Intro.jsx` (src → root MP4; removed brittle `!v.error` guard; 10s load timeout → error UI), `PROJECT_CONTEXT.md`
- **Root cause:** Intro pointed at `/MaiYenVy_Portfolio/media/midnight-royal-intro-desktop.mp4` under gitignored `public/media/` → live HEAD returned 404; spinner stayed on `loading` because error path was too strict / slow.
- **Reason:** Owner: opening via git.io link left the intro video hung.
- **Validation:** live URL 404 confirmed before fix; asset copied to deployable public root; no full `npm run build` this pass (CI will build on push).
- **Remaining issues:** TD-02 (portfolio videos still gitignored), TD-10, TD-17 partial (no 9:16 cut).

### CHANGE-018 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Restore bright fireflies + add copyright-safe garden spirits
- **Type:** Bug Fix / Visual Refinement
- **Status:** COMPLETED — committing & pushing to origin/main
- **Files modified:** `src/index.css` (ambient z-index 24/25; brighter firefly keyframes; spirit-drift + wing-flutter), `Ornaments.jsx` (larger/brighter FireflyField; `GardenSpiritField` / `AmbientGardenSpirits` — original petal/moth/leaf-wing marks only), `App.jsx` (40 fireflies + 5 spirits), `PROJECT_CONTEXT.md`
- **Root cause:** `.ambient-fireflies` was `z-index: 1` under `main` `z-[2]` + opaque `night-sky`, so flies were fully hidden; keyframes also faded to opacity 0.
- **Creatures:** original SVG “tinh linh vườn” (petal / moth / leaf wings) — not based on Disney or any third-party character.
- **Reason:** Owner reported fireflies gone/dim; asked for fairy-like beings without copyright risk.
- **Validation:** code inspection (z-index stacking + animation floors). No automated tests. No full build this pass.
- **Remaining issues:** TD-16, TD-02, TD-10.

### CHANGE-017 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Dreamy palace-garden night backdrop + performance fix + push
- **Type:** Visual Refinement / Performance
- **Status:** COMPLETED — committing & pushing to origin/main
- **Files modified:** `src/index.css` (dreamy `.night-sky`/`.garden-mist`; removed `backdrop-filter` + sheen animation), `Ornaments.jsx` (cheap FireflyField; `AmbientFireflies`; NightBackdrop garden hedges, fireflies off by default), `App.jsx` (one shared ambient firefly layer ×28), Hero/About/Experience/Contact/Portfolio/Intro (no per-section firefly armies), beanstalk SVG blur filter removed
- **Perf root cause:** ~180+ simultaneous firefly DOM nodes (nested glow + box-shadow) across every section + backdrop-filter glass. Now ~28 shared flies, transform/opacity only.
- **Reason:** Owner wanted dreamier palace-garden night with many fireflies, less lag locally, and push to git.
- **Validation:** code inspection of ambient layer; push follows. TD-16: intro MP4 in gitignored `public/media/` will NOT deploy until relocated.
- **Remaining issues:** TD-16 (intro media gitignore), TD-02, TD-10, TD-17 partial.

### CHANGE-016 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Sitewide Midnight Royal Vintage Storybook typography (Vietnamese-safe)
- **Type:** Visual Refinement
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `index.html` (Google Fonts: EB Garamond + Great Vibes + Source Sans 3), `tailwind.config.js` (`font-display`/`serif`/`sans` stacks), `src/index.css` (base body/heading families)
- **Font choices:** EB Garamond (royal manuscript headings, 100% VN), Great Vibes (script accents, VN-complete), Source Sans 3 (body/UI, VN). Kept existing Tailwind tokens (`font-display`, `font-script`, `font-sans`) so no component class rewrites needed.
- **Reason:** Owner asked for fonts that fit the style better, applied safely sitewide without breakage.
- **Validation:** class tokens unchanged; hard refresh loads new font CSS. No full build this pass.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-015 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Slimmer royal frames (thinner gilt moulding)
- **Type:** Visual Refinement
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `src/index.css` (lighter `.royal-frame` shadow), `Ornaments.jsx` (frame padding p-1/1.5, smaller flourishes, tighter inset rails), `Portfolio.jsx` / `Intro.jsx` (slim card/lightbox/intro moulding)
- **Reason:** Owner: frames still too thick — wants tighter/gọn hơn.
- **Validation:** style-only; hard refresh to verify.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-014 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Seamless chapter blends + royal rectangular gilt frames (less pill-round)
- **Type:** Visual Redesign
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `tailwind.config.js` (soft/softer radii → ~6–10px; `rounded-royal`; `shadow-royal`), `src/index.css` (`.royal-frame` gilt moulding, `.royal-rail`, `.chapter-blend`), `Ornaments.jsx` (all paper/frame components → rectangular double-rail + filigree; `ChapterDivider` overlaps sections with soft veil, no hard black seam), Portfolio/Contact/Intro/Hero/About frame radii
- **Research applied:** nested frame+mat gallery CSS (ThinkUX); vintage rectangular gold picture frames; double/triple engraved rails
- **Reason:** Owner screenshot — harsh black divider between About/Experience; cards "bo tròn quá nhiều", wants royal frames.
- **Validation:** code inspection; hard refresh to verify. No full build this pass.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-013 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Beanstalk experience timeline + glass-over-night-kingdom backdrop
- **Type:** Feature / Visual Redesign
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `src/index.css` (`.kingdom-depth`, `.glass-pane`, `.glass-sheen`, vine sway), `src/components/decor/Ornaments.jsx` (`EnchantedBeanstalk`; `NightBackdrop` layered: deep castle+fireflies under glass pane), `Experience.jsx` (beanstalk spine + golden bean nodes), Hero/About/Contact/Portfolio/Intro (glass kingdom backdrop)
- **Reason:** Owner wanted Jack-and-the-Beanstalk vines on experience line, and background like looking through glass onto a night kingdom of fireflies.
- **Validation:** code inspection; hard refresh to verify. No full build this pass.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-012 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Clearer night sky background + denser firefly atmosphere
- **Type:** Visual Refinement
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `src/index.css` (`.night-sky`, clearer starfield, richer firefly drift/glow keyframes), `src/components/decor/Ornaments.jsx` (FireflyField default 22 with depth layers + glow pulse; NightBackdrop clearer sky + `fireflyCount` prop), `Intro.jsx` / `Hero.jsx` / `About.jsx` / `Experience.jsx` / `Contact.jsx` / `Portfolio.jsx` / `App.jsx` (remove muddy blur orbs; bump firefly counts ~24–42)
- **Reason:** Owner asked for clearer background and more firefly effects.
- **Validation:** style-only; hard refresh to verify. No build this pass.
- **Remaining issues:** unchanged (TD-16, TD-17 partial, TD-02, TD-10).

### CHANGE-011 — 2026-11-05
- **Agent/IDE:** Cursor (Composer)
- **Task:** Smooth castle-door bloom + reliable auto handoff; upgrade Portfolio to Midnight Royal Vintage Storybook
- **Type:** Bug Fix / Visual Redesign
- **Status:** COMPLETED locally — NOT pushed/deployed
- **Files modified:** `src/components/Intro.jsx`, `src/components/Portfolio.jsx`, `src/App.jsx` (footer line), `PROJECT_CONTEXT.md`
- **Changes:**
  - Intro bloom now uses measured transform `scale` (FLIP) instead of animating width/height strings — removes the snappy frame→fullscreen jump.
  - ROOT CAUSE of post-end freeze: overflow `useEffect` cleanup called `clearTimers()` on every phase change, killing the immersing→transition timeout. Timers now live only in phase-keyed effects (`immersing`→`transition`→`done`). Skip goes directly to `transition`.
  - Portfolio: vintage storybook plates (soft-frame + corner filigree + parchment manuscript slips), chapter ribbon filters, storybook lightbox/video reel framing, subtitle under heading.
- **Reason:** Owner: bloom was jarring; after video ended UI froze until Skip; asked to complete portfolio in Midnight Royal Vintage Storybook style.
- **Validation:** `npm run build` PASS (vite 5.4.21, 1835 modules, ~3m02s). Owner should clear `midnight-intro-seen` and hard-refresh for playback QA.
- **Remaining issues:** TD-16, TD-17 partial, TD-02, TD-10.

## K. SESSION HANDOVER

- **Previous agent was working on:** CHANGE-038 cinematic film (all six chapters) on `dev/cinematic-film`.
- **Completed:** Ch01–Ch06 film shots (`src/world/film/`), generated art (`node scripts/film-art/generate.mjs`), DOM chapter panels from `src/content/portfolio.js`, WebGL context-loss fixes, portrait framing; desktop + mobile headless QA clean.
- **Unfinished:** owner visual review; real-device GPU check; horse gait polish; commit/push not done.
- **Blockers:** owner approval before commit/push/deploy.
- **Context for next agent:** Art is regenerated from `scripts/film-art/*.mjs` — edit generators, not the SVGs. `GLADE`/`PODS`/`roadY` coordinates are duplicated between generators and `src/world/film/{shots.js,scenes.jsx}`; keep them in sync. Delete `public/fairytale/film/_preview-*.html` before committing.
- **Exact recommended next action:** (CHANGE-039: committed + pushed to `main`.) Check the live site on a real phone; then polish horse gait / mobile Ch03 owl; consider deleting the legacy `src/world/life/` acts.
- **Art pipeline:** after editing generators run `node scripts/film-art/generate.mjs && node scripts/film-art/rasterize.mjs` — the runtime loads the WebP tiers + `bounds.json`, not the SVGs.

---

## MANDATORY AI AGENT OPERATING RULES

**RULE 1 — READ PROJECT CONTEXT FIRST.** Before any project task: read this file, relevant `docs/project-intelligence/` docs, `git status`, and the actual source code. Never modify based only on the user's description or a prior agent's claims.

**RULE 2 — PRESERVE EXISTING FUNCTIONALITY.** Never rewrite working features, remove functionality without justification, overwrite user changes, discard uncommitted work, or refactor unrelated code. Preserve architectural decisions (Section G) unless a strong technical reason exists — and document any reversal as a new ADR.

**RULE 3 — UPDATE PROJECT CONTEXT AFTER EVERY MEANEFUL CHANGE.** Any agent that modifies/creates/deletes project files MUST update this file: feature table, current state, issues, roadmap, and append a CHANGE entry. Applies to Cursor, Claude Code, Codex, Copilot, Devin, Windsurf, and all future agents.

**RULE 4 — RECORD ACTUAL CHANGES, NOT INTENDED ONES.** After implementation: inspect `git diff`, list real modified/created/deleted files, record validation results and unresolved issues. Never record planned work as done.

**RULE 5 — NEVER DELETE HISTORICAL RECORDS.** Section J is append-only. Corrections are new entries referencing the original. Never rewrite history to look successful.

**RULE 6 — KEEP CONTEXT ACCURATE AND CONCISE.** Don't turn this into a transcript. Link to `docs/project-intelligence/` for detail. Keep Sections D, I, K current.

**RULE 7 — VALIDATE BEFORE CLAIMING SUCCESS.** Run safe checks (`npm run build`, etc.), record commands + results, distinguish static analysis from runtime verification. No tests exist — say so honestly.

**RULE 8 — HANDLE INTERRUPTED SESSIONS.** If a session ends mid-task: record completed/incomplete work, modified files, inconsistencies, and mark tasks IN PROGRESS/BLOCKED in Section K. Never leave context claiming unfinished work is complete.

**RULE 9 — NO SILENT PROJECT STATE CHANGES.** Architecture, dependencies, build/deploy config, data structures, or user-facing behavior changes MUST be documented here.

**RULE 10 — CONTEXT UPDATE IS PART OF DONE.** A task is not complete until: diff reviewed, existing functionality checked, validation run, this file updated, CHANGE entry appended, state/roadmap/handover refreshed.
