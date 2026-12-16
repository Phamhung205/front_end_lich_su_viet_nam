// In top ứng viên Commons cho các truy vấn — dùng để chọn File: thủ công.
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'VietSuFrontend/1.0 (educational history project)';
const queries = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const q of queries) {
  const url = new URL(API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrsearch', q);
  url.searchParams.set('gsrlimit', '8');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|extmetadata|mime');
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (res.status === 429) { console.log('RATE LIMITED', q); await sleep(5000); continue; }
  const data = await res.json();
  console.log(`\n=== ${q} ===`);
  for (const p of Object.values(data.query?.pages ?? {})) {
    const i = p.imageinfo?.[0];
    if (!i) continue;
    const lic = i.extmetadata?.LicenseShortName?.value ?? '?';
    console.log(`  ${p.title} | ${i.width}x${i.height} | ${lic}`);
  }
  await sleep(1200);
}
