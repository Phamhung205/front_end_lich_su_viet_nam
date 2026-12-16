// Gộp image-results*.json -> src/data/imageLibrary.ts
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const load = (f, src) =>
  (existsSync(join(ROOT, 'scripts', f)) ? JSON.parse(readFileSync(join(ROOT, 'scripts', f), 'utf8')).map((r) => ({ ...r, _src: src })) : []);
const recs = [
  ...load('image-results.json', 'image-results.json'),
  ...load('image-results-fix.json', 'image-results-fix.json'),
  ...load('image-results-exact.json', 'image-results-exact.json'),
];

// ưu tiên: exact > fix > gốc (bản found đầu tiên)
const priority = { 'image-results-exact.json': 3, 'image-results-fix.json': 2, 'image-results.json': 1 };
const best = new Map();
for (const r of recs) {
  if (!r.found) continue;
  const pri = priority[r._src] ?? 1;
  const cur = best.get(r.key);
  if (!cur || pri > cur.pri) best.set(r.key, { ...r, pri });
}

// ghi đè thủ công: p-tay-son dùng Quang Trung statue 02 (tải tay, metadata dưới)
const MANUAL = {
  'p-tay-son': {
    title: 'Tượng đài Quang Trung tại Bảo tàng Quang Trung',
    author: 'Liftold / Phó Nháy (Wikimedia Commons)',
    license: 'CC BY-SA 3.0',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Quang_Trung_statue_02.jpg',
    description: 'Tượng Quang Trung – Nguyễn Huệ tại Bảo tàng Quang Trung, Bình Định.',
  },
};

