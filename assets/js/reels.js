/* Reels: cards that play on the page, a full-screen swipeable viewer, rails and
 * the wedding constellation.
 *
 * Each reel plays in one of two ways:
 *  1. A video file (MP4) you host: shows its poster with a play button. Only the
 *     home-page hero plays by itself (muted; tap to pause). Set "video" (and ideally "poster").
 *  2. Instagram's own player: plays inline for most reels. Instagram blocks some
 *     reels from playing outside its app (usually because of licensed music); mark
 *     those embed: false and they stay hidden until you add a video file.
 */
(function () {
  const SS = window.SS;
  const D = window.SS_DATA;
  const esc = SS.esc;

  const CAT_COLOUR = {
    weddings: 'var(--rose)', celebrations: 'var(--rose)', sports: 'var(--sky)', automotive: 'var(--sky)', corporate: 'var(--sky)',
    store: 'var(--mint)', photography: 'var(--mint)', realestate: 'var(--mint)', brand: 'var(--violet)', movies: 'var(--violet)',
    latest: 'var(--violet)', featured: 'var(--ink)', cafes: 'var(--rose)', retail: 'var(--violet)', healthcare: 'var(--sky)'
  };
  const colour = (r) => CAT_COLOUR[r.category] || 'var(--ink)';
  const yes = (v) => v === true || String(v).toUpperCase() === 'TRUE';
  const no = (v) => v === false || String(v).toUpperCase() === 'FALSE';

  const ICON_SOUND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
  const ICON_MUTE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  const ARROW_L = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const ICON_IG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
  const permalink = (r) => `https://www.instagram.com/${r.kind === 'p' ? 'p' : 'reel'}/${encodeURIComponent(r.id)}/`;
  const embedUrl = (r) => permalink(r) + 'embed/';
  SS.permalink = permalink;

  /** Can this reel play on our site? */
  SS.playable = (r) => !!(r && r.visible !== false && !no(r.visible) && (r.video || (r.id && !no(r.embed))));
  const visible = (reels) => reels.filter(SS.playable).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  SS.visibleReels = visible;
  /** Mix categories so no single type (e.g. weddings) dominates: business work first. */
  const MIX = ['retail', 'cafes', 'healthcare', 'brand', 'store', 'sports', 'weddings', 'movies', 'automotive', 'corporate', 'photography', 'celebrations', 'realestate', 'featured', 'latest'];
  SS.mixReels = function (reels) {
    const by = {};
    visible(reels).forEach((r) => (by[r.category] = by[r.category] || []).push(r));
    const cats = Object.keys(by).sort((a, b) => (MIX.indexOf(a) + 99) % 99 - (MIX.indexOf(b) + 99) % 99);
    const out = [];
    for (let i = 0; out.length < Object.values(by).flat().length; i++) cats.forEach((c) => { if (by[c][i]) out.push(by[c][i]); });
    return out;
  };

  /* ---------- Instagram's player, cropped to just the video ----------
   * Instagram's frame = 54px header, then a 4:5 media box with the 9:16 reel
   * centred in it, then likes/comments. We make the frame wider than the card
   * and shift it so only the 9:16 picture shows: no white, no Instagram chrome.
   * (Measured 6 Nov 2026; adjust HEADER / BOX if Instagram changes its layout.)
   */
  function igFrame(r) {
    const f = document.createElement('iframe');
    f.src = embedUrl(r);
    f.dataset.ig = r.id;
    f.title = (r.title || 'Reel') + ' — Shooting Stars';
    f.loading = 'lazy';
    f.setAttribute('scrolling', 'no');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.setAttribute('allowfullscreen', '');
    return f;
  }
  const IG = { HEADER: 54, BOX: 1.25, PIC: 1.25 * 9 / 16, MIN: 360 };
  function fitCrop(box) {
    const f = box.querySelector('iframe');
    if (!f) return;
    const C = box.clientWidth, H = box.clientHeight;
    // cover the box: the 9:16 picture fills the width (or height if the box is wider than 9:16)
    const picW = Math.max(C, H * 9 / 16);
    const W = picW / IG.PIC;
    // Instagram's player needs ~360px to lay out normally, so small boxes
    // (the hero reel on a phone) get a full-size player scaled down.
    const R = Math.max(W, IG.MIN), s = W / R;
    f.style.width = R + 'px';
    f.style.height = (IG.HEADER + R * IG.BOX + 60) + 'px';
    f.style.transformOrigin = '0 0';
    f.style.transform = s < 1 ? `scale(${s})` : '';
    f.style.left = (C - W) / 2 + 'px';
    f.style.top = (H - W * IG.BOX) / 2 - IG.HEADER * s + 'px';
  }
  const cropRO = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => fitCrop(e.target))) : null;
  function igCrop(box, r) {
    box.classList.add('ig-crop');
    const f = igFrame(r);
    box.append(f);
    fitCrop(box);
    if (cropRO) cropRO.observe(box); else window.addEventListener('resize', () => fitCrop(box));
    return f;
  }

  /* ---------- video files ----------
   * Only the home-page hero plays by itself (muted, tap to pause).
   * Every other reel waits for its play button.
   */
  const ICON_PLAY = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  function stopOthers(v) { SS.$$('video').forEach((o) => { if (o !== v && !o.closest('.story') && !o.paused && !o.dataset.hero) o.pause(); }); }
  function videoPlayer(frame, r, opts) {
    const hero = !!opts.autoplay;
    frame.classList.add('video');
    frame.innerHTML = `<video ${hero ? 'muted autoplay loop data-hero="1"' : ''} playsinline preload="${hero ? 'auto' : 'metadata'}" ${r.poster ? `poster="${esc(r.poster)}"` : ''} aria-label="${esc(r.title || 'Reel')}"><source src="${esc(r.video)}" type="video/mp4"></video>
      <button class="vplay" type="button" aria-label="Play reel">${ICON_PLAY}</button>
      ${hero ? `<button class="vctl vpause" type="button" aria-label="Pause">${ICON_PAUSE}</button><button class="vctl vsound" type="button" aria-label="Sound on">${ICON_MUTE}</button>` : ''}`;
    const v = frame.querySelector('video'), big = frame.querySelector('.vplay');
    const sync = () => {
      frame.classList.toggle('playing', !v.paused);
      big.hidden = !v.paused;
      const pb = frame.querySelector('.vpause');
      if (pb) { pb.innerHTML = v.paused ? ICON_PLAY.replace('30', '18').replace('30', '18') : ICON_PAUSE; pb.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'); }
    };
    v.addEventListener('play', () => { stopOthers(v); sync(); });
    v.addEventListener('pause', sync);
    v.addEventListener('ended', sync);
    const toggle = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
    big.addEventListener('click', (e) => { e.stopPropagation(); if (!hero) v.muted = false; v.play().catch(() => {}); });
    v.addEventListener('click', toggle);
    if (hero) {
      frame.querySelector('.vpause').addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
      const sb = frame.querySelector('.vsound');
      sb.addEventListener('click', (e) => { e.stopPropagation(); v.muted = !v.muted; sb.innerHTML = v.muted ? ICON_MUTE : ICON_SOUND; sb.setAttribute('aria-label', v.muted ? 'Sound on' : 'Sound off'); });
      if (!SS.reduce) v.play().catch(() => {});
    }
    // file missing or unplayable: fall back to Instagram's player
    v.querySelector('source').addEventListener('error', () => { if (opts.fallback) { frame.innerHTML = ''; delete frame.dataset.embedded; frame.classList.remove('video', 'playing'); SS.embed(frame, opts.fallback, { priority: true }); } });
    sync();
  }

  /** Fill a frame with the right player for this reel. */
  SS.embed = function (frame, r, opts = {}) {
    if (!r || frame.dataset.embedded) return;
    frame.dataset.embedded = '1';
    frame.style.setProperty('--c', colour(r));
    if (r.video) { videoPlayer(frame, r, opts); return; }
    frame.classList.add('embed');
    const label = r.chapter || r.title || D.reelCategories[r.category] || 'Reel';
    frame.innerHTML = `<div class="reel-poster" aria-hidden="true"><span class="eyebrow">${SS.star} SHOOTING STARS FILMS</span><span class="t">${esc(label)}</span><span class="loading">Loading the reel…</span></div>`;
    const p = frame.querySelector('.reel-poster');
    igQueue({ frame, r, p }, !!(opts.autoplay || opts.priority));
  };

  /* Instagram players are heavy (each pulls in Instagram's own page and
   * scripts), so build them two at a time instead of all at once: the first
   * ones on screen are ready sooner. The home hero jumps the queue. */
  const igWaiting = []; let igBusy = 0;
  function igQueue(job, first) { if (first) igWaiting.unshift(job); else igWaiting.push(job); igNext(); }
  function igNext() {
    while (igBusy < 2 && igWaiting.length) {
      const { frame, r, p } = igWaiting.shift();
      if (!frame.isConnected) continue;
      igBusy++;
      let done = false;
      const finish = () => { if (done) return; done = true; igBusy--; igNext(); };
      const f = igCrop(frame, r);
      f.addEventListener('load', () => { finish(); setTimeout(() => { p.style.opacity = '0'; setTimeout(() => p.remove(), 400); }, 500); }, { once: true });
      setTimeout(finish, 6000);
    }
  }

  // Only build players when the card comes near the screen.
  const lazy = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { lazy.unobserve(e.target); SS.embed(e.target, e.target._reel, e.target._opts); } }), { rootMargin: '250px 0px' })
    : null;
  // our own video files are cheap (poster + a few KB), so they show at once; only Instagram waits
  function lazyEmbed(frame, r, opts) { frame._reel = r; frame._opts = opts; if (lazy && !r.video) lazy.observe(frame); else SS.embed(frame, r, opts); }

  function card(r, list) {
    const el = document.createElement('article');
    el.className = 'reel-card reveal';
    el.style.setProperty('--c', colour(r));
    const open = () => SS.openStory(list, list.indexOf(r));
    el.innerHTML = `<header><strong>${esc(r.chapter || r.title || 'Reel')}</strong><span><i></i>${esc(D.reelCategories[r.category] || '')}</span></header><div class="reel-frame"></div><footer><button type="button" data-full>⤢ Full screen</button>${r.client ? '<a href="#strategy-call" data-strategy>Grow like this ↗</a>' : `<a href="enquiry.html?shoot=${encodeURIComponent(r.category)}">Shoot like this ↗</a>`}</footer>`;
    el.querySelector('[data-full]').addEventListener('click', open);
    lazyEmbed(el.querySelector('.reel-frame'), r, { onOpen: open });
    return el;
  }

  /* ---------- the reels wall, with filters ---------- */
  SS.renderReelWall = function (root, reels, opts = {}) {
    const all = (opts.mixed ? SS.mixReels(reels) : visible(reels)).filter((r) => !opts.category || r.category === opts.category);
    const pageSize = opts.pageSize || 6;
    const cats = Array.from(new Set(all.map((r) => r.category)));
    let current = 'all', shown = pageSize;
    root.innerHTML = `${opts.filters !== false && cats.length > 1 ? `<div class="filters" role="group" aria-label="Filter reels"><button class="chip" type="button" aria-pressed="true" data-c="all">All</button>${cats.map((c) => `<button class="chip" type="button" aria-pressed="false" data-c="${esc(c)}" style="--c:${CAT_COLOUR[c] || 'var(--silver)'}"><span class="dot"></span>${esc(D.reelCategories[c] || c)}</button>`).join('')}</div>` : ''}<div class="reel-grid"></div><div class="row mt-m" style="justify-content:center"><button class="btn btn-ghost more" type="button">Show more reels</button><button class="btn btn-primary watch" type="button">▶ Watch them all</button></div>`;
    const grid = root.querySelector('.reel-grid'), more = root.querySelector('.more');
    const list = () => (current === 'all' ? all : all.filter((r) => r.category === current));
    function draw() {
      const l = list();
      grid.innerHTML = '';
      l.slice(0, shown).forEach((r) => grid.append(card(r, l)));
      more.hidden = l.length <= shown;
      root.querySelector('.watch').hidden = !l.length;
      if (!l.length) grid.innerHTML = '<p class="muted">New reels are on the way.</p>';
      SS.reveal(grid);
    }
    SS.$$('.filters .chip', root).forEach((b) => b.addEventListener('click', () => {
      current = b.dataset.c; shown = pageSize;
      SS.$$('.filters .chip', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    }));
    more.addEventListener('click', () => { shown += pageSize; draw(); });
    root.querySelector('.watch').addEventListener('click', () => SS.openStory(list(), 0));
    draw();
  };

  /* ---------- a horizontal rail of featured reels ---------- */
  SS.renderReelRail = function (root, reels, limit = 8, mixed = false) {
    let list = mixed ? SS.mixReels(reels) : visible(reels).filter((r) => yes(r.featured));
    if (!list.length) list = visible(reels);
    list = list.slice(0, limit);
    root.innerHTML = '<div class="rail" tabindex="0" aria-label="Featured reels, scroll sideways"></div>';
    const rail = root.querySelector('.rail');
    list.forEach((r) => rail.append(card(r, list)));
    SS.reveal(rail);
    return list;
  };

  /** Hero: one reel playing inside the phone. */
  SS.renderHeroReel = function (frame, reels) {
    const C = window.SS_CONFIG || {};
    const list = visible(reels);
    // business work first, so the company doesn't read as weddings-only
    const ig = SS.mixReels(list).find((x) => !x.video) || list.find((x) => !x.video);
    const own = list.find((x) => x.video && yes(x.featured));
    const r = (C.HERO_VIDEO ? { id: 'video-hero', title: 'Shooting Stars work', category: 'featured', video: C.HERO_VIDEO, poster: C.HERO_POSTER || '' } : own) || ig;
    if (r) SS.embed(frame, r, { autoplay: true, fallback: r === ig ? null : ig });
  };

  /* ---------- full-screen viewer: swipe through reels like stories ---------- */
  SS.openStory = function (list, start = 0) {
    list = (list || []).filter(SS.playable);
    if (!list.length) return;
    let i = Math.max(0, Math.min(start, list.length - 1));
    let muted = false;
    const opener = document.activeElement;
    const el = document.createElement('div');
    el.className = 'story';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Reels viewer');
    el.innerHTML = `<div class="bars">${list.map(() => '<i><b></b></i>').join('')}</div>
      <div class="top"><div class="story-title"><strong></strong><span class="count"></span></div><div class="row" style="gap:8px"><a class="ctrl" data-ig target="_blank" rel="noopener" aria-label="Open on Instagram">${ICON_IG}</a><button class="ctrl" type="button" data-mute aria-label="Sound on or off">${ICON_SOUND}</button><button class="ctrl" type="button" data-close aria-label="Close">✕</button></div></div>
      <div class="stage"></div>
      <button class="nav-zone prev" type="button" aria-label="Previous reel"></button><button class="nav-zone next" type="button" aria-label="Next reel"></button>
      <button class="ctrl side l" type="button" data-prev aria-label="Previous reel">${ARROW_L}</button><button class="ctrl side r" type="button" data-next aria-label="Next reel">${ARROW_R}</button>
      <div class="bottom">
        <button class="story-prev" type="button" data-prev aria-label="Previous reel">${ARROW_L}</button>
        <a class="story-link" data-shoot href="enquiry.html">Shoot like this ↗</a>
        <button class="story-next" type="button" data-next><span>Next reel</span>${ARROW_R}</button>
      </div>`;
    document.body.append(el);
    document.body.style.overflow = 'hidden';
    const stage = el.querySelector('.stage'), bars = SS.$$('.bars i', el), title = el.querySelector('.top strong'), muteBtn = el.querySelector('[data-mute]');
    let raf = 0;

    function show(n) {
      cancelAnimationFrame(raf);
      i = (n + list.length) % list.length;
      const r = list[i];
      bars.forEach((b, k) => { b.classList.toggle('done', k < i); b.querySelector('b').style.width = k < i ? '100%' : '0'; });
      title.textContent = r.chapter || r.title || '';
      el.querySelector('.count').textContent = list.length > 1 ? `${i + 1} / ${list.length}` : '';
      SS.$$('.story-next, [data-prev], .side.r', el).forEach((b) => { b.hidden = list.length < 2; });
      el.querySelector('[data-shoot]').href = r.client ? 'proposal.html' : 'enquiry.html?shoot=' + encodeURIComponent(r.category);
      const ig = el.querySelector('[data-ig]');
      ig.hidden = !r.id || String(r.id).startsWith('video-');
      ig.href = permalink(r);
      stage.innerHTML = '';
      el.classList.toggle('embed-mode', !r.video);
      muteBtn.hidden = !r.video;
      if (r.video) {
        const v = document.createElement('video');
        v.src = r.video; v.playsInline = true; v.autoplay = true; v.muted = muted; if (r.poster) v.poster = r.poster;
        v.setAttribute('aria-label', r.title || 'Reel');
        stage.append(v);
        v.play().catch(() => { v.muted = true; muted = true; muteBtn.innerHTML = ICON_MUTE; v.play().catch(() => {}); });
        v.addEventListener('ended', () => show(i + 1));
        const bar = bars[i].querySelector('b');
        const tick = () => { if (v.duration) bar.style.width = (v.currentTime / v.duration) * 100 + '%'; raf = requestAnimationFrame(tick); };
        tick();
      } else {
        bars[i].querySelector('b').style.width = '100%';
        const box = document.createElement('div');
        box.className = 'story-crop';
        stage.append(box);
        igCrop(box, r);
      }
    }
    function close() {
      cancelAnimationFrame(raf);
      el.remove(); document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (opener && opener.focus) opener.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(i + 1);
      else if (e.key === 'ArrowLeft') show(i - 1);
      else if (e.key === 'Tab') setTimeout(() => { if (!el.contains(document.activeElement)) el.querySelector('[data-close]').focus(); }, 0);
    }
    document.addEventListener('keydown', onKey);
    el.querySelector('[data-close]').addEventListener('click', close);
    el.querySelector('.nav-zone.prev').addEventListener('click', () => show(i - 1));
    el.querySelector('.nav-zone.next').addEventListener('click', () => show(i + 1));
    SS.$$('[data-prev]', el).forEach((b) => b.addEventListener('click', () => show(i - 1)));
    SS.$$('[data-next]', el).forEach((b) => b.addEventListener('click', () => show(i + 1)));
    muteBtn.addEventListener('click', () => { muted = !muted; const v = stage.querySelector('video'); if (v) v.muted = muted; muteBtn.innerHTML = muted ? ICON_MUTE : ICON_SOUND; });
    let sx = null;
    el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); sx = null; });
    show(i);
    el.querySelector('[data-close]').focus();
  };
  SS.openReel = (reelOrList) => SS.openStory(Array.isArray(reelOrList) ? reelOrList : [reelOrList], 0);

  /* ---------- a wedding, star by star ---------- */
  SS.renderConstellation = function (root, reels) {
    const wed = visible(reels).filter((r) => r.category === 'weddings' && r.chapter);
    const order = D.weddingChapters.filter((c) => wed.some((r) => r.chapter === c));
    wed.forEach((r) => { if (!order.includes(r.chapter)) order.push(r.chapter); });
    if (!order.length) { const s = root.closest('section'); if (s) s.hidden = true; return; }
    root.innerHTML = '<svg class="lines" aria-hidden="true"><path class="base"/><path class="draw"/></svg>' +
      order.map((c, i) => { const n = wed.filter((r) => r.chapter === c).length; return `<button class="cstar" type="button" data-c="${esc(c)}" aria-label="Play ${esc(c)}"><i></i><span>${esc(c)}</span><small>${String(i + 1).padStart(2, '0')}${n > 1 ? ' · ' + n + ' reels' : ''}</small></button>`; }).join('');
    const btns = SS.$$('.cstar', root);
    const base = root.querySelector('path.base'), draw = root.querySelector('path.draw');
    function place() {
      const w = root.clientWidth, h = root.clientHeight, narrow = w < 640, n = btns.length;
      const pts = btns.map((b, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        let x, y;
        if (narrow) { x = (i % 2 ? 0.7 : 0.3) * w; y = (0.1 + t * 0.8) * h; }
        else { x = (0.08 + t * 0.84) * w; y = (0.5 + Math.sin(t * Math.PI * 2.2 + 0.6) * 0.26) * h; }
        b.style.left = x + 'px'; b.style.top = y + 'px';
        return [x, y];
      });
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      base.setAttribute('d', d); draw.setAttribute('d', d);
      const len = draw.getTotalLength ? draw.getTotalLength() : 0;
      draw.style.strokeDasharray = len; draw.style.strokeDashoffset = root.classList.contains('lit') ? 0 : len;
    }
    place();
    window.addEventListener('resize', () => { clearTimeout(place.t); place.t = setTimeout(place, 120); });
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { root.classList.add('lit'); draw.style.transition = SS.reduce ? 'none' : 'stroke-dashoffset 2.4s cubic-bezier(.2,.8,.2,1)'; draw.style.strokeDashoffset = 0; io.disconnect(); }
    }, { threshold: 0.35 }) : null;
    if (io) io.observe(root); else draw.style.strokeDashoffset = 0;
    // Tapping a star plays that ceremony, then carries on through the rest of the wedding.
    btns.forEach((b) => b.addEventListener('click', () => {
      SS.burstFrom(b.querySelector('i'));
      const ordered = order.flatMap((c) => wed.filter((r) => r.chapter === c));
      SS.openStory(ordered, ordered.findIndex((r) => r.chapter === b.dataset.c));
    }));
  };
})();
