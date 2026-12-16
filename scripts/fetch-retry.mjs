// Retry các mục chưa có ảnh: nới điều kiện must (chỉ còn blacklist), đánh dấu unverified để rà soát.
import { mkdirSync, appendFileSync, writeFileSync, existsSync, statSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXTRA_CLEAN } from './manifest-extra.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project)';
const OUT = join(ROOT, 'scripts', 'batch-results2.jsonl');
const DONE_PATH = join(ROOT, 'scripts', 'batch-done2.txt');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) => (s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

// keys cần retry: mọi key chưa found trong batch-results.jsonl
const prev = readFileSync(join(ROOT, 'scripts', 'batch-results.jsonl'), 'utf8')
  .split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const foundKeys = new Set(prev.filter((r) => r.found && r.file).map((r) => r.key));
const retryKeys = new Set(EXTRA_CLEAN.filter((i) => !foundKeys.has(i.key)).map((i) => i.key));
// các key đã tải nhưng bị loại vì sai nội dung — thử lại với truy vấn khác
const REJUNK = ['x-dn-van-lang','x-dn-hoang-ha','x-bt-trieu','x-bt-ly-bi','x-bt-mai-thuc-loan','x-bt-nuoc-au-lac','x-nd-hoa-lu','x-nd-le-hoan','x-nd-kinh-thanh','x-lt-thang-long','x-le-den-do','x-45-tu-lieu','x-45-chien-tranh','x-f-phung-hung','x-f-tran-nhan-tong','x-f-nguyen-sinh-cung','x-f-hoang-hoa-tham','x-f-vo-nguyen-giap','x-f-bui-thi-xuan','x-f-nguyen-hue','x-e-viet-bac','x-e-tet-mau-than','x-e-au-huu','x-e-doi-moi','x-e-xuan-dieu','x-e-truong-chinh','x-e-cham-pa','x-l-thanh-hoa','x-l-hatinh','x-l-quang-binh','x-l-an-giang','x-c-doi-song-thi','x-m-tien-co','x-f-hung-vuong','x-m-trong-dong-son'];
for (const k of REJUNK) retryKeys.add(k);
const doneKeys = new Set(existsSync(DONE_PATH) ? readFileSync(DONE_PATH, 'utf8').split('\n').filter(Boolean) : []);

const DENY = /university|motorbike|scout|mop|sevoflurane|yen gold|coin|banknote|logo|coat of arms|flag|quebec|zurich|ethiopia|banna|japan|euro|dollar|bank|stamp|envelope|province map|administrative|street|avenue|high school|school|chemist|pesticide|farm|cattle|cow|dog|cat(?! )|insect|migrant|butterfly|moth|bird|animal|zoo|police|hotel|restaurant|cafe|shop|store|supermarket|hospital|church of|mosque|map\.png|map of|road |roundabout|xoay|bridge|canal|railway station|bus station|airport|fire truck|pccc/i;

async function api(params, retries = 4) {
  const url = new URL(API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  for (let a = 0; a < retries; a++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) { await sleep(5000 * (a + 1)); continue; }
    if (!res.ok) throw new Error(`API ${res.status}`);
    return res.json();
  }
  throw new Error('rate-limited');
}
const clean = (s) => (s ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);

async function search(q) {
  const data = await api({ generator: 'search', gsrnamespace: '6', gsrsearch: q, gsrlimit: '15', prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '1600' });
  return Object.values(data.query?.pages ?? {})
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter((p) => p.info && /^image\/(jpeg|png|webp)$/.test(p.info.mime) && p.info.width >= 600 && !DENY.test(p.title));
}

const usedUrls = new Set();
for (const f of ['image-results.json', 'image-results-fix.json', 'image-results-exact.json', 'batch-results.jsonl']) {
  const p = join(ROOT, 'scripts', f);
  if (!existsSync(p)) continue;
  try {
    const recs = JSON.parse(readFileSync(p, 'utf8'));
    for (const r of recs) if (r.sourceFileUrl) usedUrls.add(r.sourceFileUrl);
  } catch {
    for (const l of readFileSync(p, 'utf8').split('\n')) { try { const r = JSON.parse(l); if (r.sourceFileUrl) usedUrls.add(r.sourceFileUrl); } catch {} }
  }
}
// thêm url của file đã tải trong batch1 kể cả record lỗi? chỉ found

let ok = 0, none = 0, dup = 0;
for (const item of EXTRA_CLEAN) {
  if (!retryKeys.has(item.key) || doneKeys.has(item.key)) continue;
  const dir = join(ROOT, 'public', 'images', item.dir);
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, `${item.slug}.jpg`);
  const rec = { key: item.key, dir: item.dir, slug: item.slug, found: false, unverified: true };
  try {
    let best = null, usedQ = '';
    for (const q of item.qs) {
      const cands = await search(q);
      if (cands.length) {
        cands.sort((a, b) => Math.min(b.info.width * b.info.height, 12e6) - Math.min(a.info.width * a.info.height, 12e6));
        best = cands[0]; usedQ = q; break;
      }
      await sleep(1100);
    }
    if (!best) { none++; appendFileSync(OUT, JSON.stringify(rec) + '\n'); appendFileSync(DONE_PATH, item.key + '\n'); console.log(`NONE ${item.key}`); continue; }
    const ii = best.info;
    if (usedUrls.has(ii.url)) { dup++; rec.error = 'dup'; appendFileSync(OUT, JSON.stringify(rec) + '\n'); appendFileSync(DONE_PATH, item.key + '\n'); console.log(`DUP ${item.key}`); continue; }
    const imgRes = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
    if (!imgRes.ok) throw new Error(`img ${imgRes.status}`);
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 12000) throw new Error('small');
    // kiểm tra lại must lỏng: title hoặc desc chứa ≥1 must token (normalized) — nếu không vẫn tải nhưng đánh dấu rủi ro
    const t = norm(best.title), d = norm(ii.extmetadata?.ImageDescription?.value ?? '');
    const mustHit = item.must.some((m) => t.includes(m) || d.includes(m));
    writeFileSync(outPath, buf);
    usedUrls.add(ii.url);
    const meta = ii.extmetadata ?? {};
    Object.assign(rec, { found: true, file: `/images/${item.dir}/${item.slug}.jpg`, bytes: buf.length, title: clean(best.title.replace(/^File:/, '')), description: clean(meta.ImageDescription?.value), author: clean(meta.Artist?.value), license: meta.LicenseShortName?.value ?? '', licenseUrl: meta.LicenseUrl?.value ?? '', sourcePage: ii.descriptionurl, sourceFileUrl: ii.url, width: ii.width, height: ii.height, verified: mustHit, query: usedQ });
    appendFileSync(OUT, JSON.stringify(rec) + '\n');
    appendFileSync(DONE_PATH, item.key + '\n');
    ok++;
    console.log(`${mustHit ? 'OK ' : 'OK?'} ${item.key} -> ${rec.title.slice(0, 60)}`);
    await sleep(1300);
  } catch (e) {
    rec.error = e.message;
    appendFileSync(OUT, JSON.stringify(rec) + '\n');
    appendFileSync(DONE_PATH, item.key + '\n');
    console.log(`FAIL ${item.key}: ${e.message}`);
    await sleep(2500);
  }
}
console.log(`RETRY DONE ok=${ok} dup=${dup} none=${none}`);
