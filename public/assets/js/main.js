/* A1 Buller Auto Collision — site behaviour (no dependencies) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- header: scrolled state, mobile menu, mega menu ---- */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 24);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('[data-nav-toggle]');
  const menu = $('[data-mobile-menu]');
  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    header.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle && toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); $$('.has-mega.is-open').forEach((m) => m.classList.remove('is-open')); } });
  addEventListener('resize', () => { if (innerWidth > 1060) setMenu(false); });

  const mega = $('[data-mega]');
  if (mega) {
    const trig = $('.mega-trigger', mega);
    // keyboard users: Enter on the trigger still navigates; arrow-down opens the panel
    trig.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); mega.classList.add('is-open'); trig.setAttribute('aria-expanded', 'true'); $('.mega a', mega).focus(); } });
    mega.addEventListener('focusout', (e) => { if (!mega.contains(e.relatedTarget)) { mega.classList.remove('is-open'); trig.setAttribute('aria-expanded', 'false'); } });
    mega.addEventListener('mouseenter', () => trig.setAttribute('aria-expanded', 'true'));
    mega.addEventListener('mouseleave', () => trig.setAttribute('aria-expanded', 'false'));
  }

  /* ---- page transitions (soft curtain between internal pages) ---- */
  const curtain = $('[data-curtain]');
  if (curtain && !reduce) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash) || /^(tel|mailto):/.test(a.getAttribute('href'))) return;
      e.preventDefault();
      curtain.classList.add('is-on');
      setTimeout(() => { location.href = u.href; }, 260);
    });
    addEventListener('pageshow', (e) => { if (e.persisted) curtain.classList.remove('is-on'); });
  }

  /* ---- split headings into words ---- */
  $$('[data-split]').forEach((el) => {
    if (el.querySelector('.w')) return;
    let n = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = tok; w.style.setProperty('--wi', n++); w.append(i); frag.append(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(el);
  });

  /* ---- scroll reveals ---- */
  const targets = $$('[data-reveal],[data-reveal-img],[data-split]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach((t) => io.observe(t));
  } else targets.forEach((t) => t.classList.add('is-in'));

  /* ---- process steps: staged entrance, then a moving highlight ---- */
  const steps = $('[data-steps]');
  if (steps) {
    const list = $$('.step', steps);
    if (reduce || !('IntersectionObserver' in window)) { steps.classList.add('is-in'); steps.style.setProperty('--p', 1); }
    else new IntersectionObserver(([en], o) => {
      if (!en.isIntersecting) return; o.disconnect();
      steps.classList.add('is-in'); steps.style.setProperty('--p', 1);
      let i = 0;
      setTimeout(() => {
        const tick = () => { list.forEach((s, k) => s.classList.toggle('is-active', k === i)); i = (i + 1) % list.length; };
        tick(); setInterval(tick, 2600);
      }, 1700);
    }, { threshold: 0.3 }).observe(steps);
  }

  /* ---- rolling-digit counters (verified numbers only) ---- */
  $$('[data-odo]').forEach((el) => {
    const val = el.dataset.odo;
    el.setAttribute('aria-label', val);
    if (reduce || !('IntersectionObserver' in window)) return;
    el.textContent = '';
    let k = 0;
    [...val].forEach((ch) => {
      if (!/\d/.test(ch)) { const s = document.createElement('span'); s.className = 'odo__s'; s.textContent = ch; s.setAttribute('aria-hidden', 'true'); el.append(s); return; }
      const d = document.createElement('span'); d.className = 'odo__d'; d.setAttribute('aria-hidden', 'true');
      const col = document.createElement('span'); col.className = 'odo__col';
      col.style.setProperty('--to', 10 + +ch); col.style.setProperty('--k', k++);
      for (let n = 0; n < 20; n++) { const i = document.createElement('i'); i.textContent = n % 10; col.append(i); }
      d.append(col); el.append(d);
    });
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { o.disconnect(); requestAnimationFrame(() => el.classList.add('is-in')); } }, { threshold: 0.6 }).observe(el);
  });

  /* ---- scroll progress bar, hero parallax, stacked review cards ---- */
  if (!reduce) {
    const bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
    const heroMedia = $('.hero__media');
    const rv = $('[data-rv]');
    const cards = rv ? $$('.rv-card', rv) : [];
    const desk = matchMedia('(min-width: 901px)');
    let ticking = false;
    const frame = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--sp', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      if (heroMedia && scrollY < 1000) heroMedia.style.transform = `translate3d(0,${(scrollY * 0.16).toFixed(1)}px,0)`;
      if (cards.length) cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next || !desk.matches) { card.style.transform = ''; card.style.opacity = ''; return; }
        const stick = parseFloat(getComputedStyle(card).top) || 0;
        const dist = next.getBoundingClientRect().top - stick - 16;
        const p = Math.max(0, Math.min(1, 1 - dist / (card.offsetHeight * 0.9)));
        card.style.transform = `translateY(${(-p * 16).toFixed(1)}px) scale(${(1 - p * 0.07).toFixed(4)})`;
        card.style.opacity = (1 - p * 0.92).toFixed(3);
      });
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();

    /* soft spotlight that follows the pointer over cards */
    document.addEventListener('pointermove', (e) => {
      const t = e.target.closest && e.target.closest('.card,.svc-card,.hub-card,.mech-card,.cert,.post');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---- FAQ accordion ---- */
  $$('[data-faq] .faq__q button').forEach((b) => {
    b.addEventListener('click', () => {
      const item = b.closest('.faq__item');
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open);
      item.classList.toggle('is-open', open);
    });
  });

  /* ---- estimate / contact forms ---- */
  const MAX_FILES = 5, MAX_MB = 10;
  const ENDPOINT = '/api/contact';
  const mailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  $$('[data-estimate-form]').forEach((form) => {
    const drop = $('[data-drop]', form), input = $('input[type=file]', form), list = $('[data-files]', form);
    const status = $('[data-status]', form), label = $('[data-label]', form);
    let files = [];
    const err = (n, m) => { const e = $(`[data-err="${n}"]`, form); if (e) e.textContent = m || ''; const f = e && e.closest('.field'); if (f) f.classList.toggle('has-err', !!m); };
    const fmt = (b) => (b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
    const render = () => {
      list.innerHTML = '';
      files.forEach((f, i) => {
        const li = document.createElement('li');
        const s = document.createElement('span'); s.textContent = `${f.name} · ${fmt(f.size)}`;
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', `Remove ${f.name}`);
        b.addEventListener('click', () => { files.splice(i, 1); render(); });
        li.append(s, b); list.append(li);
      });
    };
    const add = (incoming) => {
      err('files', '');
      for (const f of incoming) {
        if (files.length >= MAX_FILES) { err('files', `You can attach up to ${MAX_FILES} files.`); break; }
        if (!(f.type.startsWith('image/') || f.type === 'application/pdf')) { err('files', `“${f.name}” isn’t an image or PDF.`); continue; }
        if (f.size > MAX_MB * 1048576) { err('files', `“${f.name}” is larger than ${MAX_MB} MB.`); continue; }
        files.push(f);
      }
      render();
    };
    input.addEventListener('change', () => { add([...input.files]); input.value = ''; });
    ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
    drop.addEventListener('drop', (e) => add([...e.dataTransfer.files]));

    const toB64 = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
    const val = (n) => (form.elements[n] ? form.elements[n].value.trim() : '');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form__status'; status.textContent = '';
      ['name', 'email', 'phone', 'message'].forEach((n) => err(n, ''));
      let ok = true;
      if (!val('name')) { err('name', 'Please enter your name.'); ok = false; }
      if (!val('email') && !val('phone')) { err('email', 'Enter an email or phone number.'); err('phone', 'Enter an email or phone number.'); ok = false; }
      else if (val('email') && !mailRe.test(val('email'))) { err('email', 'Please enter a valid email.'); ok = false; }
      if (!val('message')) { err('message', 'Tell us briefly what happened.'); ok = false; }
      if (!ok) { const f = $('.has-err input, .has-err textarea', form); f && f.focus(); return; }

      form.classList.add('is-loading'); label.textContent = 'Sending…';
      try {
        const shrink = async (f) => {
          if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return { filename: f.name, type: f.type, content: await toB64(f) };
          try {
            const bmp = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
            const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
            c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
            const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.8));
            if (blob && blob.size < f.size) return { filename: f.name.replace(/\.\w+$/, '') + '.jpg', type: 'image/jpeg', content: await toB64(blob) };
          } catch (e) { /* fall back to the original file */ }
          return { filename: f.name, type: f.type, content: await toB64(f) };
        };
        const attachments = await Promise.all(files.map(shrink));
        if (attachments.reduce((n, a) => n + a.content.length, 0) > 3.2e6) throw new Error('Those photos are too large to send online. Please attach fewer or smaller photos, or message us on WhatsApp.');
        const details = [['Vehicle', [val('year'), val('make'), val('model')].filter(Boolean).join(' ')], ['Repair type', val('repair')]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
        const res = await fetch(ENDPOINT, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: val('name'), email: val('email'), phone: val('phone'), website: val('website'),
            source: '/' + (form.dataset.source || location.pathname.slice(1)),
            vehicle: { year: val('year'), make: val('make'), model: val('model') }, repair: val('repair'),
            message: `[Page: ${location.pathname}]\n${details ? details + '\n' : ''}\n${val('message')}`,
            attachments,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false) throw new Error(data.error || 'We couldn’t send your request. Please try again or call us.');
        form.reset(); files = []; render();
        status.className = 'form__status is-ok';
        status.textContent = 'Thank you — your request has been sent. Our Burnaby team will be in touch soon.';
        status.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      } catch (x) {
        status.className = 'form__status is-err';
        status.textContent = (x && x.message) || 'Something went wrong. Please call (604) 423-4524.';
      } finally {
        form.classList.remove('is-loading'); label.textContent = label.dataset.orig || label.textContent.replace('Sending…', '') || 'Send';
      }
    });
    label.dataset.orig = label.textContent;
  });
})();