// metadata tiếng Việt cho từng key
const VI = {
  'hero-main': { title: 'Thành nhà Hồ – di sản thế giới', alt: 'Thành nhà Hồ – pháo đài đá thế kỷ XIV', desc: 'Pháo đài đá duy nhất còn lại của Việt Nam, xây dựng thời nhà Hồ.', cat: 'landmarks', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
  'p-dung-nuoc': { title: 'Văn hóa Đông Sơn', alt: 'Trống đồng Đông Sơn – biểu tượng văn minh Việt cổ', desc: 'Trống đồng Đông Sơn với hoa văn tinh xảo, tiêu biểu nền văn minh kim khí.', cat: 'periods', period: 'Thời kỳ dựng nước', fig: '', ev: '', acc: 'tư liệu' },
  'p-bac-thuoc': { title: 'Đền thờ Hai Bà Trưng', alt: 'Đền thờ Hai Bà Trưng tại Mê Linh', desc: 'Nơi thờ phụng hai vị anh hùng khởi nghĩa năm 40.', cat: 'periods', period: 'Thời kỳ Bắc thuộc', fig: 'hai-ba-trung', ev: '', acc: 'tư liệu' },
  'p-ngo-dinh-le': { title: 'Cố đô Hoa Lư – Tràng An', alt: 'Phong cảnh Tràng An – vùng đất cố đô Hoa Lư', desc: 'Vùng non nước Tràng An thuộc cố đô Hoa Lư thời Đinh – Tiền Lê.', cat: 'periods', period: 'Thời Ngô – Đinh – Tiền Lê', fig: '', ev: '', acc: 'tư liệu' },
  'p-ly-tran': { title: 'Cổng Bắc Hoàng thành Thăng Long', alt: 'Cổng Bắc Hoàng thành Thăng Long', desc: 'Di tích kinh đô Thăng Long thời Lý – Trần, di sản UNESCO.', cat: 'periods', period: 'Thời Lý – Trần', fig: '', ev: '', acc: 'tư liệu' },
  'p-le': { title: 'Văn Miếu – Quốc Tử Giám', alt: 'Toàn cảnh Văn Miếu – Quốc Tử Giám', desc: 'Trường đại học đầu tiên của Việt Nam thời Lê sơ.', cat: 'periods', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
  'p-mac-trinh-nguyen': { title: 'Chùa Dâu', alt: 'Toàn cảnh chùa Dâu – ngôi chùa cổ nhất Bắc Bộ', desc: 'Kiến trúc Phật giáo lâu đời, tiêu biểu giai đoạn Lê trung hưng.', cat: 'periods', period: 'Thời Mạc – Trịnh – Nguyễn', fig: '', ev: '', acc: 'tư liệu' },
  'p-tay-son': { title: 'Tượng đài Quang Trung', alt: 'Tượng Quang Trung – Nguyễn Huệ tại Bảo tàng Quang Trung', desc: 'Tượng vị hoàng đế nhà Tây Sơn tại Bảo tàng Quang Trung, Bình Định.', cat: 'periods', period: 'Thời Tây Sơn – Nguyễn', fig: 'quang-trung-nguyen-hue', ev: '', acc: 'tượng/phục dựng' },
  'p-phap-thuoc': { title: 'Phố Catinat – Sài Gòn xưa', alt: 'Phố Catinat Sài Gòn thời Pháp thuộc', desc: 'Tư liệu đường phố Sài Gòn thời kỳ Pháp thuộc.', cat: 'periods', period: 'Thời Pháp thuộc', fig: '', ev: '', acc: 'tư liệu' },
  'p-1945-1975': { title: 'Bản Tuyên ngôn Độc lập 1945', alt: 'Bản Tuyên ngôn Độc lập của nước Việt Nam Dân chủ Cộng hòa', desc: 'Tư liệu gốc Tuyên ngôn Độc lập lưu trữ tại Trung tâm Lưu trữ quốc gia III.', cat: 'periods', period: 'Việt Nam 1945 – 1975', fig: 'ho-chi-minh', ev: 'Cách mạng Tháng Tám', acc: 'tư liệu' },
  'p-1975-nay': { title: 'Cầu Rồng – Đà Nẵng', alt: 'Cầu Rồng phun lửa tại Đà Nẵng', desc: 'Biểu tượng hiện đại của thành phố Đà Nẵng.', cat: 'periods', period: 'Việt Nam từ 1975 đến nay', fig: '', ev: '', acc: 'tư liệu' },
  'f-hai-ba-trung': { title: 'Tượng Hai Bà Trưng – Suối Tiên', alt: 'Tượng Hai Bà Trưng tại Khu du lịch Suối Tiên', desc: 'Tượng đài hai vị anh hùng khởi nghĩa năm 40.', cat: 'figures', period: '', fig: 'hai-ba-trung', ev: '', acc: 'tượng/phục dựng' },
  'f-tran-hung-dao': { title: 'Hưng Đạo Vương Trần Quốc Tuấn', alt: 'Chân dung Hưng Đạo Vương Trần Quốc Tuấn', desc: 'Chân dung danh tướng Trần Hưng Đạo (Trần Quốc Tuấn).', cat: 'figures', period: '', fig: 'tran-hung-dao', ev: '', acc: 'tượng/phục dựng' },
  'f-ly-thuong-kiet': { title: 'Tượng Lý Thường Kiệt', alt: 'Tượng Lý Thường Kiệt tại Bảo tàng Lịch sử Quân sự', desc: 'Tượng danh tướng thời Lý tại Bảo tàng Lịch sử Quân sự Việt Nam.', cat: 'figures', period: '', fig: 'ly-thuong-kiet', ev: '', acc: 'tượng/phục dựng' },
  'f-quang-trung': { title: 'Quang Trung – Nguyễn Huệ, Gò Đống Đa', alt: 'Tượng Quang Trung tại Gò Đống Đa', desc: 'Tượng đài Quang Trung tại khu di tích Gò Đống Đa.', cat: 'figures', period: '', fig: 'quang-trung-nguyen-hue', ev: 'Ngọc Hồi – Đống Đa', acc: 'tượng/phục dựng' },
  'f-le-loi': { title: 'Tượng Lê Lợi – Thanh Hóa', alt: 'Tượng Lê Lợi trước UBND tỉnh Thanh Hóa', desc: 'Tượng hoàng đế Lê Lợi, người sáng lập nhà Hậu Lê.', cat: 'figures', period: '', fig: 'le-loi', ev: 'Khởi nghĩa Lam Sơn', acc: 'tượng/phục dựng' },
  'f-ngo-quyen': { title: 'Ngô Quyền đại phá Nam Hán sông Bạch Đằng', alt: 'Minh họa Ngô Quyền đánh bại quân Nam Hán năm 938', desc: 'Tranh minh họa trận thủy chiến Bạch Đằng năm 938.', cat: 'figures', period: '', fig: 'ngo-quyen', ev: 'Bạch Đằng 938', acc: 'minh họa' },
  'f-ho-chi-minh': { title: 'Nguyễn Ái Quốc – Đại hội Marseille 1921', alt: 'Chân dung Nguyễn Ái Quốc (Hồ Chí Minh) năm 1921', desc: 'Ảnh tư liệu Bác Hồ dự Đại hội Cộng sản Quốc tế tại Marseille, 1921.', cat: 'figures', period: '', fig: 'ho-chi-minh', ev: '', acc: 'tư liệu' },
  'f-nguyen-trai': { title: 'Nguyễn Trãi', alt: 'Chân dung/tranh vẽ Nguyễn Trãi', desc: 'Hình ảnh Nguyễn Trãi — nhà chính trị, nhà văn kiệt xuất thời Lê sơ.', cat: 'figures', period: '', fig: 'nguyen-trai', ev: '', acc: 'minh họa' },
  'm-trong-ngoc-lu': { title: 'Trống đồng Ngọc Lũ', alt: 'Trống đồng Ngọc Lũ – bảo vật quốc gia', desc: 'Trống đồng Đông Sơn Ngọc Lũ trưng bày tại Bảo tàng Mỹ thuật Việt Nam.', cat: 'museum', period: 'Thời kỳ dựng nước', fig: '', ev: '', acc: 'tư liệu' },
  'm-trong-dong': { title: 'Trống đồng Đông Sơn', alt: 'Trống đồng Đông Sơn', desc: 'Một trong những mẫu trống đồng Đông Sơn tiêu biểu.', cat: 'museum', period: 'Thời kỳ dựng nước', fig: '', ev: '', acc: 'tư liệu' },
  'm-gom-hoa-lam': { title: 'Đọi men lam Huế', alt: 'Đọi sứ men lam thời Nguyễn tại Huế', desc: 'Hiện vật gốm sứ men lam thời Nguyễn triều.', cat: 'museum', period: 'Thời Tây Sơn – Nguyễn', fig: '', ev: '', acc: 'tư liệu' },
  'm-xa-cu': { title: 'Bình phong khảm xà cừ', alt: 'Bình phong gỗ khảm xà cừ', desc: 'Tác phẩm mỹ nghệ khảm xà cừ truyền thống.', cat: 'museum', period: 'Thời Tây Sơn – Nguyễn', fig: '', ev: '', acc: 'tư liệu' },
  'm-yen-the': { title: 'Đền thề Yên Thế xưa', alt: 'Ảnh tư liệu đền thề Yên Thế thời Pháp thuộc', desc: 'Ảnh tư liệu lịch sử vùng khởi nghĩa Yên Thế.', cat: 'museum', period: 'Thời Pháp thuộc', fig: '', ev: 'Khởi nghĩa Yên Thế', acc: 'tư liệu' },
  'm-dien-bien-phu': { title: 'Bản đồ chiến dịch Điện Biên Phủ', alt: 'Bản đồ trận địa trong hầm chỉ huy Điện Biên Phủ 1954', desc: 'Bản đồ tư liệu trận đánh Điện Biên Phủ năm 1954.', cat: 'museum', period: '1945 – 1975', fig: 'ho-chi-minh', ev: 'Điện Biên Phủ 1954', acc: 'tư liệu' },
  'm-tranh-dong-ho': { title: 'Tranh dân gian Đông Hồ', alt: 'Tranh Đông Hồ tại làng Đông Hồ', desc: 'Nghệ thuật tranh dân gian Đông Hồ nổi tiếng.', cat: 'museum', period: '', fig: '', ev: '', acc: 'tư liệu' },
  'm-bia-khue-van': { title: 'Khuê Văn Các – Văn Miếu', alt: 'Đài Khuê Văn Các tại Văn Miếu – Quốc Tử Giám', desc: 'Biểu tượng văn hóa – giáo dục Việt Nam.', cat: 'museum', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
  'l-hoang-thanh': { title: 'Hoàng thành Thăng Long', alt: 'Cổng Bắc Hoàng thành Thăng Long', desc: 'Di sản thế giới – kinh đô ngàn năm văn hiến.', cat: 'landmarks', period: 'Thời Lý – Trần', fig: '', ev: '', acc: 'tư liệu' },
  'l-van-mieu': { title: 'Văn Miếu – Quốc Tử Giám', alt: 'Cổng chính Văn Miếu – Quốc Tử Giám', desc: 'Trường đại học đầu tiên của Việt Nam.', cat: 'landmarks', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
  'l-chua-mot-cot': { title: 'Chùa Một Cột', alt: 'Chùa Một Cột Hà Nội', desc: 'Ngôi chùa biểu tượng của Hà Nội, kiến trúc thời Lý.', cat: 'landmarks', period: 'Thời Lý – Trần', fig: '', ev: '', acc: 'tư liệu' },
  'l-co-do-hue': { title: 'Kinh thành Huế', alt: 'Toàn cảnh Kinh thành Huế', desc: 'Di sản thế giới – cố đô triều Nguyễn.', cat: 'landmarks', period: 'Thời Tây Sơn – Nguyễn', fig: '', ev: '', acc: 'tư liệu' },
  'l-thanh-nha-ho': { title: 'Thành nhà Hồ', alt: 'Pháo đài đá Thành nhà Hồ', desc: 'Di sản thế giới – pháo đài đá thế kỷ XIV.', cat: 'landmarks', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
  'l-den-tran': { title: 'Đền Trần – Nam Định', alt: 'Đền Trần thờ các vua nhà Trần tại Nam Định', desc: 'Khu di tích đền Trần – nơi thờ phụng các vua nhà Trần.', cat: 'landmarks', period: 'Thời Lý – Trần', fig: 'tran-hung-dao', ev: '', acc: 'tư liệu' },
  'l-chua-keo': { title: 'Chùa Keo – Thái Bình', alt: 'Chùa Keo Thái Bình – ngôi chùa cổ gần 400 năm', desc: 'Di tích quốc gia đặc biệt với gác chuông gỗ cao nhất Việt Nam.', cat: 'landmarks', period: 'Thời Lê', fig: '', ev: '', acc: 'tư liệu' },
};

const assets = [];
for (const [key, vi] of Object.entries(VI)) {
  const r = best.get(key);
  const man = MANUAL[key];
  if (!r && !man) {
    console.log('MISSING', key);
    continue;
  }
  const file = vi.cat === 'hero' ? r?.file : r?.file;
  const path = r.file;
  assets.push({
    id: key,
    title: vi.title,
    category: vi.cat,
    filePath: path,
    alt: vi.alt,
    description: vi.desc,
    sourceName: 'Wikimedia Commons',
    sourceUrl: man?.sourcePage ?? r.sourcePage,
    author: cleanAuthor(man?.author ?? r.author),
    license: man?.license ?? r.license,
    licenseUrl: r.licenseUrl ?? '',
    historicalAccuracy: vi.acc,
    relatedPeriod: vi.period || undefined,
    relatedEvent: vi.ev || undefined,
    relatedFigure: vi.fig || undefined,
    width: r.width,
    height: r.height,
    bytes: r.bytes,
  });
}

function cleanAuthor(a) {
  return (a ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);
}

// ===== ẢNH MỞ RỘNG (batch) =====
const PERIOD_BY_PREFIX = {
  'x-dn': 'Thời kỳ dựng nước', 'x-bt': 'Thời kỳ Bắc thuộc', 'x-nd': 'Thời Ngô – Đinh – Tiền Lê',
  'x-lt': 'Thời Lý – Trần', 'x-le': 'Thời Lê', 'x-mt': 'Thời Mạc – Trịnh – Nguyễn',
  'x-ts': 'Thời Tây Sơn – Nguyễn', 'x-pt': 'Thời Pháp thuộc', 'x-45': 'Việt Nam 1945 – 1975',
  'x-nn': 'Việt Nam từ 1975 đến nay',
};
const FIGURE_BY_KEY = {
  'x-f-ngo-quyen': 'ngo-quyen', 'x-f-le-loi2': 'le-loi', 'x-f-quang-trung2': 'quang-trung-nguyen-hue',
  'x-f-ho-chi-minh2': 'ho-chi-minh', 'x-f-ly-thuong-kiet2': 'ly-thuong-kiet', 'x-f-tran-quoc-tuan': 'tran-hung-dao',
};
const PERIOD_NAMES = new Set(Object.values(PERIOD_BY_PREFIX));

function loadJsonl(f) {
  const p = join(ROOT, 'scripts', f);
  if (!existsSync(p)) return [];
  return readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}
const batchRecs = [...loadJsonl('batch-results.jsonl'), ...loadJsonl('batch-results2.jsonl')];
const batchBest = new Map();
for (const r of batchRecs) {
  if (!r.found || !r.file) continue;
  const fp = join(ROOT, 'public', r.file.replace(/^\//, ''));
  if (!existsSync(fp)) continue; // file đã bị loại
  batchBest.set(r.key, r); // bản sau ghi đè bản trước
}
for (const [key, r] of batchBest) {
  const prefix = key.split('-').slice(0, 2).join('-');
  const period = PERIOD_BY_PREFIX[prefix];
  const isFigure = key.startsWith('x-f-');
  assets.push({
    id: key,
    title: r.title || key,
    category: r.dir,
    filePath: r.file,
    alt: r.title || key,
    description: r.description || `Tư liệu hình ảnh: ${r.title || key}`,
    sourceName: 'Wikimedia Commons',
    sourceUrl: r.sourcePage || '',
    author: cleanAuthor(r.author),
    license: r.license || '',
    licenseUrl: r.licenseUrl || '',
    historicalAccuracy: r.verified === false ? 'tư liệu' : 'tư liệu',
    relatedPeriod: period && PERIOD_NAMES.has(period) ? period : undefined,
    relatedFigure: FIGURE_BY_KEY[key],
    width: r.width,
    height: r.height,
    bytes: r.bytes,
  });
}
console.log('batch assets added:', batchBest.size);

const ts = `// THƯ VIỆN ẢNH LỊCH SỬ — tự động sinh bởi scripts/gen-image-library.mjs
// Nguồn: Wikimedia Commons. Xem documentation/IMAGE_ASSET_REPORT.md để biết chi tiết giấy phép.

export interface ImageAsset {
  id: string;
  title: string;
  category: string;
  filePath: string;
  alt: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
  historicalAccuracy: 'tư liệu' | 'tượng/phục dựng' | 'minh họa';
  relatedPeriod?: string;
  relatedEvent?: string;
  relatedFigure?: string;
  width?: number;
  height?: number;
  bytes?: number;
}

export const imageLibrary: ImageAsset[] = ${JSON.stringify(assets, null, 2)};

export function getImageByKey(key: string): ImageAsset | undefined {
  return imageLibrary.find((i) => i.id === key);
}

export function getImageByPath(path: string): ImageAsset | undefined {
  return imageLibrary.find((i) => i.filePath === path);
}

export function imagesByCategory(cat: string): ImageAsset[] {
  return imageLibrary.filter((i) => i.category === cat);
}
`;

writeFileSync(join(ROOT, 'src', 'data', 'imageLibrary.ts'), ts);
console.log('WROTE', assets.length, 'assets');
console.log('total bytes', assets.reduce((s, a) => s + (a.bytes ?? 0), 0));
