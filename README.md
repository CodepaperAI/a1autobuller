# A1 Buller Auto Collision — website

Static, multi-page site (no framework, **zero npm dependencies**) plus a small Node server that serves it and handles the estimate form.

```bash
npm start            # builds all pages, then serves http://localhost:4173
npm run build        # rebuild pages only
node scripts/qa.mjs  # checks every link/asset, titles, descriptions, H1s, JSON-LD
```

## Structure
| Path | What |
|---|---|
| `src/content.mjs` | Business facts, services, certifications, landing-page copy, FAQs, image map (`IMG`) |
| `src/layout.mjs` | Header, footer, components (hero, forms, FAQ, CTA), SEO `<head>`, JSON-LD |
| `build.mjs` | Renders every page into `public/` (+ `sitemap.xml`, `robots.txt`, favicon) |
| `data/*.json` | Services & blog copy carried over from the old site; `reviews.json` (empty — see below) |
| `public/assets/` | CSS, JS, self-hosted fonts, images |
| `server/server.mjs` | Static server + `POST /api/contact` |

## Estimate / contact form
Same JSON contract as the old site (`name, email, phone, website, source, message, attachments[{filename,type,content(base64)}]`), plus `vehicle` and `repair`. Rules: ≤5 files, ≤10 MB each, images/PDF, email **or** phone required, honeypot + per-IP rate limit.
Every valid enquiry is saved to `data/enquiries/`. To actually get notified, configure a channel in `.env` (see `.env.example`): Resend email, and/or `UPSTREAM_CONTACT_URL` to forward to the existing backend. With neither set the server says so at startup.

## Images
The hero is `public/assets/images/a1-buller-hero*.webp` (made from the supplied Mercedes photo; three sizes). The workshop crops (`workshop-*.webp`) are cut from that same photo and are low-resolution. `stock-*.webp` are free-licence Unsplash photos (Unsplash licence, no attribution required): brakes `photo-1760317890314-e964ffd7e6a6`, tires `photo-1645445522156-9ac06bc7a767`, alignment rack `photo-1697396248143-e6fa96564d35`, EV charging `photo-1615829386703-e2bb66a7cb7d`, polishing `photo-1632823469901-5d2cfff5ba50`, diagnostics `photo-1795165317596-ebadd73937c3`. They are illustrative, not A1 Buller jobs. To replace any image, overwrite the file or change the path in `IMG` in `src/content.mjs`, then `npm run build`.

## Reviews
`data/reviews.json` is empty on purpose (no verified reviews were found on the old site). Add real ones as `[{ "name": "…", "text": "…", "source": "Google" }]` and the homepage switches from the "Read Google reviews" panel to a review grid.

## Left out because it was not verifiable on the current site
"Lifetime workmanship warranty", "Red Seal technicians", "years of experience", customer counts, any pricing or turnaround guarantees beyond the typical times already published on the old service pages. The old site's online booking cart (`/checkout`) is not carried over — `/checkout` redirects to `/estimate`; appointment requests go through the form.

## Deploying
Any Node 20+ host: `npm start`. URLs are identical to the old site, so no 301s are needed except `/checkout → /estimate` (already in the server). If you host the static `public/` folder elsewhere, point the form's endpoint (`ENDPOINT` in `public/assets/js/main.js`) at your backend.


## Images and reviews (v2)
- `p-*.webp` are HD (1400–1600px) Unsplash-licence stock photos, illustrative only (not A1 Buller jobs). Replace any file with a real photo of the same name.
- Hero: the supplied Mercedes photo, recoloured red-orange (`a1-buller-hero-red*.webp`); the original PNG is untouched.
- `feature-red-car.webp` and `cta-banner-car.webp` are crops of the reference screenshots supplied by the client (Autocore template). Confirm the template licence allows reuse, or swap them.
- `data/reviews.json` holds 4 real public Google reviews (4.7 stars / 213 reviews as seen on Google Maps in Dec 2026). Update the rating in `build.mjs` and `content` when it changes.

## Round 2 notes
- `data/reviews.json` now holds 20 real public Google reviews (condensed, key phrases bold). The first 5 appear on the home page; all 20 on `/reviews`. Photos beside reviews are stock service images, not the customers' vehicles.
- Blog images (`blog-*.webp`) are copied from the live a1bullerautocollision.com blog; `feature-red-car.webp` and `cta-banner-car.webp` come from the Autocore template — confirm licence.
- Inner pages alternate dark/light automatically in `page()` (`src/layout.mjs`); add `section--dark` to a section to force dark.
