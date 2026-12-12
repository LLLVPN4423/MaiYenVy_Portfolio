/**
 * Single source of verified portfolio facts for classic SPA + kingdom HUD.
 * Do not invent bio / GPA / projects here.
 */

export const profile = {
  name: 'Mai Yến Vy',
  role: 'Văn hóa học & Báo chí',
  school: 'ĐH KHXH&NV - ĐHQG HCM',
  quote: 'Tỉ mỉ trong từng chi tiết, đam mê trong từng công việc',
  heroQuote: 'Đam mê văn hóa ẩm thực, tỉ mỉ trong từng nguyên liệu',
  bio: [
    'Là sinh viên ngành Văn hóa học với niềm đam mê sâu sắc dành cho văn hóa ẩm thực và bếp. Am hiểu về sự tinh tế trong việc kết hợp nguyên liệu, mong muốn ứng dụng am hiểu văn hóa và sự tỉ mỉ để học hỏi, phát triển kỹ năng làm bếp trong môi trường F&B chuyên nghiệp.',
    'Chịu áp lực cao, nhanh nhẹn, có khả năng làm việc nhóm tốt. Đang theo học song song ngành Báo chí và Văn hóa học tại ĐH KHXH&NV - ĐHQG HCM.',
  ],
  gpa: [
    { label: 'Báo chí', value: '8.45/10' },
    { label: 'Văn hóa học', value: '8.36/10' },
  ],
  softSkills: ['Làm việc nhóm', 'Giao tiếp hiệu quả', 'Chịu áp lực cao'],
  technicalSkills: [
    'Tiếng Anh (VSTEP B1)',
    'Tiếng Trung (Giao tiếp)',
    'Canva & Photoshop',
    'Video Edit (CapCut, Premiere)',
    'Quay chụp sự kiện',
    'Content đa kênh',
  ],
}

export const experiences = [
  {
    id: 'elle',
    company: 'Trung tâm Ngoại ngữ Anh Trung (Elle Learning)',
    role: 'CTV Direct Marketing',
    period: 'Tháng 10/2025',
    description: [
      'Triển khai quảng bá: Tiếp cận khách hàng mục tiêu thông qua hoạt động phát tờ rơi và tư vấn trực tiếp tại trường học, TTTM, khu dân cư.',
      'Thu thập Data: Chủ động tìm kiếm khách hàng tiềm năng (Lead Generation), đảm bảo hoàn thành chỉ tiêu dữ liệu được giao mỗi ca.',
      'Hỗ trợ sự kiện: Trực tiếp tham gia hậu cần, trang trí và thiết lập (set-up) gian hàng chuyên nghiệp tại các sự kiện ngoại khóa.',
      'Tư vấn khách hàng: Giới thiệu khóa học, chương trình ưu đãi và giải đáp thắc mắc để thu hút khách hàng ngay tại hiện trường.',
      'Kỹ năng linh hoạt: Xử lý tình huống khéo léo và giao tiếp hiệu quả với đa dạng nhóm đối tượng khách hàng.',
    ],
  },
  {
    id: 'htv',
    company: 'Chương trình "Những Bước Chân Việt Nam"',
    organization: 'Đài Truyền hình TP.HCM (HTV) & Thành Đoàn TP.HCM',
    role: 'Thành viên Ban Tổ Chức',
    period: 'Tháng 4/2025',
    description: [
      'Điều phối người tham dự, hướng dẫn check-in, take care nghệ sĩ, khách mời VIP và các ông bà cựu chiến binh.',
      'Thực hiện công tác hậu cần, hỗ trợ vận hành sân khấu và phối hợp ghi hình cùng ekip HTV.',
      'Góp phần vào thành công của chương trình truyền hình ý nghĩa, quy mô lớn, thu hút sự quan tâm từ cộng đồng.',
    ],
  },
  {
    id: 'korea',
    company: 'Chương trình Trải nghiệm Văn hóa Hàn Quốc - 찾아가는 문화 2025',
    role: 'Thành viên Ban Tổ Chức',
    period: 'Tháng 10-11/2025',
    description: [
      'Thực hiện chụp ảnh, ghi hình và hỗ trợ sản xuất nội dung truyền thông tại sự kiện.',
      'Phối hợp cùng đội ngũ tổ chức trong công tác set up khu vực sân khấu, booth trải nghiệm và khu check-in.',
    ],
  },
  {
    id: 'charity',
    company: 'Chương trình bóng đá gây quỹ từ thiện "Chiến Binh Màu Nắng"',
    role: 'Cộng tác viên',
    period: 'Tháng 11/2024',
    description: [
      'Hỗ trợ set up khu vực sự kiện, đón tiếp và hướng dẫn khán giả, trong đó có các cầu thủ khách mời nổi tiếng.',
      'Thực hiện khâu check-in, phát quà và giải đáp thắc mắc cho khách tham dự, đảm bảo trải nghiệm diễn ra thuận lợi.',
      'Phối hợp truyền thông và hậu cần để đảm bảo tiến độ và hình ảnh chuyên nghiệp của chương trình.',
      'Tương tác, giới thiệu thông điệp sự kiện đến người tham dự, góp phần lan tỏa tinh thần thiện nguyện và nâng cao nhận diện chương trình.',
    ],
  },
  {
    id: 'drama',
    company: 'CLB Kịch Khoa Báo Chí Truyền Thông-HCM USSH',
    role: 'Thành viên Ban Truyền thông',
    period: 'Tháng 11/2024 - Nay',
    description: [
      'Quản lý và thực hiện nội dung truyền thông (bài viết, hình ảnh, thiết kế) trên fanpage CLB, đảm bảo duy trì tương tác và truyền tải đúng tinh thần chương trình.',
      'Sáng tạo nội dung trước – trong – sau sự kiện cho 2 mùa diễn 09 và 10 với tổng cộng 8 suất diễn, thu hút hơn 2.000 khán giả tham dự.',
      'Phụ trách truyền thông và trực tiếp sản xuất nội dung (bài viết, thiết kế, hình ảnh hậu trường) cho 2 suất diễn Lá Hát Như Mưa tại Nhà Văn hóa Thanh Niên, Quận 3 – thuộc Lễ hội Thanh niên Youth Fest 2025 do Thành Đoàn TP.HCM tổ chức (quy mô trên 800 khán giả).',
      'Hỗ trợ điều phối khu vực lễ tân, quản lý cộng tác viên và phối hợp sản xuất nội dung realtime trong thời gian sự kiện.',
      'Trực booth bán vé, tư vấn thông tin về các vở diễn cho khán giả, giới thiệu chương trình và hỗ trợ quá trình mua vé, góp phần quảng bá hình ảnh CLB và thúc đẩy doanh thu bán vé.',
    ],
  },
]

