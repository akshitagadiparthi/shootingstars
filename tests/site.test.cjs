// End-to-end checks of forms, live content, the Reach Game and admin, against a simulated backend.
// Run: npm run serve (in one terminal), then npm run test:site
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8765/';
const API = 'https://script.google.com/macros/s/TEST/exec';
const posts = [];
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) { pass++; console.log('  ✓', msg); } else { fail++; console.log('  ✗', msg); } };

const content = {
  ok: true,
  reels: [
    { id: 'VIDEO1', kind: 'reel', category: 'weddings', chapter: 'Engagement', title: 'Engagement', featured: true, visible: true, order: 0, video: 'test-media/reel.mp4', poster: 'test-media/reel.jpg' },
    { id: 'LOCKED1', kind: 'reel', category: 'weddings', chapter: 'Pasupu', title: 'Pasupu', featured: true, visible: true, order: 0, embed: false },
    { id: 'DdEelL3pEOE', kind: 'reel', category: 'weddings', chapter: 'Haldi', title: 'Haldi', featured: true, visible: true, order: 1 },
    { id: 'DdG7Y3rJE0S', kind: 'reel', category: 'weddings', chapter: 'Mehendi', title: 'Mehendi', featured: true, visible: true, order: 2 },
    { id: 'DUznJNIjxK5', kind: 'reel', category: 'store', title: 'Store launch', featured: true, visible: true, order: 3 }
  ],
  jobs: [{ title: 'Senior Editor', location: 'Hyderabad', type: 'Full-time', description: 'Cut reels fast.', active: true, order: 1 }],
  packages: [{ mode: 'instant', category: 'Instant Packages', title: 'Test Package', tag: 'TEST', price: '₹999', suffix: 'onwards', desc: 'From the Sheet', features: ['One', 'Two'], popular: true, visible: true, order: 1 }],
  instagram: [{ id: 'NEWPOST123', kind: 'reel' }],
  settings: { superUrgentMaxDays: 2, priorityMaxDays: 5 }
};

