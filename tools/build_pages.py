import os, sys
OUT = sys.argv[1]
STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></svg>'

ACCENT = {'labs': 'accent-labs', 'service': 'accent-labs', 'industries': 'accent-labs', 'industry': 'accent-labs', 'proposal': 'accent-labs', 'films': 'accent-films', 'shoot': 'accent-films', 'enquiry': 'accent-films', 'work': 'accent-films', 'careers': 'accent-mint', 'apply': 'accent-mint', 'network': 'accent-mint'}

def head(title, desc, page, body, scripts=(), noindex=False, jsonld=''):
    full = title if title.startswith('Shooting Stars') else f'{title} · Shooting Stars Media'
    extra = ''.join(f'<script src="assets/js/{s}"></script>\n' for s in scripts)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{full}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f6f4ef">
{'<meta name="robots" content="noindex">' if noindex else ''}
<link rel="icon" href="assets/brand/icon-monogram.svg" type="image/svg+xml">
<link rel="icon" href="assets/brand/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shooting Stars Media">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="assets/brand/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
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
<p class="lead"{f' id="{lead_id}"' if lead_id else ''}>{lead}</p>
{f'<div class="row">{buttons}</div>' if buttons else ''}
</div></section>'''

def cta(eyebrow='START A PROJECT', h='What can we<br><span class="chrome">help you create?</span>', p="Pick a division. No commitment, no payment.", buttons=None):
    buttons = buttons or '<a class="btn btn-primary" href="proposal.html">Marketing proposal →</a><a class="btn btn-ghost" href="enquiry.html">Shoot quote →</a>'
    return f'''<section class="section"><div class="wrap"><div class="cta-band reveal split">
