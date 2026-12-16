import type { MuseumItem, Lesson, QuizQuestion } from '../types';

export const museumItems: MuseumItem[] = [
  {
    id: 'trong-dong-ngoc-lu',
    name: 'Trống đồng Ngọc Lũ',
    origin: 'Hà Nam',
    period: 'Văn hóa Đông Sơn, thế kỷ II TCN – I CN',
    description:
      'Một trong những chiếc trống đồng lớn và đẹp nhất Đông Sơn, nặng 86 kg, đường kính 79 cm với mặt trống ba vòng sao 14 cánh. Đây là biểu tượng nghệ thuật đúc đồng và tinh hoa văn hóa Việt cổ.',
    category: 'Hiện vật',
    tone: 'hong',
    image: '/images/museum/trong-dong-ngoc-lu.jpg',
  },
  {
    id: 'bia-do-ton',
    image: '/images/museum/bia-do-ton.jpg',
    name: 'Bia Đô Tôn',
    origin: 'TP. Hà Nội',
    period: 'Đời vua Đinh Tiên Hoàng (thế kỷ X)',
    description:
      'Tấm bia đá khắc bài thơ khắc danh những người lập công, chứng minh tín ngưỡng thờ thần núi và truyền thống ghi chép công trạng của người Việt cổ.',
    category: 'Tư liệu',
    tone: 'vang',
  },
  {
    id: 'banh-xe-nuoc',
    image: '/images/museum/tuong-mau-lieu-hanh.jpg',
    name: 'Tượng Mẫu Liễu Hạnh',
    origin: 'Làng Đào Sách, Hà Nam',
    period: 'Thời nhà Nguyễn',
    description:
      'Tượng thờ vị nữ thần Mẫu Liễu Hạnh — một trong "Tứ bất tử" của tín ngưỡng dân gian Việt Nam, thể hiện sự hòa quyện giữa tín ngưỡng bản địa và Phật giáo.',
    category: 'Nghệ thuật',
    tone: 'tim',
  },
  {
    id: 'chuong-chua-keo',
    image: '/images/museum/chuong-chua-keo.jpg',
    name: 'Chuông chùa Keo',
    origin: 'Vũ Thư, Thái Bình',
    period: 'Thời Lê (thế kỷ XVI)',
    description:
      'Quả chuông cổ lớn nhất còn lại của Việt Nam, đúc năm 1656, cao 2,07 m, nặng gần 2 tấn — minh chứng cho trình độ đúc đồng và nghệ thuật tôn giáo thời Lê trung hưng.',
    category: 'Hiện vật',
    tone: 'vang',
  },
  {
    id: 'banh-xe-hoang-thanh-thang-long',
    image: '/images/museum/manh-gom-hoa-lam.jpg',
    name: 'Mảnh gốm hoa lam cổ',
    origin: 'Hoàng thành Thăng Long',
    period: 'Thế kỷ XIV – XV',
    description:
      'Những mảnh gốm hoa lam thanh mảnh khai quật tại Hoàng thành Thăng Long, cho thấy sự giao thoa văn hóa với thời Minh và kỹ thuật nung gốm tinh xảo của người Việt.',
    category: 'Di tích',
    tone: 'xanh',
  },
  {
    id: 'bia-tu-lam',
    name: 'Bia Khuê Văn Các',
    origin: 'Văn Miếu – Quốc Tử Giám',
    period: 'Thời Lê (thế kỷ XIV)',
    description:
      'Bia đá gắn với chiếc đài Khuê Văn Các, biểu tượng của văn hóa – giáo dục Việt Nam, nơi khắc tên 82 trạng nguyên qua các kỳ thi.',
    category: 'Di tích',
    tone: 'hong',
    image: '/images/museum/bia-khue-van-cac.jpg',
  },
  {
    id: 'thu-tu-binh-dinh',
    name: 'Tư liệu Khởi nghĩa Yên Thế',
    origin: 'Bắc Giang',
    period: 'Cuối thế kỷ XIX – đầu thế kỷ XX',
    description:
      'Sưu tập tư liệu, ảnh và văn bản về cuộc khởi nghĩa của Hoàng Hoa Thám — một trong những phong trào chống Pháp tiêu biểu nhất giai đoạn cuối thế kỷ XIX.',
    category: 'Tư liệu',
    tone: 'xanh',
    image: '/images/museum/khoi-nghia-yen-the.jpg',
  },
  {
    id: 'anh-tu-dien-bien-phu',
    name: 'Ảnh tư liệu Điện Biên Phủ',
    origin: 'Tây Bắc',
    period: '1954',
    description:
      'Bộ sưu tập ảnh hiếm về chiến dịch Điện Biên Phủ — từ tuyến đường mòn Trường Sơn đến khoảnh khắc quân địch giơ cờ trắng đầu hàng.',
    category: 'Tư liệu',
    tone: 'vang',
    image: '/images/museum/anh-tu-lieu-dien-bien-phu.jpg',
  },
  {
    id: 'bua-xuong-duoc',
    name: 'Bức tranh "Cảnh đồng bát"',
    origin: 'Hội An',
    period: 'Thế kỷ XIX',
    description:
      'Tranh dân gian Đông Hồ về cảnh nông nghiệp — minh họa đời sống sản xuất và bản sắc văn hóa Việt Nam qua màu sắc tươi sáng, chủ đề gần gũi.',
    category: 'Nghệ thuật',
    tone: 'tim',
    image: '/images/museum/tranh-dong-ho.jpg',
  },
  {
    id: 'xa-duong-thoi-ly',
    name: 'Xà cừ chạm khắc cung đình',
    origin: 'Huế',
    period: 'Thời nhà Nguyễn',
    description:
      'Hiện vật chạm khắc tinh xảo từ xà cừ với hình rồng, phượng — sản phẩm mỹ nghệ cung đình đạt đỉnh cao thời Nguyễn.',
    category: 'Nghệ thuật',
    tone: 'hong',
    image: '/images/museum/xa-cu-hue.jpg',
  },
];

