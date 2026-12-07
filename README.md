# Mai Yến Vy — Portfolio

Personal SPA portfolio in the **Midnight Royal · Vintage Storybook** style: cinematic intro, parchment panels, champagne frames, fireflies, and a “beanstalk” experience timeline.

**Live:** [lllvpn4423.github.io/MaiYenVy_Portfolio](https://LLLVPN4423.github.io/MaiYenVy_Portfolio/)

Chủ nhân: **Mai Yến Vy** — sinh viên Văn hóa học & Báo chí (ĐH KHXH&NV – ĐHQG TP.HCM).

---

## Tính năng

| Phần | Nội dung |
|---|---|
| **Intro** | Video cinematic (có thể bỏ qua); bloom vào trang chính |
| **Hero** | Chân dung khung cổ điển + panel giấy mở đầu |
| **About** | Câu chuyện, GPA badges, kỹ năng mềm / chuyên môn |
| **Experience** | Timeline beanstalk — mỗi nấc một trải nghiệm |
| **Portfolio** | Lọc theo danh mục, lưới ảnh, lightbox; video modal (local) |
| **Contact** | Thư mời parchment — email / điện thoại / khu vực |

Giao diện tiếng Việt · responsive · Framer Motion (tôn trọng `prefers-reduced-motion`).

---

## Công nghệ

- React 18 · Vite 5 · Tailwind CSS 3
- Framer Motion · lucide-react
- Deploy: GitHub Pages + Actions (push `main`)
- Fonts: EB Garamond · Great Vibes · Source Sans 3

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

Nội dung nằm trong các mảng/constants trong component (không có CMS):

| Muốn sửa | File |
|---|---|
| Tên, quote, CTA | `src/components/Hero.jsx` |
| Bio, kỹ năng | `src/components/About.jsx` |
| Kinh nghiệm | `src/components/Experience.jsx` |
| Dự án / ảnh | `src/components/Portfolio.jsx` (+ file ảnh ở `public/`) |
| Liên hệ | `src/components/Contact.jsx` |
| Intro video | `public/midnight-royal-intro-desktop.mp4` |

**Ảnh portfolio:** đặt file phẳng trong `public/`, rồi tham chiếu theo pattern raw GitHub trong `Portfolio.jsx` / `About.jsx`.

**Không commit** thư mục lớn gitignored: `public/media/`, `public/videos/` (video danh mục “Quay dựng” hiện 404 trên Pages).

---

## Cấu trúc

```
MaiYenVy_Portfolio/
├── public/                 # ảnh deployable + intro MP4
├── src/
│   ├── components/
│   │   ├── Intro.jsx
│   │   ├── Hero.jsx · About.jsx · Experience.jsx
│   │   ├── Portfolio.jsx · Contact.jsx · Navbar.jsx
│   │   └── decor/Ornaments.jsx
│   ├── App.jsx · main.jsx · index.css
├── .github/workflows/deploy.yml
├── PROJECT_CONTEXT.md      # bộ nhớ dự án cho agent
├── AGENTS.md
└── docs/project-intelligence/
```

---

## Deploy

Push / merge vào `main` → workflow **Deploy to GitHub Pages** chạy tự động.

```bash
git push origin main
```

Sau khi Actions xanh, hard-refresh trang live. Để xem lại intro: xóa `sessionStorage` key `midnight-intro-seen-v2`.

---

## Ghi chú

- Một số item thiết kế vẫn là minh họa Unsplash (badge **Minh họa**).
- Chi tiết kiến trúc / nợ kỹ thuật: `PROJECT_CONTEXT.md` và `docs/project-intelligence/`.

## Credits

Thiết kế & triển khai bởi **[Ly Thanh Loi](https://ly-thanh-loi-porfolio.vercel.app/)** · [Digital Archive (GitHub)](https://github.com/LLLVPN4423/LyThanhLoi_Porfolio)

## License

MIT — dùng cho mục đích cá nhân / portfolio.