<div class="stack" style="max-width:640px"><span class="eyebrow">{STAR} {eyebrow}</span><h2 class="h2">{h}</h2><p class="lead">{p}</p></div>
<div class="row">{buttons}</div></div></div></section>'''

def consent():
    return '<label class="check"><input type="checkbox" name="consent" value="yes" required><span>You may contact me about this request (<a href="privacy.html" target="_blank">privacy</a>).</span></label>'

PAGES = {}

# ---------------- HOME ----------------
PAGES['index.html'] = dict(
    title='Shooting Stars Media · Marketing Labs & Films',
    desc='Strategy + production, under one roof. Shooting Stars Marketing Labs and Shooting Stars Films make brands impossible to ignore.',
    page='home', scripts=('reels.js', 'game.js'),
    jsonld='''<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Shooting Stars Media","alternateName":["Shooting Stars Films","Shooting Stars Marketing Labs"],"logo":"assets/brand/icon-512.png","sameAs":["https://www.instagram.com/shootingstars_films/","https://www.instagram.com/shootingstars_marketinglabs/"]}</script>''',
    body=f'''
<section class="hero nebula"><div class="wrap hero-grid">
  <div class="hero-copy stack">
    <span class="eyebrow">{STAR} STRATEGY + PRODUCTION, UNDER ONE ROOF</span>
    <h1 class="display">Good ideas deserve <span class="chrome">great execution.</span></h1>
    <p class="lead">From the idea to the final cut.</p>
  </div>
  <div class="hero-reel reveal">
    <div class="phone"><div class="screen reel-frame" id="home-hero-reel"></div></div>
    <span class="sticker s1" data-drag>iPhone <i>to</i> cinema</span>
    <span class="sticker s2" data-drag>{STAR} Two teams. One brief.</span>
    <span class="sticker s3" data-drag>Brief → final cut</span>
    <span class="scribble" aria-hidden="true">drag us around<svg viewBox="0 0 60 40"><path d="M4 6c14 2 30 10 40 26m0 0l-9-3m9 3l1-9"/></svg></span>
  </div>
  <div class="hero-actions stack">
    <div class="row"><a class="btn btn-primary" href="start.html">Start a project ↗</a><a class="btn btn-ghost" href="#reels">▶ Watch our reels</a></div>
  </div>
</div></section>

<div class="band-wrap" aria-hidden="true"><div class="band"><div class="band-track" id="home-band"></div></div></div>

<section class="section-tight"><div class="wrap grid g2 divisions">
  <div class="card division glow-top reveal accent-labs">
    <span class="eyebrow">01 / GROWTH &amp; STRATEGY</span>
    <h2 class="h2">Marketing <span class="chrome">Labs.</span></h2>
    <p class="lead">Brand. Content. Growth.</p>
    <div class="chips" id="home-labs-chips"></div>
    <div class="row mt-s"><a class="btn btn-primary" href="labs.html">Explore Labs ↗</a><a class="btn btn-ghost" href="proposal.html">Request Proposal ↗</a></div>
  </div>
  <div class="card division glow-top reveal accent-films">
    <span class="eyebrow">02 / SHOOT &amp; CREATE</span>
    <h2 class="h2">Shooting Stars <span class="chrome">Films.</span></h2>
    <p class="lead">Reels, events and films.</p>
    <div class="chips" id="home-films-chips"></div>
    <div class="row mt-s"><a class="btn btn-primary" href="films.html">Explore Films ↗</a><a class="btn btn-ghost" href="enquiry.html">Book a Shoot ↗</a></div>
  </div>
</div></section>

<section class="section statement"><div class="wrap">
  <span class="eyebrow">{STAR} THE ONE RULE</span>
  <h2 class="h1">If it doesn’t make people <span class="chrome">stop scrolling,</span> we start again.</h2>
  <div class="giant" aria-hidden="true"><span>STOP.</span><i class="streak"></i></div>
</div></section>

<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW A BRAND BECOMES A STAR</span><h2 class="h2">From first look <span class="chrome">to loyal fan.</span></h2></div></div>
  <ol class="journey" id="journey">
    <li><b>Sees</b> <span>a reel</span></li>
    <li><b>Taps</b> <span>the profile</span></li>
    <li><b>Visits</b> <span>the website</span></li>
    <li><b>Sends</b> <span>a message</span></li>
    <li><b>Books</b> <span>a call</span></li>
    <li><b>Tells</b> <span>a friend</span></li>
  </ol>
  <p class="note mt-s">Films makes them stop. Labs makes them stay.</p>
</div></section>

<section class="section-tight accent-fun" id="wish"><div class="wrap">
  <div class="wish-sky" id="wish-sky">
    <div class="wish-copy stack">
      <span class="eyebrow">{STAR} SHOOT A STAR</span>
      <h2 class="h2">Make a wish. <span class="chrome">See what lands.</span></h2>
      <p class="lead">Each star reveals a story, a shoot or a service.</p>
      <div class="row"><button class="btn btn-primary" type="button" id="wish-shoot">{STAR} Shoot a star</button><span class="note" id="wish-count" aria-live="polite"></span></div>
    </div>
    <div class="wish-stage" id="wish-stage" aria-live="polite"><p class="wish-hint">Tap anywhere in the sky</p></div>
  </div>
</div></section>

<section class="section accent-films" id="reels"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} FRESH FROM THE SET</span><h2 class="h2">Shot by <span class="chrome">Shooting Stars.</span></h2></div><div class="row"><button class="btn btn-primary" type="button" id="home-watch">▶ Watch them all</button><a class="btn btn-ghost" href="work.html">See all work ↗</a></div></div>
  <div id="home-rail"></div>
</div></section>

<section class="section-tight"><div class="wrap">
  <div class="counts">
    <div class="count"><b data-count="2">0</b><span>divisions</span></div>
    <div class="count"><b data-count="9">0</b><span>marketing services</span></div>
    <div class="count"><b data-count="8">0</b><span>kinds of shoots</span></div>
    <div class="count"><b data-count="1">0</b><span>team to call</span></div>
  </div>
</div></section>

<section class="section nebula accent-fun" id="play"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} MINI GAME</span><h2 class="h2">Feeling <span class="chrome">lucky?</span></h2><p class="lead">Catch the most stars in 20 seconds.</p></div></div>
  <div id="catch-game"></div>
</div></section>

<section class="section"><div class="wrap split">
  <div class="stack" style="max-width:640px"><span class="eyebrow">{STAR} WHY BOTH</span><h2 class="h2">One idea. <span class="chrome">One team.</span></h2></div>
  <div class="stack" style="max-width:420px"><p class="lead">Strategy plans it. Films shoots it. Marketing makes it work.</p><a class="link" href="labs.html#process" style="align-self:flex-start">See how we work ↗</a></div>
</div></section>

<div class="marquee" id="home-industries"></div>
''' + cta())

