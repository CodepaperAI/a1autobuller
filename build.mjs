// Static site generator: `node build.mjs` renders every page into /public.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CERTS, IMG, SERVICES, svc, DETAIL_PAGES, LANDINGS, HOME_FAQS, PROCESS, blogPosts } from './src/content.mjs';
import { AREAS, area } from './src/areas.mjs';
import { INSPECTIONS, inspection, FACILITY, CONFIRM } from './src/inspections.mjs';
import { page, pageHero, btn, icon, eyebrow, esc, faqList, faqLd, ctaBand, estimateForm, serviceCard, businessLd, serviceLd, picture, breadcrumbs } from './src/layout.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'public');
const written = [];

// remove previously generated html (keep assets)
for (const e of readdirSync(OUT)) {
  if (e === 'assets') continue;
  rmSync(join(OUT, e), { recursive: true, force: true });
}
function write(path, html, { sitemap = true, priority = '0.7' } = {}) {
  const file = path === '/' ? 'index.html' : path.endsWith('.html') || path.endsWith('.xml') || path.endsWith('.txt') || path.endsWith('.svg') ? path.slice(1) : join(path.slice(1), 'index.html');
  mkdirSync(dirname(join(OUT, file)), { recursive: true });
  writeFileSync(join(OUT, file), html);
  if (sitemap) written.push({ path, priority });
}

const head = ({ tag, title, text, center = true, light = false }) => `<div class="sec-head${center ? ' sec-head--center' : ''}">${tag ? eyebrow(tag) : ''}<h2 data-split>${title}</h2>${text ? `<p class="sec-head__p" data-reveal>${text}</p>` : ''}</div>`;
const faqBlock = (faqs, name, { title = 'Frequently asked questions', text = 'Straight answers from our Burnaby team.' } = {}) => `<section class="section faq-sec faq-sec--page"><div class="container faq-sec__grid"><div class="faq-sec__intro">${eyebrow('FAQ')}<h2 data-split>${title}</h2><p data-reveal>${text}</p><div class="btn-row" data-reveal>${btn('/faq', 'All FAQs', 'text')}</div></div>${faqList(faqs, { name })}</div></section>`;
const block = ({ tag, title, paras, list, img, alt, flip = false, cta }) => `<section class="section"><div class="container block${flip ? ' block--flip' : ''}"><div class="block__copy">${tag ? eyebrow(tag) : ''}<h2 data-split>${title}</h2>${paras.map((p) => `<p data-reveal>${p}</p>`).join('')}${list ? li(list) : ''}${cta ? `<div class="btn-row" data-reveal>${cta}</div>` : ''}</div><div class="block__media img-reveal" data-reveal-img>${picture(img, alt, { w: 1200, h: 900, sizes: '(min-width:1000px) 600px, 100vw' })}</div></div></section>`;
const GENERIC_FAQS = [['Do you offer free estimates?', 'Yes. Send photos and vehicle details through the estimate form or call the shop. The final repair plan follows an in-person inspection.'], ['Where is the shop and when is it open?', `We are at ${SITE.street}, ${SITE.city}, ${SITE.region}. Hours are ${SITE.hours}; ${SITE.hoursSun.toLowerCase()}.`]];
const li = (arr, cls = 'ticks') => `<ul class="${cls}">${arr.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;

// ================================================================= HOME
function home() {
  const reviews = JSON.parse(readFileSync(join(ROOT, 'data/reviews.json'), 'utf8'));
  const featured = ['body', 'icbc', 'paint', 'frame'].map(svc);
  const more = ['tesla', 'pdr', 'dent', 'scratch', 'hail', 'bumper', 'brakes', 'tires', 'align', 'ac'].map(svc);
  const marquee = CERTS.map((c) => `<li><span class="badge">${icon('shield')}<span>${c.name}</span></span></li>`).join('');

  const body = `
<section class="hero" data-hero>
  <div class="hero__media">
    <picture>
      <source media="(max-width: 720px)" srcset="${IMG.heroMobile}">
      <source media="(max-width: 1280px)" srcset="${IMG.heroMid}">
      <img src="${IMG.hero}" alt="Red sedan in the A1 Buller Auto Collision workshop, with a frame bench and paint booth behind" width="3200" height="1329" fetchpriority="high" decoding="async">
    </picture>
  </div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__copy">
      <span class="eyebrow eyebrow--on-image hero-in" style="--d:0">Burnaby, BC · ICBC Repair Network</span>
      <h1 class="hero__title"><span class="hero-line"><span style="--d:1">Collision Repair.</span></span> <span class="hero-line"><span style="--d:2">Done Right.</span></span> <span class="hero-line"><span style="--d:3">Every Time.</span></span></h1>
      <p class="hero__lead hero-in" style="--d:4">From accident damage to precision repairs and flawless refinishing, our experienced team is here to help get your vehicle back to its best.</p>
      <div class="btn-row hero-in" style="--d:5">${btn('/estimate', 'Get a free estimate', 'primary')}${btn(SITE.phoneHref, 'Call our team', 'ghost', 'phone')}</div>
      <div class="hero__meta hero-in" style="--d:6"><a class="hero__rating" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=A1%20Buller%20Auto%20Collision%207055%20Buller%20Ave%20Burnaby" aria-label="4.7 Google rating from 213 reviews"><strong>4.7</strong><span class="rv__stars" aria-hidden="true">${icon('star').repeat(5)}</span><span>Google rating · 213 reviews</span></a></div>
    </div>
  </div>
</section>

<section class="trust" id="trust" aria-label="Certifications and affiliations">
  <div class="marquee" data-marquee><ul class="marquee__track">${marquee}${marquee}</ul></div>
</section>

<section class="section section--light section--tight about">
  <div class="container about__grid">
    <div class="about__copy">
      ${eyebrow('About A1 Buller')}
      <h2 data-split>Repair guidance you can understand, work you can verify.</h2>
      <p class="lead" data-reveal>One Burnaby facility at ${SITE.street}, covering collision and structural repair, refinishing, aluminum and EV work, brakes, tires, alignment and diagnostics. Every repair starts with an inspection, not a promise.</p>
      <div class="stats" data-reveal>
        <div class="stat"><strong class="odo" data-odo="8">8</strong><span>Certifications &amp; affiliations</span></div>
        <div class="stat"><strong class="odo" data-odo="6">6</strong><span>Days open each week</span></div>
        <div class="stat"><strong class="odo" data-odo="5">5</strong><span>Metro Vancouver communities</span></div>
        <div class="stat"><strong class="odo" data-odo="4.7">4.7</strong><span>Google rating · 213 reviews</span></div>
      </div>
      <div class="btn-row" data-reveal>${btn('/about', 'More about our shop', 'dark')}${btn('/certifications', 'View credentials', 'text', 'arrow')}</div>
    </div>
    <div class="about__cards">
      <article class="card card--feature" data-reveal="right"><span class="card__ic">${icon('eye')}</span><div><h3>Inspect before promising</h3><p>The repair plan is based on the vehicle, the damage found and the procedures that apply — not on photos alone.</p></div></article>
      <article class="card card--feature" data-reveal="right" style="--i:1"><span class="card__ic">${icon('doc')}</span><div><h3>Explain the repair</h3><p>You get a clear description of the work and the chance to ask questions before authorized repairs begin.</p></div></article>
      <article class="card card--feature" data-reveal="right" style="--i:2"><span class="card__ic">${icon('shield')}</span><div><h3>Document and verify</h3><p>Structural, body, refinishing and mechanical work is checked at the stages relevant to the repair.</p></div></article>
      <article class="card card--feature" data-reveal="right" style="--i:3"><span class="card__ic">${icon('phone')}</span><div><h3>Keep you updated</h3><p>Our team keeps you informed as the repair progresses, including ICBC claim status where it applies.</p></div></article>
    </div>
  </div>
</section>

<section class="section services" id="services">
  <div class="container">
    ${head({ tag: 'Our services', title: 'One Burnaby shop for collision and mechanical work.', text: 'A certified collision centre, a refinishing booth and a mechanical shop under one roof — so one visit can cover structural, cosmetic and mechanical work.' })}
    <div class="svc-feature">
      ${featured.map((s, i) => `<a class="svc-card" href="${s.url}" data-reveal style="--i:${i}">
        <span class="svc-card__img">${picture(s.img, s.name + ' — A1 Buller Auto Collision, Burnaby', { w: 800, h: 533, sizes: '(min-width:1000px) 330px, (min-width:600px) 45vw, 100vw' })}</span>
        <span class="svc-card__body"><span class="svc-card__t">${s.name}</span><span class="svc-card__d">${s.short}</span><span class="svc-card__more">Read more ${icon('arrow')}</span></span>
      </a>`).join('')}
    </div>
    <div class="svc-more">
      ${more.map((s, i) => serviceCard(s, i % 4)).join('')}
      ${serviceCard({ name: 'Engine Diagnostics & Maintenance', url: '/mechanical-services', icon: 'gauge', img: IMG.diag, short: 'Fault code scanning, tune-ups, fluids, inspections and more.' }, 2)}
      <a class="svc-mini svc-mini--all" href="/services" data-reveal style="--i:3"><span class="svc-mini__t">View all services</span><span class="svc-mini__go">${icon('arrow')}</span></a>
    </div>
  </div>
</section>

