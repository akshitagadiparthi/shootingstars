import os, sys
OUT = sys.argv[1]
# the live address: used for canonical links, social previews and the sitemap
SITE = 'https://www.shootingstars.co.in'
STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></svg>'

ACCENT = {'labs': 'accent-labs', 'service': 'accent-labs', 'industries': 'accent-labs', 'industry': 'accent-labs', 'proposal': 'accent-labs', 'films': 'accent-films', 'shoot': 'accent-films', 'enquiry': 'accent-films', 'work': 'accent-films', 'careers': 'accent-mint', 'apply': 'accent-mint', 'network': 'accent-mint'}

def head(title, desc, page, body, scripts=(), noindex=False, jsonld='', name='index.html'):
    full = title if title.startswith('Shooting Stars') else f'{title} · Shooting Stars Media'
    url = SITE + '/' + ('' if name == 'index.html' else name)
    extra = ''.join(f'<script src="assets/js/{s}"></script>\n' for s in scripts if s != 'forms.js')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{full}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f6f4ef">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{url}">'}
<link rel="icon" href="assets/brand/icon-monogram.svg" type="image/svg+xml">
<link rel="icon" href="assets/brand/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shooting Stars Media">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/brand/og-image.jpg">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/instrument-serif-latin-400-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://www.instagram.com">
<link rel="preconnect" href="https://static.cdninstagram.com">
<link rel="preconnect" href="https://script.google.com">
<link rel="dns-prefetch" href="https://script.googleusercontent.com">
<link rel="stylesheet" href="assets/css/site.css">
{jsonld}
</head>
<body data-page="{page}">
<main id="main" class="{ACCENT.get(page, '')}">
{body}
</main>
<script src="assets/js/config.js"></script>
<script src="assets/js/data.js"></script>
<script src="assets/js/site.js"></script>
<script src="assets/js/art.js"></script>
{extra}<script src="assets/js/pages.js"></script>
<script src="assets/js/forms.js"></script>
</body>
</html>
'''

def crumbs(*items):
    parts = []
    for i, it in enumerate(items):
        if isinstance(it, tuple):
            parts.append(f'<a href="{it[1]}">{it[0]}</a>')
        else:
            parts.append(f'<span aria-current="page"{" id=" + chr(34) + it[1:] + chr(34) if it.startswith("#") else ""}>{"" if it.startswith("#") else it}</span>')
        if i < len(items) - 1:
            parts.append('<span aria-hidden="true">›</span>')
    return '<nav class="crumbs" aria-label="Breadcrumb">' + ''.join(parts) + '</nav>'

def page_hero(crumb, eyebrow, h1, lead, buttons='', h1_id='', lead_id=''):
    return f'''<section class="page-hero"><div class="wrap">
{crumb}
<span class="eyebrow">{STAR} {eyebrow}</span>
<h1 class="h1 mt-s"{f' id="{h1_id}"' if h1_id else ''}>{h1}</h1>
{f'<p class="lead"' + (f' id="{lead_id}"' if lead_id else '') + f'>{lead}</p>' if (lead or lead_id) else ''}
{f'<div class="row">{buttons}</div>' if buttons else ''}
</div></section>'''

def cta(eyebrow='START A PROJECT', h='Let’s make <span class="chrome">something.</span>', p="", buttons=None):
    buttons = buttons or '<a class="btn btn-primary" href="proposal.html">Marketing proposal →</a><a class="btn btn-ghost" href="enquiry.html">Shoot quote →</a>'
    return f'''<section class="section"><div class="wrap"><div class="cta-band reveal split">
<div class="stack" style="max-width:640px"><span class="eyebrow">{STAR} {eyebrow}</span><h2 class="h2">{h}</h2>{f'<p class="lead">{p}</p>' if p else ''}</div>
<div class="row">{buttons}</div></div></div></section>'''

def consent():
    return '<label class="check"><input type="checkbox" name="consent" value="yes" required><span>You may contact me about this request (<a href="privacy.html" target="_blank">privacy</a>).</span></label>'

PAGES = {}

# ---------------- PROJECT ----------------
PAGES['project.html'] = dict(
    title='Project', page='project',
    desc='A project told through its work.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Our Work', 'work.html'), '#prj-crumb'), '<span id="prj-type">INTEGRATED CAMPAIGN</span>',
        'The project story.', '', h1_id='prj-title', lead_id='prj-lead') + f'''
<section class="section-tight"><div class="wrap">
  <div id="prj-art"></div>
</div></section>
<section class="section"><div class="wrap stack" style="gap:44px">
  <div class="stack max-760"><h2 class="h2">The brief</h2><p class="lead">Present the offer clearly and create assets for each audience.</p></div>
  <div class="stack"><h2 class="h2">Who did what</h2>
    <div class="grid g2 mt-s"><article class="card stack"><span class="eyebrow">MARKETING LABS</span><h3>Strategy &amp; distribution</h3><p id="prj-lab"></p></article><article class="card stack"><span class="eyebrow">FILMS</span><h3>Production &amp; content</h3><p id="prj-film"></p></article></div></div>
  <div class="stack"><h2 class="h2">Services</h2><div class="row" id="prj-tags"></div></div>
  <p class="note">Sample project.</p>
  <div class="row"><a class="btn btn-primary" href="start.html">Start a similar project ↗</a></div>
  <div class="stack"><h2 class="h2">More projects</h2><div class="grid g3 mt-s" id="prj-more"></div></div>
