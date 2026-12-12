# Scene-by-scene audit — living cinematic kingdom (CHANGE-031)

Audit date: 2026-12-12. Status after life-layer implementation.

| Act | Was (CHANGE-030) | Gap | Now |
|---|---|---|---|
| Opening / Castle | Static plate + sparkles + orb dots | No independent fireworks cycle, fairies were spheres, no window/cloud life | Launch→explode fireworks + light flash; winged fairies + trails; drifting clouds; twinkle stars; pulsing window glows; real About intro on orb |
| Woodland / About | Static plate + 2 orbs | No dwarfs/animals/smoke/birds | 7 dwarfs (walk/hammer/wave); rabbits; birds; chimney smoke; cottage window glow; About/bio/GPA/soft skills on character picks |
| Skills | Static plate + skill orbs | Orbs only, no animal behavior | Deer idle/turn; rabbits hop; birds; fairies; each animal opens real technical skill content; summary orb |
| Beanstalk / Experience | **Scaled static tree image** | Owner explicitly rejected | Procedural stem segments, unfolding leaves, blooming flowers, climbing lights, branch platforms revealing real `experiences[]` |
| Carriage / Projects | Static plate + orbs over horses | Horses/carriage frozen in image | Independent horse leg cycles + head bob; carriage body; rotating wheels; lantern sway; carriage translates with local progress; project orbs with real thumbnails |
| Mailbox / Contact | Static plate + 1 orb | No letter motion / mailbox reaction | Flying letters; mailbox door opens; mailto/tel/area in HUD |

## Portfolio coverage

| Content | Source | Discovery |
|---|---|---|
| Name, role, school, quotes, bio, GPA | `portfolio.js` profile | Castle orb + woodland dwarfs/rabbits |
| Soft skills | profile.softSkills | Woodland rabbits/dwarfs |
| Technical skills | profile.technicalSkills | Skills animals + summary orb |
| Experiences (5) | experiences[] | Beanstalk platforms as growth reveals |
| Projects + images | featuredProjects[] | Carriage orbs (raw GitHub thumbs) |
| Contact | contact{} | Mailbox + letters → mailto / tel |

## Still optional next

- Hand-painted transparent PNG character sheets (replace canvas soft sprites)
- Midground plate cutouts for deeper parallax
- Ambient audio (no paid service)
