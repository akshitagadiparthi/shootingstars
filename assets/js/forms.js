/* Forms: Labs proposal, Films shoot enquiry, job application and freelance network.
 * Every form posts to the Google Apps Script in config.js, which writes a row to the
 * Google Sheet, works out the Films priority and callback deadline, and emails the team.
 */
(function () {
  const SS = window.SS;
  const C = window.SS_CONFIG || {};
  const esc = SS.esc;
  const opened = Date.now();

  // reel categories (from "Shoot like this" links) → occasion in the shoot form
  const SHOOT_FROM_CATEGORY = {
    weddings: 'Wedding / Engagement / Function', celebrations: 'Birthday / Party', sports: 'Sports Event', store: 'Store Launch', brand: 'Commercial / Brand Shoot',
    automotive: 'Commercial / Brand Shoot', movies: 'Movie Promotion', photography: 'Product Photography', realestate: 'Real Estate', corporate: 'Corporate Event', featured: 'Instant Reel'
  };
  const LABELS = { labs: 'Marketing enquiry', films: 'Shoot enquiry', callback: 'Callback request', job: 'Job application', freelance: 'Freelance network registration' };

  function collect(form) {
    const out = {};
    new FormData(form).forEach((v, k) => {
      if (k === 'company_website') return;
      v = typeof v === 'string' ? v.trim() : v;
      if (out[k] === undefined) out[k] = v;
      else out[k] = [].concat(out[k], v);
    });
    SS.$$('input[type="checkbox"][data-group]', form).forEach((c) => { if (out[c.name] === undefined) out[c.name] = []; });
    return out;
  }

  function summaryText(type, data) {
    const lines = Object.entries(data).filter(([, v]) => v && (!Array.isArray(v) || v.length)).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${Array.isArray(v) ? v.join(', ') : v}`);
    return `${LABELS[type]}\n\n${lines.join('\n')}`;
  }

  function showError(form, msg, data, type) {
    let st = form.querySelector('.status');
    if (!st) { st = document.createElement('div'); st.className = 'status err'; st.setAttribute('role', 'alert'); form.append(st); }
    st.className = 'status err';
    const text = summaryText(type, data);
    const wa = SS.whatsapp(text);
    const mail = C.EMAIL ? `mailto:${C.EMAIL}?subject=${encodeURIComponent(LABELS[type])}&body=${encodeURIComponent(text)}` : '';
    st.innerHTML = `${esc(msg)}${wa || mail ? '<div class="row mt-s">' + (wa ? `<a class="btn btn-primary btn-sm" href="${wa}" target="_blank" rel="noopener">Send on WhatsApp</a>` : '') + (mail ? `<a class="btn btn-ghost btn-sm" href="${mail}">Send by email</a>` : '') + '</div>' : ''}`;
  }

  function success(form, res, type, btn) {
    SS.burstFrom(btn || form);
    const wrap = document.createElement('div');
    wrap.className = 'card success';
    wrap.setAttribute('role', 'status');
    wrap.setAttribute('tabindex', '-1');
    const steps = {
      films: ['We check the date and team.', 'We call you with the price.', 'You confirm. Then it is booked.'],
      labs: ['Our team calls you.', 'We understand what you need.', 'We share a plan and price.'],
      callback: ['We call you back.', 'We understand what you need.', 'We share the next steps.'],
      job: ['The hiring team reviews it.', 'We contact you if it’s a fit.'],
      freelance: ['We review your work.', 'We send offers that fit your skills.']
    }[type] || [];
    wrap.innerHTML = `<span class="eyebrow">${SS.star} Received · we have your request</span><div class="ref chrome">${esc(res.ref || 'Thank you')}</div>
      ${res.respondBy ? `<p class="lead">We will contact you ${esc(res.respondBy)}.</p>` : ''}
      ${steps.length ? `<ol class="next">${steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
      <div class="row">${SS.contactButtons ? SS.contactButtons('Hi Shooting Stars, I just sent an enquiry' + (res.ref && res.ref !== 'Thank you' ? ' (' + res.ref + ')' : '') + '.') : ''}<a class="btn btn-ghost" href="work.html">See our work</a></div>`;
    form.replaceWith(wrap);
    wrap.focus();
    window.scrollTo({ top: wrap.getBoundingClientRect().top + window.scrollY - 110, behavior: SS.reduce ? 'auto' : 'smooth' });
  }

  async function submit(form, type, btn) {
    const data = collect(form);
    const hp = form.querySelector('[name="company_website"]');
    if (hp && hp.value) return success(form, { ref: 'Thank you' }, type, btn); // bots: pretend it worked
    if (!C.API_URL) return showError(form, 'Online forms aren’t live yet. Send it directly:', data, type);
    btn.disabled = true;
    const label = btn.innerHTML;
    btn.innerHTML = 'Sending…';
    try {
      const res = await fetch(C.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // a "simple" request: no CORS preflight
        body: JSON.stringify({ action: 'submit', type, data, meta: Object.assign({ page: location.pathname, from: SS.param('from') || '', seconds: Math.round((Date.now() - opened) / 1000) }, SS.source()) })
      });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || 'Something went wrong');
      success(form, j, type, btn);
    } catch (err) {
      btn.disabled = false; btn.innerHTML = label;
      showError(form, (err && err.message && err.message.length < 140 ? err.message + '. ' : '') + 'Your details were not sent. Please try again, or send them directly:', data, type);
    }
  }

  function bind(form, type, before) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (before && before() === false) return;
      submit(form, type, form.querySelector('[type="submit"]'));
    });
  }

  function honeypot(form) {
    const d = document.createElement('div');
    d.className = 'hp'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<label>Leave this empty<input type="text" name="company_website" tabindex="-1" autocomplete="off"></label>';
    form.append(d);
  }

  function setSelect(sel, val) {
    if (!sel || !val) return;
    if (![...sel.options].some((o) => o.value === val)) sel.add(new Option(val, val));
    sel.value = val;
  }

  /** "You picked: …" line, so nobody has to choose the same thing twice. */
  function picked(form, text) {
    const el = form.querySelector('[data-picked]');
    if (!el || !text) return;
    el.hidden = false;
    el.innerHTML = `${SS.star} You picked: <b>${esc(text)}</b>`;
  }
  function hidden(form, name, value) {
    const i = document.createElement('input');
    i.type = 'hidden'; i.name = name; i.value = value;
    form.append(i);
  }

  /* ---------- Marketing enquiry (name + phone is enough) ---------- */
  const labs = document.getElementById('form-labs');
  if (labs) {
    honeypot(labs);
    const q = new URLSearchParams(location.search);
    const svc = q.getAll('service').filter(Boolean);
    svc.forEach((s) => hidden(labs, 'services', s));
    const need = q.get('need');
    if (need) SS.$$('input[name="services"]', labs).forEach((c) => { if (c.value.toLowerCase().startsWith(need.toLowerCase().slice(0, 18))) c.checked = true; });
    const ind = q.get('industry');
    if (ind) hidden(labs, 'industry_details', ind);
    picked(labs, svc.concat(ind ? [ind] : []).join(' · ') || '');
    bind(labs, 'labs');
  }

  /* ---------- Shoot enquiry (one step) ---------- */
  const films = document.getElementById('form-films');
  if (films) {
    honeypot(films);
    const q = new URLSearchParams(location.search);
    const date = films.querySelector('[name="shoot_date"]');
    const unknown = films.querySelector('[name="date_unknown"]');
    const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    date.min = today();
    const type = q.get('type') || SHOOT_FROM_CATEGORY[q.get('shoot')];
    setSelect(films.querySelector('[name="shoot_type"]'), type);
    const pkg = q.get('package');
    setSelect(films.querySelector('[name="package"]'), pkg);
    const mode = q.get('mode');
    if (mode) SS.$$('input[name="production"]', films).forEach((r) => { r.checked = r.value.toLowerCase().startsWith(mode.toLowerCase()); });
    picked(films, [pkg && pkg + ' package', type].filter(Boolean).join(' · '));

    let settings = window.SS_DATA.settings;
    SS.content().then((c) => { settings = c.settings || settings; updatePriority(); });
    const box = films.querySelector('.priority');
    function days(ymd) {
      if (!ymd) return null;
      const [y, m, d] = ymd.split('-').map(Number);
      const n = new Date();
      return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000);
    }
    function priority() {
      const d = days(date.value);
      if (d === null) return null;
      if (d < 0) return { kind: 'invalid', label: 'Please choose today or a future date', d };
      if (d <= settings.superUrgentMaxDays) return { kind: 'super', label: 'Urgent', d };
      if (d <= settings.priorityMaxDays) return { kind: 'urgent', label: 'Soon', d };
      return { kind: 'regular', label: 'Planned', d };
    }
    function updatePriority() {
      const p = priority();
      box.hidden = !p;
      box.className = 'priority' + (p ? ' ' + p.kind : '');
      box.innerHTML = !p ? '' : p.kind === 'invalid' ? 'Pick today or a later date.'
        : `<b>${p.label}</b> · ${p.d === 0 ? 'today' : p.d + ' day' + (p.d === 1 ? '' : 's') + ' away'}. We will check the team’s availability first.`;
    }
    date.addEventListener('input', () => { if (date.value) unknown.checked = false; updatePriority(); });
    unknown.addEventListener('change', () => { if (unknown.checked) { date.value = ''; updatePriority(); } });
    updatePriority();
    bind(films, 'films', () => {
      const p = priority();
      if (p && p.kind === 'invalid') { date.setCustomValidity('Please choose today or a future date.'); date.reportValidity(); date.setCustomValidity(''); return false; }
      return true;
    });
  }

  /* ---------- callback request (home, contact and every page's contact band) ---------- */
  SS.$$('form.callback').forEach((f) => { honeypot(f); bind(f, 'callback'); });

  /* ---------- job application ---------- */
  const job = document.getElementById('form-job');
  if (job) {
    honeypot(job);
    const sel = job.querySelector('[name="role"]');
    SS.content().then((c) => {
      const live = (c.jobs || []).filter((j) => j.active === true || String(j.active).toUpperCase() === 'TRUE');
      live.forEach((j) => setSelect(sel, j.title));
      setSelect(sel, SS.param('role'));
    });
    bind(job, 'job');
  }

  /* ---------- freelance network ---------- */
  const fl = document.getElementById('form-freelance');
  if (fl) {
    honeypot(fl);
    const rows = fl.querySelector('[data-links]');
    fl.querySelector('[data-addlink]').addEventListener('click', () => {
      const r = document.createElement('div');
      r.className = 'row';
      r.innerHTML = '<input class="input" type="url" name="portfolio" placeholder="https://… additional portfolio link" style="flex:1"><button class="btn btn-ghost btn-sm" type="button" aria-label="Remove portfolio link">Remove</button>';
      r.querySelector('button').addEventListener('click', () => r.remove());
      rows.append(r);
      r.querySelector('input').focus();
    });
    bind(fl, 'freelance', () => {
      if (!fl.querySelector('input[name="skills"]:checked')) {
        const first = fl.querySelector('input[name="skills"]');
        first.setCustomValidity('Please select at least one area of expertise.'); first.reportValidity();
        SS.$$('input[name="skills"]', fl).forEach((c) => c.addEventListener('change', () => first.setCustomValidity(''), { once: true }));
        return false;
      }
      return true;
    });
  }
})();
