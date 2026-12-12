# Mai Yến Vy — Portfolio

Portfolio cá nhân **Midnight Royal** với lớp trải nghiệm **Enchanted Princess Kingdom** theo mô hình tương tác **MYTHOS NEXUS**: một thế giới 3D liên tục, camera cinematic theo cuộn, nội dung portfolio khám phá trong môi trường (không phải website cuộn gắn vài cảnh 3D rời).

**Live (production):** [https://LLLVPN4423.github.io/MaiYenVy_Portfolio/](https://LLLVPN4423.github.io/MaiYenVy_Portfolio/) — hiện vẫn là Midnight Royal cổ điển trên `main` cho đến khi owner duyệt merge.

Chủ nhân: **Mai Yến Vy** — sinh viên Văn hóa học & Báo chí (ĐH KHXH&NV – ĐHQG TP.HCM).

---

## Tính năng (nhánh `dev/enchanted-kingdom`)

| Lớp | Nội dung |
|---|---|
| **Vương quốc 3D** (mặc định) | Boot → cuộn dẫn camera qua lâu đài, rừng/nhà lùn, tháp, cây đậu thần, xe bí ngô, điện thư |
| **Nội dung trong thế giới** | Chạm hạt vàng / khung ảnh / tháp / thư → HUD chi tiết (dữ liệu thật) |
| **Chế độ cổ điển** | SPA cuộn + intro video (fallback / reduced-motion / nút Cổ điển) |

---

## Công nghệ

- React 18 · Vite 5 · Tailwind CSS 3
- Three.js · React Three Fiber 8 · Drei
- Framer Motion · lucide-react
- Deploy: GitHub Pages + Actions (push `main`)

---

## Chạy local

```bash
npm install
npm run dev      # http://localhost:3000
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
| Mesh thế giới | `src/world/meshes.jsx` · `KingdomWorld.jsx` |
| Intro video | `public/midnight-royal-intro-desktop.mp4` |

**Không commit** thư mục lớn gitignored: `public/media/`, `public/videos/`.

---

## Cấu trúc

```
MaiYenVy_Portfolio/
├── public/
├── src/
│   ├── content/portfolio.js   # dữ liệu thật dùng chung
│   ├── world/                 # Mythos NEXUS-style kingdom
│   │   ├── KingdomExperience.jsx · KingdomWorld.jsx
│   │   ├── CameraPath.jsx · path.js · InWorldDetail.jsx
│   │   └── meshes.jsx · landmarks.js
│   ├── components/            # classic SPA fallback
│   ├── App.jsx · main.jsx · index.css
├── PROJECT_CONTEXT.md
└── AGENTS.md
```

---

## Deploy

Chỉ khi owner duyệt: merge vào `main` → Actions → Pages.

Chi tiết ADR / CHANGE: xem `PROJECT_CONTEXT.md`.
