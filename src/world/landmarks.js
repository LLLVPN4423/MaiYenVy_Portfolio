/** Spatial map of kingdom regions along the Mythos-style journey path. */
export const LANDMARKS = [
  {
    id: 'home',
    label: 'Lâu đài Hoàng gia',
    chapter: 'Trang chủ',
    hint: 'Cổng vào vương quốc',
    position: [0, 0, 0],
  },
  {
    id: 'forest',
    label: 'Rừng phép & ngôi nhà lùn',
    chapter: 'Khu vườn đêm',
    hint: 'Fairies & cottage',
    position: [-18, 0, 14],
  },
  {
    id: 'about',
    label: 'Tháp Ánh Trăng',
    chapter: 'Giới thiệu',
    hint: 'Câu chuyện của công chúa',
    position: [-12, 0, -4],
  },
  {
    id: 'experience',
    label: 'Cây Đậu Thần',
    chapter: 'Kinh nghiệm',
    hint: 'Leo theo từng nấc đã sống',
    position: [11, 0, -6],
  },
  {
    id: 'portfolio',
    label: 'Xe Bí Ngô & Viện Triển lãm',
    chapter: 'Dự án',
    hint: 'Những trang đã viết',
    position: [8, 0, 10],
  },
  {
    id: 'contact',
    label: 'Điện Thư Hoàng gia',
    chapter: 'Liên hệ',
    hint: 'Gửi lời nhắn',
    position: [-9, 0, 9],
  },
]

export const getLandmark = (id) => LANDMARKS.find((l) => l.id === id)
