import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function add(file, keyField, regexField, map) {
  const p = join(ROOT, 'src', 'data', file);
  let c = readFileSync(p, 'utf8');
  let n = 0;
  for (const [key, img] of Object.entries(map)) {
    const re = new RegExp(`(${keyField}: '${key}'[\\s\\S]*?${regexField}: '[^']*',)`);
    const m = c.match(re);
    if (!m) { console.log('NO MATCH', file, key); continue; }
    // chỉ thêm nếu block chưa có image
    const block = c.slice(m.index + m[0].length, m.index + m[0].length + 200);
    if (block.includes('image:')) { console.log('SKIP dup', file, key); continue; }
    c = c.replace(re, `$1\n    image: '${img}',`);
    n++;
  }
  writeFileSync(p, c);
  console.log(file, 'added', n);
}

add('periods.ts', 'slug', 'tone', {
  'thoi-ky-dung-nuoc': '/images/periods/thoi-ky-dung-nuoc.jpg',
  'thoi-ky-bac-thuoc': '/images/periods/thoi-ky-bac-thuoc.jpg',
  'thoi-ngo-dinh-tien-le': '/images/periods/thoi-ngo-dinh-tien-le.jpg',
  'thoi-ly-tran': '/images/periods/thoi-ly-tran.jpg',
  'thoi-le': '/images/periods/thoi-le.jpg',
  'thoi-mac-trinh-nguyen': '/images/periods/thoi-mac-trinh-nguyen.jpg',
  'thoi-tay-son-nguyen': '/images/periods/thoi-tay-son-nguyen.jpg',
  'thoi-phap-thuoc': '/images/periods/thoi-phap-thuoc.jpg',
  'lich-su-1945-1975': '/images/periods/lich-su-1945-1975.jpg',
  'viet-nam-tu-1975-den-nay': '/images/periods/viet-nam-tu-1975-den-nay.png',
});

add('figures.ts', 'slug', 'era', {
  'hai-ba-trung': '/images/figures/hai-ba-trung.jpg',
  'tran-hung-dao': '/images/figures/tran-hung-dao.jpg',
  'ly-thuong-kiet': '/images/figures/ly-thuong-kiet.jpg',
  'quang-trung-nguyen-hue': '/images/figures/quang-trung-nguyen-hue.jpg',
  'le-loi': '/images/figures/le-loi.jpg',
  'ngo-quyen': '/images/figures/ngo-quyen.jpg',
  'ho-chi-minh': '/images/figures/ho-chi-minh.jpg',
  'nguyen-trai': '/images/figures/nguyen-trai.jpg',
});
