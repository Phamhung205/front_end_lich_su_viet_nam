// Tải ảnh theo tên file Commons chính xác (đã kiểm chứng qua API/search).
import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// title: tên file trên Commons (không gồm "File:"); ext: đuôi file
const ITEMS = [
  { key: 'f-le-loi', dir: 'figures', slug: 'le-loi', width: 1200, file: 'Le Loi statue.JPG' },
  { key: 'f-nguyen-trai', dir: 'figures', slug: 'nguyen-trai', width: 1200, file: 'Nguyen Trai.jpg' },
  { key: 'f-tran-hung-dao', dir: 'figures', slug: 'tran-hung-dao', width: 1200, file: 'Hưng Đạo Vương Trần Quốc Tuấn.jpg' },
  { key: 'm-trong-ngoc-lu', dir: 'museum', slug: 'trong-dong-ngoc-lu', width: 1400, file: 'Ngoc Lu.jpg' },
  { key: 'm-yen-the', dir: 'museum', slug: 'khoi-nghia-yen-the', width: 1400, file: 'Yen-Thé - Pagode des Serments.jpg' },
  { key: 'm-gom-hoa-lam', dir: 'museum', slug: 'gom-hoa-lam-thang-long', width: 1400, file: 'Đọi men lam Huế.jpg' },
  { key: 'm-xa-cu', dir: 'museum', slug: 'xa-cu-hue', width: 1400, file: 'Bình phong khảm xà cừ.jpg' },
  { key: 'p-phap-thuoc', dir: 'periods', slug: 'thoi-phap-thuoc', width: 1400, file: 'Catinat Sai Gon DDXVN p51.jpg' },
  { key: 'p-1945-1975', dir: 'periods', slug: 'lich-su-1945-1975', width: 1400, file: 'Bản Tuyên ngôn độc lập của nước Việt Nam Dân chủ Cộng hòa. - Trung tâm Lưu trữ quốc gia III. Phông Phủ Thủ tướng, hồ sơ 586, tờ số 1 – 3.jpg' },
  { key: 'p-1975-nay', dir: 'periods', slug: 'viet-nam-tu-1975-den-nay', width: 1400, file: 'Cầu Rồng - Đà Nẵng.png' },
  { key: 'p-tay-son', dir: 'periods', slug: 'thoi-tay-son-nguyen', width: 1400, file: 'Tân phong An Nam quốc vương Nguyễn Quang Bình tượng đồ.jpg' },
  { key: 'l-den-tran', dir: 'landmarks', slug: 'den-tran-nam-dinh', width: 1400, file: 'Den Tran Nam Dinh.jpg' },
  { key: 'l-chua-keo', dir: 'landmarks', slug: 'chua-keo-thai-binh', width: 1400, file: 'Chua Keo 2.jpg' },
];

function clean(s) {
  return (s ?? '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}

const results = [];
for (const item of ITEMS) {
  try {
    const outPath = join(ROOT, 'public', 'images', item.dir, `${item.slug}.jpg`);
    if (existsSync(outPath) && statSync(outPath).size > 20000) {
      console.log(`HAVE ${item.key}`);
      continue;
    }
    const url = new URL(API);
    url.searchParams.set('action', 'query');
    url.searchParams.set('format', 'json');
    url.searchParams.set('titles', `File:${item.file}`);
    url.searchParams.set('prop', 'imageinfo');
    url.searchParams.set('iiprop', 'url|size|extmetadata|mime');
    url.searchParams.set('iiurlwidth', String(item.width));
    let res;
    for (let a = 0; a < 4; a++) {
      res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status !== 429) break;
      await sleep(4000 * (a + 1));
    }
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = await res.json();
    const page = Object.values(data.query?.pages ?? {})[0];
    const ii = page?.imageinfo?.[0];
    if (!ii) throw new Error('file not found: ' + item.file);
    const imgRes = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
    if (!imgRes.ok) throw new Error(`img ${imgRes.status}`);
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 15000) throw new Error('too small');
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, buf);
    const meta = ii.extmetadata ?? {};
    const rec = {
      key: item.key, slug: item.slug, dir: item.dir, found: true,
      file: `/images/${item.dir}/${item.slug}.jpg`, bytes: buf.length,
      title: clean((page.title || item.file).replace(/^File:/, '')),
      description: clean(meta.ImageDescription?.value),
      author: clean(meta.Artist?.value),
      license: meta.LicenseShortName?.value ?? '',
      licenseUrl: meta.LicenseUrl?.value ?? '',
      sourcePage: ii.descriptionurl, sourceFileUrl: ii.url,
      width: ii.width, height: ii.height,
    };
    results.push(rec);
    console.log(`OK ${item.key} -> ${rec.title} [${rec.license}] ${(buf.length / 1024) | 0}KB`);
    await sleep(1500);
  } catch (e) {
    console.log(`FAIL ${item.key}: ${e.message}`);
    results.push({ key: item.key, found: false, error: e.message });
    await sleep(3000);
  }
}
writeFileSync(join(ROOT, 'scripts', 'image-results-exact.json'), JSON.stringify(results, null, 2));
console.log('DONE', results.filter((r) => r.found).length, '/', results.length);
