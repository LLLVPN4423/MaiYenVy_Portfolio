import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { contact, experiences, featuredProjects, profile, skillCreatures } from '../../content/portfolio'

const chip = (on) =>
  `px-3 py-1 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-colors ${
    on ? 'border-champagne/70 bg-champagne/15 text-champagne' : 'border-champagne/25 text-night/80 hover:text-champagne'
  }`

function More({ onClick, label = 'Xem chi tiết' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase text-champagne hover:underline"
    >
      <Sparkles size={12} /> {label}
    </button>
  )
}

function Stepper({ index, count, onGo }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Trước"
        disabled={index <= 0}
        onClick={() => onGo(index - 1)}
        className="p-1.5 rounded-full border border-champagne/30 text-champagne disabled:opacity-30"
      >
        <ChevronLeft size={14} />
      </button>
      <span className="text-[12px] tabular-nums text-night/80">
        {index + 1} / {count}
      </span>
      <button
        type="button"
        aria-label="Tiếp"
        disabled={index >= count - 1}
        onClick={() => onGo(index + 1)}
        className="p-1.5 rounded-full border border-champagne/30 text-champagne disabled:opacity-30"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  )
}

const ABOUT_TABS = [
  { id: 'study', label: 'Học tập' },
  { id: 'soft', label: 'Phẩm chất' },
  { id: 'bio', label: 'Tiểu sử' },
]

