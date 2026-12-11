// Vercel serverless function: POST /api/contact  (static site + this one function).
// Needs env var RESEND_API_KEY (and optionally MAIL_TO, MAIL_FROM) in the Vercel project settings.
const MAIL_TO = process.env.MAIL_TO || 'a1bullerautocollision@gmail.com';
const MAIL_FROM = process.env.MAIL_FROM || 'A1 Buller Website <onboarding@resend.dev>';
const MAX_FILES = 5, MAX_BYTES = 10 * 1024 * 1024;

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


export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  let raw = req.body;
  if (typeof raw === 'string') { try { raw = JSON.parse(raw); } catch { raw = null; } }
  if (!raw || typeof raw !== 'object') return res.status(400).json({ ok: false, error: 'Invalid request.' });
  if (raw.website) return res.status(200).json({ ok: true }); // honeypot
  const v = validate(raw);
  if (v.error) return res.status(400).json({ ok: false, error: v.error });
  if (!process.env.RESEND_API_KEY) return res.status(503).json({ ok: false, error: 'Online requests are not available right now. Please call (604) 423-4524.' });
  try { const channels = await deliver(v.data, raw); return res.status(200).json({ ok: true, delivered: channels }); }
  catch (e) { console.error('Delivery failed', e.message); return res.status(502).json({ ok: false, error: 'We couldn’t send your request right now. Please call (604) 423-4524.' }); }
}