# ---------------- LABS ----------------
PAGES['labs.html'] = dict(
    title='Marketing Labs', page='labs',
    desc='Brand, content, digital presence, enquiries and growth — connected by a strategy. Shooting Stars Marketing Labs.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Marketing Labs'), 'SHOOTING STARS / MARKETING LABS',
        'Creative thinking.<br><span class="chrome">Commercial purpose.</span>',
        'Brand, content, digital and growth — tied to one strategy.',
        '<a class="btn btn-primary" href="proposal.html">Request a proposal ↗</a><a class="btn btn-ghost" href="work.html">Our work ↗</a>') + f'''
<section class="section" id="process"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW IT WORKS</span><h2 class="h2">From challenge <span class="chrome">to action.</span></h2></div></div>
  <div class="grid g4" id="labs-process"></div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} START WITH THE PROBLEM</span><h2 class="h2">Not sure what <span class="chrome">you need?</span></h2></div><a class="btn btn-ghost" href="proposal.html">Send a brief ↗</a></div>
  <div class="grid g2" id="labs-challenges"></div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} SERVICES</span><h2 class="h2">Services</h2></div></div>
  <div class="grid g3" id="labs-services"></div>
</div></section>
<section class="section" id="work"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} MARKETING LABS</span><h2 class="h2">Selected work</h2></div></div>
  <div class="filters" id="labs-work-filters" role="group" aria-label="Filter work"></div>
  <div class="grid g3" id="labs-work"></div>
  <p class="note mt-m">Sample projects. Client work coming soon.</p>
</div></section>
''' + cta('MARKETING LABS', 'Tell us what<br><span class="chrome">you\'re building.</span>', 'A short brief is enough.', '<a class="btn btn-primary" href="proposal.html">Request a proposal ↗</a>'))

# ---------------- FILMS ----------------
PAGES['films.html'] = dict(
    title='Shooting Stars Films', page='films', scripts=('reels.js',),
    desc='Instant social-first shoots or professional high-end productions: weddings, store launches, sports leagues, brand and product films.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Shooting Stars Films'), 'SHOOTING STARS / FILMS',
        'For the moments<br><span class="chrome">worth making.</span>',
        'Quick social shoots or full productions.',
        '<a class="btn btn-primary" href="enquiry.html">Get a quote ↗</a><a class="btn btn-ghost" href="#packages">Packages ↓</a>') + f'''
<section class="section-tight" id="reels"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OUR WORK</span><h2 class="h2">Shot by <span class="chrome">us.</span></h2></div></div>
  <div id="films-reels"></div>
</div></section>
<section class="section" id="packages"><div class="wrap" id="films-packages">
  <span class="eyebrow">{STAR} PACKAGES</span>
  <div class="modes mt-m" data-modes>
    <button class="mode" type="button" data-mode="instant" aria-pressed="true"><span class="eyebrow">QUICK · iPHONE</span><strong>Instant</strong><small>Reels, launches, parties, matches.</small></button>
    <button class="mode" type="button" data-mode="professional" aria-pressed="false"><span class="eyebrow">CINEMA CAMERAS</span><strong>Professional</strong><small>Brand films, weddings, campaigns.</small></button>
  </div>
  <div class="stack" style="margin:36px 0 22px"><span class="eyebrow" data-mlabel>INSTANT / SOCIAL-FIRST</span><h2 class="h2" data-mhead>Big moments. Fast content.</h2><p class="lead" data-mintro></p></div>
  <div class="filters" role="tablist" aria-label="Films categories" data-tabs></div>
  <div class="grid g3" data-grid aria-live="polite" style="padding-top:12px"></div>
  <div class="card split mt-l reveal"><div class="stack" style="max-width:720px"><span class="eyebrow">CUSTOM EDITS</span><h3 class="h3">Need something else?</h3><p>Reels, highlights, full films, any format.</p></div><a class="btn btn-ghost" href="enquiry.html?package=Custom%20%2F%20Not%20sure">Tell us ↗</a></div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} BY OCCASION</span><h2 class="h2">What are you <span class="chrome">shooting?</span></h2></div></div>
  <div class="grid g4" id="films-occasions"></div>
</div></section>
''' + cta('SHOOTING STARS FILMS', "Let's make<br><span class=\"chrome\">it happen.</span>", 'What, where, when. We send a quote.', '<a class="btn btn-primary" href="enquiry.html">Get a quote ↗</a>'))