/* Sticky columns: in each form + content grid, the shorter column stays put while the taller one scrolls.
   A column taller than the viewport sticks by its bottom edge so all of it can be reached. */
(() => {
  const grids = [...document.querySelectorAll('.land__grid')];
  if (!grids.length) return;
  const mq = window.matchMedia('(min-width:961px)');
  const headH = () => (document.querySelector('.site-header')?.offsetHeight || 76);
  const place = () => {
    grids.forEach((g) => {
      const cols = [g.querySelector('.land__main'), g.querySelector('.land__form')].filter(Boolean);
      cols.forEach((c) => { c.style.position = ''; c.style.top = ''; c.style.alignSelf = ''; });
      if (!mq.matches || cols.length < 2) return;
      const [a, b] = cols; const short = a.offsetHeight <= b.offsetHeight ? a : b; const tall = short === a ? b : a;
      if (tall.offsetHeight - short.offsetHeight < 40) return;
      const top = headH() + 24, vh = window.innerHeight, h = short.offsetHeight;
      short.style.position = 'sticky'; short.style.alignSelf = 'start';
      short.style.top = (h + top + 24 <= vh ? top : Math.min(top, vh - h - 24)) + 'px';
    });
  };
  let t; const queue = () => { clearTimeout(t); t = setTimeout(place, 80); };
  addEventListener('load', place); addEventListener('resize', queue); mq.addEventListener?.('change', place);
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(queue); grids.forEach((g) => g.querySelectorAll('.land__main,.land__form').forEach((c) => ro.observe(c))); }
  place();
})();