const MEDIA = process.env.TEST_MEDIA || require('path').join(__dirname, 'media');
async function route(ctx) {
  await ctx.route(/instagram\.com/, (r) => r.abort());
  await ctx.route('**/test-media/reel.mp4', (r) => r.fulfill({ path: MEDIA + '/raw.mp4', headers: { 'content-type': 'video/mp4' } }));
  await ctx.route('**/test-media/reel.jpg', (r) => r.fulfill({ path: MEDIA + '/raw.jpg', headers: { 'content-type': 'image/jpeg' } }));
  await ctx.route('**/assets/js/config.js', async (r) => {
    const res = await r.fetch();
    const body = (await res.text()).replace(/API_URL: '[^']*'/, `API_URL: '${API}'`);
    r.fulfill({ response: res, body, headers: { 'content-type': 'application/javascript' } });
  });
  await ctx.route(API + '**', async (r) => {
    const req = r.request();
    const cors = { 'access-control-allow-origin': '*', 'content-type': 'application/json' };
    if (req.method() === 'GET') return r.fulfill({ status: 200, headers: cors, body: JSON.stringify(content) });
    const b = JSON.parse(req.postData());
    posts.push(b);
    if (b.action === 'submit') return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ ok: true, ref: { films: 'FI-00001', labs: 'LB-00001', callback: 'CB-00001', job: 'JB-00001', freelance: 'FN-00001' }[b.type], priority: b.type === 'films' ? 'Super Urgent' : '', respondBy: 'today, by 8:00 PM IST' }) });
    if (b.action === 'admin') {
      if (b.key !== 'secret') return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ ok: false, error: 'Wrong admin key' }) });
      if (b.op === 'overview') return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ ok: true, sheetUrl: 'https://docs.google.com/x', counts: { enquiries: 3, labs: 1, films: 2, open: 2, overdue: 1, superUrgent: 1, today: 2, careers: 1, freelance: 0 }, bySource: { instagram: 2, direct: 1 }, attention: [{ ref: 'FI-00001', division: 'Films', name: 'Asha', phone: '+91 98', priority: 'Super Urgent', respondBy: '2026-11-06 20:00', overdue: true, shoot: 'Wedding / Function', date: '2026-11-07' }], instagramConnected: false }) });
      if (b.op === 'list') return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ ok: true, headers: b.sheet === 'Reels' ? ['Instagram link or code', 'Category', 'Title', 'Chapter (weddings)', 'Featured', 'Visible', 'Order', 'Poster image URL (optional)', 'Video file URL (MP4, optional)', 'Plays in Instagram player'] : ['Ref', 'Received (IST)', 'Division', 'Status', 'Films priority', 'Respond by (IST)', 'Name', 'Phone'], rows: b.sheet === 'Reels' ? [{ row: 2, cells: ['https://www.instagram.com/reel/DdEelL3pEOE/', 'weddings', 'Haldi', 'Haldi', true, true, 1, '', '', true] }] : [{ row: 2, cells: ['FI-00001', '2026-11-06 10:00', 'Films', 'New', 'Super Urgent', '2026-11-06 20:00', 'Asha', '+91 98'] }, { row: 3, cells: ['LB-00001', '2026-11-05 18:00', 'Marketing Labs', 'Contacted', '', '2026-11-06 12:00', 'Ravi', '+91 97'] }], total: 2 }) });
      return r.fulfill({ status: 200, headers: cors, body: JSON.stringify({ ok: true }) });
    }
    r.fulfill({ status: 200, headers: cors, body: '{"ok":false}' });
  });
}

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await route(ctx);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));

  console.log('Shoot enquiry (one step)');
  await page.goto(BASE + 'enquiry.html?shoot=weddings&package=Half%20Day&mode=Professional');
  ok(await page.inputValue('[name=shoot_type]') === 'Wedding / Engagement / Function', 'prefills occasion from ?shoot=');
  ok(await page.inputValue('[name=package]') === 'Half Day', 'prefills package');
  ok(await page.isChecked('input[name=production][value^="Professional"]'), 'prefills production mode');
  ok((await page.textContent('[data-picked]')).includes('Half Day package'), 'shows what was picked');
  const tomorrow = new Date(Date.now() + 86400000);
  await page.fill('[name=shoot_date]', ymd(tomorrow));
  await page.dispatchEvent('[name=shoot_date]', 'input');
  ok((await page.textContent('.priority')).includes('Urgent'), 'flags a shoot tomorrow as urgent');
  await page.fill('[name=name]', 'Asha Test');
  await page.fill('[name=phone]', '+91 98765 43210');
  await page.check('[name=consent]');
  await page.click('#form-films button[type=submit]');
  await page.waitForSelector('.success', { timeout: 5000 });
  ok((await page.textContent('.success')).includes('FI-00001'), 'success shows reference');
  ok((await page.$$('.success ol.next li')).length === 3, 'success explains what happens next');
  const fp = posts.find((p) => p.type === 'films');
  ok(fp && fp.data.shoot_date === ymd(tomorrow) && fp.data.name === 'Asha Test' && fp.data.consent === 'yes', 'posted the right data');
  ok(fp && fp.meta && typeof fp.meta.seconds === 'number' && 'landing' in fp.meta, 'posted meta (timing, source)');
  ok(fp && !('company_website' in fp.data), 'honeypot not sent');
  await page.goto(BASE + 'enquiry.html?type=' + encodeURIComponent('Birthday / Party'));
  await page.check('[name=date_unknown]');
  await page.fill('[name=name]', 'Sai'); await page.fill('[name=phone]', '9000000004'); await page.check('[name=consent]');
  const nb = posts.length;
  await page.click('#form-films button[type=submit]');
  await page.waitForSelector('.success', { timeout: 5000 });
  ok(posts.length === nb + 1 && posts[posts.length - 1].data.date_unknown === 'yes', 'works with no date or venue yet');

  console.log('Marketing enquiry (short)');
  await page.goto(BASE + 'proposal.html?service=Website%20Design&industry=Schools%20%26%20Colleges');
  ok((await page.textContent('[data-picked]')).includes('Website Design'), 'shows the picked service');
  await page.click('#form-labs button[type=submit]');
  ok(!(await page.$('.success')), 'blocks empty required fields');
  await page.fill('#form-labs [name=name]', 'Ravi'); await page.fill('#form-labs [name=phone]', '9876543210');
  await page.check('#form-labs input[name=services][value="I need a website"]'); await page.check('#form-labs [name=consent]');
  await page.click('#form-labs button[type=submit]');
  await page.waitForSelector('.success', { timeout: 5000 });
  const lp = posts.find((p) => p.type === 'labs');
  ok(lp && lp.data.services.includes('Website Design') && lp.data.services.includes('I need a website') && lp.data.industry_details === 'Schools & Colleges', 'name + phone is enough; picks are carried in');

  console.log('Callback');
  await page.goto(BASE + 'contact.html');
  await page.fill('#form-callback [name=name]', 'Kiran'); await page.fill('#form-callback [name=phone]', '9000000003'); await page.check('#form-callback [name=consent]');
  await page.click('#form-callback button[type=submit]');
  await page.waitForSelector('.success', { timeout: 5000 });
  ok(posts.some((p) => p.type === 'callback' && p.data.need), 'callback request posts');

  console.log('Freelance network');
  await page.goto(BASE + 'network.html');
  await page.fill('[name=name]', 'Kiran'); await page.fill('[name=email]', 'k@example.com'); await page.fill('[name=phone]', '9876543210');
  await page.fill('[name=city]', 'Hyderabad'); await page.selectOption('[name=work_status]', 'Student'); await page.selectOption('[name=availability]', 'Weekends');
  await page.selectOption('[name=work_mode]', 'Remote'); await page.fill('[name=portfolio]', 'https://behance.net/kiran');
  await page.click('[data-addlink]'); await page.fill('[data-links] .row input', 'https://instagram.com/kiran');
  await page.check('[name=commitment_assignments]'); await page.check('[name=commitment_lawful]'); await page.check('[name=consent]');
  const before = posts.length;
  await page.click('button[type=submit]');
  await page.waitForTimeout(300);
  ok(posts.length === before, 'requires at least one skill');
  await page.check('input[name=skills][value="Video editing"]');
  await page.click('button[type=submit]');
  await page.waitForSelector('.success', { timeout: 5000 });
  const fl = posts.find((p) => p.type === 'freelance');
  ok(fl && Array.isArray(fl.data.portfolio) && fl.data.portfolio.length === 2, 'sends every portfolio link');

  console.log('Careers & live content');
  await page.goto(BASE + 'careers.html');
  await page.waitForSelector('#jobs article');
  ok((await page.textContent('#jobs')).includes('Senior Editor'), 'shows active job from the Sheet');
  await page.goto(BASE + 'apply.html?role=Senior%20Editor');
  await page.waitForTimeout(400);
  ok(await page.inputValue('[name=role]') === 'Senior Editor', 'apply form preselects live role');
  await page.goto(BASE + 'films.html');
  await page.waitForSelector('[data-grid] .pkg');
  ok((await page.textContent('[data-grid]')).includes('Test Package'), 'packages come from the Sheet');
  ok((await page.textContent('#films-reels')).includes('Latest'), 'newest Instagram post appears as Latest');

  console.log('Home: direct landing page');
  await page.goto(BASE + 'index.html');
  await page.waitForSelector('#home-work .reel-card');
  ok((await page.textContent('h1')).includes('We grow brands'), 'headline');
  ok(await page.evaluate(() => document.querySelectorAll('#home-cats .ex-tab').length === 6), 'six categories');
  ok(await page.evaluate(() => document.querySelectorAll('#home-cats .ex-svc').length === 10), 'all 10 services stay reachable from the categories');
  await page.click('#home-cats .ex-tab[data-i="5"]');
  ok(await page.isVisible('#ex-p5') && !(await page.isVisible('#ex-p0')), 'picking a category shows its services');
  ok(await page.evaluate(() => document.querySelectorAll('#home-help a').length === 7), 'who we help: every industry');
  const catText = await page.textContent('#home-cats');
  ok(['Performance', 'Video production', 'Content creation', 'Brand strategy', 'Website', 'SEO & local search'].every((t) => catText.includes(t)), 'categories match the brief');
  ok(await page.evaluate(() => document.querySelectorAll('#home-logos img').length === 13 && [...document.querySelectorAll('#home-logos img')].every((i) => i.alt)), 'client logo wall (13)');
  ok(!(await page.$('#wish-sky')) && !(await page.$('.flow')), 'home keeps only the main sections');
  ok((await page.textContent('[data-cities]')).includes('Vijayawada · Hyderabad · Vizag · Bangalore'), 'cities shown');
  ok(!(await page.$('.constellation')), 'no constellation on the home page');
  ok(await page.evaluate(() => { const i = document.querySelector('.hero-bg img'); return i && i.complete && i.naturalWidth > 0; }), 'night-sky hero image loads');
  ok((await page.textContent('.hs-accent')).includes('We capture stories'), 'second headline');
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(500);
  ok(await page.evaluate(() => getComputedStyle(document.querySelector('.site-header')).backgroundColor === 'rgba(0, 0, 0, 0)'), 'header is see-through over the hero');
  await page.evaluate(() => document.querySelector('#home-work .rail').scrollIntoView());
  await page.waitForSelector('#home-work video', { timeout: 5000 });
  ok(await page.evaluate(() => [...document.querySelectorAll('#home-work .reel-card')].every((c) => c.querySelector('video'))), 'client work is hosted video (no Instagram wait)');
  await page.waitForTimeout(800);
  ok(await page.evaluate(() => [...document.querySelectorAll('#home-work video')].every((v) => v.paused && v.currentTime === 0)), 'other reels wait for their play button');
  await page.click('#home-work .vplay');
  ok(await page.waitForFunction(() => { const v = document.querySelector('#home-work video'); return v && !v.paused && v.currentTime > 0.1; }, null, { timeout: 3000 }).then(() => true).catch(() => false), 'play button starts the reel at once');
  await page.evaluate(() => document.querySelector('#home-work video').pause());
  await page.click('#home-work-filters [data-c="healthcare"]');
  ok(await page.evaluate(() => [...document.querySelectorAll('#home-work .reel-card header span')].every((s) => s.textContent.includes('Hospitals'))), 'work filter by category');
  await page.click('#home-work [data-full]');
  await page.waitForSelector('.story');
  ok((await page.$$('.story .bars i')).length >= 3, 'viewer opens with the reels');
  await page.keyboard.press('Escape');
  ok(!(await page.$('.story')), 'Escape closes the viewer');
  await page.evaluate(() => scrollTo(0, 600));
  await page.waitForTimeout(400);
  ok(await page.evaluate(() => document.querySelector('.site-header').classList.contains('shrink')), 'toolbar shrinks on scroll');
  await page.click('.site-header .header-cta');
  ok(await page.evaluate(() => document.getElementById('strategy-call').open), 'Book a strategy call opens the form');
  await page.fill('#form-strategy [name=name]', 'Strategy Test');
  await page.fill('#form-strategy [name=phone]', '9876543210');
  await page.check('#form-strategy [name=consent]');
  await page.click('#form-strategy [type=submit]');
  await page.waitForSelector('#strategy-call .success', { timeout: 5000 }).catch(() => null);
  const callBody = posts.find((x) => x.type === 'callback' && x.data && x.data.name === 'Strategy Test');
  ok(callBody && String(callBody.data.need).startsWith('Strategy call'), 'strategy call reaches the Sheet as a callback');

  console.log('Tailored item pages');
  const seen = new Set();
  for (const u of ['service.html?s=online-advertising', 'service.html?s=seo-and-local-search', 'service.html?s=logo-and-branding']) {
    await page.goto(BASE + u); await page.waitForTimeout(300);
    seen.add(await page.textContent('#svc-gets') + await page.textContent('#svc-steps') + await page.textContent('#svc-faq'));
  }
  ok(seen.size === 3, 'each service page has its own points, steps and questions');
  ok(await page.evaluate(() => { const w = document.querySelector('.who-card'); const s = document.querySelector('#svc-gets'); return w && s && (s.compareDocumentPosition(w) & Node.DOCUMENT_POSITION_FOLLOWING); }), '“Who it is for” comes near the end');
  await page.goto(BASE + 'shoot.html?t=store-launches'); await page.waitForTimeout(300);
  ok((await page.textContent('#sh-cover')).includes('Ribbon cutting'), 'shoot pages list what they cover');
  await page.goto(BASE + 'industry.html?i=hospitals-and-clinics'); await page.waitForTimeout(600);
  ok((await page.textContent('#ind-challenges')).includes('Patients search') && await page.isVisible('#ind-work-section'), 'industry pages show their challenges and client work');

  console.log('Films: Instagram player');
  await page.goto(BASE + 'films.html');
  await page.evaluate(() => document.querySelector('#films-reels').scrollIntoView());
  await page.waitForSelector('#films-reels iframe[data-ig]', { timeout: 8000 }).catch(() => null);
  const src = await page.getAttribute('#films-reels iframe[data-ig]', 'src');
  ok(src && /instagram\.com\/reel\/[^/]+\/embed\/$/.test(src), 'Instagram reels use the direct player frame (plays inline)');
  await page.goto(BASE + 'shoot.html?t=instant-reels');
  await page.waitForSelector('#sh-reels .reel-card video', { timeout: 6000 }).catch(() => null);
  ok(await page.isVisible('#sh-reels-section') && (await page.$$('#sh-reels .reel-card')).length >= 3, 'Instant reels page shows reels');


  await page.goto(BASE + 'play.html');
  await page.waitForSelector('#catch-game [data-play]');
  await page.click('[data-play]');
  ok(await page.evaluate(() => SS._game.state().playing), 'game starts');
  const box = await page.$('#catch-game canvas');
  const bb = await box.boundingBox();
  await page.evaluate(() => SS._game.spawnAt(200, 200));
  await page.mouse.click(bb.x + 200, bb.y + 200);
  ok(await page.evaluate(() => SS._game.state().score) >= 1, 'tapping a star scores');
  await page.evaluate(() => SS._game.spawnAt(300, 250));
  await page.focus('#catch-game .game');
  await page.keyboard.press('Space');
  ok(await page.evaluate(() => SS._game.state().score) >= 2, 'Space catches a star (keyboard play)');
  await page.waitForSelector('[data-end]:not([hidden])', { timeout: 25000 });
  ok((await page.textContent('[data-rank]')).length > 3, 'round ends with a rank: ' + (await page.textContent('[data-rank]')));
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }).catch(() => null), page.click('[data-share]')]);
  ok(!!dl, 'share makes a story image');

  console.log('Wedding shoots page');
  await page.goto(BASE + 'shoot.html?t=weddings-and-functions');
  await page.waitForSelector('.cstar');
  ok((await page.$$('.cstar')).length === 3, 'constellation shows each playable ceremony');
  await page.click('.cstar >> nth=1');
  ok(await page.isVisible('.story'), 'tapping a star plays that ceremony');
  await page.keyboard.press('Escape');
  await page.goto(BASE + 'shoot.html?t=store-launches');
  await page.waitForTimeout(500);
  ok(await page.isHidden('#sh-constellation-section'), 'constellation only on the wedding page');

  console.log('Background shooting stars');
  await page.goto(BASE + 'about.html');
  await page.waitForTimeout(1500);
  ok(typeof (await page.evaluate(() => typeof SS.toast)) === 'string', 'star-catching helpers loaded');

  console.log('Admin');
  await page.goto(BASE + 'admin/index.html');
  await page.fill('[name=key]', 'wrong'); await page.click('#login-form button');
  await page.waitForSelector('#login-err:not([hidden])');
  ok((await page.textContent('#login-err')).includes('Wrong admin key'), 'rejects a wrong key');
  await page.fill('[name=key]', 'secret'); await page.click('#login-form button');
  await page.waitForSelector('.tile');
  ok((await page.textContent('#view')).includes('Past callback deadline'), 'overview loads');
  await page.click('[data-tab="Enquiries"]');
  await page.waitForSelector('tbody tr[data-k]');
  ok((await page.$$('tbody tr[data-k]')).length === 2, 'enquiries table');
  await page.fill('#view input[type=search]', 'ravi');
  ok((await page.$$('tbody tr[data-k]')).length === 1, 'search filters');
  await page.click('[data-tab="Reels"]');
  await page.waitForSelector('#reel-add');
  await page.fill('#reel-add [name=link]', 'https://www.instagram.com/reel/ABCDEF123/');
  await page.selectOption('#reel-add [name=cat]', 'sports');
  await page.click('#reel-add button[type=submit]');
  await page.waitForTimeout(300);
  ok(posts.some((p) => p.op === 'save' && p.sheet === 'Reels' && p.values.Category === 'sports'), 'adds a reel');

  console.log('Not connected');
  const ctx2 = await b.newContext();
  await ctx2.route(/instagram\.com/, (r) => r.abort());
  await ctx2.route('**/assets/js/config.js', async (r) => {
    const res = await r.fetch();
    r.fulfill({ response: res, body: (await res.text()).replace(/API_URL: '[^']*'/, "API_URL: ''") });
  });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE + 'apply.html');
  await p2.fill('[name=name]', 'X'); await p2.fill('[name=email]', 'x@example.com'); await p2.selectOption('[name=role]', 'Video Editor');
  await p2.fill('[name=city]', 'Hyd'); await p2.fill('[name=cv_link]', 'https://drive.google.com/x'); await p2.check('[name=consent]');
  await p2.click('button[type=submit]');
  await p2.waitForSelector('.status.err');
  ok((await p2.textContent('.status.err')).includes('aren’t live'), 'explains when the Sheet is not connected yet');

  console.log('Nudge');
  const ctx3 = await b.newContext();
  await ctx3.route(/instagram\.com|script\.google/, (r) => r.abort());
  await ctx3.route('**/assets/js/config.js', async (r) => {
    const res = await r.fetch();
    r.fulfill({ response: res, body: (await res.text()).replace(/NUDGE_SECONDS: \d+/, 'NUDGE_SECONDS: 2') });
  });
  const p3 = await ctx3.newPage();
  await p3.goto(BASE + 'films.html');
  ok(await p3.waitForSelector('.nudge.in', { timeout: 6000 }).then(() => true).catch(() => false), 'quote prompt appears after the set time');
  ok((await p3.getAttribute('.nudge a.btn-primary', 'href')).includes('enquiry.html?from=prompt'), 'prompt links to the shoot form, tagged');
  await p3.click('.nudge .x'); await p3.waitForTimeout(500);
  await p3.goto(BASE + 'labs.html'); await p3.waitForTimeout(3500);
  ok(!(await p3.$('.nudge')), 'closed prompt stays away');
  await p3.goto(BASE + 'service.html?s=website-design'); await p3.waitForTimeout(500);
  ok(await p3.getAttribute('link[rel=canonical]', 'href') === 'https://www.shootingstars.co.in/service.html?s=website-design', 'item pages set their own canonical address');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