export const lessons: Lesson[] = [
  { id: 'l1', title: 'Văn Lang và Âu Lạc — thuở ban sơ', period: 'Thời kỳ dựng nước', level: 'Cơ bản', duration: '45 phút', description: 'Văn hóa Đông Sơn, các vua Hùng và nhà nước Âu Lạc — nền móng của lịch sử dân tộc.' },
  { id: 'l2', title: 'Thời kỳ Bắc thuộc — hơn 1.000 năm', period: 'Thời kỳ Bắc thuộc', level: 'Cơ bản', duration: '60 phút', description: 'Những cuộc khởi nghĩa chống đô hộ và trận Bạch Đằng 938 vĩ đại.' },
  { id: 'l3', title: 'Nhà Lý – mở đầu kỷ nguyên Thăng Long', period: 'Thời Lý – Trần', level: 'Cơ bản', duration: '50 phút', description: 'Dời đô, Lý Thường Kiệt và chiến thắng Như Nguyệt.' },
  { id: 'l4', title: 'Ba lần đại thắng quân Nguyên – Mông', period: 'Thời Lý – Trần', level: 'Nâng cao', duration: '75 phút', description: 'Chiến thuật "vườn không nhà trống" của Trần Hưng Đạo và bài học quân sự.' },
  { id: 'l5', title: 'Khởi nghĩa Lam Sơn và nhà Hậu Lê', period: 'Thời Lê', level: 'Nâng cao', duration: '70 phút', description: 'Lê Lợi – Nguyễn Trãi, Bình Ngô đại cáo và Quốc triều hình luật.' },
  { id: 'l6', title: 'Khởi nghĩa Tây Sơn — thiên tài quân sự', period: 'Thời Tây Sơn – Nguyễn', level: 'Nâng cao', duration: '65 phút', description: 'Quang Trung – Nguyễn Huệ, Rạch Gầm và chiến thắng Ngọc Hồi – Đống Đa.' },
  { id: 'l7', title: 'Gần một thế kỷ Pháp thuộc', period: 'Thời Pháp thuộc', level: 'Cơ bản', duration: '80 phút', description: 'Xâm lược, bóc lột và các phong trào yêu nước chống thực dân.' },
  { id: 'l8', title: 'Từ Tuyên ngôn Độc lập đến 1975', period: '1945 – 1975', level: 'Cơ bản', duration: '90 phút', description: 'Cách mạng Tháng Tám, Điện Biên Phủ và Đại thắng Mùa xuân.' },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Ai là vị vua đầu tiên của nước Việt Nam trong lịch sử?',
    options: ['Ngô Quyền', 'Đinh Bộ Lĩnh', 'Lý Công Uẩn', 'Lê Lợi'],
    answer: 1,
    explanation: 'Vua Đinh Bộ Lĩnh (Đinh Tiên Hoàng) lên ngôi năm 968, là hoàng đế đầu tiên của nước Đại Cồ Việt.',
  },
  {
    id: 2,
    question: 'Trận Bạch Đằng năm 938 chấm dứt thời kỳ nào của lịch sử Việt Nam?',
    options: ['Thời kỳ dựng nước', 'Thời kỳ Bắc thuộc', 'Thời Lê sơ', 'Thời Pháp thuộc'],
    answer: 1,
    explanation: 'Ngô Quyền đại thắng quân Nam Hán trên sông Bạch Đằng năm 938, kết thúc hơn 1.000 năm Bắc thuộc.',
  },
  {
    id: 3,
    question: 'Vị danh tướng nào chỉ huy quân dân Đại Việt ba lần đánh bại quân Nguyên – Mông?',
    options: ['Lý Thường Kiệt', 'Trần Hưng Đạo', 'Quang Trung', 'Nguyễn Trãi'],
    answer: 1,
    explanation: 'Trần Hưng Đạo (Trần Quốc Tuấn) là tổng soái ba lần đại thắng trong các trận 1258, 1285, 1288.',
  },
  {
    id: 4,
    question: 'Chiến thắng Ngọc Hồi – Đống Đa năm 1789 do ai chỉ huy?',
    options: ['Lê Lợi', 'Nguyễn Huệ (Quang Trung)', 'Trần Hưng Đạo', 'Nguyễn Ánh'],
    answer: 1,
    explanation: 'Quang Trung – Nguyễn Huệ chỉ trong 5 ngày Tết đã đại phá 29 vạn quân Thanh, giải phóng Thăng Long.',
  },
  {
    id: 5,
    question: 'Bản "Bình Ngô đại cáo" được viết bởi ai?',
    options: ['Lê Lợi', 'Nguyễn Trãi', 'Trần Hưng Đạo', 'Phan Châu Trinh'],
    answer: 1,
    explanation: 'Nguyễn Trãi là tác giả Bình Ngô đại cáo — bản tuyên ngôn độc lập đầu tiên của dân tộc năm 1428.',
  },
  {
    id: 6,
    question: 'Năm 1954, chiến thắng Điện Biên Phủ buộc thực dân nào ký hiệp định?',
    options: ['Thực dân Anh', 'Thực dân Pháp', 'Thực dân Mỹ', 'Thực dân Nhật'],
    answer: 1,
    explanation: 'Chiến thắng Điện Biên Phủ buộc Pháp ký Hiệp định Giơ-ne-vơ, chấm dứt chiến tranh Đông Dương.',
  },
];

