// Đợt 2: tải lại các ảnh bị sai nội dung / chưa tìm được.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const ITEMS = [
  { key: 'f-le-loi', dir: 'figures', slug: 'le-loi', width: 1200, q: ['Lê Lợi', 'Vua Lê Lợi', 'Le Loi Vietnam king'] },
  { key: 'f-nguyen-trai', dir: 'figures', slug: 'nguyen-trai', width: 1200, q: ['Nguyễn Trãi', 'Nguyen Trai Vietnam', 'Tượng Nguyễn Trãi'] },
  { key: 'f-tran-hung-dao', dir: 'figures', slug: 'tran-hung-dao', width: 1200, q: ['Trần Hưng Đạo', 'Tượng Trần Hưng Đạo'] },
  { key: 'm-bia-do-ton', dir: 'museum', slug: 'bia-do-ton', width: 1400, q: ['Bia Đô Tôn', 'Đô Tôn', 'Văn bia Đô Tôn'] },
  { key: 'm-chuong-keo', dir: 'museum', slug: 'chuong-chua-keo', width: 1400, q: ['Chuông chùa Keo', 'Chuông Keo Thái Bình', 'Chùa Keo bell'] },
  { key: 'm-mau-lieu-hanh', dir: 'museum', slug: 'tuong-mau-lieu-hanh', width: 1400, q: ['Liễu Hạnh', 'Phủ Tiên Hương', 'Mẫu Liễu Hạnh'] },
  { key: 'm-gom-hoa-lam', dir: 'museum', slug: 'gom-hoa-lam-thang-long', width: 1400, q: ['Gốm Lam', 'Lam ceramic Vietnam', 'Blue and white ceramic Vietnam museum'] },
  { key: 'm-xa-cu', dir: 'museum', slug: 'xa-cu-hue', width: 1400, q: ['Xà cừ', 'Ngọc tỷ Huế', 'Mother of pearl inlay Vietnam'] },
  { key: 'm-trong-ngoc-lu', dir: 'museum', slug: 'trong-dong-ngoc-lu', width: 1400, q: ['Ngọc Lũ', 'Trống đồng Ngọc Lữ', 'Ngoc Lu drum'] },
  { key: 'l-den-tran', dir: 'landmarks', slug: 'den-tran-nam-dinh', width: 1400, q: ['Đền Trần', 'Den Tran Nam Dinh', 'Chùa Côn Sơn'] },
  { key: 'l-chua-keo', dir: 'landmarks', slug: 'chua-keo-thai-binh', width: 1400, q: ['Chùa Keo Vũ Thư', 'Keo Pagoda Thai Binh', 'Chùa Keo Thái Bình'] },
  { key: 'p-tay-son', dir: 'periods', slug: 'thoi-tay-son-nguyen', width: 1400, q: ['Tây Sơn dynasty', 'Đống Đa temple', 'Quang Trung'] },
  { key: 'p-phap-thuoc', dir: 'periods', slug: 'thoi-phap-thuoc', width: 1400, q: ['Chợ Bến Thành', 'Dinh Độc Lập', 'Hanoi 1930', 'Sài Gòn xưa'] },
  { key: 'p-1945-1975', dir: 'periods', slug: 'lich-su-1945-1975', width: 1400, q: ['Điện Biên Phủ 1954', 'Dien Bien Phu battle', 'Chiến dịch Điện Biên Phủ'] },
  { key: 'p-1975-nay', dir: 'periods', slug: 'viet-nam-tu-1975-den-nay', width: 1400, q: ['Bitexco', 'Hanoi skyline', 'Sông Hồng'] },
  { key: 'm-yen-the', dir: 'museum', slug: 'khoi-nghia-yen-the', width: 1400, q: ['Yên Thế', 'Hoàng Hoa Thám', 'Đền Yên Thế'] },
];

async function searchFile(q, retries = 3) {
  const url = new URL(API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrsearch', q);
  url.searchParams.set('gsrlimit', '12');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|extmetadata|mime');
  url.searchParams.set('iiurlwidth', '1600');
  for (let attempt = 0; attempt < retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) { await sleep(4000 * (attempt + 1)); continue; }
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = await res.json();
    return Object.values(data.query?.pages ?? {})
      .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
      .filter((p) => p.info && /^image\/(jpeg|png|webp)$/.test(p.info.mime) && p.info.width >= 700)
      .sort((a, b) => b.info.width * b.info.height - a.info.width * a.info.height);
  }
  throw new Error(`rate-limited "${q}"`);
}

function clean(s) {
  return (s ?? '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}

const results = [];
for (const item of ITEMS) {
  try {
    let best = null, usedQ = '';
    for (const q of item.q) {
      const c = await searchFile(q);
      if (c.length) { best = c[0]; usedQ = q; break; }
      await sleep(1200);
    }
    if (!best) { console.log(`NONE ${item.key}`); results.push({ key: item.key, found: false }); continue; }
    const ii = best.info;
    const imgRes = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
    if (!imgRes.ok) throw new Error(`img ${imgRes.status}`);
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 15000) throw new Error('too small');
    const outPath = join(ROOT, 'public', 'images', item.dir, `${item.slug}.jpg`);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, buf);
    const meta = ii.extmetadata ?? {};
    const rec = {
      key: item.key, slug: item.slug, dir: item.dir, found: true,
      file: `/images/${item.dir}/${item.slug}.jpg`, bytes: buf.length,
      title: clean(best.title.replace(/^File:/, '')),
      description: clean(meta.ImageDescription?.value),
      author: clean(meta.Artist?.value),
      license: meta.LicenseShortName?.value ?? '',
      licenseUrl: meta.LicenseUrl?.value ?? '',
      sourcePage: ii.descriptionurl, sourceFileUrl: ii.url,
      width: ii.width, height: ii.height, query: usedQ,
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
writeFileSync(join(ROOT, 'scripts', 'image-results-fix.json'), JSON.stringify(results, null, 2));
console.log('DONE', results.filter((r) => r.found).length, '/', results.length);
