# Mai Yến Vy — Portfolio

Portfolio cá nhân **Midnight Royal** với lớp trải nghiệm **Enchanted Princess Kingdom** (2.5D): thế giới liên tục, camera cinematic theo cuộn, nội dung portfolio khám phá trong môi trường — song song chế độ SPA cổ điển.

**Live:** [lllvpn4423.github.io/MaiYenVy_Portfolio](https://LLLVPN4423.github.io/MaiYenVy_Portfolio/)

Chủ nhân: **Mai Yến Vy** — sinh viên Văn hóa học & Báo chí (ĐH KHXH&NV – ĐHQG TP.HCM).

---

## Tính năng

| Lớp | Nội dung |
|---|---|
| **Vương quốc 2.5D** (mặc định khi WebGL OK) | Boot → cuộn qua lâu đài, vườn About, chú lùn/skill, cây đậu thần, tháp tóc mây, lá thư & hòm thư |
| **Nội dung trong thế giới** | Chạm orb / khung / thú / thư → HUD chi tiết (dữ liệu thật từ `portfolio.js`) |
| **Chế độ cổ điển** | SPA cuộn + intro video (fallback / reduced-motion / nút Cổ điển) |

---

## Công nghệ

- React 18 · Vite 5 · Tailwind CSS 3
- Three.js · React Three Fiber 8 · Drei · `@openbone/three`
- Framer Motion · lucide-react
- Deploy: GitHub Pages + Actions (push `main`)

---

## Chạy local

```bash
npm install
npm run dev      # http://localhost:3000/MaiYenVy_Portfolio/
npm run build
npm run preview
```

> `vite.config.js` đặt `base: '/MaiYenVy_Portfolio/'` — bắt buộc cho GitHub Pages.

---

## Cập nhật nội dung

Nguồn sự thật dùng chung: [`src/content/portfolio.js`](src/content/portfolio.js) (kingdom HUD + About / Experience / Contact cổ điển).

| Muốn sửa | File |
|---|---|
| Bio, GPA, kỹ năng, kinh nghiệm, liên hệ | `src/content/portfolio.js` |
| Dự án / ảnh đầy đủ (cổ điển) | `src/components/Portfolio.jsx` (+ `public/`) |
| Camera / chương hành trình | `src/world/path.js` |
| Act / layer 2.5D | `src/world/life/acts.jsx` · `backdrops.jsx` |
| Intro video | `public/midnight-royal-intro-desktop.mp4` |

**Không commit** thư mục lớn gitignored: `public/media/`, `public/videos/`.

---

## Cấu trúc

```
MaiYenVy_Portfolio/
├── public/fairytale/handcrafted/
├── src/
│   ├── content/portfolio.js
│   ├── world/                 # 2.5D kingdom
│   ├── components/            # classic SPA
│   ├── App.jsx
├── PROJECT_CONTEXT.md
└── AGENTS.md
```

---

## Deploy

```bash
git push origin main
```

Sau khi Actions xanh, hard-refresh trang live. Chi tiết ADR / CHANGE: `PROJECT_CONTEXT.md`.

---

## Ghi chú

- Một số item thiết kế cổ điển vẫn có minh họa Unsplash (badge **Minh họa**).
- Chi tiết kiến trúc: `PROJECT_CONTEXT.md` và `docs/project-intelligence/` · research 2.5D: `docs/research/`.

## Credits

Thiết kế & triển khai bởi **[Ly Thanh Loi](https://ly-thanh-loi-porfolio.vercel.app/)** · [Digital Archive (GitHub)](https://github.com/LLLVPN4423/LyThanhLoi_Porfolio)

## License

MIT — dùng cho mục đích cá nhân / portfolio.