# ---------------- WORK ----------------
PAGES['work.html'] = dict(
    title='Our Work', page='work', scripts=('reels.js',),
    desc='See the work. Understand the thinking. Reels, films and campaigns by Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Our Work'), 'OUR WORK / SELECTED PROJECTS',
        'See the work.<br><span class="chrome">Understand the thinking.</span>',
        'Strategy, films and campaigns.') + f'''
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} SHOOTING STARS FILMS</span><h2 class="h2">Real <span class="chrome">shoots.</span></h2></div><a class="btn btn-ghost" href="enquiry.html">Get a quote ↗</a></div>
  <div id="work-reels"></div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} PROJECTS</span><h2 class="h2">Selected projects</h2></div></div>
  <div class="filters" id="work-filters" role="group" aria-label="Filter projects"></div>
  <div class="grid g3" id="work-projects"></div>
  <p class="note mt-m">Sample projects. Client work coming soon.</p>
</div></section>
''' + cta())

# ---------------- SERVICE ----------------
PAGES['service.html'] = dict(
    title='Service', page='service',
    desc='Marketing Labs services by Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Marketing Labs', 'labs.html'), '#svc-crumb'), 'MARKETING LABS / SERVICE',
        'Brand Identity', '', '<a class="btn btn-primary" data-svc-link href="proposal.html">Request a proposal ↗</a><a class="btn btn-ghost" id="svc-related" href="labs.html#work">See related work ↗</a>', h1_id='svc-title', lead_id='svc-intro') + f'''
<section class="section-tight"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">Why it <span class="chrome">matters</span></h2>
  <div class="grid g2">
    <div class="card stack reveal"><span class="eyebrow">THE PROBLEM</span><p id="svc-problem"></p></div>
    <div class="card stack reveal"><span class="eyebrow">WHAT YOU GET</span><p id="svc-output"></p></div>
  </div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">How we work</h2>
  <div class="grid g3">
    <div class="card stack reveal"><span class="num">01</span><h3>Discover</h3><p>Audience, goals, assets.</p></div>
    <div class="card stack reveal"><span class="num">02</span><h3>Plan</h3><p>Scope, deliverables, timeline.</p></div>
    <div class="card stack reveal"><span class="num">03</span><h3>Execute</h3><p>Build, review, improve.</p></div>
  </div>
  <div class="card split mt-l"><p class="lead">Need more than one service? Pick them all in one brief.</p><a class="btn btn-primary" data-svc-link href="proposal.html">Request a proposal ↗</a></div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">More services</h2>
  <div class="grid g3" id="svc-more"></div>
</div></section>''')

# ---------------- INDUSTRIES ----------------
PAGES['industries.html'] = dict(
    title='Industries', page='industries',
    desc='Different industries. Different growth problems. How Shooting Stars Marketing Labs fits your business context.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Marketing Labs', 'labs.html'), 'Industries'), 'MARKETING LABS / INDUSTRIES',
        'Different industries.<br><span class="chrome">Different growth problems.</span>',
        'How we help businesses like yours.') + '''
<section class="section-tight"><div class="wrap"><div class="grid g3" id="ind-grid"></div></div></section>''' + cta())

