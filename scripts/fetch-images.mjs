// Tải ảnh lịch sử Việt Nam từ Wikimedia Commons (API công khai).
// Ghi metadata (tiêu đề, tác giả, giấy phép) ra scripts/image-results.json
// để sinh src/data/imageLibrary.ts.
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project)';

// q: mảng từ khóa thử lần lượt; width: chiều rộng thumbnail mong muốn
const ITEMS = [
  { key: 'hero-main', dir: 'hero', slug: 'hero-main', width: 1920, q: ['Thành nhà Hồ', 'Trống đồng Đông Sơn', 'Hoàng thành Thăng Long'] },
  { key: 'p-dung-nuoc', dir: 'periods', slug: 'thoi-ky-dung-nuoc', width: 1400, q: ['Đông Sơn culture drum', 'Trống đồng'] },
  { key: 'p-bac-thuoc', dir: 'periods', slug: 'thoi-ky-bac-thuoc', width: 1400, q: ['Hai Bà Trưng temple', 'Hai Bà Trưng'] },
  { key: 'p-ngo-dinh-le', dir: 'periods', slug: 'thoi-ngo-dinh-tien-le', width: 1400, q: ['Cố đô Hoa Lư', 'Tràng An', 'Tam Cốc'] },
  { key: 'p-ly-tran', dir: 'periods', slug: 'thoi-ly-tran', width: 1400, q: ['Hoàng thành Thăng Long', 'Temple of Literature Hanoi'] },
  { key: 'p-le', dir: 'periods', slug: 'thoi-le', width: 1400, q: ['Văn Miếu Quốc Tử Giám', 'Temple of Literature Hanoi', 'Văn Miếu'] },
  { key: 'p-mac-trinh-nguyen', dir: 'periods', slug: 'thoi-mac-trinh-nguyen', width: 1400, q: ['Chùa Dâu', 'Chùa Keo', 'Đình Bảng'] },
  { key: 'p-tay-son', dir: 'periods', slug: 'thoi-tay-son-nguyen', width: 1400, q: ['Quang Trung emperor statue', 'Nguyễn Huệ', 'Tây Sơn'] },
  { key: 'p-phap-thuoc', dir: 'periods', slug: 'thoi-phap-thuoc', width: 1400, q: ['Hanoi old street 1920', 'Hanoi 1900', 'Đông Kinh Nghĩa Thục'] },
  { key: 'p-1945-1975', dir: 'periods', slug: 'lich-su-1945-1975', width: 1400, q: ['Điện Biên Phủ', 'Bến xe Điện Biên'] },
  { key: 'p-1975-nay', dir: 'periods', slug: 'viet-nam-tu-1975-den-nay', width: 1400, q: ['Hanoi Vietnam modern', 'Hồ Hoàn Kiếm', 'Bitexco'] },
  { key: 'f-hai-ba-trung', dir: 'figures', slug: 'hai-ba-trung', width: 1200, q: ['Hai Bà Trưng statue', 'Tượng Hai Bà Trưng'] },
  { key: 'f-tran-hung-dao', dir: 'figures', slug: 'tran-hung-dao', width: 1200, q: ['Trần Hưng Đạo statue', 'Tran Hung Dao'] },
  { key: 'f-ly-thuong-kiet', dir: 'figures', slug: 'ly-thuong-kiet', width: 1200, q: ['Lý Thường Kiệt statue', 'Ly Thuong Kiet'] },
  { key: 'f-quang-trung', dir: 'figures', slug: 'quang-trung-nguyen-hue', width: 1200, q: ['Nguyễn Huệ Quang Trung', 'Quang Trung emperor'] },
  { key: 'f-le-loi', dir: 'figures', slug: 'le-loi', width: 1200, q: ['Lê Lợi statue', 'Le Loi statue'] },
  { key: 'f-ngo-quyen', dir: 'figures', slug: 'ngo-quyen', width: 1200, q: ['Ngô Quyền statue', 'Ngo Quyen'] },
  { key: 'f-ho-chi-minh', dir: 'figures', slug: 'ho-chi-minh', width: 1200, q: ['Hồ Chí Minh portrait', 'Ho Chi Minh 1946'] },
  { key: 'f-nguyen-trai', dir: 'figures', slug: 'nguyen-trai', width: 1200, q: ['Nguyễn Trãi statue', 'Nguyen Trai'] },
  { key: 'm-trong-ngoc-lu', dir: 'museum', slug: 'trong-dong-ngoc-lu', width: 1400, q: ['Trống đồng Ngọc Lũ', 'Ngoc Lu drum'] },
  { key: 'm-trong-dong', dir: 'museum', slug: 'trong-dong-dong-son', width: 1400, q: ['Đông Sơn drum', 'Dong Son Bronze Drum'] },
  { key: 'm-bia-do-ton', dir: 'museum', slug: 'bia-do-ton', width: 1400, q: ['Bia Đô Tôn', 'Đô Tôn stele'] },
  { key: 'm-mau-lieu-hanh', dir: 'museum', slug: 'tuong-mau-lieu-hanh', width: 1400, q: ['Mẫu Liễu Hạnh statue', 'Lieu Hanh'] },
  { key: 'm-chuong-keo', dir: 'museum', slug: 'chuong-chua-keo', width: 1400, q: ['Chuông chùa Keo', 'Chua Keo bell'] },
  { key: 'm-gom-hoa-lam', dir: 'museum', slug: 'gom-hoa-lam-thang-long', width: 1400, q: ['Gốm hoa lam cổ', 'Vietnamese blue and white ceramic'] },
  { key: 'm-bia-khue-van', dir: 'museum', slug: 'bia-khue-van-cac', width: 1400, q: ['Khuê Văn Các', 'Khue Van Cac'] },
  { key: 'm-yen-the', dir: 'museum', slug: 'khoi-nghia-yen-the', width: 1400, q: ['Khởi nghĩa Yên Thế', 'Yen The uprising', 'Hoàng Hoa Thám'] },
  { key: 'm-dien-bien-phu', dir: 'museum', slug: 'anh-tu-lieu-dien-bien-phu', width: 1400, q: ['Điện Biên Phủ 1954', 'Dien Bien Phu battle'] },
  { key: 'm-tranh-dong-ho', dir: 'museum', slug: 'tranh-dong-ho', width: 1400, q: ['Tranh Đông Hồ', 'Dong Ho painting'] },
  { key: 'm-xa-cu', dir: 'museum', slug: 'xa-cu-hue', width: 1400, q: ['Ngọc tỷ Huế', 'Xà cừ Huế', 'mother of pearl carving Hue'] },
  { key: 'l-hoang-thanh', dir: 'landmarks', slug: 'hoang-thanh-thang-long', width: 1400, q: ['Hoàng thành Thăng Long', 'Imperial Citadel Thang Long'] },
  { key: 'l-van-mieu', dir: 'landmarks', slug: 'van-mieu-quoc-tu-giam', width: 1400, q: ['Temple of Literature Hanoi', 'Văn Miếu'] },
  { key: 'l-chua-mot-cot', dir: 'landmarks', slug: 'chua-mot-cot', width: 1400, q: ['Chùa Một Cột', 'One Pillar Pagoda'] },
  { key: 'l-co-do-hue', dir: 'landmarks', slug: 'co-do-hue', width: 1400, q: ['Hue Imperial City', 'Kinh thành Huế', 'Cố đô Huế'] },
  { key: 'l-thanh-nha-ho', dir: 'landmarks', slug: 'thanh-nha-ho', width: 1400, q: ['Thành nhà Hồ', "Ho dynasty's citadel"] },
  { key: 'l-den-tran', dir: 'landmarks', slug: 'den-tran-nam-dinh', width: 1400, q: ['Đền Trần Nam Định', 'Tran temple Nam Dinh'] },
  { key: 'l-chua-keo', dir: 'landmarks', slug: 'chua-keo-thai-binh', width: 1400, q: ['Chùa Keo Thái Bình', 'Chua Keo'] },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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
    if (res.status === 429) {
      await sleep(4000 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`API ${res.status} for "${q}"`);
    const data = await res.json();
    const pages = Object.values(data.query?.pages ?? {});
    return pages
      .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
      .filter((p) => p.info && /^image\/(jpeg|png|webp)$/.test(p.info.mime) && p.info.width >= 700)
      .sort((a, b) => b.info.width * b.info.height - a.info.width * a.info.height);
  }
  throw new Error(`rate-limited "${q}"`);
}

