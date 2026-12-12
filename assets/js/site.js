/* Shooting Stars Media — shared layout, live content and the shooting-star effects. */
(function () {
  const C = window.SS_CONFIG || {};
  const D = window.SS_DATA;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;

  const SS = (window.SS = window.SS || {});
  SS.reduce = reduce;

  /* ---------- helpers ---------- */
  SS.esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  SS.param = (k) => new URLSearchParams(location.search).get(k);
  SS.$ = (s, r = document) => r.querySelector(s);
  SS.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  SS.star = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></svg>';
  SS.whatsapp = (text) => (C.WHATSAPP ? 'https://wa.me/' + C.WHATSAPP + '?text=' + encodeURIComponent(text || 'Hi Shooting Stars, I would like to talk about a project.') : '');

  // Remember where a visitor came from (UTM tags / referrer) for the enquiry Sheet.
  try {
    const q = new URLSearchParams(location.search);
    if (!sessionStorage.getItem('ss_src')) {
      const src = {
        utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || '',
        referrer: document.referrer && !document.referrer.includes(location.host) ? document.referrer : '', landing: location.pathname
      };
      sessionStorage.setItem('ss_src', JSON.stringify(src));
    }
  } catch (e) { /* storage blocked: fine */ }
  SS.source = () => { try { return JSON.parse(sessionStorage.getItem('ss_src') || '{}'); } catch (e) { return {}; } };

  /* ---------- header & footer ---------- */
  const page = document.body.dataset.page || '';
  // every service, grouped under the six categories (nothing left out)
  const svcLink = (n) => { const s = D.services.find((x) => x.name === n); return [`service.html?s=${s.slug}`, n]; };
  const MARKETING = D.categories.map((c) => ({ group: c.label, items: c.services.map(svcLink) })).concat([{ group: 'More', items: [['industries.html', 'Industries We Serve'], ['labs.html#services', 'All marketing services']] }]);
  const subLinks = (sub, cls) => sub.map((x) => x.group
    ? `<div class="mgroup"><span class="mhead">${SS.esc(x.group)}</span>${x.items.map(([h, t]) => `<a ${cls} href="${h}">${SS.esc(t)}</a>`).join('')}</div>`
    : `<a ${cls} href="${x[0]}">${SS.esc(x[1])}</a>`).join('');
  const FILMS = D.occasions.filter((o) => o.slug !== 'movie-promotions').map((o) => [`shoot.html?t=${o.slug}`, o.name]).concat([['films.html#packages', 'Packages & Pricing']]);
  const nav = [
    ['index.html', 'Home', ['home']],
    ['labs.html', 'Marketing', ['labs', 'service', 'industries', 'industry'], MARKETING],
    ['films.html', 'Photography & Films', ['films', 'shoot'], FILMS],
    ['work.html', 'Our Work', ['work', 'project']],
    ['about.html', 'About Us', ['about']],
    ['contact.html', 'Contact', ['contact']]
  ];
  SS.call = () => (C.PHONE ? 'tel:' + String(C.PHONE).replace(/[^\d+]/g, '') : '');
  /** Contact buttons from config.js (only the ones that are filled in). */
  SS.contactButtons = (waText, cls = 'btn-ghost') => [
    C.WHATSAPP ? `<a class="btn btn-primary" href="${SS.whatsapp(waText)}" target="_blank" rel="noopener">Chat on WhatsApp</a>` : '',
    C.PHONE ? `<a class="btn ${cls}" href="${SS.call()}">Call ${SS.esc(C.PHONE)}</a>` : ''
  ].join('');

  let intro = false;
  try { intro = !reduce && !sessionStorage.getItem('ss_intro'); sessionStorage.setItem('ss_intro', '1'); } catch (e) { /* ignore */ }

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="wrap">
      <a class="brand${intro ? ' intro' : ''}" href="index.html" aria-label="Shooting Stars Media, home">
        <img src="assets/brand/logo-horizontal-black.svg" alt="" width="220" height="30">
        <span class="brand-media">MEDIA</span>
      </a>
      <nav class="nav" aria-label="Main">
        ${nav.map(([h, t, ks, sub]) => sub
          ? `<div class="has-menu"><a href="${h}"${ks.includes(page) ? ' aria-current="page"' : ''} aria-haspopup="true">${t} <span class="caret" aria-hidden="true">▾</span></a><div class="dropdown${sub[0].group ? ' mega' : ''}" role="menu">${subLinks(sub, 'role="menuitem"')}</div></div>`
          : `<a href="${h}"${ks.includes(page) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      </nav>
      <div class="row">
        <a class="btn btn-ghost btn-sm header-quote" href="start.html">Get a quote</a>
        <a class="btn btn-primary btn-sm header-cta" href="#strategy-call" data-strategy><span class="long">Book a strategy call</span><span class="short">Book a call</span></a>
        <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ss-menu"><span></span></button>
      </div>
    </div>`;
  document.body.prepend(header);
  // the toolbar slims down once you scroll
  const shrink = () => header.classList.toggle('shrink', scrollY > 24);
  addEventListener('scroll', shrink, { passive: true }); shrink();

  /* ---------- "Book a strategy call": a short form in a pop-up, from any page ---------- */
  const call = document.createElement('dialog');
  call.className = 'call-dialog';
  call.id = 'strategy-call';
  call.setAttribute('aria-label', 'Book a strategy call');
  call.innerHTML = `<form class="form callback" id="form-strategy" novalidate>
      <button class="x" type="button" aria-label="Close" data-close>✕</button>
      <span class="eyebrow">${SS.star} STRATEGY CALL</span>
      <strong class="h2">Book a strategy <span class="chrome">call.</span></strong>
      <p class="muted">Tell us about your business. We call you back with ideas you can use.</p>
      <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Phone or WhatsApp *</span><input type="tel" name="phone" required maxlength="20" pattern="[\\d\\s+\\-\\(\\)]{7,20}" autocomplete="tel" inputmode="tel"></label>
      <label class="field"><span>What do you want to grow?</span><select name="need"><option>Strategy call: more customers</option><option>Strategy call: ads (performance)</option><option>Strategy call: video and content</option><option>Strategy call: brand</option><option>Strategy call: website</option><option>Strategy call: SEO and local search</option></select></label>
      <label class="check"><input type="checkbox" name="consent" value="yes" required><span>You may contact me about this request (<a href="privacy.html" target="_blank">privacy</a>).</span></label>
      <button class="btn btn-primary btn-lg" type="submit">${SS.star} Book my call</button>
    </form>`;
  document.body.append(call);
  SS.openCall = (need) => {
    if (need) { const sel = call.querySelector('select'); const o = Array.from(sel.options).find((x) => x.text.toLowerCase().includes(need)); if (o) sel.value = o.text; }
    if (call.showModal) call.showModal(); else call.setAttribute('open', '');
    setTimeout(() => call.querySelector('input[name="name"]').focus(), 50);
  };
  call.addEventListener('click', (e) => { if (e.target === call || e.target.closest('[data-close]')) call.close(); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-strategy]'); if (!a) return;
    e.preventDefault(); SS.openCall(a.dataset.strategy);
  });
  if (location.hash === '#strategy-call') setTimeout(() => SS.openCall(), 300);

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'ss-menu';
  menu.hidden = true;
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Menu');
  menu.innerHTML = `
    <div class="top">
      <img src="assets/brand/logo-horizontal-black.svg" alt="Shooting Stars" style="height:26px;width:auto">
      <button class="menu-btn" type="button" aria-label="Close menu" style="display:inline-flex">✕</button>
    </div>
    <div class="row menu-cta"><a class="btn btn-primary" href="#strategy-call" data-strategy>Book a strategy call</a><a class="btn btn-ghost" href="enquiry.html">Book a shoot</a></div>
    ${nav.map(([h, t, , sub]) => sub
      ? `<details class="menu-group"><summary class="big">${t}</summary><a class="sub" href="${h}">All ${t.toLowerCase()} →</a>${subLinks(sub, 'class="sub"')}</details>`
      : `<a class="big" href="${h}">${t}</a>`).join('')}
    <div class="row mt-m">${SS.contactButtons()}</div>`;
  document.body.append(menu);
  const openBtn = header.querySelector('.menu-btn');
  const closeBtn = menu.querySelector('.menu-btn');
  const toggleMenu = (open) => {
    menu.hidden = !open; openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  };
  openBtn.addEventListener('click', () => toggleMenu(true));
  closeBtn.addEventListener('click', () => toggleMenu(false));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) toggleMenu(false); });

  const year = new Date().getFullYear();
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  const contactLinks = [
    C.PHONE ? `<a href="${SS.call()}">${SS.esc(C.PHONE)}</a>` : '',
    C.WHATSAPP ? `<a href="${SS.whatsapp()}" target="_blank" rel="noopener">WhatsApp</a>` : '',
    C.EMAIL ? `<a href="mailto:${SS.esc(C.EMAIL)}">${SS.esc(C.EMAIL)}</a>` : '',
    C.ADDRESS ? `<span class="muted small">${SS.esc(C.ADDRESS)}</span>` : '',
    (C.CITIES || []).length ? `<span class="muted small">${C.CITIES.map(SS.esc).join(' · ')}</span>` : '',
    C.LOCATION ? `<span class="muted small">${SS.esc(C.LOCATION)}${(C.AREAS || []).length ? ' · also ' + C.AREAS.filter((a) => !String(C.LOCATION).includes(a)).map(SS.esc).join(', ') : ''}</span>` : '',
    `<a href="${C.INSTAGRAM_FILMS}" target="_blank" rel="noopener">Instagram · Films</a>`,
    `<a href="${C.INSTAGRAM_LABS}" target="_blank" rel="noopener">Instagram · Marketing</a>`
  ].join('');
  footer.innerHTML = `
    <div class="wrap">
      <div class="endnote"><p class="h2">You made it to the end. <span class="chrome">Make a wish.</span></p><button class="btn btn-ghost" type="button" data-endwish>${SS.star} Make a wish</button></div>
      <div class="cols">
        <div class="stack">
          <img src="assets/brand/logo-stacked-media-black.svg" alt="Shooting Stars Media" style="width:190px">
          <p class="muted small">We grow brands. We capture stories.</p>
        </div>
        <div><h4>Services</h4><a href="labs.html">Marketing Labs</a><a href="films.html">Shooting Stars Films</a><a href="industries.html">Industries</a><a href="work.html">Our Work</a><a href="films.html#packages">Packages</a></div>
        <div><h4>Company</h4><a href="about.html">About Us</a><a href="careers.html">Careers</a><a href="network.html">Freelance Opportunities</a><a href="contact.html">Contact Us</a><a href="faq.html">FAQ</a><a href="play.html">Mini game</a></div>
        <div><h4>Contact</h4>${contactLinks}</div>
      </div>
      <div class="legal"><span>© ${year} ${SS.esc(C.COMPANY || 'Shooting Stars Media')}</span><span><a href="privacy.html">Privacy Policy</a> · <a href="terms.html">Terms &amp; Booking Policy</a></span></div>
    </div>`;
  document.body.append(footer);
  footer.querySelector('[data-endwish]').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    SS.flyStar(r.left + r.width / 2, r.top + 4, () => { if (SS.shower) SS.shower(); SS.toast('Wish sent. We’re on it.'); }, { n: 70, dur: 700 });
  });

  if (!['enquiry', 'proposal', 'apply', 'network'].includes(page)) {
    const dock = document.createElement('div');
    dock.className = 'dock';
    dock.innerHTML = `<a class="btn btn-primary" href="#strategy-call" data-strategy>Book a call</a>` +
      (C.WHATSAPP ? `<a class="btn btn-ghost" href="${SS.whatsapp()}" target="_blank" rel="noopener">WhatsApp</a>` : `<a class="btn btn-ghost" href="enquiry.html">Book a shoot</a>`);
    document.body.append(dock);
    // the dock appears once the page's own buttons have scrolled away
    const dockToggle = () => dock.classList.toggle('show', scrollY > innerHeight * 0.55);
    addEventListener('scroll', dockToggle, { passive: true }); dockToggle();
  }

  /* ---------- live content (Google Sheet), with built-in defaults ---------- */
  function packagesFromRows(rows) {
    const out = { instant: {}, professional: {} };
    rows.filter((r) => r.visible !== false).sort((a, b) => (a.order || 0) - (b.order || 0)).forEach((r) => {
      const mode = String(r.mode || 'instant').toLowerCase().startsWith('pro') ? 'professional' : 'instant';
      const cat = r.category || 'Packages';
      (out[mode][cat] = out[mode][cat] || []).push({
        tag: r.tag || '', title: r.title || '', price: r.price || 'Custom quote', suffix: r.suffix || '', desc: r.desc || '',
        features: Array.isArray(r.features) ? r.features : String(r.features || '').split(/\n|;/).map((s) => s.trim()).filter(Boolean),
        popular: !!r.popular, for: r.for || '', delivery: r.delivery || '', extras: r.extras || ''
      });
    });
    return Object.keys(out.instant).length || Object.keys(out.professional).length ? out : null;
  }

  let contentPromise = null;
  /* Content from the Google Sheet, fast:
   * - a copy from the last visit (kept in this browser) is used straight away,
   *   and quietly refreshed in the background for next time;
   * - on a first visit we wait at most FIRST_WAIT ms for the Sheet, then fall
   *   back to the built-in content so reels never sit waiting on Google.
   */
  const CACHE_KEY = 'ss_content_v2', FIRST_WAIT = 1200;
  function readCache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) { return null; } }
  function writeCache(v) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), v })); } catch (e) { /* ignore */ } }
  function fetchSheet(fallback) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    return fetch(C.API_URL + '?action=content', { signal: ctrl.signal })
      .then((r) => r.json())
      .then((j) => {
        clearTimeout(timer);
        if (!j || !j.ok) return null;
        let reels = Array.isArray(j.reels) && j.reels.length ? j.reels : D.reels;
        // Newest Instagram posts (if Instagram is connected in the Sheet) appear first, automatically.
        if (Array.isArray(j.instagram) && j.instagram.length) {
          const known = new Set(reels.map((r) => r.id));
          const fresh = j.instagram.filter((m) => m.id && !known.has(m.id)).slice(0, 6)
            .map((m, i) => ({ id: m.id, kind: m.kind, category: 'latest', title: 'New on Instagram', featured: true, visible: true, order: -100 + i }));
          reels = fresh.concat(reels);
        }
        const v = {
          reels,
          jobs: Array.isArray(j.jobs) ? j.jobs : fallback.jobs,
          packages: (Array.isArray(j.packages) && packagesFromRows(j.packages)) || fallback.packages,
          settings: Object.assign({}, D.settings, j.settings || {}),
          instagram: Array.isArray(j.instagram) ? j.instagram : [],
          live: true
        };
        writeCache(v);
        return v;
      })
      .catch(() => null);
  }
  // real client work (hosted here) always comes first, whatever the Sheet holds
  const withClients = (v) => ({ ...v, reels: D.clientReels.concat((v.reels || []).filter((r) => !String(r.id || '').startsWith('cw-'))) });
  let mergedPromise = null;
  SS.content = function () {
    if (!mergedPromise) mergedPromise = loadContent().then(withClients);
    return mergedPromise;
  };
  function loadContent() {
    if (contentPromise) return contentPromise;
    const fallback = { reels: D.reels, jobs: D.jobs, packages: D.packages, settings: D.settings, instagram: [], live: false };
    if (!C.API_URL) return (contentPromise = Promise.resolve(fallback));
    const cached = readCache();
    const fresh = fetchSheet(fallback);
    if (cached && cached.v && Date.now() - cached.t < 7 * 864e5) return (contentPromise = Promise.resolve(cached.v));
    contentPromise = Promise.race([fresh.then((v) => v || fallback), new Promise((res) => setTimeout(() => res(fallback), FIRST_WAIT))]);
    return contentPromise;
  }
  // start loading as early as possible
  if (C.API_URL) SS.content();

  /* ---------- reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;

  /* ---------- the sky ----------
   * A light page with a few faint stars that drift with scroll, and an
   * unhurried stream of ink shooting stars with a touch of colour in the tail.
   */
  const sky = document.createElement('canvas');
  sky.id = 'ss-sky'; sky.setAttribute('aria-hidden', 'true');
  const fx = document.createElement('canvas');
  fx.id = 'ss-fx'; fx.setAttribute('aria-hidden', 'true');
  document.body.prepend(sky);
  document.body.append(fx);
  const sctx = sky.getContext('2d');
  const fctx = fx.getContext('2d');
  const INK = '24,25,38';
  const TINTS = [INK, INK, '107,92,231', '43,128,189', '192,68,111', '34,144,109'];
  let W = 0, H = 0, DPR = 1, stars = [], meteors = [], particles = [], nextMeteor = 0, nextShower = 0, running = false, scrollY0 = window.scrollY;

  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = document.documentElement.clientWidth; H = window.innerHeight;
    [sky, fx].forEach((c) => { c.width = W * DPR; c.height = H * DPR; c.style.width = '100%'; c.style.height = '100%'; });
    sctx.setTransform(DPR, 0, 0, DPR, 0, 0); fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round((W * H) / 14000);
    stars = Array.from({ length: n }, () => {
      const layer = Math.random() < 0.6 ? 0 : Math.random() < 0.75 ? 1 : 2; // far, mid, near
      const tint = Math.random() < 0.15 ? TINTS[2 + Math.floor(Math.random() * 4)] : INK;
      return { x: Math.random() * W, y: Math.random() * H, r: [0.5, 0.9, 1.4][layer] * (0.7 + Math.random() * 0.6), layer, tint, p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.2, sparkle: layer === 2 && Math.random() < 0.35 };
    });
    if (reduce) drawSky(0);
  }

  function spawnMeteor(opts = {}) {
    const fast = !!opts.fast;
    const startX = opts.x !== undefined ? opts.x : W * (0.25 + Math.random() * 0.9);
    const startY = opts.y !== undefined ? opts.y : -30 + Math.random() * H * 0.45;
    const speed = fast ? 13 + Math.random() * 8 : 5 + Math.random() * 6;
    const ang = Math.PI * (0.74 + Math.random() * 0.1); // heading down-left
    const tint = opts.tint || TINTS[Math.floor(Math.random() * TINTS.length)];
    const big = Math.random() < 0.18;
    meteors.push({ x: startX, y: startY, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, len: (big ? 220 : 110) + Math.random() * 150, w: big ? 2.4 : 1.5, tint, life: 0, max: 80 + Math.random() * 50 });
    if (meteors.length > 40) meteors.shift();
  }

  function star4(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
  }

  function drawSky(t) {
    sctx.clearRect(0, 0, W, H);
    const sy = window.scrollY;
    for (const s of stars) {
      const a = reduce ? 0.6 : 0.3 + 0.7 * Math.abs(Math.sin(s.p + t * 0.0006 * s.s));
      // parallax: nearer stars drift further as you scroll
      let y = (s.y - sy * [0.02, 0.06, 0.12][s.layer]) % H; if (y < 0) y += H;
      sctx.fillStyle = `rgba(${s.tint},${a * [0.10, 0.16, 0.24][s.layer]})`;
      if (s.sparkle) star4(sctx, s.x, y, s.r * 2.6 * (0.6 + a * 0.6));
      else { sctx.beginPath(); sctx.arc(s.x, y, s.r, 0, Math.PI * 2); sctx.fill(); }
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx; m.y += m.vy; m.life++;
      const fade = Math.min(1, m.life / 8) * Math.max(0, 1 - m.life / m.max);
      const sp = Math.hypot(m.vx, m.vy);
      const tx = m.x - (m.vx / sp) * m.len, ty = m.y - (m.vy / sp) * m.len;
      const g = sctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, `rgba(${INK},${0.8 * fade})`);
      g.addColorStop(0.15, `rgba(${m.tint},${0.45 * fade})`);
      g.addColorStop(1, `rgba(${m.tint},0)`);
      sctx.strokeStyle = g; sctx.lineWidth = m.w; sctx.lineCap = 'round';
      sctx.beginPath(); sctx.moveTo(m.x, m.y); sctx.lineTo(tx, ty); sctx.stroke();
      sctx.fillStyle = `rgba(${INK},${0.9 * fade})`;
      sctx.shadowColor = `rgba(${m.tint},${0.8 * fade})`; sctx.shadowBlur = 10;
      sctx.beginPath(); sctx.arc(m.x, m.y, m.w * 1.1, 0, Math.PI * 2); sctx.fill();
      sctx.shadowBlur = 0;
      if (m.life > m.max || m.x < -400 || m.y > H + 400) meteors.splice(i, 1);
    }
  }

  // stars flying to a point on the page (see SS.flyStar)
  const guided = [];
  function drawGuided(now) {
    for (let i = guided.length - 1; i >= 0; i--) {
      const g = guided[i];
      const p = Math.min(1, (now - g.t0) / g.dur), e = p * p * (1.6 - 0.6 * p); // gathers speed, then lands
      const x = g.x0 + (g.x1 - g.x0) * e, y = g.y0 + (g.y1 - g.y0) * e;
      const dx = g.x1 - g.x0, dy = g.y1 - g.y0, d = Math.hypot(dx, dy) || 1;
      const len = Math.min(170, d * e);
      const tx = x - (dx / d) * len, ty = y - (dy / d) * len;
      const grad = fctx.createLinearGradient(x, y, tx, ty);
      grad.addColorStop(0, `rgba(${INK},.9)`); grad.addColorStop(0.2, `rgba(${g.tint},.55)`); grad.addColorStop(1, `rgba(${g.tint},0)`);
      fctx.strokeStyle = grad; fctx.lineWidth = 2.2; fctx.lineCap = 'round';
      fctx.beginPath(); fctx.moveTo(x, y); fctx.lineTo(tx, ty); fctx.stroke();
      fctx.fillStyle = `rgba(${INK},.95)`; fctx.shadowColor = `rgba(${g.tint},.9)`; fctx.shadowBlur = 14;
      fctx.beginPath(); fctx.arc(x, y, 2.6, 0, Math.PI * 2); fctx.fill(); fctx.shadowBlur = 0;
      if (p >= 1) { guided.splice(i, 1); SS.burst(g.x1, g.y1, g.n, g.tint); if (g.done) g.done(); }
    }
  }

  function drawFx() {
    fctx.clearRect(0, 0, W, H);
    drawGuided(performance.now());
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.life++;
      const a = Math.max(0, 1 - p.life / p.max);
      const c = p.tint || INK;
      if (p.line) {
        fctx.strokeStyle = `rgba(${c},${a})`; fctx.lineWidth = p.r; fctx.lineCap = 'round';
        fctx.beginPath(); fctx.moveTo(p.x, p.y); fctx.lineTo(p.x - p.vx * 4, p.y - p.vy * 4); fctx.stroke();
      } else if (p.star) {
        fctx.fillStyle = `rgba(${c},${a})`; star4(fctx, p.x, p.y, p.r * 2.2);
      } else {
        fctx.fillStyle = `rgba(${c},${a})`;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r * a + 0.2, 0, Math.PI * 2); fctx.fill();
      }
      if (p.life >= p.max) particles.splice(i, 1);
    }
  }

  function loop(t) {
    if (document.hidden) { running = false; return; }
    if (t > nextMeteor) { spawnMeteor(); nextMeteor = t + 1800 + Math.random() * 2600; }
    if (t > nextShower) { // every so often, a little cluster
      if (nextShower) { const n = 3 + Math.floor(Math.random() * 3); for (let k = 0; k < n; k++) setTimeout(() => spawnMeteor({ fast: true }), k * 140); }
      nextShower = t + 22000 + Math.random() * 14000;
    }
    drawSky(t);
    drawFx();
    requestAnimationFrame(loop);
  }
  function start() { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } }
  size();
  window.addEventListener('resize', () => { clearTimeout(size.t); size.t = setTimeout(size, 150); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  // a few stars already on their way when the page opens
  if (!reduce) spawnMeteor();
  start();

  // A burst of stars from a point: used when a form is sent or a star is caught.
  SS.burst = function (x, y, n = 60, tint) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 9;
      const t = tint || TINTS[Math.floor(Math.random() * TINTS.length)];
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, drag: 0.94, g: 0.06, r: 1.4 + Math.random() * 1.4, life: 0, max: 50 + Math.random() * 40, line: Math.random() < 0.45, star: Math.random() < 0.25, tint: t });
    }
    start();
  };
  SS.burstFrom = (el) => { const r = el.getBoundingClientRect(); SS.burst(r.left + r.width / 2, r.top + r.height / 2); };

  /** A shooting star flies in from the upper right, lands on (x, y) in the
   *  viewport and bursts; done() runs at the moment of the burst. */
  SS.flyStar = function (x, y, done, opts = {}) {
    if (reduce) { if (done) done(); return; }
    const dx = opts.dx !== undefined ? opts.dx : 240 + Math.random() * 180;
    const dy = opts.dy !== undefined ? opts.dy : 170 + Math.random() * 110;
    guided.push({ x0: x + dx, y0: y - dy, x1: x, y1: y, t0: performance.now(), dur: opts.dur || 560, n: opts.n || 34, tint: opts.tint || TINTS[2 + Math.floor(Math.random() * 4)], done });
    start();
  };

  /* ---------- shooting-star reveal ----------
   * Cards wait out of sight; as each scrolls into view a star lands on its
   * corner, bursts, and the card opens out from that point. Grids go one by one.
   */
  const BURST = '.card, .reel-card, .pkg, .ill';
  const burstOn = !reduce && 'IntersectionObserver' in window;
  if (burstOn) document.documentElement.classList.add('js-burst');
  let burstClock = 0;
  function burstReveal(el) {
    const r = el.getBoundingClientRect();
    const bx = Math.min(42, r.width * 0.14), by = Math.min(36, r.height * 0.14);
    el.style.setProperty('--bx', bx + 'px'); el.style.setProperty('--by', by + 'px');
    const now = performance.now();
    const wait = Math.max(0, burstClock - now);
    burstClock = Math.max(now, burstClock) + 120;
    setTimeout(() => {
      const q = el.getBoundingClientRect();
      const open = () => {
        el.classList.add('in', 'burst-in');
        setTimeout(() => el.classList.add('burst-done'), 950);
      };
      if (q.bottom < 0 || q.top > H) open(); // scrolled past already
      else SS.flyStar(q.left + bx, q.top + by, open, { n: 26, dur: 480 });
    }, wait);
  }
  const bio = burstOn ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { bio.unobserve(e.target); burstReveal(e.target); } }), { rootMargin: '0px 0px -12% 0px' }) : null;
  SS.reveal = (root = document) => SS.$$('.reveal:not(.in):not(.burst-wait)', root).forEach((el) => {
    if (bio && el.matches(BURST)) { el.classList.add('burst-wait'); bio.observe(el); }
    else if (io) io.observe(el); else el.classList.add('in');
  });

  // A meteor shower across the whole screen.
  SS.shower = function () {
    if (reduce) return;
    let k = 0;
    const iv = setInterval(() => { spawnMeteor({ fast: true }); if (++k > 30) clearInterval(iv); }, 80);
    start();
  };

  // Stardust that follows the pointer on desktop, in soft colours.
  if (fine && !reduce) {
    let last = 0, k = 0;
    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 24) return;
      last = now;
      particles.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.6, vy: 0.2 + Math.random() * 0.6, drag: 0.98, g: 0.01, r: 1 + Math.random() * 1.3, life: 0, max: 34 + Math.random() * 20, star: (k++ % 7) === 0, tint: TINTS[k % TINTS.length] });
      if (particles.length > 260) particles.splice(0, particles.length - 260);
    }, { passive: true });
  }

  /* ---------- little messages ---------- */
  let toastEl = null, toastTimer = 0;
  SS.toast = function (html, ms = 3200) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
    toastEl.innerHTML = SS.star + '<span>' + html + '</span>';
    requestAnimationFrame(() => toastEl.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
  };


  // Easter egg: type "wish" anywhere (outside a form) for a meteor shower.
  let typed = '';
  document.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    typed = (typed + (e.key || '')).slice(-4).toLowerCase();
    if (typed === 'wish') { SS.shower(); typed = ''; }
  });

  // Cards tilt gently towards the pointer on desktop.
  if (fine && !reduce) {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.card-link, .tilt');
      SS.$$('.tilting').forEach((c) => { if (c !== card) { c.classList.remove('tilting'); c.style.transform = ''; } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -5, ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
  }

  // Scroll meteor: one star travels down the edge of the page as you read.
  const sm = document.createElement('div');
  sm.className = 'scroll-meteor';
  sm.setAttribute('aria-hidden', 'true');
  sm.innerHTML = '<b></b><i></i>';
  document.body.append(sm);
  const smStar = sm.querySelector('i'), smTail = sm.querySelector('b');
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    smStar.style.top = p * 100 + '%';
    smTail.style.top = Math.max(0, p * 100 - 18) + '%';
    smTail.style.height = Math.min(p * 100, 18) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // a star lands on the highlighted words of the first headline
  setTimeout(() => {
    const hl = document.querySelector('.hero .chrome, .page-hero .chrome');
    if (!hl) return;
    const r = hl.getBoundingClientRect();
    if (r.bottom > 0 && r.top < H) SS.flyStar(r.right - 6, r.top + r.height * 0.3, null, { n: 44, dur: 700, dx: 320, dy: 220 });
  }, 650);

  /* ---------- the 1-minute nudge ----------
   * After a minute on the site (counted across pages), a small card offers a
   * quote. Once per visit; closing it keeps it away for 3 days. Never on the
   * forms, and never over a reel, the game or a field someone is typing in.
   */
  (function nudge() {
    const page = document.body.dataset.page || '';
    if (['proposal', 'enquiry', 'start', 'apply', 'network', '404'].includes(page) || location.pathname.includes('/admin')) return;
    let t0 = Date.now();
    try {
      if (localStorage.getItem('ss_nudge_off') && Date.now() - +localStorage.getItem('ss_nudge_off') < 3 * 864e5) return;
      if (sessionStorage.getItem('ss_nudged')) return;
      t0 = +sessionStorage.getItem('ss_t0') || Date.now();
      sessionStorage.setItem('ss_t0', t0);
    } catch (e) { /* storage blocked: count from this page */ }
    const busy = () => document.querySelector('.story, .lightbox:not([hidden]), #catch-game.playing, dialog[open]') ||
      (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
    function show() {
      if (busy()) { setTimeout(show, 8000); return; }
      try { sessionStorage.setItem('ss_nudged', '1'); } catch (e) { /* ignore */ }
      const el = document.createElement('aside');
      el.className = 'nudge';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-label', 'Get a quote');
      el.innerHTML = `<button class="x" type="button" aria-label="Close">×</button>
        <span class="eyebrow">${SS.star} PLANNING SOMETHING?</span>
        <strong>Get a quote <em>today.</em></strong>
        <div class="row"><a class="btn btn-primary btn-sm" href="enquiry.html?from=prompt">Book a shoot</a><a class="btn btn-ghost btn-sm" href="proposal.html?from=prompt">Marketing plan</a></div>`;
      document.body.append(el);
      document.body.classList.add('nudging');
      requestAnimationFrame(() => el.classList.add('in'));
      const r = el.getBoundingClientRect();
      setTimeout(() => SS.flyStar(r.left + 26, r.top + 22, null, { n: 30, dur: 520 }), 250);
      el.querySelector('.x').addEventListener('click', () => {
        el.classList.remove('in'); document.body.classList.remove('nudging'); setTimeout(() => el.remove(), 350);
        try { localStorage.setItem('ss_nudge_off', String(Date.now())); } catch (e) { /* ignore */ }
      });
    }
    const wait = (C.NUDGE_SECONDS || 60) * 1000 - (Date.now() - t0);
    setTimeout(show, Math.max(1500, wait));
  })();

  document.addEventListener('DOMContentLoaded', () => SS.reveal());
  if (document.readyState !== 'loading') SS.reveal();
})();
