import { AREAS } from './areas.mjs';
import { SITE, SERVICES, CERTS, IMG, REPAIR_TYPES } from './content.mjs';

const V = Date.now().toString(36);
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUR: '<path d="M7 17L17 7M8 7h9v9"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4M3 16h18M6 12h12"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/>',
  spray: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/><path d="M9 14.5a3 3 0 003 3"/>',
  ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  dent: '<circle cx="12" cy="12" r="8.5"/><path d="M8 11.5c1 3 7 3 8 0"/>',
  scratch: '<path d="M4 18L18 4M8 20L20 8M4 12l8-8"/>',
  hail: '<path d="M7 14.5a4 4 0 01-.5-7.9A5.5 5.5 0 0117 8a3.5 3.5 0 01.5 6.5z"/><path d="M9 18l-.5 2M13 18l-.5 2M17 18l-.5 2"/>',
  bumper: '<path d="M3 13h18v3a1 1 0 01-1 1H4a1 1 0 01-1-1zM5 13l1.5-4h11L19 13"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 005.2 5.2L21 13l-8 8-4-4 8-8z"/><path d="M3 21l5-5"/>',
  brake: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5"/>',
  tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  align: '<path d="M5 19V9M19 19V9M5 9l7-5 7 5M12 4v16"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
  upload: '<path d="M12 16V5M7 9l5-5 5 5M4 19h16"/>',
  whatsapp: '<path d="M3 21l1.6-4.8A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.2-1.1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4 4 0 01-2-2l.8-1-1-2z"/>',
  facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7H17.7V2.7A22 22 0 0015.1 2.5C12.6 2.5 10.5 4 10.5 7v2.5H7.5V13h3v8z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8v.01"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  gauge: '<path d="M4 17a8 8 0 1116 0M12 17l4-6"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 17l-5.5 2.9 1.2-6.1L3.2 9.6l6.1-.8z" fill="currentColor"/>',
};
export const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n] || ''}</svg>`;

export const btn = (href, label, kind = 'primary', ic = 'arrow', extra = '') =>
  `<a class="btn btn--${kind}" href="${href}"${extra}><span class="btn__label">${label}</span>${ic ? `<span class="btn__ic">${icon(ic)}</span>` : ''}</a>`;

export const eyebrow = (t) => `<span class="eyebrow">${esc(t)}</span>`;

export function picture(src, alt, { w, h, cls = '', eager = false, sizes = '(min-width:1200px) 560px, 100vw' } = {}) {
  return `<img class="${cls}" src="${src}" alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'} sizes="${sizes}">`;
}

// -------------------------------------------------------------- header
const navCollision = SERVICES.filter((s) => s.group === 'collision');
const navMech = SERVICES.filter((s) => s.group === 'mechanical');

function header(path) {
  const link = (href, label) => `<a href="${href}"${path === href ? ' aria-current="page"' : ''}>${label}</a>`;
  const col = (title, items) => `<div class="mega__col"><p class="mega__title">${title}</p><ul>${items.map((s) => `<li><a href="${s.url}"><span class="mega__ic">${icon(s.icon)}</span><span>${s.name}</span></a></li>`).join('')}</ul></div>`;
  const isServices = path === '/services' || path.startsWith('/services/') || SERVICES.some((s) => s.url === path);
  return `<header class="site-header" data-header>
  <div class="site-header__bar container">
    <a class="logo" href="/" aria-label="${SITE.name} — home"><img src="/assets/images/logo-on-dark.png" alt="${SITE.name}" width="100" height="58"></a>
    <nav class="primary-nav" aria-label="Primary">
      <ul>
        <li>${link('/', 'Home')}</li>
        <li class="has-mega" data-mega>
          <a href="/services"${isServices ? ' aria-current="page"' : ''} class="mega-trigger" aria-haspopup="true" aria-expanded="false">Services ${icon('chevron', 'i--sm')}</a>
          <div class="mega" role="region" aria-label="Services menu">
            <div class="mega__grid">
              ${col('Collision &amp; structural', navCollision)}
              ${col('Mechanical', navMech)}
              <div class="mega__aside"><p class="mega__title">Need help choosing?</p><p>Send photos of the damage and the team will advise on the next step.</p>${btn('/estimate', 'Get a free estimate', 'primary')}</div>
            </div>
          </div>
        </li>
        <li>${link('/inspections', 'Inspections')}</li>
        <li>${link('/about', 'About')}</li>
        <li>${link('/certifications', 'Certifications')}</li>
        <li>${link('/reviews', 'Reviews')}</li>
        <li>${link('/blog', 'Blog')}</li>
        <li>${link('/contact', 'Contact')}</li>
      </ul>
    </nav>
    <div class="site-header__cta">
      <a class="header-phone" href="${SITE.phoneHref}">${icon('phone')}<span>${SITE.phone}</span></a>
      ${btn('/estimate', 'Free estimate', 'primary', 'arrow')}
    </div>
    <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-nav-toggle><span class="nav-toggle__open">${icon('menu')}</span><span class="nav-toggle__close">${icon('close')}</span></button>
  </div>
  <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
    <nav aria-label="Mobile">
      <ul class="mobile-menu__list">
        <li><a href="/">Home</a></li>
        <li><a href="/services">All services</a></li>
        <li><a href="/inspections">Vehicle inspections</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/certifications">Certifications</a></li>
        <li><a href="/reviews">Reviews</a></li>
        <li><a href="/icbc-claims">ICBC claims</a></li>
        <li><a href="/service-areas">Service areas</a></li>
        <li><a href="/faq">FAQs</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
    <div class="mobile-menu__cta">
      ${btn('/estimate', 'Get a free estimate', 'primary')}
      ${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}
    </div>
  </div>
</header>`;
}