export function AboutPanel({ onMore }) {
  const [tab, setTab] = useState('study')
  return (
    <div className="pointer-events-auto">
      <p className="font-script text-3xl sm:text-4xl text-champagne leading-none">{profile.name}</p>
      <p className="mt-1.5 text-[14.5px] text-night/85">
        {profile.role} · {profile.school}
      </p>
      <p className="mt-2 font-display italic text-[15px] text-champagne/80">“{profile.quote}”</p>
      <div className="mt-3 flex gap-1.5" role="tablist">
        {ABOUT_TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={chip(tab === t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-3 min-h-[4.5rem] text-[14.5px] leading-relaxed text-night/90">
        {tab === 'study' && (
          <ul className="flex flex-wrap gap-2">
            {profile.gpa.map((g) => (
              <li key={g.label} className="px-3 py-1.5 rounded-royal border border-champagne/25 bg-white/[0.03]">
                <span className="text-night/80">{g.label}</span> <span className="font-display text-champagne text-[15px]">{g.value}</span>
              </li>
            ))}
          </ul>
        )}
        {tab === 'soft' && (
          <ul className="flex flex-wrap gap-2">
            {profile.softSkills.map((s) => (
              <li key={s} className="px-3 py-1.5 rounded-full border border-champagne/25 text-champagne/85">
                {s}
              </li>
            ))}
          </ul>
        )}
        {tab === 'bio' && <p className="line-clamp-4">{profile.bio[0]}</p>}
      </div>
      <div className="mt-3">
        <More onClick={onMore} />
      </div>
    </div>
  )
}

/** 03 — skills as animal companions. Clicking an animal in the scene selects it too. */
export function SkillsPanel({ selected, onSelect }) {
  const cur = skillCreatures[selected] ?? null
  return (
    <div className="pointer-events-auto">
      <p className="font-display text-lg sm:text-xl text-champagne leading-snug">Bạn đồng hành kỹ năng</p>
      <p className="mt-1 text-[13px] text-night/80">Chạm vào một con vật trong rừng — hoặc chọn bên dưới.</p>
      <ul className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1 -mx-1 px-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 sm:overflow-visible">
        {skillCreatures.map((c, i) => (
          <li key={c.id} className="shrink-0 w-[42%] sm:w-auto">
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={selected === i}
              className={`w-full text-left px-2.5 py-1.5 rounded-royal border transition-colors ${
                selected === i ? 'border-champagne/70 bg-champagne/12' : 'border-champagne/20 hover:border-champagne/45'
              }`}
            >
              <span className="block text-[11px] tracking-[0.14em] uppercase text-champagne/80">{c.animal}</span>
              <span className="block text-[13.5px] leading-snug text-night/85">{c.skill}</span>
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <p className="mt-3 text-[14.5px] text-night/90">
          <span className="text-champagne">{cur.animal}</span> · {cur.blurb}
        </p>
      )}
    </div>
  )
}

export function experienceDetail(e) {
  return {
    kind: 'experience',
    eyebrow: e.period,
    title: e.role,
    subtitle: [e.company, e.organization].filter(Boolean).join(' · '),
    list: e.description,
  }
}

/** 04 — one milestone at a time, oldest at the roots. */
export function ExperiencePanel({ index, onGo, onMore }) {
  const e = experiences[index]
  return (
    <div className="pointer-events-auto">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] tracking-[0.18em] uppercase text-champagne/85">{e.period}</p>
        <Stepper index={index} count={experiences.length} onGo={onGo} />
      </div>
      <p className="mt-1.5 font-display text-lg sm:text-xl text-champagne leading-snug">{e.role}</p>
      <p className="mt-0.5 text-[14.5px] text-night/85">{[e.company, e.organization].filter(Boolean).join(' · ')}</p>
      <ul className="mt-2.5 space-y-1.5 text-[14.5px] leading-relaxed text-night/90 list-disc pl-4">
        {e.description.slice(0, 2).map((d) => (
          <li key={d} className="line-clamp-2">
            {d}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <More onClick={() => onMore(experienceDetail(e))} label={`Xem đủ ${e.description.length} ý`} />
        <div className="flex gap-1" aria-hidden>
          {experiences.map((x, i) => (
            <span key={x.id} className={`h-1 rounded-full ${i === index ? 'w-5 bg-champagne' : 'w-2 bg-champagne/30'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

const CATEGORY = { editor: 'Biên tập', media: 'Ảnh sự kiện', video: 'Video' }

// The source photos are multi-megapixel originals; decoding them over the WebGL canvas
// can exhaust GPU memory on phones, so the film uses resized copies when one exists.
const FILM_THUMBS = new Set(['IMG_8307', 'IMG_0208', 'IMG_6323', 'IMG_8354', 'IMG_8414'])
function filmImage(url, large = false) {
  const name = url?.split('/').pop()?.replace(/\.[^.]+$/, '')
  if (!name || !FILM_THUMBS.has(name)) return url
  return `${import.meta.env.BASE_URL}fairytale/film/thumbs/${large ? 'lg/' : ''}${name}.jpg`
}

/** 05 — projects ride the carriage; the panel follows the coach. */
export function ProjectsPanel({ index, onGo, onMore }) {
  const p = featuredProjects[index]
  const detail = {
    kind: 'project',
    eyebrow: CATEGORY[p.category] || p.category,
    title: p.title,
    body: [p.description],
    image: filmImage(p.thumbnail, true),
  }
  return (
    <div className="pointer-events-auto">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] tracking-[0.18em] uppercase text-champagne/85">{CATEGORY[p.category] || p.category}</p>
        <Stepper index={index} count={featuredProjects.length} onGo={onGo} />
      </div>
      <div className="mt-2.5 flex gap-3">
        <button
          type="button"
          onClick={() => onMore(detail)}
          className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-royal overflow-hidden border border-champagne/30"
          aria-label={`Mở ${p.title}`}
        >
          <img src={filmImage(p.thumbnail)} alt={p.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </button>
        <div className="min-w-0">
          <p className="font-display text-lg text-champagne leading-snug">{p.title}</p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-night/90 line-clamp-3">{p.description}</p>
          <div className="mt-2">
            <More onClick={() => onMore(detail)} />
          </div>
        </div>
      </div>
    </div>
  )
}

/** 06 — the letter; real contact links. */
export function ContactPanel({ ending }) {
  return (
    <div className="pointer-events-auto">
      <p className="font-display text-lg sm:text-xl text-champagne leading-snug">Gửi một lá thư</p>
      <p className="mt-1.5 font-display italic text-[15px] leading-relaxed text-night/90">{contact.letter}</p>
      <ul className="mt-3 space-y-1.5 text-[14.5px]">
        <li>
          <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 text-champagne hover:underline">
            <Mail size={14} /> {contact.email}
          </a>
        </li>
        <li>
          <a href={contact.phoneHref} className="inline-flex items-center gap-2 text-champagne hover:underline">
            <Phone size={14} /> {contact.phone}
          </a>
        </li>
        <li className="inline-flex items-center gap-2 text-night/85">
          <MapPin size={14} /> {contact.area}
        </li>
      </ul>
      {ending && (
        <p className="mt-3 pt-3 border-t border-champagne/20 font-script text-2xl text-champagne/90">Hết — cảm ơn bạn đã ghé vương quốc.</p>
      )}
    </div>
  )
}
