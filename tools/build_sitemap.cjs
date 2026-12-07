// Writes sitemap.xml and robots.txt for the live domain. Run: node tools/build_sitemap.cjs
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.shootingstars.co.in';
const win = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/data.js'), 'utf8'), { window: win });
const D = win.SS_DATA;
const pages = ['', 'labs.html', 'films.html', 'work.html', 'industries.html', 'start.html', 'proposal.html', 'enquiry.html', 'careers.html', 'apply.html', 'network.html', 'about.html', 'contact.html', 'faq.html', 'privacy.html'];
const urls = pages.map((p) => SITE + '/' + p)
  .concat(D.services.map((s) => `${SITE}/service.html?s=${s.slug}`))
  .concat(D.occasions.map((o) => `${SITE}/shoot.html?t=${o.slug}`))
  .concat(D.industries.map((i) => `${SITE}/industry.html?i=${i.slug}`));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nDisallow: /admin/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(urls.length + ' URLs');
