// Zero-dependency server: serves /public and handles POST /api/contact.
//
// Delivery channels for enquiries (configure with environment variables):
//   RESEND_API_KEY + MAIL_TO [+ MAIL_FROM]  → email via Resend (https://resend.com)
//   UPSTREAM_CONTACT_URL                    → forward the same JSON to an existing backend
//                                             (e.g. https://www.a1bullerautocollision.com/api/contact)
// Every valid enquiry is also written to data/enquiries/ so nothing is lost.
// If no channel is configured the server still stores the enquiry and logs a loud warning.
import http from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const STORE = join(ROOT, 'data', 'enquiries');

// tiny .env loader (no dependency)
const envFile = join(ROOT, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
const PORT = +process.env.PORT || 4173;
const MAIL_TO = process.env.MAIL_TO || 'a1bullerautocollision@gmail.com';
const MAIL_FROM = process.env.MAIL_FROM || 'A1 Buller Website <onboarding@resend.dev>';
const MAX_FILES = 5, MAX_BYTES = 10 * 1024 * 1024, MAX_BODY = 75 * 1024 * 1024;

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };
const REDIRECTS = { '/checkout': '/estimate', '/index.html': '/', '/home': '/' };

const hits = new Map(); // naive per-IP rate limit
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, arr = (hits.get(ip) || []).filter((t) => now - t < win);
  arr.push(now); hits.set(ip, arr); return arr.length > 8;
}

async function serveStatic(req, res, url) {
  let p = decodeURIComponent(url.pathname);
  if (REDIRECTS[p]) { res.writeHead(301, { Location: REDIRECTS[p] }); return res.end(); }
  if (p.length > 1 && p.endsWith('/')) { res.writeHead(301, { Location: p.slice(0, -1) + url.search }); return res.end(); }
  let file = normalize(join(PUBLIC, p));
  if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end('Forbidden'); }
  try {
    let s = await stat(file);
    if (s.isDirectory()) { file = join(file, 'index.html'); s = await stat(file); }
    const ext = extname(file);
    const immutable = /\/assets\/(fonts|images)\//.test(file);
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Content-Length': s.size, 'Cache-Control': ext === '.html' ? 'no-cache' : immutable ? 'public, max-age=2592000' : 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' });
    if (req.method === 'HEAD') return res.end();
    res.end(await readFile(file));
  } catch {
    const nf = join(PUBLIC, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(existsSync(nf) ? await readFile(nf) : 'Not found');
  }
}

const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

async function readBody(req) {
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > MAX_BODY) throw Object.assign(new Error('Upload too large'), { code: 413 }); chunks.push(c); }
  return Buffer.concat(chunks).toString('utf8');
}

function validate(b) {
  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const d = { name: clean(b.name, 120), email: clean(b.email, 200), phone: clean(b.phone, 40), message: clean(b.message, 6000), source: clean(b.source, 120), repair: clean(b.repair, 80), vehicle: b.vehicle && typeof b.vehicle === 'object' ? { year: clean(b.vehicle.year, 8), make: clean(b.vehicle.make, 60), model: clean(b.vehicle.model, 60) } : {} };
  if (!d.name) return { error: 'Please enter your name.' };
  if (!d.email && !d.phone) return { error: 'Enter an email or phone number so we can reply.' };
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return { error: 'Please enter a valid email.' };
  if (!d.message) return { error: 'Tell us briefly what happened.' };
  const att = Array.isArray(b.attachments) ? b.attachments : [];
  if (att.length > MAX_FILES) return { error: `You can attach up to ${MAX_FILES} files.` };
  d.attachments = [];
  for (const a of att) {
    const type = String(a.type || ''); const filename = String(a.filename || 'attachment').replace(/[^\w.\- ]+/g, '_').slice(0, 100);
    if (!(type.startsWith('image/') || type === 'application/pdf')) return { error: `“${filename}” isn’t an image or PDF.` };
    const buf = Buffer.from(String(a.content || ''), 'base64');
    if (!buf.length) return { error: `“${filename}” was empty.` };
    if (buf.length > MAX_BYTES) return { error: `“${filename}” is larger than 10 MB.` };
    d.attachments.push({ filename, type, buf });
  }
  return { data: d };
}