PAGES['industry.html'] = dict(
    title='Industry Solutions', page='industry',
    desc='Industry solutions from Shooting Stars Marketing Labs.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Marketing Labs', 'labs.html'), ('Industries', 'industries.html'), '#ind-crumb'), 'MARKETING LABS / INDUSTRY SOLUTIONS',
        'Startups &amp; Emerging Businesses', '', '<a class="btn btn-primary" data-ind-link href="proposal.html">Discuss your business ↗</a>', h1_id='ind-title', lead_id='ind-intro') + '''
<section class="section-tight"><div class="wrap stack" id="ind-stages"></div></section>
<section class="section"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">Relevant services</h2>
  <div class="grid g3" id="ind-services"></div>
  <div class="card split mt-l"><p class="lead">Tell us your goals.</p><a class="btn btn-primary" data-ind-link href="proposal.html">Request a proposal ↗</a></div>
</div></section>''')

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

# ---------------- SHOOT ----------------
PAGES['shoot.html'] = dict(
    title='Shoot category', page='shoot', scripts=('reels.js',),
    desc='Shoot categories by Shooting Stars Films: Instant iPhone coverage or professional high-end production.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Shooting Stars Films', 'films.html'), '#sh-crumb'), 'SHOOTING STARS FILMS / SHOOT CATEGORY',
        'Sports Leagues', '', '<a class="btn btn-primary" data-sh-link href="enquiry.html">Get a quote ↗</a><a class="btn btn-ghost" href="#compare">Instant vs Professional</a>', h1_id='sh-title', lead_id='sh-intro') + f'''
<section class="section-tight nebula" id="sh-constellation-section" hidden><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} A WEDDING, STAR BY STAR</span><h2 class="h2">Every ceremony, <span class="chrome">its own star.</span></h2><p class="lead">Tap a star to play that ceremony.</p></div></div>
  <div class="constellation reveal" id="sh-constellation"></div>
</div></section>
<section class="section-tight" id="sh-reels-section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OUR WORK</span><h2 class="h2">Shot by <span class="chrome">us.</span></h2></div></div>
  <div id="sh-reels"></div>
</div></section>
<section class="section" id="compare"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">Instant or Professional?</h2>
  <div class="grid g2">
    <div class="card stack reveal"><span class="eyebrow">INSTANT · iPHONE</span><h3>Fast and social-first</h3><p>Reels, clips and same-day content.</p><a class="link" href="films.html#packages" style="align-self:flex-start">Instant packages ↗</a></div>
    <div class="card stack reveal"><span class="eyebrow">PROFESSIONAL · CINEMA CAMERAS</span><h3>Full production</h3><p>Crew, direction and custom edit.</p><a class="link" href="films.html?mode=professional#packages" style="align-self:flex-start">Professional packages ↗</a></div>
  </div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2" style="margin-bottom:28px">What sets the price</h2>
  <div class="grid g3">
    <div class="card stack reveal"><span class="num">01</span><h3>Time &amp; place</h3><p>Hours, venues, travel.</p></div>
    <div class="card stack reveal"><span class="num">02</span><h3>Crew &amp; kit</h3><p>iPhone, cinema cameras, crew size.</p></div>
    <div class="card stack reveal"><span class="num">03</span><h3>Edit &amp; delivery</h3><p>Formats, revisions, turnaround.</p></div>
  </div>
  <div class="card split mt-l"><p class="lead">We confirm the date and price before you book.</p><a class="btn btn-primary" data-sh-link href="enquiry.html">Get a quote ↗</a></div>
</div></section>''')

