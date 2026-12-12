/* Page-specific rendering. Each page sets <body data-page="…">. */
(function () {
  const SS = window.SS;
  const D = window.SS_DATA;
  const esc = SS.esc;
  const page = document.body.dataset.page;
  const $ = (id) => document.getElementById(id);
  const $$1 = (sel) => document.querySelector(sel);

  /* title, description and canonical address for pages that show one item (?s=, ?t=, ?i=, ?p=) */
  function setTitle(t, desc, key, slug) {
    document.title = t + ' · Shooting Stars Media';
    if (desc) { const m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', desc); }
    const c = document.querySelector('link[rel="canonical"]');
    if (c && key && slug) c.setAttribute('href', c.getAttribute('href').split('?')[0] + '?' + key + '=' + slug);
  }
  function notFound(el, what) { el.innerHTML = `<div class="wrap section"><h1 class="h1">That ${what} isn’t here.</h1><p class="lead mt-m">It may have moved.</p><div class="row mt-m"><a class="btn btn-primary" href="index.html">Back to home</a></div></div>`; }

  /* ---------- shared blocks ---------- */
  const C = window.SS_CONFIG || {};
  const svcBy = (name) => D.services.find((s) => s.name === name);
  function servicesGrid(el, list) {
    el.innerHTML = (list || D.services).map((s) => `<a class="card card-link reveal svc-card" href="service.html?s=${s.slug}">${SS.mock(s.key)}<h3>${esc(s.name)} <span class="arr">↗</span></h3><p>${esc(s.intro)}</p></a>`).join('');
  }
  function helpGrid(el, items) {
    el.innerHTML = items.map(([label, slug]) => { const i = D.industries.find((x) => x.slug === slug) || {}; return `<a class="card card-link reveal help" href="industry.html?i=${slug}">${SS.icon(i.icon)}<h3>${esc(label)} <span class="arr">↗</span></h3><p>${esc(i.intro || '')}</p></a>`; }).join('');
  }
  function occasionsGrid(el) {
    el.innerHTML = D.occasions.map((o) => `<a class="card card-link reveal occ" href="shoot.html?t=${o.slug}">${SS.ill(o.icon, o.name)}<h3>${esc(o.name)} <span class="arr">↗</span></h3><p>${esc(o.work)}</p></a>`).join('') +
      `<a class="card card-link reveal occ other" href="enquiry.html?type=${encodeURIComponent('Other / Not sure')}"><div class="ill other-ill">?</div><h3>Something else <span class="arr">↗</span></h3><p>Tell us what you need</p></a>`;
  }
  function whyList(el) { el.innerHTML = D.whyUs.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join(''); }
  function faqList(el, list) { el.innerHTML = list.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''); }
  function projectCard(p) {
    return `<a class="card card-link reveal" href="project.html?p=${p.slug}">${SS.ill(SS.illFor.project[p.slug] || 'rocket', p.title)}<span class="eyebrow">Concept project · ${esc(p.industry)}</span><h3>${esc(p.title)} <span class="arr">↗</span></h3><p>${esc(p.desc)}</p></a>`;
  }
  function labWorkGrid(el) {
    el.innerHTML = D.labWork.map((w) => {
      const svc = svcBy(w.service);
      return `<a class="card card-link reveal" href="service.html?s=${svc ? svc.slug : ''}">${SS.ill(SS.illFor.service[svc ? svc.key : ''] || 'pen', w.service)}<span class="eyebrow">Concept project</span><h3>${esc(w.work)} <span class="arr">↗</span></h3><p>${esc(w.service)}</p></a>`;
    }).join('');
  }
  /* Contact buttons, location lines and the trust section, all from config.js / data.js. */
  function contactBits() {
    SS.$$('[data-contact-buttons]').forEach((el) => { el.innerHTML = SS.contactButtons(el.dataset.wa); if (!el.innerHTML) el.hidden = true; });
    SS.$$('[data-contact-none]').forEach((el) => { el.hidden = !!(C.WHATSAPP || C.PHONE); });
    const areas = (C.AREAS || []).filter(Boolean);
    const where = C.LOCATION ? `${SS.icon('house')} Based in ${esc(C.LOCATION)}${areas.length ? ` · Serving ${areas.map(esc).join(', ')}` : ''}${C.TELUGU ? ' · We speak Telugu' : ''}` : (C.TELUGU ? 'We speak English and Telugu' : '');
    SS.$$('[data-where]').forEach((el) => { el.innerHTML = where; el.hidden = !where; });
    const cities = (C.CITIES || []).filter(Boolean);
    SS.$$('[data-cities]').forEach((el) => { el.innerHTML = cities.length ? `${SS.icon('house')} ${cities.map(esc).join(' · ')}` : ''; el.hidden = !cities.length; });
    SS.$$('[data-where-full]').forEach((el) => {
      if (!C.LOCATION) return;
      el.innerHTML = `<b>${esc(C.LOCATION)}</b>${C.ADDRESS ? `<br>${esc(C.ADDRESS)}` : ''}${areas.length ? `<br>We also work in ${areas.map(esc).join(', ')}.` : ''}${C.TELUGU ? '<br>మేము తెలుగులో మాట్లాడతాం · We speak Telugu.' : ''}`;
    });
    const t = $('trust');
    if (t && (D.testimonials.length || D.clients.length)) {
      t.hidden = false;
      $('trust-logos').innerHTML = D.clients.map((c) => c.logo ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy">` : `<span>${esc(c.name)}</span>`).join('');
      $('trust-quotes').innerHTML = D.testimonials.map((q) => `<figure class="card quote reveal"><blockquote>“${esc(q.quote)}”</blockquote><figcaption><b>${esc(q.name)}</b>${q.role ? ' · ' + esc(q.role) : ''}</figcaption></figure>`).join('');
    }
  }

  /* ---------- item pages: their own picture/video, numbered points, client work ---------- */
  function detailMedia(el, m, fallback) {
    if (!el) return;
    m = m || {};
    el.innerHTML = m.video ? `<video muted loop playsinline autoplay preload="metadata" poster="${esc(m.img || '')}" aria-hidden="true"><source src="${esc(m.video)}" type="video/mp4"></video>`
      : m.img ? `<img src="${esc(m.img)}" alt="" decoding="async" fetchpriority="high">`
      : m.mock ? SS.mock(m.mock) : (fallback || '');
    el.classList.toggle('portrait', !!m.video);
    const v = el.querySelector('video'); if (v && SS.reduce) v.removeAttribute('autoplay');
  }
  const numbered = (el, list) => { el.innerHTML = list.map((t, i) => `<li class="reveal"><span>${String(i + 1).padStart(2, '0')}</span><b>${esc(t)}</b></li>`).join(''); };
  function clientWork(key, cats) {
    const sec = $(key + '-work-section');
    if (!sec || !cats || !cats.length) return;
    SS.content().then((c) => {
      const list = SS.visibleReels(c.reels).filter((r) => r.client && cats.includes(r.category));
      if (!list.length) return;
      sec.hidden = false;
      SS.renderReelRail($(key + '-work'), SS.mixReels(list), 8);
    });
  }

  /* ---------- Films packages ---------- */
  function packagesBlock(root, packages) {
    let mode = SS.param('mode') === 'professional' ? 'professional' : 'instant';
    let cat = null;
    const modes = root.querySelector('[data-modes]'), tabs = root.querySelector('[data-tabs]'), grid = root.querySelector('[data-grid]');
    const shootFor = (c) => (/sport/i.test(c) ? 'Sports Event' : /wedding/i.test(c) ? 'Wedding / Engagement / Function' : /business|brand/i.test(c) ? 'Commercial / Brand Shoot' : '');
    const row = (label, v) => (v ? `<div class="pk-row"><small>${label}</small><span>${esc(v)}</span></div>` : '');
    function draw() {
      const cats = Object.keys(packages[mode] || {});
      if (!cat || !cats.includes(cat)) cat = cats[0];
      SS.$$('[data-mode]', modes).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      root.querySelector('[data-mhead]').textContent = mode === 'instant' ? 'Instant packages' : 'Professional packages';
      tabs.innerHTML = cats.map((c) => `<button class="chip" role="tab" type="button" aria-selected="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
      grid.innerHTML = (packages[mode][cat] || []).map((p) => {
        const q = `enquiry.html?package=${encodeURIComponent(p.title)}&mode=${mode}${shootFor(cat) ? '&type=' + encodeURIComponent(shootFor(cat)) : ''}`;
        const wa = C.WHATSAPP ? `<a class="btn btn-ghost btn-sm" href="${SS.whatsapp(`Hi Shooting Stars, I am interested in the ${p.title} package. Can you share availability and details?`)}" target="_blank" rel="noopener">WhatsApp</a>` : '';
        return `<article class="card pkg${p.popular ? ' featured' : ''}">
          ${p.popular ? '<span class="badge">POPULAR</span>' : ''}
          <h3>${esc(p.title)}</h3>
          <p class="for">${esc(p.for || p.desc)}</p>
          <div class="price">${String(p.price).startsWith('₹') ? '<small>From</small>' : ''}<strong>${esc(p.price)}</strong><span>${esc(p.suffix || (String(p.price).startsWith('₹') ? '+ GST' : ''))}</span></div>
          <small class="eyebrow">What you get</small>
          <ul>${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          ${row('Delivery', p.delivery)}${row('Extra charges', p.extras)}
          ${!p.delivery && !p.extras ? '<p class="small muted">Delivery time and any extras are written in your quote.</p>' : ''}
          <div class="row"><a class="btn ${p.popular ? 'btn-primary' : 'btn-ghost'}" href="${q}">Check availability ↗</a>${wa}</div>
        </article>`;
      }).join('');
    }
    modes.addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (b) { mode = b.dataset.mode; cat = null; draw(); } });
    tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; draw(); } });
    SS.$$('[data-mode-link]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); mode = a.dataset.modeLink; cat = null; draw(); root.scrollIntoView({ behavior: SS.reduce ? 'auto' : 'smooth' }); }));
    draw();
  }

  /* ---------- home: the bits with personality ---------- */
  function homeCharacter() {
    const reduce = SS.reduce;
    // 1. the tilted band of what we make
    const words = ['Logo & branding', 'Social media', 'Websites', 'Online ads', 'Instagram reels', 'Product shoots', 'Store launches', 'Weddings', 'Corporate events', 'Brand films'];
    const one = words.map((w, i) => `<span>${i % 2 ? `<em>${esc(w)}</em>` : esc(w)}${SS.star}</span>`).join('');
    $('home-band').innerHTML = one + one;

    // 2. stickers you can drag around the phone
    SS.$$('[data-drag]').forEach((el) => {
      let sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
      el.addEventListener('pointerdown', (e) => {
        el.setPointerCapture(e.pointerId); el.classList.add('dragging'); moved = false;
        sx = e.clientX; sy = e.clientY;
        ox = parseFloat(el.dataset.x || 0); oy = parseFloat(el.dataset.y || 0);
      });
      el.addEventListener('pointermove', (e) => {
        if (!el.classList.contains('dragging')) return;
        const x = ox + e.clientX - sx, y = oy + e.clientY - sy;
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 3) moved = true;
        el.dataset.cx = x; el.dataset.cy = y;
        el.style.translate = `${x}px ${y}px`;
      });
      const drop = (e) => {
        if (!el.classList.contains('dragging')) return;
        el.classList.remove('dragging');
        el.dataset.x = el.dataset.cx || el.dataset.x || 0; el.dataset.y = el.dataset.cy || el.dataset.y || 0;
        const r = el.getBoundingClientRect();
        if (moved) SS.burst(r.left + r.width / 2, r.top + r.height / 2, 16);
        document.querySelector('.scribble')?.classList.add('done');
      };
      el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    });

    // 3. the giant STOP: letters fill in and a star tears through as it scrolls past
    const giant = document.querySelector('.giant');
    // 5. honest counters
    const counts = SS.$$('[data-count]');
    if (reduce || !('IntersectionObserver' in window)) {
      if (giant) giant.classList.add('lit');
      counts.forEach((b) => { b.textContent = b.dataset.count; });
      return;
    }
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      if (e.target === giant) {
        giant.classList.add('lit');
        const r = giant.getBoundingClientRect();
        setTimeout(() => SS.flyStar(r.right - r.width * 0.12, r.top + r.height * 0.35, null, { n: 60, dur: 800, dx: 420, dy: 260 }), 500);
      } else {
        const b = e.target, n = +b.dataset.count, t0 = performance.now();
        const tick = (t) => { const p = Math.min(1, (t - t0) / 900); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); else { const r = b.getBoundingClientRect(); SS.burst(r.right, r.top + 8, 10); } };
        requestAnimationFrame(tick);
      }
    }), { threshold: 0.5 });
    if (giant) seen.observe(giant);
    counts.forEach((b) => seen.observe(b));
  }

  /* ---------- Shoot a star (home) ----------
   * Each star reveals the next card from a shuffled deck of marketing
   * stories, shoots and services.
   */
  function wishDeck(reels) {
    const sky = $('wish-sky'), stage = $('wish-stage'), btn = $('wish-shoot'), count = $('wish-count');
    if (!sky) return;
    const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const OCC = Object.fromEntries(D.occasions.map((o) => [o.reelCategory, o]));
    const stories = shuffle(D.projects).map((p) => ({ kind: 'Concept', k: 'var(--sky)', theme: SS.illFor.project[p.slug] || 'rocket', title: p.title, line: p.desc, href: 'project.html?p=' + p.slug, go: 'Read the story' }));
    const services = shuffle(D.services).map((x) => ({ kind: 'Service', k: 'var(--violet)', theme: SS.illFor.service[x.key] || 'pen', mock: x.key, title: x.name, line: x.intro, href: 'service.html?s=' + x.slug, go: 'Explore' }));
    const shoots = shuffle(reels).map((r) => { const o = OCC[r.category]; return { kind: 'Shoot', k: 'var(--rose)', theme: (o && o.icon) || 'clapper', title: r.chapter || r.title || 'Shooting Stars Films', line: o ? o.name : 'Shot by Shooting Stars Films', reel: r, go: '▶ Watch' }; });
    const deck = [];
    for (let i = 0; i < Math.max(stories.length, services.length, shoots.length); i++) [stories[i], shoots[i], services[i]].forEach((x) => { if (x) deck.push(x); });
    let i = 0, busy = false, seen = 0;
    count.textContent = '';
    function card(x) {
      const el = document.createElement('article');
      el.className = 'wish-card';
      el.style.setProperty('--k', x.k);
      el.innerHTML = (x.mock && SS.mock(x.mock) || SS.ill(x.theme, x.title)) + `<div class="body"><span class="kind">${SS.star}${esc(x.kind)}</span><h3>${esc(x.title)}</h3><p>${esc(x.line || '')}</p>` +
        (x.reel ? `<button class="btn btn-ghost btn-sm go" type="button">${esc(x.go)}</button>` : `<a class="btn btn-ghost btn-sm go" href="${x.href}">${esc(x.go)} ↗</a>`) + '</div>';
      if (x.reel) el.querySelector('.go').addEventListener('click', () => SS.openStory(reels, reels.indexOf(x.reel)));
      return el;
    }
    function shoot() {
      if (busy || !deck.length) return;
      busy = true;
      const x = deck[i % deck.length]; i++;
      const old = stage.querySelector('.wish-card, .wish-hint');
      if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 260); }
      const el = card(x);
      el.style.visibility = 'hidden';
      stage.append(el);
      const r = el.getBoundingClientRect();
      const bx = r.width * 0.5, by = 28;
      el.style.setProperty('--bx', bx + 'px'); el.style.setProperty('--by', by + 'px');
      SS.flyStar(r.left + bx, r.top + by, () => {
        el.style.visibility = '';
        requestAnimationFrame(() => el.classList.add('open'));
        seen++;
        count.textContent = seen + (seen === 1 ? ' star' : ' stars') + ' caught';
        setTimeout(() => { busy = false; }, 450);
      }, { n: 54, dur: 620 });
    }
    btn.addEventListener('click', (e) => { e.stopPropagation(); shoot(); });
    sky.addEventListener('click', (e) => { if (!e.target.closest('.wish-card, .wish-copy')) shoot(); });
  }

  /* ---------- pages ---------- */
  const pages = {
    home() {
      $('home-logos').innerHTML = D.clients.map((c) => `<img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy" decoding="async">`).join('');
      // hero: the word after "We grow" changes; tapping the sky sends a shooting star
      const rot = $('hero-rot'), words = ['brands.', 'cafés.', 'clinics.', 'stores.', 'startups.'];
      let wi = 0;
      if (rot && !SS.reduce) setInterval(() => {
        wi = (wi + 1) % words.length;
        const n = document.createElement('span'); n.textContent = words[wi]; n.className = 'in';
        const old = rot.firstElementChild; old.className = 'out'; rot.append(n); setTimeout(() => old.remove(), 600);
      }, 2400);
      const sky = $('hero-sky');
      const wish = (x, y) => SS.flyStar && SS.flyStar(x, y, () => SS.toast && SS.toast('Wish sent ✦'), { n: 40, dur: 700 });
      sky.addEventListener('click', (e) => { if (e.target.closest('a, button:not(#hero-wish)')) return; if (e.target.closest('#hero-wish')) { const r = e.target.getBoundingClientRect(); wish(r.left + r.width / 2, r.top); } else wish(e.clientX, e.clientY); });
      // what we do: six groups, each with every service inside it
      const cats = $('home-cats');
      const svc = (n) => D.services.find((x) => x.name === n);
      const media = (c) => c.video ? `<video muted loop playsinline preload="none" poster="${esc(c.img)}"><source src="${esc(c.video)}" type="video/mp4"></video>` : c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy" decoding="async">` : SS.mock(c.mock);
      cats.innerHTML = `<div class="ex-list" role="tablist" aria-label="What we do">${D.categories.map((c, i) => `<button class="ex-tab" type="button" role="tab" id="ex-t${i}" aria-controls="ex-p${i}" aria-selected="${i === 0}" data-i="${i}"><span class="ex-n">${String(i + 1).padStart(2, '0')}</span><span class="ex-l">${esc(c.label)}</span><span class="ex-t">${esc(c.title)}</span><span class="ex-arr" aria-hidden="true">→</span></button>
        <div class="ex-panel" role="tabpanel" id="ex-p${i}" aria-labelledby="ex-t${i}"${i ? ' hidden' : ''}><div class="ex-media">${media(c)}</div><div class="ex-body"><p class="lead">${esc(c.line)}</p><div class="ex-svcs">${c.services.map((n) => { const s = svc(n); return `<a class="ex-svc" href="service.html?s=${s.slug}">${esc(n)} <span>↗</span></a>`; }).join('')}</div></div></div>`).join('')}</div>`;
      const pick = (i) => {
        SS.$$('.ex-tab', cats).forEach((t) => t.setAttribute('aria-selected', String(+t.dataset.i === i)));
        SS.$$('.ex-panel', cats).forEach((p, k) => { p.hidden = k !== i; const v = p.querySelector('video'); if (v) { if (k === i && !SS.reduce) v.play().catch(() => {}); else v.pause(); } });
      };
      cats.addEventListener('click', (e) => { const t = e.target.closest('.ex-tab'); if (t) pick(+t.dataset.i); });
      if (matchMedia('(hover: hover)').matches) cats.addEventListener('mouseover', (e) => { const t = e.target.closest('.ex-tab'); if (t) pick(+t.dataset.i); });
      $('home-help').innerHTML = D.industries.map((i) => `<a class="ex-svc" href="industry.html?i=${i.slug}">${esc(i.name)} <span>↗</span></a>`).join('');
      $('home-photos').innerHTML = D.clientPhotos.map((p) => `<figure class="reveal"><img src="${esc(p.img)}" alt="${esc(p.label)} work by Shooting Stars" loading="lazy" decoding="async"><figcaption>${esc(p.label)}</figcaption></figure>`).join('');
      SS.content().then((c) => {
        const work = SS.visibleReels(c.reels).filter((r) => r.client);
        const cats = Array.from(new Set(work.map((r) => r.category)));
        const f = $('home-work-filters');
        f.innerHTML = `<button class="chip" type="button" data-c="all" aria-pressed="true">All</button>` + cats.map((k) => `<button class="chip" type="button" data-c="${k}" aria-pressed="false">${esc(D.reelCategories[k] || k)}</button>`).join('');
        const draw = (k) => SS.renderReelRail($('home-work'), k === 'all' ? SS.mixReels(work) : work.filter((r) => r.category === k), 12);
        f.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; SS.$$('[data-c]', f).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw(b.dataset.c); });
        draw('all');
      });
      SS.reveal();
    },
    labs() {
      $('labs-needs').innerHTML = D.needs.map((n) => { const s = svcBy(n.service); return `<a class="need reveal" href="${s ? 'service.html?s=' + s.slug : 'proposal.html?need=' + encodeURIComponent(n.label)}">${esc(n.label)} <span class="arr">→</span></a>`; }).join('');
      servicesGrid($('labs-services'));
      labWorkGrid($('labs-work'));
      helpGrid($('labs-industries'), D.industries.slice(0, 6).map((i) => [i.name, i.slug]));
    },
    films() {
      occasionsGrid($('films-occasions'));
      faqList($('films-faq'), D.faqs.slice(0, 4));
      SS.content().then((c) => {
        packagesBlock($('films-packages'), c.packages);
        SS.renderReelWall($('films-reels'), c.reels, { mixed: true, pageSize: 6 });
      });
    },
    start() {
      const q = location.search.slice(1);
      if (q) SS.$$('[data-keepq]').forEach((a) => (a.href += (a.href.includes('?') ? '&' : '?') + q));
    },
    contact() {
      const items = [];
      if (C.EMAIL) items.push(`<a class="btn btn-ghost" href="mailto:${esc(C.EMAIL)}">${esc(C.EMAIL)}</a>`);
      items.push(`<a class="btn btn-ghost" href="${esc(C.INSTAGRAM_FILMS)}" target="_blank" rel="noopener">@shootingstars_films</a>`);
      items.push(`<a class="btn btn-ghost" href="${esc(C.INSTAGRAM_LABS)}" target="_blank" rel="noopener">@shootingstars_marketinglabs</a>`);
      $('contact-direct').innerHTML = items.join('');
    },
    about() { whyList($('about-why')); },
    work() {
      // the brief's six categories → reels (by category) or marketing concept projects
      const CATS = [
        ['all', 'All'], ['marketing', 'Marketing & Branding', { reels: ['cafes', 'retail', 'healthcare'], projects: ['labs', 'both'] }], ['digital', 'Websites & Digital Campaigns', { projects: ['labs'] }],
        ['commercial', 'Commercial Films', { reels: ['brand', 'automotive', 'movies', 'photography'] }], ['weddings', 'Weddings & Functions', { reels: ['weddings', 'celebrations'] }],
        ['events', 'Events & Sports', { reels: ['sports', 'corporate', 'store'] }], ['reels', 'Reels & Social Content', { reels: ['cafes', 'retail', 'healthcare', 'featured', 'latest', 'store', 'brand'] }]
      ];
      const f0 = CATS.some(([k]) => k === SS.param('f')) ? SS.param('f') : 'all';
      $('work-filters').innerHTML = CATS.map(([k, v]) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${k === f0}">${v}</button>`).join('');
      SS.content().then((c) => {
        const draw = (k) => {
          const rule = (CATS.find((x) => x[0] === k) || [])[2];
          const reels = !rule ? c.reels : rule.reels ? c.reels.filter((r) => rule.reels.includes(r.category)) : [];
          const projects = !rule ? D.projects : rule.projects ? D.projects.filter((p) => rule.projects.includes(p.type)) : [];
          $('work-reels-wrap').hidden = !reels.length; $('work-projects-wrap').hidden = !projects.length;
          if (reels.length) SS.renderReelWall($('work-reels'), reels, { mixed: true, pageSize: 9, filters: false });
          $('work-projects').innerHTML = projects.map(projectCard).join('');
          SS.reveal($('work-projects'));
        };
        $('work-filters').addEventListener('click', (e) => {
          const b = e.target.closest('[data-f]'); if (!b) return;
          SS.$$('[data-f]', $('work-filters')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          draw(b.dataset.f);
        });
        draw(f0);
      });
    },
    service() {
      const s = D.services.find((x) => x.slug === SS.param('s')) || D.services[0];
      const d = D.svcDetail[s.slug] || {};
      setTitle(s.name, s.intro + ' ' + s.output + ' Shooting Stars Marketing Labs.', 's', s.slug);
      $('svc-crumb').textContent = s.name;
      $('svc-eyebrow').innerHTML = `${SS.star} ${esc((d.cat || 'Marketing').toUpperCase())} · MARKETING LABS`;
      $('svc-title').textContent = s.name;
      $('svc-intro').textContent = s.intro;
      detailMedia($('svc-media'), d.media, SS.mock(s.key));
      numbered($('svc-gets'), d.gets || [s.output]);
      $('svc-includes').innerHTML = s.includes.map((x) => `<li>${esc(x)}</li>`).join('');
      $('svc-output').textContent = 'You get: ' + s.output;
      $('svc-steps').innerHTML = (d.steps || D.process).map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
      $('svc-problem').textContent = s.problem;
      $('svc-who').textContent = s.who;
      const call = $('svc-call'); if (call) call.dataset.strategy = (d.cat || '').toLowerCase().includes('perform') ? 'ads' : (d.cat || '').toLowerCase().includes('video') || (d.cat || '').toLowerCase().includes('content') ? 'video' : (d.cat || '').toLowerCase().includes('brand') ? 'brand' : (d.cat || '').toLowerCase().includes('website') ? 'website' : (d.cat || '').toLowerCase().includes('seo') ? 'seo' : '';
      SS.$$('[data-svc-link]').forEach((a) => (a.href = 'proposal.html?service=' + encodeURIComponent(s.name)));
      const wa = $$1('[data-svc-wa]');
      if (wa && C.WHATSAPP) wa.outerHTML = `<a class="btn btn-ghost btn-lg" href="${SS.whatsapp(`Hi Shooting Stars, I would like to know more about ${s.name}.`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>`;
      faqList($('svc-faq'), (d.faq || []).concat([['How much does it cost?', 'It depends on the work. After we talk, we send a clear quote. No hidden charges.']]));
      clientWork('svc', d.work);
      const cat = D.categories.find((c) => c.label === d.cat);
      const same = cat ? D.services.filter((x) => x !== s && cat.services.includes(x.name)) : [];
      const more = same.concat(D.services.filter((x) => x !== s && !same.includes(x))).slice(0, 6);
      $('svc-more-title').textContent = same.length ? `More in ${cat.label}, and other services` : 'More services';
      servicesGrid($('svc-more'), more);
    },
    industries() {
      $('ind-grid').innerHTML = D.industries.map((i) => `<a class="card card-link reveal help" href="industry.html?i=${i.slug}">${SS.icon(i.icon)}<h3>${esc(i.name)} <span class="arr">↗</span></h3><p>${esc(i.intro)}</p><div class="tags">${i.svcs.map((n) => `<span class="tag">${esc(n)}</span>`).join('')}</div></a>`).join('');
    },
    industry() {
      const i = D.industries.find((x) => x.slug === SS.param('i')) || D.industries[D.industries.length - 1];
      const d = D.indDetail[i.slug] || {};
      setTitle(i.name + ' marketing', i.intro + ' ' + i.svcs.join(', ') + ' for ' + i.name.toLowerCase() + '.', 'i', i.slug);
      $('ind-crumb').textContent = i.name;
      $('ind-eyebrow').innerHTML = `${SS.star} INDUSTRY · MARKETING LABS`;
      $('ind-title').textContent = i.name;
      $('ind-intro').textContent = i.intro;
      detailMedia($('ind-media'), d.media, SS.ill(i.icon, i.name));
      numbered($('ind-challenges'), d.challenges || []);
      clientWork('ind', d.work);
      SS.$$('[data-ind-link]').forEach((a) => (a.href = 'proposal.html?industry=' + encodeURIComponent(i.name)));
      servicesGrid($('ind-services'), i.svcs.map(svcBy).filter(Boolean));
      $('ind-note').hidden = i.slug !== 'hospitals-and-clinics';
      const st = $('ind-stages');
      if (i.slug === 'new-businesses-and-startups') {
        st.innerHTML = `<h2 class="h2">What stage are you at?</h2><div class="filters mt-m" role="group" aria-label="Business stage">${D.startupStages.map(([n], k) => `<button class="chip" type="button" data-k="${k}" aria-pressed="${k === 0}">${esc(n)}</button>`).join('')}</div><div class="card" id="ind-stage-text">${esc(D.startupStages[0][1])}</div>`;
        st.addEventListener('click', (e) => {
          const b = e.target.closest('[data-k]'); if (!b) return;
          SS.$$('[data-k]', st).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          $('ind-stage-text').textContent = D.startupStages[+b.dataset.k][1];
        });
      } else st.remove();
    },
    project() {
      const p = D.projects.find((x) => x.slug === SS.param('p'));
      if (!p) return notFound($('main'), 'project');
      setTitle(p.title, p.desc, 'p', p.slug);
      $('prj-crumb').textContent = p.title;
      $('prj-type').textContent = 'CONCEPT PROJECT · ' + p.industry.toUpperCase();
      $('prj-title').textContent = p.title;
      $('prj-lead').textContent = p.desc + '.';
      $('prj-art').outerHTML = SS.ill(SS.illFor.project[p.slug] || 'rocket', p.title).replace('class="ill"', 'class="ill wide"');
      $('prj-lab').textContent = p.type === 'films' ? 'Not part of this project.' : 'Strategy, messaging, channels.';
      $('prj-film').textContent = p.type === 'labs' ? 'Not part of this project.' : 'Planning, shoot, edit.';
      $('prj-tags').innerHTML = p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join(' ');
      $('prj-more').innerHTML = D.projects.filter((x) => x !== p).slice(0, 3).map(projectCard).join('');
    },
    shoot() {
      const o = D.occasions.find((x) => x.slug === SS.param('t')) || D.occasions[0];
      setTitle(o.name, o.work + '. Phone reels or cinema-camera production by Shooting Stars Films.', 't', o.slug);
      const d = D.occDetail[o.slug] || {};
      $('sh-crumb').textContent = o.name;
      $('sh-eyebrow').innerHTML = `${SS.star} SHOOTING STARS FILMS · ${esc(o.title.replace(/\n/g, ' '))}`;
      $('sh-title').textContent = o.name;
      $('sh-intro').textContent = D.shootIntro[o.slug] || o.work + '.';
      detailMedia($('sh-media'), d.media, SS.ill(o.icon, o.name));
      $('sh-cover').innerHTML = (d.cover || []).map((x) => `<li>${esc(x)}</li>`).join('');
      $('sh-gets').innerHTML = (d.gets || []).map((x) => `<li>${esc(x)}</li>`).join('');
      if (o.slug === 'instant-reels') { $('sh-price').hidden = false; $('sh-price').innerHTML = `${SS.star} From <b>₹1,699</b> + GST`; }
      SS.$$('[data-sh-link]').forEach((a) => (a.href = 'enquiry.html?type=' + encodeURIComponent(o.form)));
      const wa = $$1('[data-sh-wa]');
      if (wa && C.WHATSAPP) wa.outerHTML = `<a class="btn btn-ghost" href="${SS.whatsapp(`Hi Shooting Stars, I am looking for ${o.name.toLowerCase()} photography and video. Can you share availability and price?`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>`;
      SS.$$('[data-contact-buttons]').forEach((el) => (el.dataset.wa = `Hi Shooting Stars, I am looking for ${o.name.toLowerCase()} photography and video.`));
      const weddings = o.slug === 'weddings-and-functions';
      SS.content().then((c) => {
        const list = SS.visibleReels(c.reels).filter((r) => (o.reelCategory === 'instant' ? r.video : r.category === o.reelCategory) || (o.reelCategory === 'brand' && r.category === 'automotive'));
        if (list.length) SS.renderReelWall($('sh-reels'), list, { filters: false });
        else $('sh-reels-section').hidden = true;
        if (weddings) { $('sh-constellation-section').hidden = false; SS.renderConstellation($('sh-constellation'), c.reels); }
      });
    },
    careers() {
      SS.content().then((c) => {
        const live = (c.jobs || []).filter((j) => j.active === true || String(j.active).toUpperCase() === 'TRUE');
        const list = live.length ? live : D.jobs;
        $('jobs-note').textContent = live.length ? '' : 'Sample roles. Openings coming soon.';
        $('jobs').innerHTML = list.map((j) => `<article class="card stack reveal" style="gap:12px"><span class="eyebrow">${live.length ? esc([j.location, j.type].filter(Boolean).join(' · ') || 'Open role') : 'Sample role'}</span><h3>${esc(j.title)}</h3><p>${esc(j.description || '')}</p><a class="arrow link" href="apply.html?role=${encodeURIComponent(j.title)}" style="align-self:flex-start">Apply ↗</a></article>`).join('');
        SS.reveal($('jobs'));
      });
    },
    faq() { faqList($('faq-list'), D.faqs); }
  };

  if (pages[page]) pages[page]();
  contactBits();
  SS.reveal();
})();