const RAW = 'https://raw.githubusercontent.com/LLLVPN4423/MaiYenVy_Portfolio/main/public'

/** Featured plates shown in the pumpkin gallery (subset of real media). */
export const featuredProjects = [
  {
    id: 'p-korea-1',
    title: 'Lễ hội Hàn Quốc',
    description: 'Ảnh từ bộ sự kiện Lễ hội văn hóa Hàn Quốc',
    thumbnail: `${RAW}/IMG_8307.jpg`,
    category: 'media',
  },
  {
    id: 'p-vol-1',
    title: 'Hoạt động tình nguyện',
    description: 'Ảnh từ bộ hoạt động tình nguyện',
    thumbnail: `${RAW}/IMG_0208.JPG`,
    category: 'media',
  },
  {
    id: 'p-bts-1',
    title: 'BTS Sự kiện',
    description: 'Ảnh hậu trường sự kiện',
    thumbnail: `${RAW}/IMG_6323.JPG`,
    category: 'media',
  },
  {
    id: 'p-script',
    title: 'Kịch bản Tập Cuối',
    description: 'Biên tập và kịch bản cho video tập cuối với nội dung sáng tạo',
    thumbnail: `${RAW}/IMG_8307.jpg`,
    category: 'editor',
  },
  {
    id: 'p-gala',
    title: 'GALA - Phần 2',
    description: 'Video quay dựng cho sự kiện GALA phần 2',
    thumbnail: `${RAW}/IMG_8354.jpg`,
    category: 'video',
  },
  {
    id: 'p-lamkich',
    title: 'Lâm Kịch Tập Cuối',
    description: 'Video biên tập kịch bản tập cuối',
    thumbnail: `${RAW}/IMG_8414.jpg`,
    category: 'video',
  },
]

export const contact = {
  email: 'vymai7336@gmail.com',
  phone: '(+84) 766 976 223',
  phoneHref: 'tel:+84766976223',
  area: 'Dĩ An, Bình Dương',
  letter:
    'Dù là một dự án mới, một câu chuyện cần kể, hay đơn giản là một cuộc trò chuyện — tôi luôn sẵn lòng lắng nghe.',
}

/** Chapter copy aligned with kingdom ACTS (see src/world/path.js). */
export const chapters = [
  { id: 'opening', at: 0, label: '01 · Lâu đài Hoàng gia', hint: 'Pháo hoa → zoom cổng → tiên nhỏ' },
  { id: 'woodland', at: 0.16, label: '02 · Vườn About', hint: 'Động vật quanh bệ chiếu — bio thật' },
  { id: 'skills', at: 0.32, label: '03 · Chú lùn & khung skill', hint: 'Dwarf mang khung kỹ năng' },
  { id: 'experience', at: 0.48, label: '04 · Cây Đậu Thần', hint: 'Cuộn để mầm lớn — kinh nghiệm' },
  { id: 'portfolio', at: 0.68, label: '05 · Tháp Tóc Mây', hint: 'Rapunzel — dự án & hoa vàng' },
  { id: 'contact', at: 0.86, label: '06 · Lá thư & hòm thư', hint: 'Gom thế giới → liên hệ thật' },
]