# ---------------- START ----------------
PAGES['start.html'] = dict(
    title='Start a Project', page='start',
    desc='What can we help you create? Choose Marketing Labs or Shooting Stars Films.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Start a Project'), 'START A PROJECT / STEP 1',
        'What can we<br><span class="chrome">help you create?</span>',
        "Pick a division. No commitment, no payment.") + '''
<section class="section-tight"><div class="wrap">
  <div class="grid g2">
    <a class="card card-link reveal" data-keepq href="proposal.html" style="min-height:300px"><span class="eyebrow">01 / GROWTH</span><h2 class="h2">Marketing Labs ↗</h2><p class="lead">Brand, social, websites, ads, growth.</p><span class="arrow">Request a proposal →</span></a>
    <a class="card card-link reveal" data-keepq href="enquiry.html" style="min-height:300px"><span class="eyebrow">02 / SHOOTS</span><h2 class="h2">Shooting Stars Films ↗</h2><p class="lead">Events, launches, products, reels, photos.</p><span class="arrow">Get a shoot quote →</span></a>
  </div>
  <p class="note mt-m">Nothing is booked until you approve our quote.</p>
</div></section>''')

# ---------------- PROPOSAL ----------------
IND_OPTS = ['Healthcare / Clinics / Diagnostics', 'Retail & E-commerce', 'Education & Training', 'Hospitality / Travel / Events', 'Manufacturing / B2B', 'Real Estate / Construction', 'Technology / SaaS', 'Food & Beverage', 'Professional Services', 'Sports / Fitness', 'Non-profit / Public Sector', 'Startups & Emerging Businesses', 'Other']
SVC = ['Brand Identity', 'Social Media', 'Websites', 'Performance Marketing', 'Lead Generation & Calling', 'Content Production', 'E-commerce Onboarding', 'Print & Brochures', 'Growth Strategy']
opt = lambda xs: ''.join(f'<option>{x.replace("&", "&amp;")}</option>' for x in xs)
PAGES['proposal.html'] = dict(
    title='Request a Proposal', page='proposal', scripts=('forms.js',),
    desc="Tell us what you're building. Request a Marketing Labs proposal.",
    body=page_hero(crumbs(('Home', 'index.html'), ('Start a Project', 'start.html'), 'Request Proposal'), 'MARKETING LABS / REQUEST PROPOSAL',
        'Tell us what<br><span class="chrome">you\'re building.</span>',
        'A short brief is enough.') + f'''
<section class="section-tight"><div class="wrap grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:22px;align-items:start">
  <form class="card form" id="form-labs" novalidate style="grid-column:span 1;min-width:0">
    <div class="two">
      <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Business / organisation *</span><input type="text" name="business" required maxlength="160" autocomplete="organization"></label>
    </div>
    <div class="two">
      <label class="field"><span>Industry *</span><select name="industry" required><option value="">Select industry</option>{opt(IND_OPTS)}</select></label>
      <label class="field"><span>Industry details</span><input type="text" name="industry_details" maxlength="200"></label>
    </div>
    <div class="two">
      <label class="field"><span>Email *</span><input type="email" name="email" required maxlength="160" autocomplete="email"></label>
      <label class="field"><span>Phone *</span><input type="tel" name="phone" required maxlength="20" pattern="[\\d\\s+\\-\\(\\)]{{7,20}}" autocomplete="tel" inputmode="tel"></label>
    </div>
    <fieldset class="field"><legend>What do you need help with?</legend>
      <div class="checks">{''.join(f'<label class="check"><input type="checkbox" name="services" data-group value="{s.replace("&", "&amp;")}"><span>{s.replace("&", "&amp;")}</span></label>' for s in SVC)}</div>
      <small>Pick any, or none for our advice.</small>
    </fieldset>
    <label class="field"><span>The challenge *</span><textarea name="challenge" required maxlength="3000"></textarea></label>
    {consent()}
    <button class="btn btn-primary" type="submit" style="align-self:flex-start">{STAR} Send my brief ↗</button>
  </form>
  <aside class="card stack side-steps">
    <span class="eyebrow">WHAT HAPPENS NEXT</span>
    <ol><li>You send a brief.</li><li>We call to discuss.</li><li>You get a proposal.</li></ol>
  </aside>
</div></section>''')