async function deliver(d, raw) {
  const channels = [];
  const text = `New website enquiry — ${d.source || 'website'}\n\nName: ${d.name}\nEmail: ${d.email || '—'}\nPhone: ${d.phone || '—'}\n${d.vehicle.make || d.vehicle.model || d.vehicle.year ? `Vehicle: ${[d.vehicle.year, d.vehicle.make, d.vehicle.model].filter(Boolean).join(' ')}\n` : ''}${d.repair ? `Repair type: ${d.repair}\n` : ''}\n${d.message}\n\nAttachments: ${d.attachments.length}`;
  if (process.env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: MAIL_FROM, to: MAIL_TO.split(',').map((s) => s.trim()), reply_to: d.email || undefined, subject: `New estimate request from ${d.name}`, text, attachments: d.attachments.map((a) => ({ filename: a.filename, content: a.buf.toString('base64') })) }),
    });
    if (!r.ok) throw new Error(`Email provider error ${r.status}: ${(await r.text()).slice(0, 200)}`);
    channels.push('email');
  }
  if (process.env.UPSTREAM_CONTACT_URL) {
    const r = await fetch(process.env.UPSTREAM_CONTACT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: d.name, email: d.email, phone: d.phone, website: '', source: d.source, message: d.message, attachments: raw.attachments || [] }) });
    if (!r.ok) throw new Error(`Upstream error ${r.status}`);
    channels.push('upstream');
  }
  return channels;
}

async function handleContact(req, res) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'x';
  if (limited(ip)) return json(res, 429, { ok: false, error: 'Too many requests. Please call us on (604) 423-4524.' });
  let raw;
  try { raw = JSON.parse(await readBody(req)); } catch (e) { return json(res, e.code === 413 ? 413 : 400, { ok: false, error: e.code === 413 ? 'Your files are too large. Please send fewer or smaller photos.' : 'Invalid request.' }); }
  if (raw.website) return json(res, 200, { ok: true }); // honeypot: pretend success, store nothing
  const v = validate(raw);
  if (v.error) return json(res, 400, { ok: false, error: v.error });
  const d = v.data; const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${randomBytes(3).toString('hex')}`;
  try {
    await mkdir(join(STORE, id), { recursive: true });
    for (const a of d.attachments) await writeFile(join(STORE, id, a.filename), a.buf);
    await writeFile(join(STORE, id, 'enquiry.json'), JSON.stringify({ ...d, attachments: d.attachments.map((a) => a.filename), receivedAt: new Date().toISOString(), ip }, null, 2));
  } catch (e) { console.error('Could not store enquiry', e); return json(res, 500, { ok: false, error: 'We couldn’t save your request. Please call (604) 423-4524.' }); }
  let channels = [];
  try { channels = await deliver(d, raw); } catch (e) { console.error('Delivery failed for', id, e.message); return json(res, 502, { ok: false, error: 'We couldn’t send your request right now. Please call (604) 423-4524.' }); }
  if (!channels.length) console.warn(`⚠ Enquiry ${id} stored on disk only — no RESEND_API_KEY / UPSTREAM_CONTACT_URL configured, so nobody was emailed.`);
  console.log(`Enquiry ${id} (${d.attachments.length} files) delivered via: ${channels.join(', ') || 'disk only'}`);
  json(res, 200, { ok: true, id, delivered: channels.length ? channels : ['stored'] });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname === '/api/contact') { if (req.method !== 'POST') { res.writeHead(405, { Allow: 'POST' }); return res.end(); } return await handleContact(req, res); }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    await serveStatic(req, res, url);
  } catch (e) { console.error(e); if (!res.headersSent) json(res, 500, { ok: false, error: 'Server error' }); }
}).listen(PORT, () => {
  console.log(`A1 Buller site → http://localhost:${PORT}`);
  if (!process.env.RESEND_API_KEY && !process.env.UPSTREAM_CONTACT_URL) console.log('Note: no email channel configured — enquiries are saved to data/enquiries/ only (see README).');
});
