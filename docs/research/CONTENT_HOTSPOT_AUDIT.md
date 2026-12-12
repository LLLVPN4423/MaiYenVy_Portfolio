# Content hotspot audit — portfolio.js → kingdom acts

**Date:** 2026-12-13 · **Branch:** `dev/enchanted-kingdom`  
**Rule:** Every fact must open via hotspot → `InWorldDetail` (HUD). Long copy never lives only on tiny textures.

| Field | Act | Hotspot | Status |
|---|---|---|---|
| `profile.name` | 01 Opening + 02 About | Fairy / gate orb / ProjectionCard | Covered |
| `profile.role` | 01, 02 | subtitle on intro + card | Covered |
| `profile.school` | 01, 02 | subtitle / card | Covered |
| `profile.quote` | 01, 02 | body | Covered |
| `profile.heroQuote` | 01, 02 | body | Covered |
| `profile.bio[]` | 01 gate orb, 02 card 0–1 | body | Covered |
| `profile.gpa[]` | 02 card 1 + tags | tags / card | Covered |
| `profile.softSkills[]` | 02 card 2 + 03 soft orb | tags / dedicated orb | Covered (03 soft-only orb) |
| `profile.technicalSkills[]` | 03 each dwarf+frame | one per skill | Covered |
| `experiences[]` (all 5) | 04 platforms | click platform → list=description | Covered |
| `experiences[].organization` | 04 | tags when present | Covered |
| `featuredProjects[]` (all 6) | 05 orbs | title, category, description, image | Covered |
| `contact.letter` | 06 mailbox / letter | body | Covered |
| `contact.email` | 06 letter hotspot | title + mailto in HUD | Covered |
| `contact.phone` / `phoneHref` | 06 letter hotspot | title + tel in HUD | Covered |
| `contact.area` | 06 | subtitle / MapPin block | Covered |

Gaps closed in CHANGE-035 implementation: soft-skills-only orb on act 03; experience platforms already pass full `description`; contact email/phone/area as separate MagicalLetter details.