# ---------------- ENQUIRY ----------------
SHOOTS = ['Store / Product Launch', 'Brand & Product Shoot', 'Wedding / Function', 'Sports League — Pickleball', 'Sports League — Cricket', 'Sports League — Other', 'Birthday / House Party', 'Real Estate', 'Corporate / Concert', 'Other / Not Sure']
PKGS = ['Custom / Not sure', 'Quick Shoot', 'Half Day', 'Event Highlights', 'Sports Match', 'Sports League Coverage', 'Wedding — Essential', 'Wedding — Silver', 'Wedding — Gold', 'Wedding — Platinum', 'Brand Shoot', 'Product Reel', 'Professional Event Film', 'Professional Wedding Film', 'Commercial / Brand Film']
PROD = ['Instant — iPhone', 'Professional — high-end camera production', 'Both — iPhone and professional cameras', 'Not sure — advise me']
PAGES['enquiry.html'] = dict(
    title='Request a Shoot Quote', page='enquiry', scripts=('forms.js',),
    desc="Let's make it happen. Request a Shooting Stars Films quote.",
    body=page_hero(crumbs(('Home', 'index.html'), ('Start a Project', 'start.html'), 'Shoot Enquiry'), 'FILMS / SHOOT ENQUIRY',
        "Let's make<br><span class=\"chrome\">it happen.</span>",
        'What, where, when. We send a quote.') + f'''
<section class="section-tight"><div class="wrap grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:22px;align-items:start">
  <form class="card form" id="form-films" novalidate style="min-width:0;scroll-margin-top:100px">
    <div class="split" style="align-items:baseline"><strong data-steptitle style="font-size:22px;font-style:normal">Step 1 · Your shoot</strong><span class="muted small" data-count>1 of 2</span></div>
    <div class="progress"><i style="width:50%"></i></div>
    <div class="stack" data-step="1">
      <fieldset class="field"><legend>Production type *</legend>
        <div class="checks">{''.join(f'<label class="check"><input type="radio" name="production" value="{p}" required{" checked" if i == 0 else ""}><span>{p}</span></label>' for i, p in enumerate(PROD))}</div>
      </fieldset>
      <div class="two">
        <label class="field"><span>What are you shooting? *</span><select name="shoot_type" required><option value="">Select</option>{opt(SHOOTS)}</select></label>
        <label class="field"><span>Package *</span><select name="package" required>{opt(PKGS)}</select></label>
      </div>
      <div class="two">
        <label class="field"><span>Shoot date *</span><input type="date" name="shoot_date" required></label>
        <label class="field"><span>Location *</span><input type="text" name="location" required maxlength="200" placeholder="Venue, city"></label>
      </div>
      <div class="priority" aria-live="polite"></div>
      <label class="field"><span>If the date is unavailable</span><select name="date_flexibility">{opt(['Contact me to discuss alternatives', 'Date is fixed — no alternatives', 'My date is flexible'])}</select></label>
      <label class="field"><span>Anything else?</span><textarea name="notes" maxlength="3000" placeholder="Events, hours, deliverables…"></textarea></label>
      <button class="btn btn-primary" type="button" data-next style="align-self:flex-start">Next: contact details →</button>
    </div>
    <div class="stack" data-step="2" hidden>
      <div class="summary" data-summary></div>
      <div class="two">
        <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
        <label class="field"><span>Mobile *</span><input type="tel" name="phone" required maxlength="20" pattern="[\\d\\s+\\-\\(\\)]{{7,20}}" autocomplete="tel" inputmode="tel"></label>
      </div>
      <label class="field"><span>Email (optional)</span><input type="email" name="email" maxlength="160" autocomplete="email"></label>
      {consent()}
      <div class="row"><button class="btn btn-ghost" type="button" data-back>← Back</button><button class="btn btn-primary" type="submit">{STAR} Send enquiry ↗</button></div>
      <p class="note">Not a booking. We confirm date and price first.</p>
    </div>
  </form>
  <aside class="card stack side-steps">
    <span class="eyebrow">WHAT HAPPENS NEXT</span>
    <ol><li>You send the details.</li><li>We call you back.</li><li>You approve the quote. Then it's booked.</li></ol>
  </aside>
</div></section>''')

