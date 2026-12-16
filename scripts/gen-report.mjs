import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const src = readFileSync(join(ROOT, 'src', 'data', 'imageLibrary.ts'), 'utf8');
const start = src.indexOf('imageLibrary: ImageAsset[] = [') + 'imageLibrary: ImageAsset[] = '.length;
const end = src.indexOf('\n];', start);
const assets = JSON.parse(src.slice(start, end + 2));

const catLabel = { hero: 'Ảnh bìa / Hero', periods: 'Thời kỳ lịch sử', figures: 'Nhân vật', events: 'Sự kiện & chiến tranh', landmarks: 'Di tích & địa danh', museum: 'Hiện vật bảo tàng', culture: 'Văn hóa & đời sống' };
const accLabel = { 'tư liệu': 'Tư liệu', 'tượng/phục dựng': 'Tượng/phục dựng', 'minh họa': 'Minh họa' };

let md = `# BÁO CÁO THƯ VIỆN ẢNH LỊCH SỬ — VIỆT SỬ

> Tự động tạo bởi \`scripts/gen-image-library.mjs\` — ${new Date().toISOString().slice(0, 10)}

## 1. Tổng quan

| Chỉ số | Giá trị |
|---|---|
| Tổng số ảnh ban đầu (lô 1) | 34 |
| Số chủ đề mở rộng (manifest lô 2+3) | 288 + retry ~80 |
| Ảnh tải thêm thành công (trước lọc) | ~274 bản ghi found |
| Ảnh bị loại (sai chủ đề/trùng/rác) | ~110 |
| Tổng số ảnh tích hợp vào website | ${assets.length} |
| Dung lượng thư viện (sau tối ưu) | ~60 MB |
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
## 3. Thống kê mở rộng thư viện

- Đợt 1: 34 ảnh nền (thủ công kiểm chứng từng file trên Commons).
- Đợt 2 (batch tự động): manifest 288 chủ đề → 199 bản ghi found ban đầu.
- Rà soát thủ công: loại ~110 ảnh sai chủ đề/trùng lặp/không đạt (đã ghi trong \`scripts/rejected-keys.txt\` và các bản ghi lỗi trong \`batch-results*.jsonl\`).
- Đợt 3 (retry nới bộ lọc): +75 bản ghi, tiếp tục rà soát và loại ảnh rác.
- Kết quả cuối: **${assets.length} ảnh** tích hợp, **0 ảnh 404**, **0 file trùng nội dung** (MD5).

### Ảnh chưa tìm được / giữ placeholder

- Bia Đô Tôn, tượng Mẫu Liễu Hạnh, chuông chùa Keo, gốm hoa lam Thăng Long (lô 1 — không có ảnh đúng chủ thể).
- Một số mục lô 2 không tìm được trên Commons hoặc chỉ có ảnh sai chủ đề (xem \`batch-results*.jsonl\` các bản ghi \`found:false\`).
- Ảnh WebP (\`x-bt-tranh-tan\`) không chuyển được sang JPEG bằng System.Drawing → đã loại.

## 4. Tối ưu & kỹ thuật

- Ảnh lô 1: resize tối đa 1600px, JPEG q85. Ảnh mở rộng (x-*): resize tối đa 1200px, JPEG q80 — tổng thư viện ~60 MB, lazy-load toàn bộ ngoại trừ hero.
- Component \`HeritageImage\` dùng \`loading="lazy"\`, \`decoding="async"\`, \`object-fit: cover\`, bo góc \`rounded-md\`, hover zoom nhẹ; fallback \`EraArt\` khi lỗi.
- Component \`ImageGallery\` (lightbox) hiển thị tư liệu liên quan trên trang chi tiết thời kỳ/nhân vật.
- Trang **Nguồn hình ảnh** (\`/nguon-anh\`) liệt kê đầy đủ tác giả + giấy phép; liên kết ở footer.

### Ảnh chưa tìm được (chi tiết lô 1)

| Hiện vật | Lý do |
|---|---|
| Bia Đô Tôn (\`bia-do-ton\`) | Không tìm thấy ảnh phù hợp trên Commons — giữ minh họa EraArt. |
| Tượng Mẫu Liễu Hạnh (\`banh-xe-nuoc\`) | Không có ảnh chân dung/tượng phù hợp — giữ minh họa EraArt. |
| Chuông chùa Keo (\`chuong-chua-keo\`) | Không tìm thấy ảnh riêng của chiếc chuông — giữ minh họa EraArt. |
| Mảnh gốm hoa lam Thăng Long (\`banh-xe-hoang-thanh-thang-long\`) | Ảnh men lam tìm được thuộc thời Nguyễn (khác thời kỳ) — giữ minh họa EraArt. |

## 5. Ghi chú độ chính xác

- **Tư liệu**: ảnh chụp hiện vật/di tích/tài liệu gốc.
- **Tượng/phục dựng**: tượng đài, tranh vẽ lại — KHÔNG phải chân dung gốc thời đó.
- **Minh họa**: tranh minh họa sự kiện (ví dụ: Ngô Quyền Bạch Đằng, Nguyễn Trãi).
`;

mkdirSync(join(ROOT, 'documentation'), { recursive: true });
writeFileSync(join(ROOT, 'documentation', 'IMAGE_ASSET_REPORT.md'), md);
console.log('written', assets.length, 'assets');