</div></section>''')

opt = lambda xs: ''.join(f'<option>{x.replace("&", "&amp;")}</option>' for x in xs)
# ---------------- CAREERS ----------------
PAGES['careers.html'] = dict(
    title='Careers & Creative Network', page='careers',
    desc='Good people. Great work. Together. Careers and freelance network at Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Careers'), 'CAREERS',
        'Good people.<br><span class="chrome">Great work. Together.</span>',
        '') + f'''
<section class="section-tight"><div class="wrap grid g2">
  <a class="card card-link reveal" href="#roles"><span class="eyebrow">JOIN THE TEAM</span><h2 class="h2">Full-time roles</h2><p class="lead">Marketing, films, design, operations.</p><span class="arrow">View roles ↗</span></a>
  <a class="card card-link reveal" href="network.html"><span class="eyebrow">FREELANCE</span><h2 class="h2">Creative network</h2><p class="lead">Get project offers that fit your skills.</p><span class="arrow">Register ↗</span></a>
</div></section>
<section class="section" id="roles"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OPEN ROLES</span><h2 class="h2">Make a career <span class="chrome">out of creating.</span></h2><p class="note" id="jobs-note"></p></div><a class="btn btn-primary" href="apply.html">Apply for a role ↗</a></div>
  <div class="grid g3" id="jobs"></div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">How freelancing works</h2>
  <div class="grid g3">
    <div class="card stack reveal"><span class="num">01</span><h3>Register</h3><p>Share your skills and work.</p></div>
    <div class="card stack reveal"><span class="num">02</span><h3>Accept an offer</h3><p>Agree scope, fee and dates first.</p></div>
    <div class="card stack reveal"><span class="num">03</span><h3>Deliver</h3><p>Meet the deadline. Flag issues early.</p></div>
  </div>
</div></section>''')

PAGES['apply.html'] = dict(
    title='Apply for a Role', page='apply', scripts=('forms.js',),
    desc='Make a career out of creating. Apply to Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Careers', 'careers.html'), 'Full-Time Opportunities'), 'CAREERS',
        'Make a career<br><span class="chrome">out of creating.</span>',
        'Send your CV and work.') + f'''
<section class="section-tight"><div class="wrap" style="max-width:860px">
  <form class="card form" id="form-job" novalidate>
    <h2 class="h3">Apply for a role</h2>
    <div class="two">
      <label class="field"><span>Name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Email *</span><input type="email" name="email" required maxlength="160" autocomplete="email"></label>
    </div>
    <div class="two">
      <label class="field"><span>Role of interest *</span><select name="role" required><option value="">Choose a role</option>{opt(['Graphic Designer', 'Content Writer', 'Video Editor', 'Marketing Operations', 'Internship / Trainee', 'Other'])}</select></label>
      <label class="field"><span>City *</span><input type="text" name="city" required maxlength="80"></label>
    </div>
    <div class="two">
      <label class="field"><span>CV link *</span><input type="url" name="cv_link" required maxlength="500" placeholder="https://"></label>
      <label class="field"><span>Portfolio link</span><input type="url" name="portfolio" maxlength="500" placeholder="https://"></label>
    </div>
    <label class="field"><span>Anything else?</span><textarea name="notes" maxlength="3000"></textarea></label>
    {consent()}
    <button class="btn btn-primary" type="submit" style="align-self:flex-start">{STAR} Send application ↗</button>
  </form>
</div></section>''')

SKILLS = ['Videography', 'Photography', 'Video editing', 'Graphic design', 'Copywriting', 'Digital marketing', 'Performance marketing', 'Web development', 'Production management', 'Other']
PAGES['network.html'] = dict(
    title='Freelance Network', page='network', scripts=('forms.js',),
    desc='Join the Shooting Stars creative network of freelancers.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Careers', 'careers.html'), 'Freelance Network'), 'FREELANCE',
        'Join our<br><span class="chrome">creative network.</span>',
        'Get project offers that fit your skills.') + f'''