export const aiFaq = [
  {
    q: 'Ai đã đánh bại quân Nguyên – Mông ba lần?',
    a: 'Trần Hưng Đạo (Trần Quốc Tuấn) — danh tướng nhà Trần, chỉ huy ba lần đại thắng trong các trận Bạch Đằng (1288), Chương Dương, Hàm Tử. Ông nổi tiếng với chiến thuật "vườn không nhà trống" huy động toàn dân.',
  },
  {
    q: 'Vì sao gọi là "Lê Lợi trả gươm"?',
    a: 'Truyền thuyết kể rằng sau khi đánh đuổi quân Minh và giành độc lập, vua Lê Lợi nhặt được gươm thần do rùa thần Linh Quang trao cho ông dùng đánh giặc, rồi trả lại cho rùa — tượng trưng cho việc đặt lợi ích dân tộc trên quyền lực cá nhân.',
  },
  {
    q: 'Trận Bạch Đằng 938 diễn ra như thế nào?',
    a: 'Ngô Quyền cho đóng cọc gỗ trên sông Bạch Đằng khi triều lên. Thủy triều rút, tàu quân Nam Hán mắc cạn trên cọc, bị quân ta tấn công tiêu diệt — kết thúc hơn 1.000 năm Bắc thuộc.',
  },
  {
    q: 'Quang Trung – Nguyễn Huệ là ai?',
    a: 'Là thủ lĩnh tối cao của khởi nghĩa Tây Sơn, hoàng đế Quang Trung. Ông đại phá 5 vạn quân Xiêm (1785) và 29 vạn quân Thanh (1789) trong chiến thắng Ngọc Hồi – Đống Đa.',
  },
  {
    q: 'Đại thắng Mùa xuân 1975 có ý nghĩa gì?',
    a: 'Chiến dịch kết thúc 30/4/1975, giải phóng hoàn toàn miền Nam, thống nhất non sông sau 30 năm chiến đấu gian khổ chống thực dân và chiến tranh.',
  },
];