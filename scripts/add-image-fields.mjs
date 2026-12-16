import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function addImage(file, keyField, map) {
  const p = join(ROOT, 'src', 'data', file);
  let c = readFileSync(p, 'utf8');
  let n = 0;
  for (const [key, img] of Object.entries(map)) {
    // tìm block chứa keyField: 'key' ... tone: '...' ,  rồi chèn image sau dấu phẩy của tone
    const keyRe = new RegExp(`(${keyField}: '${key}'[\\s\\S]*?tone: '(?:hong|vang|xanh|tim)',)`);
    if (keyRe.test(c)) {
      c = c.replace(keyRe, `$1\n    image: '${img}',`);
      n++;
    } else {
      console.log('NO MATCH', file, key);
    }
  }
  writeFileSync(p, c);
  console.log(file, 'added', n);
}

addImage('periods.ts', 'slug', {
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

// figures.ts không có trường tone — chèn image sau era
{
  const p = join(ROOT, 'src', 'data', 'figures.ts');
  let c = readFileSync(p, 'utf8');
  const map = {
    'hai-ba-trung': '/images/figures/hai-ba-trung.jpg',
    'tran-hung-dao': '/images/figures/tran-hung-dao.jpg',
    'ly-thuong-kiet': '/images/figures/ly-thuong-kiet.jpg',
    'quang-trung-nguyen-hue': '/images/figures/quang-trung-nguyen-hue.jpg',
    'le-loi': '/images/figures/le-loi.jpg',
    'ngo-quyen': '/images/figures/ngo-quyen.jpg',
    'ho-chi-minh': '/images/figures/ho-chi-minh.jpg',
    'nguyen-trai': '/images/figures/nguyen-trai.jpg',
  };
  let n = 0;
  for (const [key, img] of Object.entries(map)) {
    const re = new RegExp(`(slug: '${key}',[\\s\\S]*?era: '[^']*',)`);
    if (re.test(c)) {
      c = c.replace(re, `$1\n    image: '${img}',`);
      n++;
    } else console.log('NO MATCH figures', key);
  }
  writeFileSync(p, c);
  console.log('figures.ts added', n);
}

// museum.ts: tone đứng cuối object, không có field sau — chèn image sau tone
{
  const p = join(ROOT, 'src', 'data', 'museum.ts');
  let c = readFileSync(p, 'utf8');
  const map = {
    'bia-tu-lam': '/images/museum/bia-khue-van-cac.jpg',
    'thu-tu-binh-dinh': '/images/museum/khoi-nghia-yen-the.jpg',
    'anh-tu-dien-bien-phu': '/images/museum/anh-tu-lieu-dien-bien-phu.jpg',
    'bua-xuong-duoc': '/images/museum/tranh-dong-ho.jpg',
    'xa-duong-thoi-ly': '/images/museum/xa-cu-hue.jpg',
  };
  let n = 0;
  for (const [key, img] of Object.entries(map)) {
    const re = new RegExp(`(id: '${key}',[\\s\\S]*?tone: '(?:hong|vang|xanh|tim)',)`);
    if (re.test(c)) {
      c = c.replace(re, `$1\n    image: '${img}',`);
      n++;
    } else console.log('NO MATCH museum', key);
  }
  writeFileSync(p, c);
  console.log('museum.ts added', n);
}
