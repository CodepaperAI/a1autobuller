// Static QA: every internal link/asset resolves, one H1 per page, unique titles & descriptions.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const PUB = fileURLToPath(new URL('../public', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(PUB).filter((f) => f.endsWith('.html') && !/google[0-9a-f]+\.html$/.test(f));
const exists = (p) => { const f = join(PUB, decodeURIComponent(p.split('#')[0].split('?')[0])); return existsSync(f) && (statSync(f).isFile() || existsSync(join(f, 'index.html'))); };
const REDIR = new Set(['/checkout']);
let problems = 0; const titles = new Map(), descs = new Map(); let links = 0;
const bad = (page, msg) => { problems++; console.log(`✗ ${relative(PUB, page)}: ${msg}`); };
for (const p of pages) {
  const h = readFileSync(p, 'utf8');
  const t = (h.match(/<title>(.*?)<\/title>/) || [])[1], d = (h.match(/name="description" content="([^"]*)"/) || [])[1];
  if (!t) bad(p, 'missing <title>'); if (!d) bad(p, 'missing meta description');
  if (titles.has(t)) bad(p, `duplicate title with ${titles.get(t)}`); titles.set(t, relative(PUB, p));
  if (descs.has(d)) bad(p, `duplicate description with ${descs.get(d)}`); descs.set(d, relative(PUB, p));
  if (!/rel="canonical"/.test(h)) bad(p, 'missing canonical');
  const h1 = (h.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) bad(p, `${h1} <h1> elements`);
  if (/<img(?![^>]*\balt=)/.test(h)) bad(p, 'img without alt');
  for (const m of h.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    const u = m[1].split(' ')[0]; links++;
    if (/^(https?:|mailto:|tel:|#|data:)/.test(u)) continue;
    if (!u.startsWith('/')) { bad(p, `relative url ${u}`); continue; }
    if (!exists(u) && !REDIR.has(u)) bad(p, `broken: ${u}`);
  }
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) { try { JSON.parse(m[1].replace(/\\u003c/g, '<')); } catch { bad(p, 'invalid JSON-LD'); } }
}
console.log(`${pages.length} pages, ${links} references checked, ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