<section class="section section--light why">
  <div class="container why__grid">
    <div class="why__media img-reveal" data-reveal-img>${picture(IMG.advisor, 'A service advisor and a customer inspecting a vehicle together', { w: 1200, h: 1370, sizes: '(min-width:1000px) 520px, 100vw' })}<span class="why__tag">${icon('eye')}Inspection first — repair plan second</span></div>
    <div class="why__copy">
      ${eyebrow('Why choose A1 Buller')}
      <h2 data-split>What you can expect when you bring your vehicle in.</h2>
      <ul class="why__list">
        ${[['shield', 'ICBC Repair Network', 'Claim intake, documentation and repairs under current ICBC requirements.'], ['doc', 'Trained in current methods', 'I-CAR Gold Class recognition for role-relevant collision repair training.'], ['car', 'OEM-procedure repairs', 'Toyota, Kia, Hyundai and Nissan certified, plus OEC repairs using OEM parts.'], ['bolt', 'Aluminum & EV capability', 'An isolated aluminum bay with dedicated tooling for aluminum-bodied vehicles.'], ['ruler', 'Measured structural repair', 'Computerized measuring with pre- and post-repair reports.'], ['wrench', 'Mechanical under one roof', 'Brakes, tires, alignment, A/C and diagnostics without shuttling between shops.']].map(([ic, t, d], i) => `<li data-reveal style="--i:${i % 2}"><span class="why__ic">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<section class="section fixall" id="fix-all">
  <div class="container">
    <div class="sec-head sec-head--center">${eyebrow('One shop, one visit')}<h2 data-split>We fix it all</h2><p class="sec-head__p" data-reveal>From the first dent to the final polish — collision, refinishing and mechanical work under one roof.</p></div>
    <div class="fixall__stage" data-reveal>
      <span class="fixall__glow" aria-hidden="true"></span>
      <img class="fixall__car" src="${IMG.featureCar}" alt="Red sports sedan seen from the front with glowing headlights" width="2260" height="1024" loading="lazy" decoding="async">
      <span class="fixall__flare fixall__flare--l" aria-hidden="true"></span><span class="fixall__flare fixall__flare--r" aria-hidden="true"></span>
    </div>
    <ul class="fixall__list">
      ${[['shield', 'Collision &amp; ICBC repair', 'A documented damage assessment, a clear repair plan and ICBC claim support from the first visit.'], ['spray', 'Painting &amp; refinishing', 'Computerized colour matching and a downdraft spray booth for a finish that blends with the original.'], ['ruler', 'Frame &amp; structural work', 'Computerized measuring and unibody pulling that restore factory dimensions.'], ['wrench', 'Brakes, tires &amp; alignment', 'Mechanical work at the same facility, so one drop-off can cover the whole job.']].map(([ic, t, d], i) => `<li data-reveal style="--i:${i % 2}"><span class="fixall__ic">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--light gallery">
  <div class="container">
    ${head({ tag: 'The workshop', title: 'What goes into a proper repair.', text: 'Preparation, structural work, refinishing and finishing — each stage is checked before the next one starts.' })}
    <div class="gallery__grid">
      ${[[IMG.sanding, 'Panel preparation & sanding', 'g-a'], [IMG.bay, 'Repair bays', 'g-b'], [IMG.paint, 'Masking for refinishing', 'g-c'], [IMG.finish, 'Polishing & finish quality', 'g-d'], [IMG.frame, 'Structural & body work', 'g-e']].map(([src, cap, area], i) => `<figure class="g ${area} img-reveal" data-reveal-img style="--i:${i}">${picture(src, cap, { sizes: '(min-width:1000px) 45vw, 100vw' })}<figcaption>${cap}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>

<section class="section process" id="process">
  <div class="container">
    ${head({ tag: 'Our repair process', title: 'Four steps from first call to the road.', text: 'A simple, documented path — whether it is an ICBC claim or a private repair.' })}
    <ol class="steps" data-steps>
      ${PROCESS.map(([t, d], i) => `<li class="step" style="--i:${i}"><span class="step__n">0${i + 1}</span><span class="step__ic">${icon(['phone', 'eye', 'wrench', 'key'][i])}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--light icbc">
  <div class="container">
    <div class="icbc__grid">
      <div class="icbc__media img-reveal" data-reveal-img>${picture(IMG.icbc, 'A collision-damaged car awaiting an ICBC claim repair', { w: 1200, h: 800, sizes: '(min-width:1000px) 560px, 100vw' })}<span class="icbc__badge">${icon('shield')}ICBC Repair Network</span></div>
      <div class="icbc__copy">
        ${eyebrow('ICBC collision repair')}
        <h2 data-split>Your ICBC claim, explained in plain language.</h2>
        <p class="lead" data-reveal>Bring your claim number and vehicle details. We document the damage, explain the repair plan and keep you updated.</p>
        <ol class="icbc__steps">
          ${[['Report', 'Report the collision to ICBC and keep your claim number.'], ['Inspect', 'We inspect, record the damage and prepare the estimate.'], ['Approve', 'The repair plan is explained before authorized work begins.'], ['Repair', 'Repairs, scanning or calibration where needed, then final quality checks.']].map(([t, d], i) => `<li data-reveal style="--i:${i}"><span class="icbc__n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
        </ol>
        <div class="btn-row" data-reveal>${btn('/icbc-claims', 'Discuss your collision repair', 'primary')}${btn('/services/icbc-collision-repair/burnaby', 'ICBC repair details', 'text')}</div>
      </div>
    </div>
    <div class="icbc__bring" data-reveal>
      <h3>What to bring</h3>
      <ul>${[['doc', 'ICBC claim number'], ['car', 'Vehicle registration details'], ['eye', 'Incident and damage photos'], ['mail', 'Any ICBC instructions or letters'], ['gauge', 'Notes on warning lights or driving changes']].map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>
    </div>
    <p class="fine">Claim requirements can vary and change. Follow the current instructions from ICBC; the shop cannot promise claim approval or coverage.</p>
  </div>
</section>

<section class="section section--tight recog-home">
  <div class="container">
    ${head({ tag: 'Recognised and designated', title: 'Inspection facility and I-CAR Gold Class – Aluminum.', text: 'Two credentials, one Burnaby shop: a BC Designated Inspection Facility and a collision shop listed by I-CAR as Gold Class – Aluminum.' })}
    <div class="recog-home__grid">
      <a class="recog-home__card" href="/inspections" data-reveal><img src="/assets/images/dif-sign-hd.webp" alt="BC Designated Inspection Facility sign, Facility S20167" width="1734" height="592" loading="lazy" decoding="async"><span class="recog-home__t">BC Designated Inspection Facility S20167</span><span class="recog-home__d">Commercial vehicle inspections and repairs at one shop.</span><span class="recog-home__go">See inspections ${icon('arrow')}</span></a>
      <a class="recog-home__card" href="/certifications" data-reveal><span class="recog__badge"><span>I-CAR</span><small>Gold Class</small></span><span class="recog-home__t">I-CAR Gold Class – Aluminum</span><span class="recog-home__d">Listed on I-CAR’s “Aluminum and Gold Class shops near you” locator for Burnaby, at 7055 Buller Ave.</span><ul class="recog-home__list"><li>I-CAR is the collision-repair industry’s training and education body</li><li>Recognition is based on role-relevant training across the shop</li><li>Aluminum repair capability for aluminum-bodied and EV vehicles</li><li>Repairs follow documented, vehicle-specific procedures</li></ul><span class="recog-home__go">View certifications ${icon('arrow')}</span></a>
    </div>
  </div>
</section>

<section class="section reviews" id="reviews">
  <div class="container rv">
    <div class="rv__side">
      ${eyebrow('Google reviews')}
      <h2 data-split>What drivers say about us.</h2>
      <div class="rv__score" data-reveal><strong>4.7</strong><div><span class="rv__stars" aria-label="4.7 out of 5 stars">${icon('star').repeat(5)}</span><span>213 Google reviews</span></div></div>
      <div class="btn-row" data-reveal>${btn('/reviews', 'Read all Google reviews', 'light', 'arrow')}</div>
    </div>
    <div class="rv__stack" data-rv>
      ${reviews.slice(0, 5).map((r, i) => `<article class="rv-card" style="--n:${i}">
        <figure class="rv-card__img">${picture(IMG[r.img], r.service, { w: 800, h: 533, sizes: '(min-width:1000px) 300px, 100vw' })}<figcaption>${esc(r.service)}</figcaption></figure>
        <div class="rv-card__body">
          <span class="rv__stars" aria-label="5 out of 5 stars">${icon('star').repeat(5)}</span>
          <blockquote>${r.html}</blockquote>
          <footer><span class="rv-card__av" aria-hidden="true">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong><span>Google review</span></span></footer>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--light faq-sec" id="faq">
  <div class="container faq-sec__grid">
    <div class="faq-sec__intro">
      ${eyebrow('FAQ')}
      <h2 data-split>You ask, we answer.</h2>
      <p data-reveal>Straight answers on ICBC repairs, estimates, structural damage and more. Can’t see yours?</p>
      <div class="btn-row" data-reveal>${btn('/contact', 'Ask our team', 'dark')}${btn('/faq', 'All FAQs', 'text')}</div>
    </div>
    ${faqList(HOME_FAQS, { name: 'hf' })}
  </div>
</section>

${ctaBand()}`;

  write('/', page({
    path: '/', title: 'Auto Body Shop in Burnaby, BC | ICBC Collision Repair | A1 Buller Auto',
    desc: 'A1 Buller Auto Collision is a Burnaby auto body and collision repair shop: ICBC claim repairs, frame straightening, painting, Tesla & aluminum repair and mechanical service. Get a free estimate.',
    body, ld: [businessLd(), faqLd(HOME_FAQS)], bodyClass: 'home',
    preload: `<link rel="preload" as="image" href="${IMG.hero}" media="(min-width:1281px)"><link rel="preload" as="image" href="${IMG.heroMid}" media="(min-width:721px) and (max-width:1280px)"><link rel="preload" as="image" href="${IMG.heroMobile}" media="(max-width:720px)">`,
  }), { priority: '1.0' });
}

// ============================================================ SERVICES HUB
function servicesHub() {
  const group = (title, sub, items) => `<div class="hub-group"><div class="hub-group__head"><h2 data-split>${title}</h2><p data-reveal>${sub}</p></div><div class="hub-grid">${items.map((s, i) => `<a class="hub-card" href="${s.url}" data-reveal style="--i:${i % 3}"><span class="hub-card__img">${picture(s.img, s.name + ' in Burnaby', { w: 800, h: 533, sizes: '(min-width:1000px) 380px, (min-width:600px) 45vw, 100vw' })}</span><span class="hub-card__ic">${icon(s.icon)}</span><h3>${s.name}</h3><p>${s.short}</p><span class="hub-card__go">Learn more ${icon('arrow')}</span></a>`).join('')}</div></div>`;
  const crumbs = [['/', 'Home'], ['/services', 'Services']];
  const body = `${pageHero({ crumbs, eyebrow: 'Burnaby, BC', h1: 'Auto Body &amp; Mechanical Services in Burnaby', lead: 'Collision repair, refinishing, dent and bumper repair, aluminum and EV work, plus brakes, tires, alignment and diagnostics — one facility at 7055 Buller Ave.', img: { src: IMG.collision, alt: 'Vehicles being repaired in a collision repair workshop', w: 1200, h: 800 } })}
<section class="section section--tight"><div class="container">
${group('Collision &amp; structural repair', 'Our most requested work, from a single dent to ICBC claim repairs and structural straightening.', SERVICES.filter((s) => s.group === 'collision'))}
${group('Mechanical services', 'Everyday mechanical care handled at the same facility.', SERVICES.filter((s) => s.group === 'mechanical'))}
</div></section>
${block({ tag: 'One facility', title: 'Collision and mechanical work, under one roof.', paras: ['Every service on this page is handled from our Burnaby shop at 7055 Buller Ave. That means one place to drop off your vehicle, one team to talk to and one set of updates — whether the job is a bumper, an ICBC claim repair or a brake service.', 'Not sure which service you need? Send photos and a short description and our team will point you to the right next step.'], list: ['Collision, dent, paint and structural repair', 'Aluminum and EV-capable repair bay', 'Brakes, tires, alignment, A/C and diagnostics', 'Free estimates and clear repair plans'], img: IMG.bay, alt: 'Bright repair shop with vehicles on lifts', cta: btn('/estimate', 'Get a free estimate', 'primary') })}
${faqBlock([['Do you offer collision repair and mechanical service at the same shop?', 'Yes. Collision, refinishing, brakes, tires, alignment, A/C and diagnostics are all handled at our single Burnaby facility.'], ['Can I get a quote before booking?', 'Yes. Send photos and vehicle details through the estimate form or call us. The final plan follows an inspection of your vehicle.'], ['Do you work with ICBC claims?', 'We are part of the ICBC Repair Network. Bring your claim number and follow the current instructions from ICBC.'], ['Can mechanical work be done during a collision repair?', 'Often, yes. Ask the team when you book so they can plan the work around your vehicle’s schedule.'], ...GENERIC_FAQS], 'hubf', { title: 'Service questions', text: 'Quick answers about how our services fit together.' })}${ctaBand()}`;
  write('/services', page({ path: '/services', title: 'Auto Body & Mechanical Services in Burnaby | A1 Buller Auto', desc: 'Explore collision repair, ICBC claims, dent and bumper repair, refinishing, frame straightening, Tesla & aluminum repair, brakes, tires, alignment and diagnostics in Burnaby, BC.', body, crumbs, ld: [businessLd()] }), { priority: '0.9' });
}

// =========================================================== DETAIL PAGES
function detailPages() {
  for (const d of DETAIL_PAGES) {
    const crumbs = [['/', 'Home'], ['/services', 'Services'], [d.url, d.name]];
    const imgSrc = d.service.img;
    const body = `${pageHero({ crumbs, eyebrow: `${d.cat} · Burnaby, BC`, h1: d.h1, lead: d.intro, badges: d.why, img: { src: imgSrc, alt: `${d.name} — illustrative photo`, w: 1200, h: 800 } })}
<section class="section section--tight"><div class="container detail__grid">
  <div class="detail__main">
    <h2 data-split>${d.name} near Burnaby, BC</h2>
    <p class="lead" data-reveal>Our repair facility is at ${SITE.street} in Burnaby, convenient for drivers from Burnaby and surrounding communities. We use documented repair procedures and provide a clear estimate before work begins.</p>
    <h3 class="mt" data-reveal>Why drivers choose us for ${d.name}</h3>
    ${li(d.why)}
    <p data-reveal>Every vehicle is different, so we inspect first and explain the work before it begins. If you are dealing with an insurance claim, bring your claim details and we will help you understand the next step.</p>
    <h3 class="mt" data-reveal>What to expect from your appointment</h3>
    <ol class="mini-steps">${['Tell us what happened', 'Inspect and document', 'Review the estimate', 'Complete and verify'].map((t, i) => `<li data-reveal style="--i:${i}"><span>0${i + 1}</span><div><h4>${t}</h4><p>${[`Call or send the vehicle details and photos so our team can prepare for the assessment.`, `We inspect the vehicle and document the work required for ${d.name}.`, 'You receive a clear repair plan before authorized work begins.', 'The work is completed, checked, and explained before the vehicle is returned.'][i]}</p></div></li>`).join('')}</ol>
    <h3 class="mt" data-reveal>${d.name} questions</h3>
    ${faqList(d.faqs.map((f) => [f.q, f.a]), { name: 'df' })}
  </div>
  <aside class="detail__aside">
    <div class="glance" data-reveal><h3>At a glance</h3><dl><div><dt>Typical turnaround</dt><dd>${esc(d.turn)}</dd></div><div><dt>Service area</dt><dd>Burnaby &amp; Metro Vancouver</dd></div><div><dt>Estimate</dt><dd>Free</dd></div></dl>${btn('/estimate', 'Send photos for an estimate', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}</div>
    <div class="related" data-reveal><h3>Related services</h3><ul>${d.related.map((r) => `<li><a href="${r.url}">${r.name}${icon('arrow')}</a></li>`).join('')}</ul></div>
  </aside>
</div></section>${ctaBand({ title: `Request an assessment for ${d.name}.`, text: 'Send photos online or call our Burnaby shop. We’ll review the vehicle, explain the next steps and confirm availability before the appointment.' })}`;
    write(d.url, page({ path: d.url, title: d.title, desc: d.desc, body, crumbs, ld: [serviceLd(d.name, d.url, d.desc), faqLd(d.faqs.map((f) => [f.q, f.a]))] }), { priority: '0.8' });
  }
}

// ============================================================== LANDINGS
const LANDING_IMG = { '/auto-paint-repair': IMG.paint, '/paintless-dent-repair': IMG.pdr, '/car-dent-repair': IMG.dent, '/scratch-repair': IMG.scratch, '/hail-damage-repair': IMG.hail, '/bumper-repair': IMG.bumper, '/icbc-claims': IMG.icbc, '/estimate': IMG.advisor, '/service-areas': IMG.bay };
const LANDING_ALT = { '/auto-paint-repair': 'Technician masking a vehicle in a spray booth before refinishing', '/paintless-dent-repair': 'Technician inspecting a vehicle hood for dents', '/car-dent-repair': 'Prepared fender panel during dent repair', '/scratch-repair': 'Scratched and creased paint on a vehicle panel', '/hail-damage-repair': 'Vehicle hood surface being inspected for hail damage', '/bumper-repair': 'Vehicle with its bumper cover removed for repair', '/icbc-claims': 'Collision-damaged car awaiting an ICBC claim repair', '/estimate': 'Service advisor and customer inspecting a vehicle', '/service-areas': 'Bright repair shop with vehicles on lifts' };
const NEXT_PANEL = { h: 'What happens after you reach out', p: 'A simple path from first message to a clear plan.', list: ['Our team reviews your details and photos', 'We contact you about the next step — an inspection, more photos or booking a time', 'You receive a clear repair plan before authorized work begins'] };
function landing({ path, title, desc, eyebrow: eb, h1, lead, badges, why, form, panels = [], faqs, related = [], img, imgAlt, full = true, btnLabel, source, crumbName, extraTop = '' }) {
  const crumbs = [['/', 'Home'], [path, crumbName || h1.replace(/ in Burnaby$/, '')]];
  const heroImg = img || LANDING_IMG[path];
  panels = [...panels, NEXT_PANEL];
  faqs = [...faqs, ...GENERIC_FAQS.filter(([q]) => !faqs.some(([x]) => x === q))];
  const body = `${pageHero({ crumbs, eyebrow: eb, h1, lead, badges, actions: false, img: heroImg ? { src: heroImg, alt: imgAlt || LANDING_ALT[path] || h1, w: 1200, h: 800 } : undefined })}
<section class="section section--dark section--tight"><div class="container land__grid">
  <div class="land__main">
    ${extraTop}
    <h2 class="land__h" data-split>Why drivers choose A1 Buller Auto</h2>
    <div class="land__why">${why.map(([t, d], i) => `<article class="card" data-reveal style="--i:${i % 2}"><span class="card__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
    ${panels.map((p) => `<div class="panel" data-reveal><h3>${p.h}</h3><p>${p.p}</p>${p.list ? li(p.list) : ''}</div>`).join('')}
  </div>
  <aside class="land__form" data-reveal><div class="formcard">${estimateForm({ id: 'lf', title: form[0], sub: form[1], msgLabel: form[2], full, button: btnLabel || 'Send photos for an estimate', source: source || path.slice(1) })}</div></aside>
</div></section>
<section class="section section--tight faq-sec"><div class="container faq-sec__grid"><div class="faq-sec__intro">${eyebrow('FAQ')}<h2 data-split>Frequently asked questions</h2><p data-reveal>Not sure where you stand? Send photos and we will tell you what the damage needs.</p></div>${faqList(faqs, { name: 'lq' })}</div></section>
${related.length ? `<section class="section section--tight"><div class="container">${head({ title: 'Related services', center: false })}<div class="svc-more svc-more--3">${related.map((id, i) => serviceCard(svc(id), i)).join('')}</div></div></section>` : ''}
${ctaBand()}`;
  write(path, page({ path, title, desc, body, crumbs, ld: [serviceLd(h1, path, desc), faqLd(faqs)] }), { priority: '0.8' });
}

function landings() {
  for (const [path, L] of Object.entries(LANDINGS)) {
    landing({ path, ...L, btnLabel: 'Get my free estimate', full: false, source: path.slice(1) });
  }
  landing({
    path: '/icbc-claims', title: 'ICBC Claim Repair in Burnaby | A1 Buller Auto Collision', desc: 'Get help with an ICBC collision repair claim in Burnaby. Learn what to bring, how assessment works, and request a repair appointment with A1 Buller Auto.',
    eyebrow: 'ICBC claim support · Burnaby repair facility', h1: 'ICBC Claims & Collision Repair in Burnaby', crumbName: 'ICBC Claims',
    lead: 'Bring your claim number and vehicle details to our Burnaby collision facility. We document the visible damage, explain the repair process and help you understand the next step.',
    badges: ['ICBC Repair Network', 'Damage documentation', 'Repair-plan guidance', 'Burnaby facility'],
    why: [['Claim-ready intake', 'Share your claim number, vehicle information, incident details and photos in one request.'], ['Damage assessment', 'The shop records visible damage and identifies when measurement, scanning, disassembly or further inspection may be required.'], ['Documented repair plan', 'The repair path is explained before authorized work begins, including any claim-specific steps.'], ['Current official guidance', 'Claim requirements can vary, so drivers should also follow the current instructions provided directly by ICBC.']],
    form: ['Request an ICBC repair assessment', 'Include your claim number if available, plus the vehicle year, make, model and damaged area.', 'Claim and vehicle details'], btnLabel: 'Request claim assessment',
    panels: [{ h: 'What to bring', p: 'Having the key details ready helps the assessment begin efficiently.', list: ['ICBC claim number', 'Vehicle registration details', 'Incident and damage photos', 'Any ICBC instructions or correspondence', 'Notes about warning lights or driving changes'] }, { h: 'Typical repair path', p: 'A claim commonly moves from reporting and inspection to estimating, authorization, repair planning, repairs, and final quality checks. The exact sequence depends on the claim and the vehicle.' }],
    faqs: [['Should I report the collision before contacting the shop?', 'If you plan to make an ICBC claim, report it through ICBC and keep the claim number. Follow any claim-specific directions ICBC provides.'], ['Can photos show all collision damage?', 'No. Bumper covers, trim, panels and assemblies can hide damage. An in-person inspection and sometimes disassembly are required for a complete repair plan.'], ['Can I choose the repair shop for my ICBC claim?', 'Drivers can generally choose an eligible repair facility. Confirm the current claim requirements with ICBC and provide the shop with your claim information before repairs begin.']],
    related: ['icbc', 'body', 'frame'], source: 'icbc-claims',
  });
  landing({
    path: '/estimate', title: 'Auto Body Repair Estimate in Burnaby | A1 Buller Auto Collision', desc: 'Request an auto body repair estimate in Burnaby. Send vehicle details and damage photos online for dents, bumpers, paint, or collision repairs.',
    eyebrow: 'Online photo estimate · Burnaby, BC', h1: 'Request a Free Estimate', crumbName: 'Request an Estimate',
    lead: 'Tell us what happened and attach clear photos of the damage. Our Burnaby team will review the details and contact you about the next step.',
    badges: ['No account needed', 'Up to 5 photos', 'Direct shop response', 'Burnaby facility'],
    why: [['Start online', 'Share the vehicle, damaged area and your preferred contact details without creating an account.'], ['Show several angles', 'Wide and close photos help the estimator understand the location and visible extent of the damage.'], ['Clear next step', 'The shop can explain whether an in-person inspection, claim information or additional photos are needed.'], ['One request for many repairs', 'Use this form for dents, bumpers, scratches, refinishing, collision damage or an ICBC repair assessment.']],
    form: ['Send your estimate request', 'Include the year, make, model, damaged area, and whether you have an insurance claim number.', 'Vehicle and damage details'], btnLabel: 'Send estimate request',
    panels: [{ h: 'Photos to include', p: 'Good lighting and context make the first review more useful.', list: ['One photo of the full vehicle', 'A wide view of the damaged panel', 'Close views from two or more angles', 'Dashboard warnings or sensor messages', 'The VIN label only when the shop requests it'] }, { h: 'Why an inspection may still be needed', p: 'Photos cannot reliably show damage behind a bumper, beneath trim, inside a panel, or at structural and sensor mounting points. The final repair plan and price should follow the inspection required for your vehicle.' }],
    faqs: [['Is a photo estimate the final repair price?', 'Not always. Photos help start the conversation, but hidden damage, parts, procedures and calibration requirements may only be confirmed during an in-person inspection or disassembly.'], ['Can I send an ICBC claim number?', 'Yes. Include the claim number and any instructions you received from ICBC so the shop can discuss the appropriate next step.'], ['Can I book an appointment instead?', 'Yes. Mention your preferred day and time in the description, or call (604) 423-4524. The shop is open Monday to Saturday, 9:00 AM to 6:00 PM, and Sunday by appointment.']],
    related: ['body', 'icbc', 'paint'], source: 'estimate',
  });
  landing({
    path: '/service-areas', title: 'Burnaby Auto Body Shop Service Areas | A1 Buller Auto Collision', desc: 'Visit A1 Buller Auto Collision at 7055 Buller Ave in Burnaby. We serve drivers from Burnaby, Vancouver, New Westminster, Richmond, and Coquitlam.',
    eyebrow: 'One real shop · Serving Metro Vancouver', h1: 'Burnaby Auto Body Shop Service Areas', crumbName: 'Service Areas',
    lead: 'A1 Buller Auto Collision operates from one physical facility at 7055 Buller Ave in Burnaby and serves drivers from Burnaby and nearby Metro Vancouver communities.',
    badges: ['Burnaby facility', 'Vancouver drivers', 'New Westminster drivers', 'Metro Vancouver'],
    why: [['Burnaby', 'Our repair facility and customer intake are located at 7055 Buller Ave in Burnaby, BC.'], ['Vancouver', 'Vancouver drivers can contact the Burnaby shop for collision, ICBC, dent, paint, and selected mechanical services.'], ['New Westminster', 'Drivers from New Westminster are served at the same Burnaby facility.'], ['Richmond and Coquitlam', 'Customers from other Metro Vancouver communities can request an estimate before planning their visit.']],
    form: ['Plan your visit or request an estimate', 'Tell us where you are coming from, what the vehicle needs, and attach photos when relevant.', 'Vehicle, service, and location details'], btnLabel: 'Contact the Burnaby shop',
    panels: [{ h: 'Before you visit', p: 'Call or send a request first so the team can confirm the right type of appointment and any information to bring.', list: ['Vehicle year, make, and model', 'Photos and a damage description', 'ICBC claim number when applicable', 'Warning lights or drivability concerns', 'Preferred contact method'] }, { h: 'Our only physical location', p: `A1 Buller Auto Collision is located at ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}. Service-area names describe where customers travel from; they are not additional shop addresses.` }],
    faqs: [['Do you have locations outside Burnaby?', 'No. The shop operates from one facility at 7055 Buller Ave in Burnaby. Nearby cities are service areas, not separate storefronts.'], ['Can I request an estimate before travelling to the shop?', 'Yes. Send vehicle details and photos through the form. The team can advise whether an in-person inspection is the appropriate next step.']],
    related: ['body', 'icbc', 'mech'], source: 'service-areas',
    extraTop: `<h2 class="land__h" data-split>Cities and communities we serve</h2><ul class="chips" data-reveal>${AREAS.map((a) => `<li><a href="/service-areas/${a.slug}">${icon('pin')}${a.name}</a></li>`).join('')}</ul>`,
  });
}


// ============================================================ SERVICE AREAS
function areaPages() {
  for (const a of AREAS) {
    const path = '/service-areas/' + a.slug;
    const crumbs = [['/', 'Home'], ['/service-areas', 'Service Areas'], [path, a.name]];
    const N = a.name;
    const title = `Auto Body Shop Serving ${N}, BC | A1 Buller Auto Collision`;
    const desc = `Collision repair, ICBC claims, dent, bumper and paint repair for ${N} drivers at A1 Buller Auto Collision, 7055 Buller Ave, Burnaby. Call ${SITE.phone}.`;
    const faqs = [
      [`Do you serve ${N} drivers?`, a.home ? `Yes. ${N} is where our shop is: ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}.` : `Yes. Drivers from ${N} bring their vehicles to our shop at ${SITE.street} in Burnaby for collision, ICBC, dent, paint and selected mechanical work.`],
      [`Do you have a shop in ${N}?`, a.home ? `Our one physical shop is in ${N} at ${SITE.street}.` : `No. A1 Buller Auto Collision has one physical shop at ${SITE.street}, ${SITE.city}. ${N} is a service area, not a separate location.`],
      [`Can I get an estimate before driving from ${N}?`, 'Yes. Send photos and vehicle details through the estimate form or call the shop. The final repair plan follows an in-person inspection, since hidden damage can only be confirmed on the vehicle.'],
      [`Do you handle ICBC claims for ${N} drivers?`, 'We are part of the ICBC Repair Network. Bring your claim number and follow the current instructions from ICBC; our team can explain the repair steps.'],
      [`What are your hours?`, `${SITE.hours}; ${SITE.hoursSun.toLowerCase()}. Call ${SITE.phone} to confirm a time.`],
    ];
    const keywords = [`auto body shop ${N}`, `collision repair ${N}`, `ICBC collision repair ${N}`, `bumper repair ${N}`, `dent repair ${N}`, `auto paint repair ${N}`, `car scratch repair ${N}`, `brake repair near ${N}`];
    const steps = [['Send photos', `Share the damage photos and vehicle details from ${N} through the estimate form or by WhatsApp.`], ['We review', 'Our Burnaby team reviews what you sent and explains the likely next step, including whether an inspection is needed.'], ['Book a visit', `Pick a time and drive to ${SITE.street}. Bring your claim number if ICBC is involved.`], ['Repair and updates', 'We repair the vehicle and keep you updated until it is ready for pickup.']];
    const hero = pageHero({ crumbs, eyebrow: `Serving ${N}, BC`, h1: `Auto Body Shop Serving ${N}, BC`, lead: `Collision repair, ICBC claims, dent, bumper and paint repair for ${N} drivers — completed at our Burnaby shop, ${SITE.street}.`, badges: ['ICBC Repair Network', 'Free estimates', 'One Burnaby shop'], img: { src: IMG.collision, alt: `Collision repair for ${N} drivers at the Burnaby shop`, w: 1200, h: 800 } });
    const services = `<section class="section section--tight"><div class="container">${head({ tag: `Services for ${N}`, title: `Collision and mechanical services for ${N} drivers.`, text: `${a.intro}` })}<div class="svc-more">${SERVICES.map((s, i) => serviceCard({ ...s, name: `${s.name} for ${N}` }, i % 4)).join('')}</div></div></section>`;
    const reach = block({ tag: a.home ? 'Find us' : `From ${N} to Burnaby`, title: a.home ? 'Right here in Burnaby.' : `One shop, easy to reach from ${N}.`, paras: [a.route, `A1 Buller Auto Collision has one physical location at ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}. We list ${N} as a service area because drivers from there regularly travel to us — not because we have a shop there.`], list: ['Collision, ICBC, dent, bumper and paint repair', 'Aluminum and EV-capable repair', 'Brakes, tires, alignment and diagnostics', 'Free estimate from photos'], img: IMG.bay, alt: `Repair bay at the Burnaby shop serving ${N}`, cta: `${btn('/estimate', 'Get a free estimate', 'primary')}${btn(SITE.map, 'Get directions', 'ghost', 'arrowUR')}` });
    const steps_ = `<section class="section section--tight"><div class="container">${head({ tag: 'How it works', title: `Getting your ${N} vehicle repaired.` })}<div class="land__why">${steps.map(([t, d], i) => `<article class="card" data-reveal style="--i:${i % 2}"><span class="card__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>`;
    const kw = `<section class="section section--tight"><div class="container">${head({ tag: 'Search terms', title: `What ${N} drivers look for.`, text: `This page is for ${N} drivers searching for a local auto body shop, collision repair, ICBC repair and related services.` })}<ul class="chips" data-reveal>${keywords.map((k) => `<li>${icon('check')}${esc(k)}</li>`).join('')}</ul></div></section>`;
    const hoods = `<section class="section section--tight"><div class="container">${head({ tag: 'Neighbourhoods', title: `${N} areas our customers come from.` , text: 'Drivers from these neighbourhoods and nearby areas contact the Burnaby shop.' })}<ul class="chips" data-reveal>${a.hoods.map((h) => `<li>${icon('pin')}${esc(h)}</li>`).join('')}</ul></div></section>`;
    const near = `<section class="section section--tight"><div class="container">${head({ tag: 'Nearby', title: `Other places we serve near ${N}.` })}<div class="svc-more svc-more--3">${a.near.map((n, i) => { const x = area(n); return `<a class="svc-mini" href="/service-areas/${x.slug}" data-reveal style="--i:${i}"><span class="svc-mini__ic">${icon('pin')}</span><span class="svc-mini__t">${x.name}, BC</span><span class="svc-mini__d">Auto body and collision repair for ${x.name} drivers.</span><span class="svc-mini__go">${icon('arrowUR')}</span></a>`; }).join('')}</div></div></section>`;
    const form = `<section class="section section--dark section--tight"><div class="container land__grid"><div class="land__main"><h2 class="land__h" data-split>Plan your visit from ${N}</h2><p data-reveal>Tell us the vehicle, the damage and where you are coming from. Attach photos and we will reply with the next step.</p><div class="panel" data-reveal><h3>What to include</h3>${li(['Vehicle year, make and model', 'Wide and close photos of the damage', 'ICBC claim number, if you have one', 'Warning lights or drivability concerns', `Where you are coming from (${N})`])}</div><div class="panel" data-reveal><h3>Prefer to talk?</h3><p>Call <a href="${SITE.phoneHref}">${SITE.phone}</a> or visit ${SITE.street}, ${SITE.city}. ${SITE.hours}; ${SITE.hoursSun.toLowerCase()}.</p></div></div><aside class="land__form" data-reveal><div class="formcard">${estimateForm({ id: 'af', title: `Request an estimate from ${N}`, sub: 'Attach a few photos of the damage.', msgLabel: 'Vehicle and damage details', full: true, button: 'Send photos for an estimate', source: 'service-areas-' + a.slug })}</div></aside></div></section>`;
    const body = `${hero}${services}${reach}${steps_}${kw}${hoods}${faqBlock(faqs, 'areafaq', { title: `${N} auto body questions`, text: 'Straight answers from our Burnaby team.' })}${near}${form}${ctaBand({ title: `Need an auto body shop near ${N}?`, text: `Call ${SITE.phone} or request a free estimate.` })}`;
    write(path, page({ path, title, desc, body, crumbs, ld: [businessLd(), faqLd(faqs)] }), { priority: '0.7' });
  }
}


// ================================================================ INSPECTIONS
const DIF_IMG = '/assets/images/dif-sign-hd.webp';
const DIF_ALT = 'BC Designated Inspection Facility sign from Commercial Vehicle Safety and Enforcement at A1 Buller Auto Collision, Facility S20167';
function inspectionForm(id, title, source) {
  return `<section class="section section--dark section--tight"><div class="container land__grid"><div class="land__main"><h2 class="land__h" data-split>Book an inspection</h2><p data-reveal>Tell us the vehicle type, plate and what you need. We will confirm the inspection and what to bring.</p><div class="panel" data-reveal><h3>Prefer to talk?</h3><p>Call <a href="${SITE.phoneHref}">${SITE.phone}</a> or visit ${SITE.street}, ${SITE.city}. ${SITE.hours}; ${SITE.hoursSun.toLowerCase()}.</p></div></div><aside class="land__form" data-reveal><div class="formcard">${estimateForm({ id, title, sub: 'We will reply with the next step.', msgLabel: 'Vehicle type, plate and inspection needed', full: true, button: 'Send inspection request', source })}</div></aside></div></section>`;
}
function inspectionPages() {
  const hubCrumbs = [['/', 'Home'], ['/inspections', 'Vehicle Inspections']];
  const cards = (list) => list.map((x, i) => `<a class="svc-mini" href="/inspections/${x.slug}" data-reveal style="--i:${i % 3}"><span class="svc-mini__ic">${icon('shield')}</span><span class="svc-mini__t">${x.name}</span><span class="svc-mini__d">${x.short}</span><span class="svc-mini__go">${icon('arrowUR')}</span></a>`).join('');
  const hubFaqs = [['Is A1 Buller a Designated Inspection Facility?', `Yes. A1 Buller Auto Collision is a BC Designated Inspection Facility under Commercial Vehicle Safety and Enforcement. Our facility number is ${FACILITY}.`], ['Which vehicles can you inspect?', 'Commercial trucks, vans, trailers and other work vehicles, subject to size and access. Call with your vehicle details to confirm.'], ['Can you repair defects found in an inspection?', 'Yes. We handle mechanical, collision, paint and frame repair at the same Burnaby facility.'], ['Do I need an appointment?', `Please call ${SITE.phone} or send your details first so the team can confirm a time and what to bring.`], [CONFIRM.split(',')[0] + '?', CONFIRM]].slice(0, 4);
  const hubBody = `${pageHero({ crumbs: hubCrumbs, eyebrow: 'BC Designated Inspection Facility', h1: 'Designated Inspection Facility in Burnaby, BC', lead: `A1 Buller Auto Collision is a BC Designated Inspection Facility (Facility ${FACILITY}) authorised under Commercial Vehicle Safety and Enforcement, with collision and mechanical repair under the same roof.`, badges: [`Facility ${FACILITY}`, 'CVSE designated', 'Repairs on site'], img: { src: DIF_IMG, alt: DIF_ALT, w: 1734, h: 592 } })}
<section class="section section--tight"><div class="container">${head({ tag: 'Our inspection services', title: 'Vehicle inspections at one Burnaby facility.', text: 'Choose the inspection that fits your vehicle. If you are not sure, call and we will point you to the right one.' })}<div class="svc-more svc-more--3">${cards(INSPECTIONS)}</div></div></section>
${block({ tag: 'Designated facility', title: 'What “Designated Inspection Facility” means.', paras: ['A Designated Inspection Facility is a shop authorised by Commercial Vehicle Safety and Enforcement (CVSE) to carry out vehicle safety inspections. The sign at our door shows our facility number, ' + FACILITY + '.', 'Because we also repair collision damage and mechanical issues, any defect found can be fixed at the same shop — no moving the vehicle between facilities.', CONFIRM], list: ['Designated by CVSE', 'Collision and mechanical repair on site', 'ICBC Repair Network facility', 'Clear explanation of every finding'], img: IMG.bay, alt: 'Repair bay at the A1 Buller Auto Collision inspection facility', cta: `${btn('/estimate', 'Book an inspection', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}` })}
<section class="section section--tight"><div class="container">${head({ tag: 'How it works', title: 'From booking to back on the road.' })}<div class="land__why">${[['Call or send details', 'Share the vehicle type, plate and what you need inspected.'], ['We confirm what applies', 'Our team explains the inspection and what to bring.'], ['Inspection and report', 'We inspect the vehicle and explain anything that needs attention.'], ['Repairs if needed', 'Defects can be repaired at the same facility and rechecked.']].map(([t, d], i) => `<article class="card" data-reveal style="--i:${i % 2}"><span class="card__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
${faqBlock(hubFaqs, 'inspfaq', { title: 'Inspection questions', text: 'Straight answers from our Burnaby team.' })}
${inspectionForm('if', 'Request an inspection', 'inspections')}
${ctaBand({ title: 'Need a vehicle inspection in Burnaby?', text: `Call ${SITE.phone} or send your vehicle details.` })}`;
  write('/inspections', page({ path: '/inspections', title: 'Designated Inspection Facility Burnaby | Commercial Vehicle Inspections | A1 Buller', desc: `A1 Buller Auto Collision is a BC Designated Inspection Facility (S${FACILITY.slice(1)}) in Burnaby. Commercial vehicle, truck, trailer and fleet inspections plus repairs.`, body: hubBody, crumbs: hubCrumbs, ld: [businessLd(), faqLd(hubFaqs)] }), { priority: '0.9' });

  for (const x of INSPECTIONS) {
    const path = '/inspections/' + x.slug;
    const crumbs = [['/', 'Home'], ['/inspections', 'Vehicle Inspections'], [path, x.name]];
    const faqs = [...x.faqs, ['Where is the shop and when is it open?', `We are at ${SITE.street}, ${SITE.city}, ${SITE.region}. ${SITE.hours}; ${SITE.hoursSun.toLowerCase()}.`]];
    const body = `${pageHero({ crumbs, eyebrow: 'BC Designated Inspection Facility', h1: x.h1, lead: x.lead, badges: [`Facility ${FACILITY}`, 'Repairs on site', 'Burnaby, BC'], img: { src: DIF_IMG, alt: DIF_ALT, w: 1734, h: 592 } })}
${block({ tag: x.name, title: x.short.replace(/\.$/, '') + '.', paras: x.paras, list: x.who, img: IMG.bay, alt: x.name + ' at A1 Buller Auto Collision, Burnaby', cta: `${btn('/estimate', 'Book an inspection', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}` })}
<section class="section section--tight"><div class="container">${head({ tag: 'What is checked', title: `What a ${x.name.toLowerCase()} can cover.`, text: 'The exact items depend on the vehicle and the inspection standard that applies.' })}<ul class="chips" data-reveal>${x.checks.map((c) => `<li>${icon('check')}${esc(c)}</li>`).join('')}</ul></div></section>
<section class="section section--tight"><div class="container">${head({ tag: 'Before you come', title: 'How to prepare.' })}${li(x.prep)}<div class="note" data-reveal><h3>Check what applies to you</h3><p>${CONFIRM}</p></div></div></section>
${faqBlock(faqs, 'inspfaq', { title: `${x.name} questions`, text: 'Straight answers from our Burnaby team.' })}
<section class="section section--tight"><div class="container">${head({ tag: 'Related', title: 'Other inspection services.' })}<div class="svc-more svc-more--3">${cards(x.near.map(inspection))}</div></div></section>
${inspectionForm('if' + x.slug.length, 'Request: ' + x.name, 'inspections-' + x.slug)}
${ctaBand({ title: 'Ready to book your inspection?', text: `Call ${SITE.phone} or send your vehicle details.` })}`;
    write(path, page({ path, title: `${x.name} Burnaby, BC | A1 Buller Auto Collision`, desc: `${x.short} Designated Inspection Facility ${FACILITY} at 7055 Buller Ave, Burnaby. Call ${SITE.phone}.`, body, crumbs, ld: [businessLd(), faqLd(faqs)] }), { priority: '0.7' });
  }
}

// ====================================================== MECHANICAL SERVICES
function mechanical() {
  const mech = [
    ['Brake System Services', 'brake', ['Brake pad replacement', 'Rotor resurfacing & replacement', 'Caliper inspection', 'Brake line bleeding'], '1–2 hrs', '/services/brake-repair/burnaby'],
    ['Tire & Wheel Services', 'tire', ['Tire rotation', 'Wheel balancing', 'Wheel alignments', 'Puncture repairs'], '30–60 min', '/services/tire-services/burnaby'],
    ['Wheel Alignment', 'align', ['Laser four-wheel alignment', 'Camber, caster & toe correction', 'Printed alignment report'], '1–2 hours', '/services/wheel-alignment/burnaby'],
    ['Heating, Ventilation & A/C', 'snow', ['A/C recharge', 'HVAC diagnostics', 'Compressor service', 'Heater core & blower checks'], '1–2 hrs', '/services/ac-repair/burnaby'],
    ['Engine Diagnostics & Performance', 'gauge', ['Fault code scanning', 'Engine tune-ups', 'Spark plug replacement', 'Performance drivability checks'], '1–2 hrs'],
    ['Oil, Filter & Fluid Maintenance', 'spray', ['Conventional oil change', 'Semi-synthetic oil change', 'Full synthetic oil change', 'Fluid flushes (coolant, transmission, brake)'], '30–45 min'],
    ['Battery & Electrical Diagnostics', 'bolt', ['Battery testing & replacement', 'Starter diagnostics', 'Alternator testing', 'Fuse & wiring checks'], '30–90 min'],
    ['Steering & Suspension', 'car', ['Shock replacement', 'Strut replacement', 'Tie rod service', 'Ball joint replacement'], '1–3 hrs'],
    ['Exhaust & Emission Services', 'wrench', ['Muffler service', 'Catalytic converter service', 'Emissions testing prep', 'Exhaust leak repair'], '1–2 hrs'],
    ['Belts, Hoses & Wipers', 'tire', ['Timing belt service', 'Serpentine belt replacement', 'Radiator hose replacement', 'Wiper blade replacement'], '30–90 min'],
    ['Comprehensive Vehicle Inspections', 'eye', ['Pre-purchase inspection', 'Seasonal readiness check', 'Road-trip safety inspection', 'Multi-point health report'], '45–75 min'],
  ];
  const crumbs = [['/', 'Home'], ['/mechanical-services', 'Mechanical Services']];
  const body = `${pageHero({ crumbs, eyebrow: 'Mechanical · Burnaby, BC', h1: 'Mechanical Services in Burnaby', lead: 'Brakes, tires, alignment, A/C, diagnostics and routine maintenance — handled at the same facility as your collision repair, so one visit can cover everything.', badges: ['Brakes', 'Tires & wheels', 'Alignment', 'Engine diagnostics', 'A/C'], img: { src: IMG.bay, alt: 'Bright repair shop with vehicles on lifts — illustrative photo', w: 1600, h: 807 } })}
<section class="section section--tight"><div class="container"><div class="mech-grid">${mech.map(([t, ic, items, time, url], i) => `<article class="mech-card" data-reveal style="--i:${i % 3}"><span class="mech-card__ic">${icon(ic)}</span><h3>${t}</h3>${li(items, 'ticks ticks--sm')}<div class="mech-card__foot"><span>Typical service time: <strong>${time}</strong></span>${url ? `<a href="${url}">Details ${icon('arrow')}</a>` : `<a href="/estimate">Book ${icon('arrow')}</a>`}</div></article>`).join('')}</div></div></section>
${block({ tag: 'Why one shop', title: 'Maintenance that fits around your repair.', paras: ['Because mechanical and collision work share one facility, small issues found during a repair — worn brakes, uneven tires, an alignment pull — can be explained and handled in the same visit.', 'We keep you informed and quote before authorized work begins.'], list: ['Brake pads, rotors, fluid and ABS checks', 'Tire service, balancing and rotations', 'Laser four-wheel alignment', 'A/C diagnostics and recharge'], img: IMG.diag, alt: 'Technician using a diagnostic tablet inside a vehicle', flip: true, cta: btn('/estimate', 'Request an appointment', 'primary') })}
${faqBlock([['How do I know when my brakes need service?', 'Squealing or grinding, a longer stopping distance, a soft pedal or vibration under braking are common signs. An inspection confirms what is needed.'], ['When should I get a wheel alignment?', 'After hitting a curb or pothole, if the vehicle pulls to one side, the steering wheel sits off-centre, or tires wear unevenly.'], ['Do you service vehicle A/C?', 'Yes — diagnostics, leak detection and refrigerant recharge.'], ['Do I need an appointment for mechanical work?', 'Call or send a request so the team can confirm timing. Sunday visits are by appointment.'], ...GENERIC_FAQS], 'mechf', { title: 'Mechanical service questions', text: 'What drivers ask us most about brakes, tires, alignment and A/C.' })}${ctaBand({ title: 'Book a mechanical service or ask a question.', text: 'Request an appointment through the form, or call the shop to confirm availability.' })}`;
  write('/mechanical-services', page({ path: '/mechanical-services', title: 'Mechanical Services in Burnaby | Brakes, Tires, A/C | A1 Buller Auto', desc: 'Brake repair, tire services, wheel alignment, A/C service, engine diagnostics and maintenance at A1 Buller Auto Collision in Burnaby, BC.', body, crumbs, ld: [serviceLd('Mechanical Services', '/mechanical-services', 'Brakes, tires, alignment, A/C, diagnostics and maintenance in Burnaby.')] }), { priority: '0.8' });
}

// ===================================================================== ABOUT
function about() {
  const crumbs = [['/', 'Home'], ['/about', 'About']];
  const body = `${pageHero({ crumbs, eyebrow: 'Burnaby collision and mechanical repair', h1: 'Repair guidance you can understand and work you can verify.', lead: `A1 Buller Auto Collision serves drivers from our facility at ${SITE.street} in Burnaby. Our work spans collision and structural repair, refinishing, aluminum and EV repair, wheel alignment, brakes, tires, diagnostics and maintenance.` , img: { src: IMG.collision, alt: 'Vehicles being repaired in a collision repair workshop', w: 1200, h: 800 } })}
<section class="section section--tight"><div class="container">
  ${head({ tag: 'How we approach a repair', title: 'Three habits behind every job.' })}
  <div class="trio">${[['eye', 'Inspect before promising', 'Photos help us prepare, but the repair plan is based on the vehicle, the damage found, and the procedures that apply.'], ['doc', 'Explain the repair', 'Customers receive a clear description of the work and an opportunity to ask questions before authorized repairs begin.'], ['shield', 'Document and verify', 'Structural, body, refinishing, and mechanical work is checked at the stages relevant to the repair.']].map(([ic, t, d], i) => `<article class="card card--feature" data-reveal style="--i:${i}"><span class="card__ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
</div></section>
<section class="section section--light section--tight"><div class="container split">
  <div>${eyebrow('Capabilities and credentials')}<h2 data-split>What the shop is set up to do.</h2><p class="lead" data-reveal>The shop presents its ICBC Repair Network, I-CAR, OEM collision, aluminum-repair and related credentials on the certifications page. Each repair still depends on the vehicle, damage, authorization and procedures applicable to that job.</p><div class="btn-row" data-reveal>${btn('/certifications', 'Review our credentials', 'dark')}${btn('/blog', 'Read our repair guides', 'text')}</div></div>
  <div class="panel" data-reveal><h3>Under one roof</h3>${li(['Collision and structural repair', 'Computerized frame measuring', 'Downdraft spray booth and colour matching', 'Aluminum and EV repair', 'Brakes, tires, alignment and A/C', 'Diagnostics and maintenance'])}</div>
</div></section>
<section class="section section--tight"><div class="container">
  ${head({ tag: 'By the numbers', title: 'A Burnaby shop open six days a week.' })}
  <div class="stats-band" data-reveal><div><strong>8</strong><span>Certifications &amp; affiliations</span></div><div><strong>6</strong><span>Days open each week</span></div><div><strong>5</strong><span>Metro Vancouver communities served</span></div><div><strong>4.7</strong><span>Google rating · 213 reviews</span></div></div>
  <div class="photo-row">${[[IMG.bay, 'Repair bays'], [IMG.sanding, 'Panel preparation'], [IMG.finish, 'Finishing and polish']].map(([src, a], i) => `<figure class="img-reveal" data-reveal-img style="--i:${i}">${picture(src, a, { w: 800, h: 600, sizes: '(min-width:1000px) 30vw, 100vw' })}</figure>`).join('')}</div>
</div></section>
${block({ tag: 'What to expect', title: 'From first call to the keys back in your hand.', paras: ['Tell us what happened by phone, WhatsApp or the estimate form. We inspect the vehicle, document the damage and explain the repair plan before authorized work begins.', 'During the repair we keep you updated, and the work is checked at the stages relevant to the job before you collect your vehicle.'], list: ['Free estimate request — photos welcome', 'Inspection and documented repair plan', 'Updates while the repair is under way', 'Final checks and a walk-through at pickup'], img: IMG.advisor, alt: 'Service advisor and customer inspecting a vehicle', flip: true, cta: btn('/estimate', 'Get a free estimate', 'primary') })}
${faqBlock([['Where is A1 Buller Auto Collision located?', `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}. We serve drivers from Burnaby, Vancouver, New Westminster, Richmond and Coquitlam.`], ['Are you part of the ICBC Repair Network?', 'Yes. Bring your claim number and follow the current instructions from ICBC.'], ['What can the shop repair?', 'Collision and structural repair, refinishing, dent and bumper repair, aluminum and EV repair, plus brakes, tires, alignment, A/C and diagnostics.'], ['Do you work on weekends?', 'We are open Monday to Saturday, 9:00 AM to 6:00 PM, and Sunday by appointment.'], ['Can I see your credentials?', 'Yes — the certifications page lists each credential and what it means for your repair.']], 'abf', { title: 'About the shop', text: 'The basics, answered.' })}${ctaBand({ title: 'Talk with the Burnaby shop.', text: 'Send photos and vehicle details for an initial conversation, or call to arrange an in-person assessment.' })}`;
  write('/about', page({ path: '/about', title: 'About Our Burnaby Collision Repair Shop | A1 Buller Auto Collision', desc: 'Learn about A1 Buller Auto Collision, our Burnaby repair facility, customer-first repair process, services, and collision repair credentials.', body, crumbs, ld: [businessLd()] }), { priority: '0.7' });
}

function certifications() {
  const crumbs = [['/', 'Home'], ['/certifications', 'Certifications']];
  const body = `${pageHero({ crumbs, eyebrow: 'Credentials', h1: 'Credentials that protect your car.', lead: 'Certifications dictate the procedures, tooling and parts a shop is expected to use. Here is what each of ours means for your vehicle.', img: { src: IMG.advisor, alt: 'Service advisor and customer inspecting a vehicle — illustrative photo', w: 1200, h: 804 } })}
<section class="section section--tight"><div class="container">
  <div class="cert-grid">${CERTS.map((c, i) => `<article class="cert" data-reveal style="--i:${i % 4}"><span class="cert__ic">${icon('shield')}</span><h3>${c.name}</h3><p>${c.text}</p></article>`).join('')}</div>
<div class="recog" data-reveal><div class="recog__badge"><span>I-CAR</span><small>Gold Class</small></div><div class="recog__body"><p class="recog__k">Listed on I-CAR’s shop locator</p><h3>Gold Class – Aluminum</h3><p>A1 Buller Auto Collision appears in I-CAR’s “Aluminum and Gold Class shops near you” search for Burnaby, listed as <strong>Gold Class – Aluminum</strong>, at 7055 Buller Ave, Burnaby, BC V5J 4S1.</p><p>I-CAR is the collision-repair industry’s training and education body. Recognition levels are based on role-relevant training completed across the shop.</p><div class="btn-row">${btn('https://www.i-car.com/', 'Visit I-CAR', 'ghost', 'arrowUR', ' target="_blank" rel="noopener"')}</div></div></div>
  <div class="recog recog--dif" data-reveal><div class="recog__img"><img src="${DIF_IMG}" alt="${DIF_ALT}" width="1734" height="592" loading="lazy" decoding="async"></div><div class="recog__body"><p class="recog__k">Commercial Vehicle Safety and Enforcement</p><h3>BC Designated Inspection Facility S20167</h3><p>Our facility is a BC Designated Inspection Facility, so vehicle safety inspections and the repairs that follow can be done at one Burnaby shop.</p><div class="btn-row">${btn('/inspections', 'See inspection services', 'primary')}</div></div></div>
    <div class="note" data-reveal><h3>What our repair credentials mean</h3><p>Training, tooling, documentation, and vehicle-specific procedures all contribute to a complete repair plan. Ask our team which credentials and procedures apply to your vehicle and the work it needs.</p></div>
</div></section>
${block({ tag: 'Why it matters', title: 'Credentials shape how your vehicle is repaired.', paras: ['Modern vehicles combine high-strength steel, aluminum and driver-assistance sensors, each with its own repair procedures. Training and manufacturer-approved methods help a shop follow them.', 'Every repair still depends on your vehicle, the damage and the procedures that apply — so ask the team how they relate to your job.'], list: ['Documented, vehicle-specific procedures', 'Training that is kept current', 'Parts and methods suited to the vehicle'], img: IMG.frame, alt: 'Vehicle body on a frame bench in a repair workshop', cta: btn('/estimate', 'Ask about your vehicle', 'primary') })}
${faqBlock([['What is I-CAR Gold Class?', 'An industry training recognition focused on keeping role-relevant collision repair knowledge current across the shop.'], ['What is the ICBC Repair Network?', 'A network of repair shops that handle eligible ICBC claim repairs under current ICBC requirements.'], ['Do manufacturer certifications matter?', 'They indicate approved procedures and parts for specific makes. Ask your manufacturer or dealer how repair choices relate to your warranty.'], ['Can you repair aluminum-bodied vehicles?', 'Yes. The shop has an isolated aluminum bay with dedicated tooling.'], ...GENERIC_FAQS], 'certf', { title: 'Credential questions', text: 'What our certifications mean for you.' })}${ctaBand()}`;
  write('/certifications', page({ path: '/certifications', title: 'Collision Repair Certifications | A1 Buller Auto Collision Burnaby', desc: 'Learn about A1 Buller Auto Collision’s repair-network, collision-repair, OEM procedure, aluminum-repair, and technician training credentials in Burnaby, BC.', body, crumbs }), { priority: '0.6' });
}

// ====================================================================== FAQ
function faqPage() {
  const groups = [
    ['General', HOME_FAQS],
    ['Frame & structural damage', [
      ['What is the difference between unibody and body-on-frame damage, and how does each affect repair costs?', 'In a unibody vehicle — almost every modern car and crossover — the body panels and floor structure are a single welded shell that absorbs crash energy, so damage travels through the structure and repairs need computerized measuring to restore factory dimensions. Body-on-frame vehicles, mostly trucks and larger SUVs, bolt a separate body onto a ladder frame, so a damaged section can sometimes be straightened or replaced more independently. Unibody repairs are usually more measurement-intensive, while frame repairs on trucks involve heavier structural work — which is why an accurate estimate needs the vehicle measured, not just looked at.'],
      ['Is a car considered a total loss if the frame is damaged beyond repair?', 'Frame damage alone doesn’t automatically total a vehicle. Insurers declare a total loss when the cost of a safe, complete repair approaches or exceeds the vehicle’s pre-crash value, so the same damage might be repairable on a newer car and a write-off on an older one. Structural damage does raise repair cost significantly, which is why it often tips the calculation. A shop with computerized measuring can document what’s actually repairable, and that documentation is what the insurer’s decision is based on.'],
      ['What are the most common signs that your car frame is bent or damaged after an accident?', 'Look for uneven gaps around the doors, hood, or trunk, doors that no longer close cleanly, and body panels that don’t line up the way they used to. On the road, a pull to one side, off-centre steering wheel, uneven or rapid tire wear, and new vibrations or creaking are common signs. Fresh wrinkles or buckling in the floor pan, inner fenders, or trunk floor are strong indicators. None of these are conclusive on their own — structural damage is confirmed by measuring the vehicle against factory specifications.'],
      ['Can I still safely drive my vehicle if I suspect the frame is damaged?', 'It’s not worth the risk. Structural damage changes how the vehicle absorbs energy in another impact, and it can affect steering geometry, suspension alignment, and how airbags and crumple zones perform. Warning signs like pulling, misaligned panels, or unusual noises mean it should be inspected before further driving. Have it towed or inspected rather than driven any distance — a measurement check is quick and tells you definitively.'],
      ['How does a body shop diagnose car frame damage after a collision?', 'The vehicle is measured against the manufacturer’s factory dimensions using a computerized laser or electronic measuring system, which compares dozens of reference points to spec. That produces a pre-repair report showing exactly where and how far the structure has moved. After pulling and straightening, the vehicle is measured again and a post-repair report confirms it’s back within tolerance. Those two reports are your proof the repair was done properly — always ask for them.'],
    ]],
    ['Certifications & standards', [
      ['Why should I choose an I-CAR Gold Class certified repair shop after an accident?', 'I-CAR Gold Class recognises shops where the technicians hold current training across the roles involved in a complete repair — estimating, structural, non-structural, and refinishing. It matters because modern vehicles combine high-strength steels, aluminum, and driver-assistance sensors that each have specific repair procedures. Gold Class is a signal that the shop trains to those procedures rather than improvising, which affects both safety and how well the repair holds up.'],
      ['How does a collision repair shop earn and maintain I-CAR Gold Class status?', 'The shop has to have trained, currently-credentialed people in each key repair role, and that training has to be kept up annually — it isn’t a one-time certificate. Technicians complete role-relevant courses and stay current as vehicle technology changes, and the shop is re-evaluated to keep the designation. That ongoing requirement is exactly why the designation is meaningful: it reflects present-day capability, not something earned years ago.'],
      ['What is the difference between I-CAR Gold Class and other auto body shop certifications?', 'I-CAR Gold Class is training-based and brand-neutral — it certifies that the shop’s people are trained to current industry repair standards across all makes. Manufacturer certifications are model-specific and typically also require particular tooling, equipment, and OEM parts usage. Insurer networks like the ICBC Repair Network are about accreditation and claim handling rather than technician training. The strongest shops carry a combination, because each covers something the others don’t.'],
    ]],
  ];
  const all = groups.flatMap((g) => g[1]);
  const crumbs = [['/', 'Home'], ['/faq', 'FAQs']];
  const body = `${pageHero({ crumbs, eyebrow: 'Answers from our shop floor', h1: 'Collision repair questions, answered.', lead: 'Insurance claims, frame damage, total-loss decisions and repair standards — explained plainly.' })}
<section class="section section--tight"><div class="container faq-page">${groups.map(([t, items], gi) => `<div class="faq-group"><h2 data-split>${t}</h2>${faqList(items, { name: 'fq' + gi })}</div>`).join('')}</div></section>
<section class="section section--tight"><div class="container"><div class="note" data-reveal><h3>Still not sure where you stand?</h3><p>Send us photos of the damage and we’ll tell you honestly what it needs — and whether a claim is worth filing. Free, no obligation.</p><div class="btn-row">${btn('/estimate', 'Get a free estimate', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}</div></div></div></section>`;
  write('/faq', page({ path: '/faq', title: 'Collision Repair & Insurance Claim FAQs | A1 Buller Auto Collision', desc: 'Answers about ICBC and auto insurance claims, frame damage, total-loss decisions, and collision repair standards from a Burnaby repair shop.', body, crumbs, ld: [faqLd(all)] }), { priority: '0.7' });
}

// =================================================================== CONTACT
function contact() {
  const crumbs = [['/', 'Home'], ['/contact', 'Contact']];
  const body = `${pageHero({ crumbs, eyebrow: 'Contact', h1: 'Contact our Burnaby auto body shop.', lead: 'Questions, quotes, or want to describe a repair? Send a note and attach a few photos — we’ll follow up quickly.', actions: false, aside: false })}
<section class="section section--dark section--tight"><div class="container contact__grid">
  <div class="contact__info">
    <ul class="info-list">
      <li data-reveal>${icon('pin')}<div><h3>Visit</h3><p>${SITE.street}<br>${SITE.city}, ${SITE.region} ${SITE.postal}, Canada</p><a href="${SITE.map}" target="_blank" rel="noopener">Get directions ${icon('arrowUR')}</a></div></li>
      <li data-reveal>${icon('phone')}<div><h3>Call &amp; WhatsApp</h3><p><a href="${SITE.phoneHref}">${SITE.phone}</a></p><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Chat on WhatsApp ${icon('arrowUR')}</a></div></li>
      <li data-reveal>${icon('mail')}<div><h3>Email</h3><p><a href="mailto:${SITE.email}">${SITE.email}</a></p></div></li>
      <li data-reveal>${icon('clock')}<div><h3>Opening hours</h3><p>${SITE.hours}<br>${SITE.hoursSun}</p></div></li>
    </ul>
    <div class="map" data-reveal><iframe title="Map showing A1 Buller Auto Collision at 7055 Buller Ave, Burnaby" src="${SITE.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" width="600" height="320"></iframe></div>
  </div>
  <div class="formcard" data-reveal>${estimateForm({ id: 'cf', title: 'Book a repair or request an estimate', sub: 'Attach a few photos of the damage and we’ll come back with a clear, no-obligation estimate — usually within one business day.', msgLabel: 'How can we help?', full: false, button: 'Submit request', source: 'contact' })}</div>
</div></section>
${faqBlock([['How quickly will I hear back?', 'We aim to reply within one business day. For urgent questions, call or message us on WhatsApp.'], ['Can I attach photos of the damage?', 'Yes — up to 5 images, 10 MB each. Wide and close-up views help.'], ['Do I need an appointment to visit?', 'Please call or send a request first so the team can confirm timing. Sunday visits are by appointment.'], ['How do I find the shop?', `We are at ${SITE.street}, ${SITE.city}. Use the “Get directions” link above to open the map.`]], 'cf2', { title: 'Before you get in touch', text: 'Short answers to common contact questions.' })}`;
  write('/contact', page({ path: '/contact', title: 'Contact Our Burnaby Auto Body Shop | A1 Buller Auto Collision', desc: 'Contact A1 Buller Auto Collision in Burnaby for a repair estimate. Send details and vehicle photos, call (604) 423-4524, or visit 7055 Buller Ave.', body, crumbs, ld: [businessLd()] }), { priority: '0.8' });
}

// ===================================================================== BLOG
const postHeading = (p) => ([...p.items].reverse().find(([t, c]) => t === 'li' && c.startsWith('/') && c !== '/Blog') || ['', '/' + p.title])[1].replace(/^\//, '');
const BLOG_IMG = { 'what-to-do-after-car-accident-bc': IMG.blogBody, 'icbc-collision-repair-process-burnaby': IMG.blogInspect, 'paintless-dent-repair-vs-body-repair': IMG.blogBody, 'signs-of-frame-damage-after-collision': IMG.blogSteer, 'repair-or-replace-damaged-bumper': IMG.blogBody, 'what-is-a-fender-bender': IMG.blogBody };
const readMin = (items) => Math.max(3, Math.round(items.map(([, c]) => c).join(' ').split(/\s+/).length / 200));
function blog() {
  const crumbs = [['/', 'Home'], ['/blog', 'Blog']];
  const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  const body = `${pageHero({ crumbs, h1: 'Our Blog', lead: 'Practical guides on collision claims, dent and bumper repair, structural damage, refinishing, and keeping your vehicle road-ready.', actions: false, aside: false })}
<section class="section section--tight"><div class="container"><div class="post-grid">${blogPosts.map((p, i) => `<article class="post" data-reveal style="--i:${i % 3}"><a class="post__img" href="/blog/${p.slug}" tabindex="-1" aria-hidden="true">${picture(BLOG_IMG[p.slug], postHeading(p), { w: 768, h: 512, sizes: '(min-width:1000px) 420px, (min-width:600px) 45vw, 100vw' })}</a><span class="post__cat">${esc(p.cat)}</span><h2><a href="/blog/${p.slug}">${esc(postHeading(p))}</a></h2><p>${esc(p.desc)}</p><span class="post__meta"><span>A1 Buller Auto Collision Team</span><span>·</span><span>${fmt(p.date)}</span></span><a class="post__go" href="/blog/${p.slug}">Read guide ${icon('arrow')}</a></article>`).join('')}</div></div></section>
${faqBlock([['Can a blog guide replace an inspection?', 'No. The guides explain common repair considerations. Hidden damage can only be confirmed in person, so send photos or book an inspection.'], ['What should I do first after a collision?', 'Check for injuries, call 911 if needed, photograph the scene and the damage, and report the claim. Our “What to do after a car accident in BC” guide covers the checklist.'], ['Can I ask about a topic that is not covered?', 'Yes — use the contact page or call the shop and the team will point you in the right direction.']], 'blogf', { title: 'About our guides', text: 'How to use these repair guides.' })}${ctaBand()}`;
  write('/blog', page({ path: '/blog', title: 'Auto Body & ICBC Repair Guides | A1 Buller Auto Collision Burnaby', desc: 'Auto body, collision repair, insurance claim, refinishing, and vehicle-care guidance from A1 Buller Auto Collision in Burnaby, BC.', body, crumbs }), { priority: '0.6' });

  for (const p of blogPosts) {
    const heading = postHeading(p);
    const stop = p.items.findIndex(([t, c]) => t === 'h2' && c === 'Need an in-person assessment?');
    const items = p.items.slice(0, stop === -1 ? undefined : stop).filter(([t, c], i) => !(t === 'li' && (c === 'Home' || c.startsWith('/'))));
    let html = '', inList = false;
    for (const [t, c] of items) {
      if (t === 'li') { if (!inList) { html += '<ul class="ticks">'; inList = true; } html += `<li>${icon('check')}<span>${esc(c)}</span></li>`; continue; }
      if (inList) { html += '</ul>'; inList = false; }
      html += t === 'h2' ? `<h2>${esc(c)}</h2>` : t === 'h3' ? `<h3>${esc(c)}</h3>` : `<p>${esc(c)}</p>`;
    }
    if (inList) html += '</ul>';
    const intro = items.find(([t]) => t === 'p');
    html = html.replace(`<p>${esc(intro[1])}</p>`, '');
    const path = `/blog/${p.slug}`;
    const cr = [['/', 'Home'], ['/blog', 'Blog'], [path, heading]];
    const hero = pageHero({ crumbs: cr, eyebrow: p.cat, h1: esc(heading), lead: esc(intro[1]), actions: false, aside: false, extra: `<p class="byline" data-reveal>By A1 Buller Auto Collision Team · ${fmt(p.date)} · ${readMin(items)} min read</p>` });
    const b = `${hero}
<section class="section section--tight"><div class="container article">
  <div><figure class="article__feature">${picture(BLOG_IMG[p.slug], heading, { w: 1200, h: 800, eager: true, sizes: '(min-width:1000px) 800px, 100vw' })}</figure><article class="prose">${html}</article></div>
  <aside class="article__aside"><div class="glance" data-reveal><h3>Need an in-person assessment?</h3><p>Photos can help us prepare, but an inspection is the best way to confirm hidden damage and the correct repair.</p>${btn('/estimate', 'Send your details & photos', 'primary')}${btn(SITE.phoneHref, 'Call ' + SITE.phone, 'ghost', 'phone')}</div></aside>
</div></section>${ctaBand()}`;
    write(path, page({ path, title: `${p.title.split(' | ')[0]} | A1 Buller Auto Collision`, desc: p.desc, body: b, crumbs: cr, ld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: heading, description: p.desc, datePublished: p.date, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@id': SITE.url + '/#business' }, mainEntityOfPage: SITE.url + path }] }), { priority: '0.5' });
  }
}

// ================================================================== REVIEWS
function reviewsPage() {
  const reviews = JSON.parse(readFileSync(join(ROOT, 'data/reviews.json'), 'utf8'));
  const G = 'https://www.google.com/maps/search/?api=1&query=A1%20Buller%20Auto%20Collision%207055%20Buller%20Ave%20Burnaby';
  const crumbs = [['/', 'Home'], ['/reviews', 'Reviews']];
  const body = `${pageHero({ crumbs, eyebrow: 'Google reviews', h1: 'What drivers say about A1 Buller.', lead: 'Twenty public Google reviews from drivers across Metro Vancouver, condensed with the key points in bold.', actions: false, aside: false })}
<section class="section section--tight"><div class="container">
  <div class="rv-top" data-reveal><div class="rv__score"><strong>4.7</strong><div><span class="rv__stars" aria-label="4.7 out of 5 stars">${icon('star').repeat(5)}</span><span>213 Google reviews</span></div></div>${btn(G, 'See all reviews on Google', 'dark', 'arrowUR', ' target="_blank" rel="noopener"')}</div>
  <div class="rv-page">${reviews.map((r, i) => `<article class="rv-tile" data-reveal style="--i:${i % 2}">
    <figure class="rv-tile__img">${picture(IMG[r.img], r.service, { w: 800, h: 400, sizes: '(min-width:1000px) 640px, 100vw' })}<figcaption>${esc(r.service)}</figcaption></figure>
    <div class="rv-tile__body"><span class="rv__stars" aria-label="5 out of 5 stars">${icon('star').repeat(5)}</span><blockquote>${r.html}</blockquote><footer><span class="rv-card__av" aria-hidden="true">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong><span>Google review</span></span></footer></div>
  </article>`).join('')}</div>
</div></section>
${faqBlock([['Are these reviews from Google?', 'Yes. They are public Google reviews, shortened for readability. Read the full, unedited reviews on our Google listing.'], ['Can I leave a review?', 'Yes — open our Google listing and choose “Write a review”. We appreciate every one.'], ['How is the rating calculated?', 'Google calculates the 4.7 average from all 213 reviews on our listing, including every rating, not only the ones shown here.']], 'rvf', { title: 'About these reviews', text: 'Where the reviews come from.' })}${ctaBand()}`;
  write('/reviews', page({ path: '/reviews', title: 'Customer Reviews | A1 Buller Auto Collision Burnaby', desc: 'Read Google reviews of A1 Buller Auto Collision in Burnaby, BC — ICBC claim repairs, bumper and fender repair, paint matching and more.', body, crumbs, ld: [businessLd()] }), { priority: '0.7' });
}

// =================================================================== PRIVACY
function privacy() {
  const sections = [
    ['Information you choose to provide', 'Contact and appointment forms may collect your name, email address, phone number, message, vehicle or service details, preferred appointment information, and files such as vehicle-damage photos or PDFs. Please do not upload unrelated confidential information.'],
    ['How we use submitted information', 'We use it to answer questions, assess the requested service, prepare for an appointment, communicate about estimates or repairs, prevent form abuse, and keep appropriate business records. We do not sell personal information submitted through the website.'],
    ['Service providers and storage', 'Website hosting and email-delivery providers process information as needed to operate the site and deliver requests to the shop. Website infrastructure may also create routine security and diagnostic logs, such as IP address, browser information, requested URL, and timestamp.'],
    ['Analytics and cookies', 'The website does not currently load Google Analytics. If optional analytics is introduced, this policy and any required consent controls should be updated before collection begins.'],
    ['Retention and deletion requests', 'Information is retained only as reasonably needed for communication, service, security, record-keeping, and applicable legal obligations. To request access, correction, or deletion, contact the shop using the details above. Some records may need to be retained where required or reasonably necessary.'],
    ['Third-party links', 'Links to maps, social networks, messaging services, insurers, and other websites are governed by those providers’ own privacy terms.'],
    ['Policy updates', 'We may update this policy when the website or its service providers change. The effective date at the top identifies the current version.'],
  ];
  const crumbs = [['/', 'Home'], ['/privacy', 'Privacy policy']];
  const body = `<section class="page-hero page-hero--article"><div class="container page-hero__inner"><div class="page-hero__copy">${breadcrumbs(crumbs)}<h1>Privacy Policy</h1><p class="lead">Effective October 6, 2026</p></div></div></section>
<section class="section section--tight"><div class="container"><article class="prose prose--narrow"><p>This policy explains how ${SITE.legalName} handles information submitted through this website. If you have a privacy question, contact us at <a href="mailto:${SITE.email}">${SITE.email}</a> or <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p>${sections.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}</article></div></section>`;
  write('/privacy', page({ path: '/privacy', title: 'Privacy Policy | A1 Buller Auto Collision Burnaby', desc: 'How A1 Buller Auto Collision handles contact details, vehicle information, photos, appointment requests, and website service data.', body, crumbs }), { priority: '0.2' });
}

function notFound() {
  const body = `<section class="page-hero"><div class="container page-hero__inner"><div class="page-hero__copy">${eyebrow('Error 404')}<h1>That page has left the shop.</h1><p class="lead">The page you’re looking for doesn’t exist or has moved. Try one of these instead.</p><div class="btn-row">${btn('/', 'Back to home', 'primary')}${btn('/services', 'Our services', 'ghost')}${btn('/estimate', 'Request an estimate', 'ghost')}</div></div></div></section>`;
  write('/404.html', page({ path: '/404', title: 'Page not found | A1 Buller Auto Collision', desc: 'Page not found.', body, noindex: true }), { sitemap: false });
}

// ================================================================== BUILD
home(); servicesHub(); detailPages(); landings(); areaPages(); inspectionPages(); mechanical(); about(); certifications(); faqPage(); contact(); blog(); reviewsPage(); privacy(); notFound();

const today = new Date().toISOString().slice(0, 10);
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map((w) => `  <url><loc>${SITE.url}${w.path === '/' ? '/' : w.path}</loc><lastmod>${today}</lastmod><priority>${w.priority}</priority></url>`).join('\n')}\n</urlset>\n`, { sitemap: false });
write('/google79648dbb36dfda3d.html', 'google-site-verification: google79648dbb36dfda3d.html', { sitemap: false });
write('/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`, { sitemap: false });
write('/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0e0f11"/><text x="32" y="43" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-style="italic" font-size="30" fill="#f4f5f6">A<tspan fill="#2f6bff">1</tspan></text></svg>`, { sitemap: false });
console.log(`Built ${written.length} pages → public/`);