function clean(s) {
  return (s ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300);
}

async function main() {
  const prevPath = join(ROOT, 'scripts', 'image-results.json');
  const results = existsSync(prevPath) ? JSON.parse(readFileSync(prevPath, 'utf8')) : [];
  const doneKeys = new Set(results.filter((r) => r.found).map((r) => r.key));

  for (const item of ITEMS) {
    if (doneKeys.has(item.key)) continue;
    const outPath = join(ROOT, 'public', 'images', item.dir, `${item.slug}.jpg`);
    try {
      let best = null;
      let usedQ = '';
      for (const q of item.q) {
        const candidates = await searchFile(q);
        if (candidates.length) {
          best = candidates[0];
          usedQ = q;
          break;
        }
        await sleep(1200);
      }
      if (!best) {
        console.log(`NONE ${item.key} :: ${item.q.join(' | ')}`);
        results.push({ key: item.key, slug: item.slug, dir: item.dir, found: false, query: item.q });
        continue;
      }
      const ii = best.info;
      const meta = ii.extmetadata ?? {};
      const alreadyHave = existsSync(outPath) && statSync(outPath).size > 20000;
      let bytes = 0;
      if (alreadyHave) {
        bytes = statSync(outPath).size;
        console.log(`HAVE ${item.key} (metadata only)`);
      } else {
        const thumbUrl = ii.thumburl || ii.url;
        const imgRes = await fetch(thumbUrl, { headers: { 'User-Agent': UA } });
        if (!imgRes.ok) throw new Error(`img ${imgRes.status}`);
        const buf = Buffer.from(await imgRes.arrayBuffer());
        if (buf.length < 15000) throw new Error('file too small');
        mkdirSync(join(ROOT, 'public', 'images', item.dir), { recursive: true });
        writeFileSync(outPath, buf);
        bytes = buf.length;
      }
      const rec = {
        key: item.key,
        slug: item.slug,
        dir: item.dir,
        found: true,
        file: `/images/${item.dir}/${item.slug}.jpg`,
        bytes,
        title: clean(best.title.replace(/^File:/, '')),
        description: clean(meta.ImageDescription?.value),
        author: clean(meta.Artist?.value),
        license: meta.LicenseShortName?.value ?? '',
        licenseUrl: meta.LicenseUrl?.value ?? '',
        sourcePage: ii.descriptionurl,
        sourceFileUrl: ii.url,
        width: ii.width,
        height: ii.height,
        query: usedQ,
      };
      results.push(rec);
      console.log(`OK   ${item.key} -> ${rec.title} [${rec.license}] ${(bytes / 1024).toFixed(0)}KB`);
      await sleep(1500);
    } catch (e) {
      console.log(`FAIL ${item.key}: ${e.message}`);
      results.push({ key: item.key, slug: item.slug, dir: item.dir, found: false, query: item.q, error: e.message });
      await sleep(3000);
    }
  }
  writeFileSync(prevPath, JSON.stringify(results, null, 2));
  console.log(`DONE found=${results.filter((r) => r.found).length}/${results.length}`);
}

main();
