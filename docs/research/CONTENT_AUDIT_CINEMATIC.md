# Content audit — cinematic overhaul (pre–vertical slice)

**Branch:** `dev/cinematic-film` · **Date:** 2026-12-13  
**Rule:** Verified only in public UI. Flag ambiguity. Do not invent.

## Source of truth

| Source | Role |
|---|---|
| [`src/content/portfolio.js`](../../src/content/portfolio.js) | **Canonical** for kingdom + classic shared facts |
| [`src/components/Portfolio.jsx`](../../src/components/Portfolio.jsx) | Classic gallery still local (verified photos only; **mocks removed**) |

## Profile — keep

| Field | Value | Status |
|---|---|---|
| name | Mai Yến Vy | Verified (owner) |
| role | Văn hóa học & Báo chí | Verified |
| school | ĐH KHXH&NV - ĐHQG HCM | Verified |
| quote / heroQuote / bio / GPA / skills | as in portfolio.js | Verified (owner-supplied) |

## Experience — chronological for beanstalk (oldest → newest as growth)

| Order | id | Period | Note |
|---|---|---|---|
| 1 | charity | Tháng 11/2024 | Keep |
| 2 | drama | Tháng 11/2024 – Nay | Ongoing |
| 3 | htv | Tháng 4/2025 | Keep |
| 4 | korea | Tháng 10–11/2025 | Keep |
| 5 | elle | Tháng 10/2025 | Keep |

**FLAG — confirm with owner (do not invent replacements):**

- Drama: “hơn 2.000 khán giả”, “quy mô trên 800 khán giả” — scale claims need owner confirmation for public film HUD.
- Present as role/company/period/description bullets; soft-flag `claimsToConfirm` in data for HUD disclaimer optional.

## Projects

### REMOVE from public film / featured (mock / unverified)

| Entry | Why |
|---|---|
| Chiến dịch TikTok — “1M views” | `mock: true` + unverified performance |
| Instagram Reels — “engagement rate 8%” | `mock: true` + unverified |
| Poster Sự kiện / Brand Identity | `mock: true` + Unsplash stand-ins |

### KEEP (real media / editor / video)

- Kịch bản Tập Cuối  
- Korean festival / volunteer / BTS photo sets (real RAW images)  
- GALA - Phần 2  
- Lâm Kịch Tập Cuối  

Kingdom `featuredProjects` excludes TikTok/IG mocks. Classic `Portfolio.jsx` mocks **removed** (2026-12-13); dead `project.mock` badge branch remains harmless until cleanup.

## Contact — keep

email, phone, phoneHref, area, letter — verified in portfolio.js.

## Chapter narrative remapping (story vs code)

| Ch | Fairytale brief | Current code smell | Target |
|---|---|---|---|
| 01 | Royal Castle opening film | Flat planes + orbs | Cinematic layered opening |
| 02 | Snow White woodland + cottage | “Garden pedestal” | Inhabited woodland + About |
| 03 | Animal kingdom = skills | Dwarfs + SkillFrames | Animals ↔ skill categories |
| 04 | Beanstalk = experience | OK metaphor | Chrono platforms + growth |
| 05 | **Cinderella carriage** | **CarriageAct → RapunzelTower** | Pumpkin carriage midnight |
| 06 | Enchanted mailbox ending | Thin placeholders | Courtyard letter garden |

## Vertical slice scope (this change set)

Ch 01 + transition + Ch 02 only. Chapters 03–06 labels/path updated; full art deferred after QA.
