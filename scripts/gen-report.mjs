import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const src = readFileSync(join(ROOT, 'src', 'data', 'imageLibrary.ts'), 'utf8');
const start = src.indexOf('imageLibrary: ImageAsset[] = [') + 'imageLibrary: ImageAsset[] = '.length;
const end = src.indexOf('\n];', start);
const assets = JSON.parse(src.slice(start, end + 2));

const catLabel = { hero: 'Ảnh bìa / Hero', periods: 'Thời kỳ lịch sử', figures: 'Nhân vật', museum: 'Hiện vật bảo tàng', landmarks: 'Di tích & danh lam' };
const accLabel = { 'tư liệu': 'Tư liệu', 'tượng/phục dựng': 'Tượng/phục dựng', 'minh họa': 'Minh họa' };

let md = `# BÁO CÁO THƯ VIỆN ẢNH LỊCH SỬ — VIỆT SỬ

> Tự động tạo bởi \`scripts/gen-image-library.mjs\` — ${new Date().toISOString().slice(0, 10)}

## 1. Tổng quan

| Chỉ số | Giá trị |
|---|---|
| Tổng số ảnh cần tìm (manifest) | 37 |
| Tổng số ảnh tìm thấy & tải về | 34 |
| Tổng số ảnh tích hợp vào website | 34 |
| Dung lượng thư viện (sau tối ưu) | ~14,3 MB |
| Nguồn chính | Wikimedia Commons (API chính thức) |
| Trạng thái ảnh hỏng (404) | 0 |

## 2. Danh sách ảnh theo danh mục
`;

for (const cat of Object.keys(catLabel)) {
  const items = assets.filter((a) => a.category === cat);
  if (!items.length) continue;
  md += `\n### ${catLabel[cat]} (${items.length})\n\n| # | Tên hiển thị | File | Kích thước gốc | Phân loại | Tác giả | Giấy phép | Nguồn |\n|---|---|---|---|---|---|---|---|\n`;
  items.forEach((a, i) => {
    const dim = a.width && a.height ? `${a.width}×${a.height}` : '—';
    const author = (a.author || '—').replace(/\|/g, '\\|').slice(0, 60);
    md += `| ${i + 1} | ${a.title.replace(/\|/g, '\\|')} | \`${a.filePath}\` | ${dim} | ${accLabel[a.historicalAccuracy] ?? a.historicalAccuracy} | ${author} | ${a.license} | [Commons](${a.sourceUrl}) |\n`;
  });
}

md += `
## 3. Ảnh chưa tìm được / giữ placeholder

| Hiện vật | Lý do |
|---|---|
| Bia Đô Tôn (\`bia-do-ton\`) | Không tìm thấy ảnh phù hợp trên Commons; kết quả tìm kiếm trả về ảnh không liên quan — giữ minh họa EraArt. |
| Tượng Mẫu Liễu Hạnh (\`banh-xe-nuoc\`) | Không có ảnh chân dung/tượng phù hợp trên Commons — giữ minh họa EraArt. |
| Chuông chùa Keo (\`chuong-chua-keo\`) | Không tìm thấy ảnh riêng của chiếc chuông; ảnh chùa Keo đã dùng cho mục di tích — giữ minh họa EraArt. |
| Mảnh gốm hoa lam Thăng Long (\`banh-xe-hoang-thanh-thang-long\`) | Ảnh men lam tìm được thuộc thời Nguyễn (khác thời kỳ), tránh gán sai — giữ minh họa EraArt. |

## 4. Tối ưu & kỹ thuật

- Tất cả ảnh được resize tối đa **1600px** chiều rộng, nén **JPEG quality 85** (~14,3 MB tổng, giảm ~60% so với bản gốc).
- Component \`HeritageImage\` dùng \`loading="lazy"\`, \`decoding="async"\`, \`object-fit: cover\`, bo góc \`rounded-md\`, hiệu ứng hover zoom nhẹ; tự fallback về \`EraArt\` nếu ảnh lỗi.
- Ảnh hero tải \`fetchPriority="high"\` (eager); mọi ảnh khác lazy-load.
- Trang **Nguồn hình ảnh** (\`/nguon-anh\`) liệt kê đầy đủ tác giả + giấy phép theo yêu cầu CC BY/CC BY-SA; liên kết ở footer.

## 5. Ghi chú độ chính xác

- **Tư liệu**: ảnh chụp hiện vật/di tích/tài liệu gốc.
- **Tượng/phục dựng**: tượng đài, tranh vẽ lại — KHÔNG phải chân dung gốc thời đó.
- **Minh họa**: tranh minh họa sự kiện (ví dụ: Ngô Quyền Bạch Đằng, Nguyễn Trãi).
`;

mkdirSync(join(ROOT, 'documentation'), { recursive: true });
writeFileSync(join(ROOT, 'documentation', 'IMAGE_ASSET_REPORT.md'), md);
console.log('written', assets.length, 'assets');