<section class="section-tight"><div class="wrap" style="max-width:920px">
  <form class="card form" id="form-freelance" novalidate>
    <h2 class="h3">Tell us about yourself</h2>
    <div class="two">
      <label class="field"><span>Full name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Email *</span><input type="email" name="email" required maxlength="160" autocomplete="email"></label>
    </div>
    <div class="two">
      <label class="field"><span>Phone *</span><input type="tel" name="phone" required maxlength="20" pattern="[\\d\\s+\\-\\(\\)]{{7,20}}" autocomplete="tel" inputmode="tel"></label>
      <label class="field"><span>Base city *</span><input type="text" name="city" required maxlength="80"></label>
    </div>
    <div class="two">
      <label class="field"><span>Work status *</span><select name="work_status" required><option value="">Select</option>{opt(['Employed full-time', 'Independent freelancer', 'Student', 'Between roles', 'Other'])}</select></label>
      <label class="field"><span>Availability *</span><select name="availability" required><option value="">Select</option>{opt(['Weekdays', 'Weekends', 'Evenings', 'Flexible / project dependent'])}</select></label>
    </div>
    <div class="two">
      <label class="field"><span>Work mode *</span><select name="work_mode" required><option value="">Select</option>{opt(['Remote', 'On-site', 'Hybrid / both'])}</select></label>
      <label class="field"><span>Years of experience</span><input type="number" name="experience" min="0" max="60" inputmode="numeric"></label>
    </div>
    <fieldset class="field"><legend>Skills *</legend>
      <div class="checks">{''.join(f'<label class="check"><input type="checkbox" name="skills" data-group value="{s}"><span>{s}</span></label>' for s in SKILLS)}</div>
    </fieldset>
    <div class="field"><span>Portfolio link *</span>
      <div class="stack" data-links style="gap:10px"><input class="input" type="url" name="portfolio" required maxlength="500" placeholder="https://" aria-label="Portfolio link"></div>
      <small>Drive, Behance, Instagram, YouTube or website. Must be viewable without login.</small>
      <button class="btn btn-ghost btn-sm" type="button" data-addlink style="align-self:flex-start">+ Add link</button>
    </div>
    <label class="field"><span>Your role in that work</span><input type="text" name="role_in_projects" maxlength="300"></label>
    <div class="two">
      <label class="field"><span>Rates</span><input type="text" name="rates" maxlength="200"></label>
      <label class="field"><span>Equipment</span><input type="text" name="equipment" maxlength="300"></label>
    </div>
    <fieldset class="field"><legend>Agreements *</legend>
      <label class="check"><input type="checkbox" name="commitment_assignments" value="agreed" required><span>Registering doesn’t guarantee work. Once I accept a project, I’ll deliver it or flag problems early.</span></label>
      <label class="check"><input type="checkbox" name="commitment_lawful" value="agreed" required><span>I’m free to take this work and will keep client work confidential.</span></label>
      {consent()}
    </fieldset>
    <button class="btn btn-primary" type="submit" style="align-self:flex-start">{STAR} Register ↗</button>
  </form>
</div></section>''')

# ---------------- FAQ / PRIVACY / 404 ----------------
PAGES['faq.html'] = dict(
    title='FAQs', page='faq',
    desc='Good questions. Clear next steps. Frequently asked questions about Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'FAQs'), 'FAQ',
        'Quick <span class="chrome">answers.</span>', '') + '''
<section class="section-tight"><div class="wrap"><div class="max-760" id="faq-list"></div></div></section>''' + cta())

PAGES['privacy.html'] = dict(
    title='Privacy Notice', page='privacy',
    desc='How Shooting Stars Media handles the details you send us.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Privacy'), 'PRIVACY', 'Your details, <span class="chrome">handled with care.</span>', 'What we collect and why. <em>[Have a lawyer review and fill the brackets before launch.]</em>') + '''
<section class="section-tight"><div class="wrap"><div class="prose max-760">
<h2>Who we are</h2><p>[Shooting Stars Media Pvt. Ltd.], [registered address]. Contact for privacy questions: [email address].</p>
<h2>What we collect</h2><p>Only what you type into our forms: for example your name, phone number, email, business details, shoot date and location, and for careers your CV and portfolio links. We also note which page you came from and, if present, the campaign tags in the link you followed.</p>
<h2>Why we use it</h2><p>To reply to your enquiry, prepare a proposal or quote, assess an application or freelance registration, and keep a record of our conversation with you. We do not sell your details.</p>
<h2>Where it is stored</h2><p>Submissions are stored in a Google Sheet controlled by our team and sent to the relevant team by email. Reels on this site are embedded from Instagram, which may set its own cookies when they load; see Instagram’s privacy policy.</p>
<h2>How long we keep it</h2><p>[For example: enquiries for 24 months, job applications for 12 months], unless you ask us to delete them sooner.</p>
<h2>Your choices</h2><p>You can ask us to access, correct or delete your details at any time by writing to [email address].</p>
<p class="note">Last updated: [date].</p>
</div></div></section>''')

PAGES['404.html'] = dict(
    title='Page not found', page='404',
    desc='This page could not be found.',
    body='''<section class="section"><div class="wrap stack" style="gap:24px"><span class="eyebrow">404</span><h1 class="display">This star <span class="chrome">fell.</span></h1><p class="lead">This page doesn’t exist.</p><div class="row"><a class="btn btn-primary" href="index.html">Back to home</a><a class="btn btn-ghost" href="work.html">See our work</a></div></div></section>''')

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pages_main.py')).read())

for name, p in PAGES.items():
    html = head(p['title'], p['desc'], p['page'], p['body'], p.get('scripts', ()), p.get('noindex', False), p.get('jsonld', ''), name)
    html = '\n'.join(line for line in html.split('\n') if line.strip() != '')
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(html + '\n')
    print(name, len(html))