# ---------------- CAREERS ----------------
PAGES['careers.html'] = dict(
    title='Careers & Creative Network', page='careers',
    desc='Good people. Great work. Together. Careers and freelance network at Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Careers'), 'CAREERS &amp; CREATIVE NETWORK',
        'Good people.<br><span class="chrome">Great work. Together.</span>',
        'Join the team or our freelance network.') + f'''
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
    body=page_hero(crumbs(('Home', 'index.html'), ('Careers', 'careers.html'), 'Full-Time Opportunities'), 'CAREERS / FULL-TIME',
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
    body=page_hero(crumbs(('Home', 'index.html'), ('Careers', 'careers.html'), 'Freelance Network'), 'CAREERS / FREELANCE NETWORK',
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

# ---------------- ABOUT / CONTACT / FAQ / PRIVACY / 404 ----------------
PAGES['about.html'] = dict(
    title='About Us', page='about',
    desc='One team to imagine it. One team to make it. About Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'About Us'), 'ABOUT SHOOTING STARS',
        'One team to imagine it.<br><span class="chrome">One team to make it.</span>',
        'Labs plans the campaign. Films shoots it. One team, brief to final cut.') + '''
<section class="section-tight"><div class="wrap grid g2">
  <div class="card stack reveal"><span class="eyebrow">01 / GROWTH &amp; STRATEGY</span><h2 class="h2">Marketing Labs</h2><p class="lead">Brand, content, digital, growth.</p><a class="btn btn-ghost" href="labs.html" style="align-self:flex-start">Explore Labs ↗</a></div>
  <div class="card stack reveal"><span class="eyebrow">02 / SHOOT &amp; CREATE</span><h2 class="h2">Shooting Stars Films</h2><p class="lead">iPhone reels to cinema productions.</p><a class="btn btn-ghost" href="films.html" style="align-self:flex-start">Explore Films ↗</a></div>
</div></section>''' + cta('START', 'Start a <span class="chrome">project.</span>', 'Growth or a shoot. Start here.', '<a class="btn btn-primary" href="start.html">Start a project ↗</a>'))

PAGES['contact.html'] = dict(
    title='Contact', page='contact',
    desc="Tell us what you're imagining. Contact Shooting Stars Media.",
    body=page_hero(crumbs(('Home', 'index.html'), 'Contact'), 'CONTACT',
        'Tell us what<br><span class="chrome">you\'re imagining.</span>',
        'Pick the right team.') + '''
<section class="section-tight"><div class="wrap grid g2">
  <div class="card stack reveal"><span class="eyebrow">MARKETING LABS</span><h2 class="h3">Marketing &amp; growth</h2><a class="btn btn-primary" href="proposal.html" style="align-self:flex-start">Request a proposal ↗</a></div>
  <div class="card stack reveal"><span class="eyebrow">SHOOTING STARS FILMS</span><h2 class="h3">Shoots &amp; events</h2><a class="btn btn-primary" href="enquiry.html" style="align-self:flex-start">Get a shoot quote ↗</a></div>
</div>
<div class="wrap mt-l"><div class="row" id="contact-direct"></div></div></section>''')

PAGES['faq.html'] = dict(
    title='FAQs', page='faq',
    desc='Good questions. Clear next steps. Frequently asked questions about Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'FAQs'), 'FREQUENTLY ASKED QUESTIONS',
        'Good questions.<br><span class="chrome">Clear next steps.</span>', '') + '''
<section class="section-tight"><div class="wrap"><div class="max-760" id="faq-list"></div></div></section>''' + cta())

PAGES['privacy.html'] = dict(
    title='Privacy Notice', page='privacy',
    desc='How Shooting Stars Media handles the details you send us.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Privacy'), 'PRIVACY NOTICE', 'Your details, <span class="chrome">handled with care.</span>', 'What we collect and why. <em>[Have a lawyer review and fill the brackets before launch.]</em>') + '''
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

for name, p in PAGES.items():
    html = head(p['title'], p['desc'], p['page'], p['body'], p.get('scripts', ()), p.get('noindex', False), p.get('jsonld', ''))
    html = '\n'.join(line for line in html.split('\n') if line.strip() != '')
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(html + '\n')
    print(name, len(html))
