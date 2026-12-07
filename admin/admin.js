(function () {
  const API = (window.SS_CONFIG || {}).API_URL;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const view = $('#view');
  const CATS = ['featured', 'weddings', 'sports', 'store', 'brand', 'automotive', 'movies', 'photography', 'celebrations', 'realestate', 'corporate'];
  const CHAPTERS = ['Engagement', 'Bride to be', 'Pasupu', 'Haldi', 'Mehendi', 'Sangeeth', 'Pellikoduku'];
  let key = '';
  try { key = sessionStorage.getItem('ss_admin') || localStorage.getItem('ss_admin') || ''; } catch (e) { /* ignore */ }

  async function call(op, extra) {
    if (!API) throw new Error('The website is not connected to the Google Sheet yet. Add API_URL in assets/js/config.js.');
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action: 'admin', key, op }, extra || {})) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Something went wrong');
    return j;
  }
  const loading = () => { view.innerHTML = '<p class="muted">Loading…</p>'; };
  const fail = (e) => { view.innerHTML = `<div class="status err">${esc(e.message)}</div>`; if (/admin key/i.test(e.message)) signOut(); };

  /* ---------- sign in ---------- */
  $('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    key = e.target.key.value.trim();
    const err = $('#login-err');
    err.hidden = true;
    try {
      await call('overview');
      try { (e.target.remember.checked ? localStorage : sessionStorage).setItem('ss_admin', key); } catch (x) { /* ignore */ }
      start();
    } catch (x) { err.textContent = x.message; err.hidden = false; }
  });
  function signOut() {
    try { sessionStorage.removeItem('ss_admin'); localStorage.removeItem('ss_admin'); } catch (e) { /* ignore */ }
    key = ''; $('#app').hidden = true; $('#login').hidden = false; $('#logout').hidden = true; $('#sheet-link').hidden = true;
  }
  $('#logout').addEventListener('click', signOut);
  function start() { $('#login').hidden = true; $('#app').hidden = false; $('#logout').hidden = false; show('overview'); }

  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
  function show(tab) {
    $$('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    if (tab === 'overview') return overview();
    if (tab === 'settings') return settings();
    if (tab === 'Reels') return reels();
    if (tab === 'Jobs') return jobs();
    return records(tab);
  }

  /* ---------- overview ---------- */
  async function overview() {
    loading();
    try {
      const j = await call('overview');
      const c = j.counts;
      const sl = $('#sheet-link'); sl.href = j.sheetUrl; sl.hidden = false;
      const src = Object.entries(j.bySource || {}).sort((a, b) => b[1] - a[1]);
      view.innerHTML = `
        <div class="tiles">
          <div class="tile"><b>${c.today}</b><span>Enquiries today</span></div>
          <div class="tile"><b>${c.open}</b><span>Awaiting first contact</span></div>
          <div class="tile ${c.overdue ? 'alert' : ''}"><b>${c.overdue}</b><span>Past callback deadline</span></div>
          <div class="tile ${c.superUrgent ? 'alert' : ''}"><b>${c.superUrgent}</b><span>Super Urgent shoots</span></div>
          <div class="tile"><b>${c.labs}</b><span>Labs proposals</span></div>
          <div class="tile"><b>${c.films}</b><span>Films enquiries</span></div>
          <div class="tile"><b>${c.careers}</b><span>Job applications</span></div>
          <div class="tile"><b>${c.freelance}</b><span>Freelance registrations</span></div>
        </div>
        <h2 class="h3 mt-l">Needs attention</h2>
        ${j.attention.length ? `<div class="tbl-wrap mt-s"><table><thead><tr><th>Ref</th><th>Division</th><th>Name</th><th>Phone</th><th>Priority</th><th>Respond by</th><th>Shoot</th></tr></thead><tbody>${j.attention.map((r) => `<tr><td>${esc(r.ref)}</td><td>${esc(r.division)}</td><td>${esc(r.name)}</td><td><a href="tel:${esc(String(r.phone).replace(/[^\d+]/g, ''))}">${esc(r.phone)}</a></td><td>${r.priority ? `<span class="pill ${r.priority === 'Super Urgent' ? 'super' : 'priority'}">${esc(r.priority)}</span>` : ''}</td><td>${r.overdue ? '<span class="pill late">Overdue</span> ' : ''}${esc(r.respondBy)}</td><td>${esc([r.shoot, r.date].filter(Boolean).join(' · '))}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted mt-s">Nothing urgent. Every new enquiry is within its callback time.</p>'}
        <h2 class="h3 mt-l">Where enquiries come from</h2>
        <div class="row mt-s">${src.length ? src.map(([k, v]) => `<span class="tag">${esc(k)} · ${v}</span>`).join('') : '<span class="muted">No enquiries yet.</span>'}</div>
        <p class="note mt-l">Instagram auto-feed: ${j.instagramConnected ? 'connected' : 'not connected (optional — see README)'}. Callbacks are tracked with the Status column in the Sheet.</p>`;
    } catch (e) { fail(e); }
  }

  /* ---------- records: enquiries, careers, freelance ---------- */
  async function records(sheet) {
    loading();
    try {
      const j = await call('list', { sheet, limit: 2000 });
      const h = j.headers;
      const show = sheet === 'Enquiries' ? ['Ref', 'Received (IST)', 'Division', 'Status', 'Films priority', 'Respond by (IST)', 'Name', 'Phone', 'Shoot type', 'Shoot date', 'Business', 'Source']
        : sheet === 'Careers' ? ['Ref', 'Received (IST)', 'Status', 'Name', 'Email', 'Role', 'City', 'CV link']
          : ['Ref', 'Received (IST)', 'Status', 'Name', 'Phone', 'City', 'Skills', 'Availability'];
      const idx = show.map((s) => h.indexOf(s)).filter((i) => i >= 0);
      view.innerHTML = `
        <div class="tools">
          <input class="input" type="search" placeholder="Search name, phone, ref…" aria-label="Search">
          ${sheet === 'Enquiries' ? '<select class="input" data-div aria-label="Division"><option value="">All divisions</option><option>Marketing Labs</option><option>Films</option></select>' : ''}
          <button class="btn btn-ghost btn-sm" data-csv type="button">Download CSV</button>
          <span class="muted small" data-count></span>
        </div>
        <div class="tbl-wrap"><table><thead><tr>${idx.map((i) => `<th>${esc(h[i])}</th>`).join('')}</tr></thead><tbody></tbody></table></div>`;
      const tbody = $('tbody', view), q = $('input[type=search]', view), dv = $('[data-div]', view);
      let rows = j.rows;
      const now = new Date();
      function filtered() {
        const s = q.value.trim().toLowerCase();
        return rows.filter((r) => (!s || r.cells.join(' ').toLowerCase().includes(s)) && (!dv || !dv.value || r.cells[h.indexOf('Division')] === dv.value));
      }
      function draw() {
        const list = filtered();
        $('[data-count]', view).textContent = `${list.length} of ${j.total}`;
        tbody.innerHTML = list.map((r, k) => `<tr data-k="${rows.indexOf(r)}">${idx.map((i) => {
          let v = r.cells[i]; const name = h[i];
          if (name === 'Films priority' && v) v = `<span class="pill ${v === 'Super Urgent' ? 'super' : v === 'Priority' ? 'priority' : ''}">${esc(v)}</span>`;
          else if (name === 'Respond by (IST)' && v && r.cells[h.indexOf('Status')] === 'New' && new Date(String(v).replace(' ', 'T') + ':00+05:30') < now) v = `<span class="pill late">${esc(v)}</span>`;
          else v = esc(v);
          return `<td>${v}</td>`;
        }).join('')}</tr>`).join('') || `<tr><td colspan="${idx.length}" class="muted">No records yet.</td></tr>`;
      }
      q.addEventListener('input', draw);
      if (dv) dv.addEventListener('change', draw);
      tbody.addEventListener('click', (e) => {
        const tr = e.target.closest('tr[data-k]'); if (!tr || e.target.closest('a')) return;
        const r = rows[+tr.dataset.k];
        dialog(`<div class="split"><h2 class="h3">${esc(r.cells[0])}</h2><button class="btn btn-ghost btn-sm" data-close type="button">Close</button></div>
          <dl class="kv">${h.map((name, i) => r.cells[i] !== '' ? `<dt>${esc(name)}</dt><dd>${/^https?:\/\//.test(String(r.cells[i])) ? String(r.cells[i]).split('\n').map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`).join('<br>') : esc(r.cells[i])}</dd>` : '').join('')}</dl>
          <p class="note">To change the status, edit the Status column in the Sheet.</p>`);
      });
      $('[data-csv]', view).addEventListener('click', () => {
        const list = filtered();
        const csv = [h].concat(list.map((r) => r.cells)).map((row) => row.map((v) => {
          let s = String(v == null ? '' : v);
          if (/^[=+\-@]/.test(s)) s = "'" + s;
          return '"' + s.replace(/"/g, '""') + '"';
        }).join(',')).join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' }));
        a.download = `shooting-stars-${sheet.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.append(a); a.click(); a.remove();
      });
      draw();
    } catch (e) { fail(e); }
  }

  /* ---------- reels ---------- */
  async function reels() {
    loading();
    try {
      const j = await call('list', { sheet: 'Reels' });
      const h = j.headers;
      const get = (r, n) => r.cells[h.indexOf(n)];
      const yes = (v) => v === true || String(v).toUpperCase() === 'TRUE';
      view.innerHTML = `
        <div class="card stack">
          <h2 class="h3">Add a reel</h2>
          <p class="muted small">Paste the Instagram link. It appears on the website within a minute. If the reel shows “Watch on Instagram” instead of playing, Instagram doesn’t allow it outside its app (usually licensed music). Add the video file link below and it will play on the site.</p>
          <form class="form" id="reel-add">
            <label class="field"><span>Instagram link *</span><input type="url" name="link" required placeholder="https://www.instagram.com/reel/…"></label>
            <div class="two">
              <label class="field"><span>Category *</span><select name="cat" required>${CATS.map((c) => `<option>${c}</option>`).join('')}</select></label>
              <label class="field"><span>Title</span><input type="text" name="title" maxlength="80" placeholder="e.g. Haldi, Store launch"></label>
            </div>
            <div class="two">
              <label class="field"><span>Wedding chapter (for the constellation)</span><select name="chapter"><option value="">—</option>${CHAPTERS.map((c) => `<option>${c}</option>`).join('')}</select></label>
              <label class="field"><span>Poster image URL (optional)</span><input type="text" name="poster" placeholder="https://… or assets/reels/haldi.jpg"></label>
            </div>
            <label class="field"><span>Video file URL (MP4, optional)</span><input type="text" name="video" placeholder="https://…/haldi.mp4 or assets/reels/haldi.mp4"></label>
            <label class="check"><input type="checkbox" name="featured"><span>Featured (home page and rails)</span></label>
            <label class="check"><input type="checkbox" name="embed" checked><span>Plays in Instagram’s player (untick if it says “Watch on Instagram”)</span></label>
            <button class="btn btn-primary" type="submit" style="align-self:flex-start">Add reel</button>
          </form>
        </div>
        <h2 class="h3 mt-l">On the website (${j.rows.length})</h2>
        <div class="mt-s" id="reel-list"></div>`;
      $('#reel-list').innerHTML = j.rows.map((r) => `
        <div class="item" data-row="${r.row}">
          <div><strong style="font-style:italic">${esc(get(r, 'Title') || '(untitled)')}</strong> <small>· ${esc(get(r, 'Category'))}${get(r, 'Chapter (weddings)') ? ' · ' + esc(get(r, 'Chapter (weddings)')) : ''} · #${esc(get(r, 'Order'))}</small><br><a class="small" href="${esc(get(r, 'Instagram link or code'))}" target="_blank" rel="noopener">${esc(get(r, 'Instagram link or code'))}</a></div>
          <div class="row">
            <label class="toggle"><input type="checkbox" data-f="Visible" ${yes(get(r, 'Visible')) ? 'checked' : ''}>Visible</label>
            <label class="toggle"><input type="checkbox" data-f="Featured" ${yes(get(r, 'Featured')) ? 'checked' : ''}>Featured</label>
            <label class="toggle"><input type="checkbox" data-f="Plays in Instagram player" ${get(r, 'Plays in Instagram player') === '' || get(r, 'Plays in Instagram player') === undefined || yes(get(r, 'Plays in Instagram player')) ? 'checked' : ''}>Plays in IG player</label>
            ${!get(r, 'Video file URL (MP4, optional)') && get(r, 'Plays in Instagram player') !== undefined && get(r, 'Plays in Instagram player') !== '' && !yes(get(r, 'Plays in Instagram player')) ? '<span class="pill late">Hidden: needs a video file</span>' : ''}
            <button class="btn btn-ghost btn-sm" data-del type="button">Remove</button>
          </div>
        </div>`).join('');
      $('#reel-list').addEventListener('change', async (e) => {
        const it = e.target.closest('[data-row]'); if (!it) return;
        const r = j.rows.find((x) => String(x.row) === it.dataset.row);
        const values = {}; h.forEach((n, i) => (values[n] = r.cells[i]));
        $$('[data-f]', it).forEach((c) => (values[c.dataset.f] = c.checked));
        try { await call('save', { sheet: 'Reels', row: r.row, values }); } catch (x) { alert(x.message); }
      });
      $('#reel-list').addEventListener('click', async (e) => {
        if (!e.target.matches('[data-del]')) return;
        const it = e.target.closest('[data-row]');
        if (!confirm('Remove this reel from the website?')) return;
        try { await call('delete', { sheet: 'Reels', row: +it.dataset.row }); reels(); } catch (x) { alert(x.message); }
      });
      $('#reel-add').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        const values = { 'Instagram link or code': f.link.value.trim(), Category: f.cat.value, Title: f.title.value.trim(), 'Chapter (weddings)': f.chapter.value, Featured: f.featured.checked, Visible: true, Order: j.rows.length + 1, 'Poster image URL (optional)': f.poster.value.trim(), 'Video file URL (MP4, optional)': f.video.value.trim(), 'Plays in Instagram player': f.embed.checked };
        try { await call('save', { sheet: 'Reels', values }); reels(); } catch (x) { alert(x.message); }
      });
    } catch (e) { fail(e); }
  }

  /* ---------- job openings ---------- */
  async function jobs() {
    loading();
    try {
      const j = await call('list', { sheet: 'Jobs' });
      const h = j.headers;
      const get = (r, n) => r.cells[h.indexOf(n)];
      const form = (r) => `
        <form class="form" data-row="${r ? r.row : ''}">
          <div class="two"><label class="field"><span>Title *</span><input name="Title" required value="${esc(r ? get(r, 'Title') : '')}"></label>
          <label class="field"><span>Location</span><input name="Location" value="${esc(r ? get(r, 'Location') : '')}"></label></div>
          <div class="two"><label class="field"><span>Type</span><input name="Type" placeholder="Full-time, Internship…" value="${esc(r ? get(r, 'Type') : '')}"></label>
          <label class="field"><span>Order</span><input name="Order" type="number" value="${esc(r ? get(r, 'Order') : j.rows.length + 1)}"></label></div>
          <label class="field"><span>Description</span><textarea name="Description">${esc(r ? get(r, 'Description') : '')}</textarea></label>
          <label class="check"><input type="checkbox" name="Active" ${r && (get(r, 'Active') === true || String(get(r, 'Active')).toUpperCase() === 'TRUE') ? 'checked' : ''}><span>Active — show on the Careers page</span></label>
          <div class="row"><button class="btn btn-primary btn-sm" type="submit">${r ? 'Save' : 'Add opening'}</button>${r ? '<button class="btn btn-ghost btn-sm" type="button" data-del>Delete</button>' : ''}</div>
        </form>`;
      view.innerHTML = `<div class="card stack"><h2 class="h3">Add an opening</h2>${form(null)}</div>
        <h2 class="h3 mt-l">Openings</h2><p class="muted small">Only openings marked Active appear on the website. With none active, example roles are shown and labelled as examples.</p>
        <div class="stack mt-s">${j.rows.map((r) => `<div class="card">${form(r)}</div>`).join('')}</div>`;
      $$('form', view).forEach((f) => {
        f.addEventListener('submit', async (e) => {
          e.preventDefault();
          const values = { Title: f.Title.value, Location: f.Location.value, Type: f.Type.value, Description: f.Description.value, Active: f.Active.checked, Order: f.Order.value };
          try { await call('save', { sheet: 'Jobs', row: f.dataset.row ? +f.dataset.row : undefined, values }); jobs(); } catch (x) { alert(x.message); }
        });
        const del = $('[data-del]', f);
        if (del) del.addEventListener('click', async () => { if (!confirm('Delete this opening?')) return; try { await call('delete', { sheet: 'Jobs', row: +f.dataset.row }); jobs(); } catch (x) { alert(x.message); } });
      });
    } catch (e) { fail(e); }
  }

  /* ---------- settings ---------- */
  async function settings() {
    loading();
    try {
      const j = await call('settings');
      view.innerHTML = `<form class="card form" id="set-form"><h2 class="h3">Settings</h2>
        ${j.settings.map((s) => `<label class="field"><span>${esc(s.key)}</span><input name="${esc(s.key)}" value="${esc(s.value)}"><small>${esc(s.help || '')}</small></label>`).join('')}
        <button class="btn btn-primary" type="submit" style="align-self:flex-start">Save settings</button><div data-msg></div></form>
        <p class="note mt-m">Packages and prices are edited directly in the Sheet’s Packages tab (one row per package; features one per line).</p>`;
      $('#set-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const values = {}; $$('input', e.target).forEach((i) => (values[i.name] = i.value));
        const msg = $('[data-msg]', e.target);
        try { await call('settings.save', { values }); msg.className = 'status ok'; msg.textContent = 'Saved.'; } catch (x) { msg.className = 'status err'; msg.textContent = x.message; }
      });
    } catch (e) { fail(e); }
  }

  /* ---------- dialog ---------- */
  function dialog(html) {
    const d = $('#dlg');
    $('#dlg-body').innerHTML = html;
    d.showModal();
    $('[data-close]', d)?.addEventListener('click', () => d.close());
  }
  $('#dlg').addEventListener('click', (e) => { if (e.target.id === 'dlg') e.target.close(); });

  if (!API) $('#login-err').hidden = false, $('#login-err').textContent = 'Not connected yet: add the Apps Script URL to assets/js/config.js (API_URL).';
  if (key) call('overview').then(start).catch(() => signOut());
})();
