// Tải hàng loạt ảnh mở rộng — resume được, ghi JSONL từng item.
// Chạy: node scripts/fetch-batch.mjs [startIndex] [limit]
import { mkdirSync, writeFileSync, appendFileSync, existsSync, statSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXTRA_CLEAN } from './manifest-extra.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project; +https://github.com/Phamhung205/front_end_lich_su_viet_nam)';
const OUT = join(ROOT, 'scripts', 'batch-results.jsonl');
const DONE_PATH = join(ROOT, 'scripts', 'batch-done.txt');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) =>
  (s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

const startIdx = parseInt(process.argv[2] ?? '0', 10);
const limit = parseInt(process.argv[3] ?? '9999', 10);

// nạp các URL nguồn đã dùng (tránh trùng) từ các file kết quả cũ
const usedUrls = new Set();
for (const f of ['image-results.json', 'image-results-fix.json', 'image-results-exact.json', 'batch-results.jsonl']) {
  const p = join(ROOT, 'scripts', f);
  if (!existsSync(p)) continue;
  const txt = readFileSync(p, 'utf8');
  let recs = [];
  try { recs = JSON.parse(txt); } catch { recs = txt.split('\n').map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean); }
  for (const r of recs) if (r.sourceFileUrl) usedUrls.add(r.sourceFileUrl);
}
const doneKeys = new Set(existsSync(DONE_PATH) ? readFileSync(DONE_PATH, 'utf8').split('\n').filter(Boolean) : []);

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

function clean(s) {
  return (s ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}

async function search(q) {
  const data = await api({
    generator: 'search', gsrnamespace: '6', gsrsearch: q, gsrlimit: '15',
    prop: 'imageinfo', iiprop: 'url|size|extmetadata|mime', iiurlwidth: '1600',
  });
  return Object.values(data.query?.pages ?? {})
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter((p) => p.info && /^image\/(jpeg|png|webp)$/.test(p.info.mime) && p.info.width >= 600);
}

const DENY = /university|motorbike|scout|mop|sevoflurane|yen gold|coin|banknote|logo|coat of arms|flag|quebec|zurich|ethiopia|banna|japan|euro|dollar|bank|stamp|envelope|map of (?!.*viet)/i;

function pick(cands, must) {
  if (!cands.length) return null;
  const scored = cands.map((c) => {
    if (DENY.test(c.title)) return { c, score: -1 };
    const t = norm(c.title);
    const mustHit = must.some((m) => t.includes(m)) ? 1 : 0;
    const desc = norm(c.info.extmetadata?.ImageDescription?.value ?? '');
    const descHit = must.some((m) => desc.includes(m)) ? 1 : 0;
    const size = Math.min(c.info.width * c.info.height, 12e6) / 12e6;
    return { c, score: mustHit * 10 + descHit * 5 + size };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored[0];
  // yêu cầu khớp chủ đề trong tiêu đề hoặc mô tả
  if (!top || top.score < 5) return null;
  return top;
}

const items = EXTRA_CLEAN.slice(startIdx, startIdx + limit);
let ok = 0, dup = 0, none = 0, fail = 0;

for (const item of items) {
  if (doneKeys.has(item.key)) continue;
  const dir = join(ROOT, 'public', 'images', item.dir);
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, `${item.slug}.jpg`);
  const rec = { key: item.key, dir: item.dir, slug: item.slug, found: false };
  try {
    if (existsSync(outPath) && statSync(outPath).size > 20000) {
      // file đã có — chỉ lấy metadata để ghi nhận (không tải lại)
      let metaRec = null;
      for (const q of item.qs) {
        const cands = await search(q);
        const p = pick(cands, item.must);
        if (p) { metaRec = p.c; break; }
        await sleep(1100);
      }
      if (metaRec) {
        const ii = metaRec.info;
        const meta = ii.extmetadata ?? {};
        rec.found = true; rec.skipped = true;
        rec.file = `/images/${item.dir}/${item.slug}.jpg`;
        rec.bytes = statSync(outPath).size;
        rec.title = clean(metaRec.title.replace(/^File:/, ''));
        rec.description = clean(meta.ImageDescription?.value);
        rec.author = clean(meta.Artist?.value);
        rec.license = meta.LicenseShortName?.value ?? '';
        rec.licenseUrl = meta.LicenseUrl?.value ?? '';
        rec.sourcePage = ii.descriptionurl;
        rec.sourceFileUrl = ii.url;
        rec.width = ii.width; rec.height = ii.height;
      }
      appendFileSync(OUT, JSON.stringify(rec) + '\n');
      appendFileSync(DONE_PATH, item.key + '\n');
      console.log(`HAVE ${item.key}`);
      continue;
    }
    let best = null, usedQ = '';
    for (const q of item.qs) {
      const cands = await search(q);
      const pickRes = pick(cands, item.must);
      if (pickRes && pickRes.score >= 10) { best = pickRes.c; usedQ = q; break; }
      if (pickRes && !best) { best = pickRes.c; usedQ = q; }
      await sleep(1100);
    }
    if (!best) {
      none++;
      rec.error = 'no candidates';
      appendFileSync(OUT, JSON.stringify(rec) + '\n');
      appendFileSync(DONE_PATH, item.key + '\n');
      console.log(`NONE ${item.key}`);
      continue;
    }
    const ii = best.info;
    if (usedUrls.has(ii.url)) {
      dup++;
      rec.error = 'duplicate source'; rec.sourceFileUrl = ii.url;
      appendFileSync(OUT, JSON.stringify(rec) + '\n');
      appendFileSync(DONE_PATH, item.key + '\n');
      console.log(`DUP  ${item.key} -> ${best.title}`);
      continue;
    }
    const imgRes = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
    if (!imgRes.ok) throw new Error(`img ${imgRes.status}`);
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 12000) throw new Error('too small');
    writeFileSync(outPath, buf);
    usedUrls.add(ii.url);
    const meta = ii.extmetadata ?? {};
    const title = norm(best.title).includes(item.must[0]) || item.must.some((m) => norm(best.title).includes(m));
    Object.assign(rec, {
      found: true,
      file: `/images/${item.dir}/${item.slug}.jpg`,
      bytes: buf.length,
      title: clean(best.title.replace(/^File:/, '')),
      description: clean(meta.ImageDescription?.value),
      author: clean(meta.Artist?.value),
      license: meta.LicenseShortName?.value ?? '',
      licenseUrl: meta.LicenseUrl?.value ?? '',
      sourcePage: ii.descriptionurl,
      sourceFileUrl: ii.url,
      width: ii.width, height: ii.height,
      verified: !!title,
      query: usedQ,
    });
    appendFileSync(OUT, JSON.stringify(rec) + '\n');
    appendFileSync(DONE_PATH, item.key + '\n');
    ok++;
    console.log(`${title ? 'OK ' : 'OK?'} ${item.key} -> ${rec.title.slice(0, 60)} [${rec.license}] ${(buf.length / 1024) | 0}KB`);
    await sleep(1300);
  } catch (e) {
    fail++;
    rec.error = e.message;
    appendFileSync(OUT, JSON.stringify(rec) + '\n');
    appendFileSync(DONE_PATH, item.key + '\n');
    console.log(`FAIL ${item.key}: ${e.message}`);
    await sleep(3000);
  }
}
console.log(`BATCH DONE ok=${ok} dup=${dup} none=${none} fail=${fail}`);
