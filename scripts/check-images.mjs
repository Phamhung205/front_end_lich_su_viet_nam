import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(f)) files.push(p);
  }
})(join(ROOT, 'src'));

const refs = new Set();
for (const f of files) {
  const c = readFileSync(f, 'utf8');
  for (const m of c.matchAll(/['"`]((\/images\/[^'"`]+))['"`]/g)) refs.add(m[1]);
}

let ok = 0;
const miss = [];
for (const r of refs) {
  if (existsSync(join(ROOT, 'public', r))) ok++;
  else miss.push(r);
}
console.log('refs', refs.size, 'ok', ok);
miss.forEach((m) => console.log('MISSING', m));

const disk = [];
(function walk2(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk2(p);
    else disk.push('/' + relative(join(ROOT, 'public'), p).replace(/\\/g, '/'));
  }
})(join(ROOT, 'public', 'images'));
const unused = disk.filter((d) => !refs.has(d));
console.log('disk files', disk.length, 'unused', unused.length);
unused.forEach((u) => console.log(' UNUSED', u));