// -------------------------------------------------------------- footer
function footer() {
  const links = (arr) => arr.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <a class="logo logo--footer" href="/" aria-label="${SITE.name} — home"><img src="/assets/images/logo-on-dark.png" alt="${SITE.name}" width="150" height="87" loading="lazy"></a>
      <p>ICBC collision repairs, collision-repair expertise, aluminum and EV repair capabilities, precision refinishing, and mechanical service — all from our Burnaby facility.</p>
      <ul class="social" aria-label="Social media">
        <li><a href="${SITE.facebook}" rel="noopener" target="_blank" aria-label="Facebook">${icon('facebook')}</a></li>
        <li><a href="${SITE.instagram}" rel="noopener" target="_blank" aria-label="Instagram">${icon('instagram')}</a></li>
        <li><a href="${SITE.whatsapp}" rel="noopener" target="_blank" aria-label="WhatsApp">${icon('whatsapp')}</a></li>
      </ul>
    </div>
    <div>
      <p class="footer__title">Services</p>
      <ul class="footer__links">${links([['/services/icbc-collision-repair/burnaby', 'ICBC Collision Repair'], ['/services/auto-body-repair/burnaby', 'Auto Body & Collision Repair'], ['/auto-paint-repair', 'Painting & Refinishing'], ['/services/frame-racking/burnaby', 'Frame Racking & Straightening'], ['/services/tesla-aluminum-repair/burnaby', 'Tesla & Aluminum Repair'], ['/paintless-dent-repair', 'Paintless Dent Repair'], ['/bumper-repair', 'Bumper Repair'], ['/mechanical-services', 'Mechanical Services']])}</ul>
    </div>
    <div>
      <p class="footer__title">Company</p>
      <ul class="footer__links">${links([['/about', 'About us'], ['/inspections', 'Vehicle inspections'], ['/certifications', 'Certifications'], ['/reviews', 'Google reviews'], ['/icbc-claims', 'ICBC claims'], ['/service-areas', 'Service areas'], ['/faq', 'FAQs'], ['/blog', 'Repair guides'], ['/estimate', 'Request an estimate'], ['/contact', 'Contact us'], ['/privacy', 'Privacy policy']])}</ul>
    </div>
    <div class="footer__contact">
      <p class="footer__title">Visit or call</p>
      <ul>
        <li>${icon('pin')}<a href="${SITE.map}" target="_blank" rel="noopener">${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}<br><span class="muted">Get directions</span></a></li>
        <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${icon('clock')}<span>${SITE.hours}<br>${SITE.hoursSun}</span></li>
      </ul>
    </div>
  </div>
  <div class="footer__wrap footer__areas"><p class="footer__title">Service areas</p><ul class="footer__areas-list">${AREAS.map((a) => `<li><a href="/service-areas/${a.slug}">${a.name}</a></li>`).join('')}</ul></div>
  <div class="footer__wrap"><div class="footer__bottom">
    <p>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
    <p>Certified collision &amp; mechanical repair centre · ${SITE.city}, BC</p>
  </div></div>
</footer>
<a class="wa-float" href="${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('whatsapp')}</a>`;
}

// ------------------------------------------------------------ components
export function breadcrumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(it[1])}</li>` : `<li><a href="${it[0]}">${esc(it[1])}</a></li>`)).join('')}</ol></nav>`;
}
export const breadcrumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[1], item: SITE.url + it[0] })) });

export const heroCard = () => `<aside class="hero-card" data-reveal aria-label="Contact the shop">
  <p class="hero-card__t">Talk to the shop</p>
  <ul>
    <li>${icon('phone')}<div><span>Call</span><a href="${SITE.phoneHref}">${SITE.phone}</a></div></li>
    <li>${icon('whatsapp')}<div><span>WhatsApp</span><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Message the team</a></div></li>
    <li>${icon('clock')}<div><span>Hours</span><b>${SITE.hours}</b><b>${SITE.hoursSun}</b></div></li>
    <li>${icon('pin')}<div><span>Visit</span><a href="${SITE.map}" target="_blank" rel="noopener">${SITE.street}, ${SITE.city}</a></div></li>
  </ul>
</aside>`;

export function pageHero({ crumbs, eyebrow: eb, h1, lead, badges = [], actions = true, img, aside = !img, extra = '' }) {
  return `<section class="page-hero">
  <div class="page-hero__bg" aria-hidden="true"><img src="${IMG.heroMid}" alt="" width="1280" height="533" decoding="async"></div>
  <div class="container page-hero__inner">
    <div class="page-hero__copy">
      ${crumbs ? breadcrumbs(crumbs) : ''}
      ${eb ? eyebrow(eb) : ''}
      <h1 data-split>${h1}</h1>
      ${lead ? `<p class="lead" data-reveal>${lead}</p>` : ''}
      ${extra}
      ${badges.length ? `<ul class="chips" data-reveal>${badges.map((b) => `<li>${icon('check')}${esc(b)}</li>`).join('')}</ul>` : ''}
      ${actions ? `<div class="btn-row" data-reveal>${btn('/estimate', 'Get a free estimate', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}</div>` : ''}
    </div>
    ${img ? `<div class="page-hero__media img-reveal" data-reveal-img>${picture(img.src, img.alt, { w: img.w || 620, h: img.h || 400, eager: true, sizes: '(min-width:1000px) 520px, 100vw' })}</div>` : aside ? heroCard() : ''}
  </div>
</section>`;
}

export function faqList(items, { name = 'faq' } = {}) {
  return `<div class="faq" data-faq>${items.map(([q, a], i) => `<div class="faq__item" data-reveal style="--i:${i}">
    <h3 class="faq__q"><button type="button" aria-expanded="false" aria-controls="${name}-${i}" id="${name}-b${i}"><span>${esc(q)}</span><span class="faq__plus">${icon('plus')}</span></button></h3>
    <div class="faq__a" id="${name}-${i}" role="region" aria-labelledby="${name}-b${i}"><div><p>${esc(a)}</p></div></div>
  </div>`).join('')}</div>`;
}
export const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export function ctaBand({ title = 'Let’s get your vehicle <em>back to its best.</em>', text = 'Contact our team or request a free estimate to get started.' } = {}) {
  return `<section class="cta-band">
  <div class="container">
    <div class="cta-band__card" data-reveal>
      <img class="cta-band__bg" src="${IMG.ctaCar}" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1424" height="1624">
      <div class="cta-band__copy">
        <h2 data-split>${title}</h2>
        <p data-reveal>${text}</p>
        <div class="btn-row" data-reveal>${btn('/estimate', 'Get a free estimate', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}</div>
      </div>
    </div>
  </div>
</section>`;
}

export function estimateForm({ id = 'estimate', title, sub, msgLabel = 'Describe the damage', full = true, button = 'Send estimate request', source = 'estimate' } = {}) {
  const t = (n, l, extra = '') => `<div class="field"><label for="${id}-${n}">${l}</label><input id="${id}-${n}" name="${n}" ${extra}><p class="field__err" data-err="${n}" role="alert"></p></div>`;
  return `<form class="form" data-estimate-form data-source="${source}" novalidate>
  ${title ? `<h2 class="form__title">${title}</h2>` : ''}${sub ? `<p class="form__sub">${sub}</p>` : ''}
  <div class="form__grid">
    ${t('name', 'Full name', 'type="text" autocomplete="name" required')}
    ${t('phone', 'Phone number', 'type="tel" autocomplete="tel"')}
    <div class="field field--full"><label for="${id}-email">Email address</label><input id="${id}-email" name="email" type="email" autocomplete="email"><p class="field__hint">Enter either an email or a phone number so we can reply.</p><p class="field__err" data-err="email" role="alert"></p></div>
    ${full ? `${t('make', 'Vehicle make', 'type="text" placeholder="e.g. Toyota"')}${t('model', 'Vehicle model', 'type="text" placeholder="e.g. Camry"')}${t('year', 'Vehicle year', 'type="text" inputmode="numeric" maxlength="4" placeholder="e.g. 2021"')}
    <div class="field"><label for="${id}-repair">Type of repair</label><select id="${id}-repair" name="repair"><option value="">Select…</option>${REPAIR_TYPES.map((r) => `<option>${r}</option>`).join('')}</select></div>` : ''}
    <div class="field field--full"><label for="${id}-message">${msgLabel}</label><textarea id="${id}-message" name="message" rows="4" required placeholder="What happened, which area is damaged, and any ICBC claim number."></textarea><p class="field__err" data-err="message" role="alert"></p></div>
    <div class="field field--full">
      <label for="${id}-files">Photos of the damage <span class="muted">(optional)</span></label>
      <div class="drop" data-drop>
        ${icon('upload')}<p><strong>Drag &amp; drop</strong> or <span class="drop__browse">browse</span></p><p class="muted small">Up to 5 images, 10 MB each</p>
        <input id="${id}-files" name="files" type="file" accept="image/*,application/pdf" multiple>
      </div>
      <ul class="files" data-files></ul>
      <p class="field__err" data-err="files" role="alert"></p>
    </div>
    <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  </div>
  <button class="btn btn--primary btn--block" type="submit"><span class="btn__label" data-label>${button}</span><span class="btn__ic">${icon('arrow')}</span></button>
  <p class="form__status" data-status role="status" aria-live="polite"></p>
  <p class="form__note">No obligation. We never share your details. <a href="/privacy">Privacy policy</a></p>
</form>`;
}

export const serviceCard = (s, i = 0) => `<a class="svc-mini${s.img ? ' svc-mini--img' : ''}" href="${s.url}" data-reveal style="--i:${i}">${s.img ? `<img class="svc-mini__bg" src="${s.img}" alt="" aria-hidden="true" loading="lazy" decoding="async" width="800" height="533">` : ''}<span class="svc-mini__ic">${icon(s.icon)}</span><span class="svc-mini__t">${s.name}</span><span class="svc-mini__d">${s.short}</span><span class="svc-mini__go">${icon('arrowUR')}</span></a>`;

// ---------------------------------------------------------------- page
export function page({ path, title, desc, body, ld = [], crumbs, noindex = false, ogImage = '/assets/images/og-image.jpg', bodyClass = '', preload = '' }) {
  const url = SITE.url + (path === '/' ? '/' : path);
  if (bodyClass !== 'home') { let prev = false; body = body.replace(/<section class="section([^"]*)"/g, (m, c) => { c = c.replace(/ section--light/g, ''); const light = !c.includes('section--dark') && !prev; prev = light; return `<section class="section${light ? ' section--light' : ''}${c}"`; }); }
  const all = [...ld];
  if (crumbs) all.push(breadcrumbLd(crumbs));
  return `<!DOCTYPE html>
<html lang="en-CA" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0e0f11">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}"><meta property="og:locale" content="en_CA">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}${ogImage}"><meta property="og:image:alt" content="${SITE.name} — collision repair in Burnaby, BC">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE.url}${ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/Barlow-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/SourceSans3-400-700.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/assets/css/main.css?v=${V}">
<script>document.documentElement.className='js'</script>
${all.map(jsonld).join('\n')}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
<div class="page-curtain" data-curtain aria-hidden="true"></div>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/main.js?v=${V}" defer></script>
</body>
</html>`;
}

export function businessLd() {
  return {
    '@context': 'https://schema.org', '@type': ['AutoBodyShop', 'AutoRepair'], '@id': SITE.url + '/#business',
    name: SITE.name, legalName: SITE.legalName, url: SITE.url,
    description: 'Burnaby auto body and collision repair shop providing ICBC claim support, structural repair, refinishing, aluminum and EV repair, and mechanical service.',
    logo: SITE.url + '/assets/images/logo-on-light.png', image: SITE.url + '/assets/images/og-image.jpg',
    telephone: '+16044234524', email: SITE.email, hasMap: SITE.map,
    address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postal, addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' }],
    areaServed: SITE.areas.map((n) => ({ '@type': 'City', name: n })),
    sameAs: [SITE.facebook, SITE.instagram],
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Auto body, collision, and mechanical services', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: SITE.url + s.url } })) },
  };
}
export const serviceLd = (name, url, desc) => ({ '@context': 'https://schema.org', '@type': 'Service', name, serviceType: name, description: desc, url: SITE.url + url, areaServed: { '@type': 'City', name: 'Burnaby' }, provider: { '@id': SITE.url + '/#business' } });
