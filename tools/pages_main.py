# Main customer pages (home, marketing, films, work, industries, forms, about, contact).
# Exec'd by build_pages.py so it shares STAR, page_hero, crumbs, cta, consent, opt and PAGES.

PHONE_FIELD = '<input type="tel" name="phone" required maxlength="20" pattern="[\\d\\s+\\-\\(\\)]{7,20}" autocomplete="tel" inputmode="tel" placeholder="Phone or WhatsApp number">'

def callback_form(fid='form-callback', title='Request a callback'):
    return f'''<form class="card form callback" id="{fid}" novalidate>
  <strong class="h3">{title}</strong>
  <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
  <label class="field"><span>Phone or WhatsApp *</span>{PHONE_FIELD}</label>
  <label class="field"><span>I need help with</span><select name="need"><option>Marketing for my business</option><option>A photo or video shoot</option><option>Not sure yet</option></select></label>
  {consent()}
  <button class="btn btn-primary" type="submit">{STAR} Call me back</button>
</form>'''

_cb = [0]
def contact_band(head='Have something in <span class="chrome">mind?</span>', sub='Tell us what you need. We will help you find the right solution.', wa='Hi Shooting Stars, I would like to talk about a project.', quote='start.html'):
    return f'''<section class="section" id="contact"><div class="wrap">
  <div class="contact-band reveal">
    <div class="stack">
      <span class="eyebrow">{STAR} TALK TO US</span>
      <h2 class="h2">{head}</h2>
      <p class="lead">{sub}</p>
      <div class="row" data-contact-buttons data-wa="{wa}"></div>
      <div class="row"><a class="btn btn-ghost" href="{quote}">Get a quote ↗</a></div>
      <p class="where small muted" data-where></p>
    </div>
    {callback_form('form-callback-band')}
  </div>
</div></section>'''

def steps(items, cls=''):
    return '<ol class="flow ' + cls + '">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in items) + '</ol>'


def detail_hero(crumb, key, buttons):
    """Split top section for item pages: words on the left, the item's own picture or video on the right."""
    return f'''<section class="page-hero detail-hero"><div class="wrap detail-grid">
  <div class="stack detail-copy">
    {crumb}
    <span class="eyebrow" id="{key}-eyebrow">&nbsp;</span>
    <h1 class="h1" id="{key}-title">&nbsp;</h1>
    <p class="lead" id="{key}-intro"></p>
    <div class="row">{buttons}</div>
  </div>
  <div class="detail-media reveal" id="{key}-media"></div>
</div></section>'''

def work_section(key, title='Work we have <span class="chrome">done.</span>'):
    return f'''<section class="section-tight" id="{key}-work-section" hidden><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} REAL CLIENT WORK</span><h2 class="h2">{title}</h2></div><a class="btn btn-ghost" href="work.html">All work ↗</a></div>
  <div id="{key}-work"></div>
</div></section>'''

# ---------------- HOME ----------------
STRATEGY_NEEDS = ['Strategy call: more customers', 'Strategy call: ads (performance)', 'Strategy call: video and content', 'Strategy call: brand', 'Strategy call: website', 'Strategy call: SEO and local search']

def strategy_band():
    opts = ''.join(f'<option>{o}</option>' for o in STRATEGY_NEEDS)
    return f'''<section class="section" id="contact"><div class="wrap">
  <div class="contact-band strategy reveal">
    <div class="stack">
      <span class="eyebrow">{STAR} STRATEGY CALL</span>
      <h2 class="h1">Ready to <span class="chrome">grow?</span></h2>
      <p class="lead">Book a strategy call. We look at your business and suggest what to do next.</p>
      <div class="row" data-contact-buttons data-wa="Hi Shooting Stars, I would like to book a strategy call."></div>
      <p class="cities" data-cities></p>
    </div>
    <form class="card form callback" id="form-callback-band" novalidate>
      <strong class="h3">Book a strategy call</strong>
      <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Phone or WhatsApp *</span>{PHONE_FIELD}</label>
      <label class="field"><span>What do you want to grow?</span><select name="need">{opts}</select></label>
      {consent()}
      <button class="btn btn-primary btn-lg" type="submit">{STAR} Book my call</button>
    </form>
  </div>
</div></section>'''

PAGES['index.html'] = dict(
    title='Shooting Stars Media · Marketing, Video & Websites', page='home', scripts=('reels.js',),
    desc='Marketing agency in Vijayawada, Hyderabad, Vizag and Bangalore. Performance ads, video production, content, branding, websites and SEO, plus photography and films.',
    jsonld='''<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Shooting Stars Media","url":"https://www.shootingstars.co.in/","logo":"https://www.shootingstars.co.in/assets/brand/icon-512.png","image":"https://www.shootingstars.co.in/assets/brand/og-image.jpg","description":"Performance marketing, video production, content, branding, websites and SEO, plus photography and films.","areaServed":["Vijayawada","Hyderabad","Visakhapatnam","Bengaluru"],"alternateName":["Shooting Stars Films","Shooting Stars Marketing Labs"],"sameAs":["https://www.instagram.com/shootingstars_films/","https://www.instagram.com/shootingstars_marketinglabs/"]}</script>''',
    body=f'''<section class="hero-sky centered" aria-label="Shooting Stars Media" id="hero-sky">
  <picture class="hero-bg"><source media="(max-width: 760px)" srcset="assets/brand/hero-sky-tall.webp"><img src="assets/brand/hero-sky-1600.webp" srcset="assets/brand/hero-sky-1600.webp 1600w, assets/brand/hero-sky-wide.webp 2400w" sizes="100vw" alt="" fetchpriority="high" decoding="async"></picture>
  <div class="wrap hero-sky-in">
    <div class="hs-center">
      <span class="eyebrow">{STAR} MARKETING LABS · SHOOTING STARS FILMS</span>
      <h1 class="display hero-h"><span class="w" style="--i:0">We grow</span> <span class="rot w" style="--i:1" id="hero-rot" aria-live="off"><span>brands.</span></span><br><span class="hs-accent w" style="--i:3">We capture stories.</span></h1>
      <p class="hs-lead">Ads, reels, branding, websites and SEO, made by one team.</p>
      <div class="row hero-ctas"><a class="btn btn-light btn-lg" href="#strategy-call" data-strategy>Book a strategy call <span class="arrow-dot" aria-hidden="true">↗</span></a><a class="btn btn-link-light btn-lg" href="#work">See our work</a></div>
    </div>
    <div class="hs-foot"><p class="cities" data-cities></p><button class="wish-hint" type="button" id="hero-wish">{STAR} Tap the sky. Make a wish.</button></div>
  </div>
</section>

<section class="section" id="services"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} WHAT WE DO</span><h2 class="h1">Pick what you <span class="chrome">need.</span></h2></div><a class="btn btn-ghost" href="labs.html#services">All 10 services ↗</a></div>
  <div class="explorer" id="home-cats"></div>
  <div class="who-help reveal"><span class="eyebrow">{STAR} WHO WE HELP</span><div class="ex-svcs" id="home-help"></div><a class="link" href="films.html">Weddings, events and shoots →</a></div>
</div></section>

<section class="section-tight" id="work"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OUR WORK</span><h2 class="h1">Real clients. <span class="chrome">Real work.</span></h2></div><a class="btn btn-ghost" href="work.html">View all work ↗</a></div>
  <div class="filters" id="home-work-filters" role="group" aria-label="Filter work"></div>
  <div id="home-work"></div>
  <div class="photo-strip" id="home-photos"></div>
  <div class="logo-wall reveal"><p class="eyebrow">{STAR} BRANDS WE WORK WITH</p><div id="home-logos"></div></div>
</div></section>

<section class="section-tight"><div class="wrap">
  <a class="films-strip reveal" href="films.html">
    <span class="eyebrow">SHOOTING STARS FILMS</span>
    <strong class="h2">Wedding, launch or event? <span class="chrome">We shoot that too.</span></strong>
    <span class="btn btn-primary btn-alt">Book a shoot ↗</span>
  </a>
</div></section>

''' + strategy_band())

# ---------------- PLAY (the mini game moved off the home page) ----------------
PAGES['play.html'] = dict(
    title='Catch a shooting star', page='play', scripts=('game.js',),
    desc='A 20-second mini game from Shooting Stars Media. Catch as many shooting stars as you can.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Mini game'), 'MINI GAME', 'Feeling <span class="chrome">lucky?</span>', '') + '''
<section class="section-tight accent-fun"><div class="wrap"><div id="catch-game"></div></div></section>''' + cta())

# ---------------- MARKETING LABS ----------------
PAGES['labs.html'] = dict(
    title='Marketing Labs: Logo, Social Media, Websites & Online Ads', page='labs',
    desc='Marketing that grows your business: logo and branding, social media management, website design, online advertising and customer follow-ups by Shooting Stars Marketing Labs.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Marketing'), 'MARKETING LABS · CREATIVE THINKING. REAL RESULTS.',
        'Marketing that <span class="chrome">grows your business.</span>',
        'From branding and social media to websites and online ads, we help businesses reach more customers.',
        '<a class="btn btn-primary" href="proposal.html">Talk to our team ↗</a><a class="btn btn-ghost" href="work.html?f=marketing">See our work ↗</a>') + f'''
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} START HERE</span><h2 class="h2">What does your <span class="chrome">business need?</span></h2></div></div>
  <div class="needs" id="labs-needs"></div>
</div></section>
<section class="section-tight" id="services"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} SERVICES</span><h2 class="h2">What we <span class="chrome">do.</span></h2></div></div>
  <div class="grid g3 compact-m" id="labs-services"></div>
</div></section>
<section class="section-tight" id="work"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} WORK</span><h2 class="h2">Concept <span class="chrome">projects.</span></h2></div><a class="btn btn-ghost" href="work.html?f=marketing">All work ↗</a></div>
  <div class="grid g3 compact-m" id="labs-work"></div>
  <p class="note mt-m">Concept projects show the kind of work we do. Client case studies coming soon.</p>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} INDUSTRIES</span><h2 class="h2">Marketing for <span class="chrome">your type of business.</span></h2></div><a class="btn btn-ghost" href="industries.html">All industries ↗</a></div>
  <div class="grid g3 help-grid" id="labs-industries"></div>
</div></section>
<section class="section-tight" id="process"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW WE WORK</span><h2 class="h2">From your idea <span class="chrome">to the final result.</span></h2></div></div>
  {steps([('Discuss', 'Tell us what you need'), ('Plan', 'We suggest the right approach'), ('Create', 'Our team brings it to life'), ('Deliver', 'You receive the agreed work')])}
</div></section>
<section class="section-tight" id="trust" hidden><div class="wrap"><div class="logos" id="trust-logos"></div><div class="grid g3" id="trust-quotes"></div></div></section>
''' + contact_band('Tell us about <span class="chrome">your business.</span>', 'Share a few details. Our team will call you.', 'Hi Shooting Stars, I would like to know more about your marketing services.', 'proposal.html'))

# ---------------- FILMS ----------------
PAGES['films.html'] = dict(
    title='Shooting Stars Films: Wedding Films, Instagram Reels & Brand Shoots', page='films', scripts=('reels.js',),
    desc='Photography, reels and films for every occasion: weddings, birthdays, store launches, product and brand shoots, corporate and sports events. Instant shoots from ₹1,699 + GST.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Photography & Films'), 'SHOOTING STARS FILMS · BIG MOMENTS. BEAUTIFUL STORIES.',
        'Photography, reels and films <span class="chrome">for every occasion.</span>',
        'From quick Instagram reels to wedding films and brand shoots. Find the right shoot for you.',
        '<a class="btn btn-primary" href="#packages">Explore packages ↓</a><a class="btn btn-ghost" href="enquiry.html">Check availability ↗</a><a class="btn btn-ghost" href="#reels">See our work ↓</a>') + f'''
<div class="wrap"><p class="price-chip">{STAR} Instant shoots from <b>₹1,699</b> + GST</p></div>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} CHOOSE YOUR OCCASION</span><h2 class="h2">What are you <span class="chrome">planning?</span></h2></div></div>
  <div class="grid g4 compact-m" id="films-occasions"></div>
</div></section>
<section class="section-tight" id="reels"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OUR WORK</span><h2 class="h2">Shot by <span class="chrome">us.</span></h2></div></div>
  <div id="films-reels"></div>
</div></section>
<section class="section-tight" id="compare"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} TWO WAYS TO SHOOT</span><h2 class="h2">Instant or <span class="chrome">Professional?</span></h2></div></div>
  <div class="grid g2">
    <div class="card stack reveal mode-card"><span class="eyebrow">INSTANT SHOOTS · PHONE</span><h3 class="h3">Quick content. Affordable prices.</h3><p>Phone-shot reels and short videos for social media, parties, launches and everyday occasions.</p><p class="from">From <b>₹1,699</b> + GST</p><a class="btn btn-primary" href="?mode=instant#packages" data-mode-link="instant">View instant packages</a></div>
    <div class="card stack reveal mode-card"><span class="eyebrow">PROFESSIONAL SHOOTS · CINEMA CAMERAS</span><h3 class="h3">Cinematic photos and films.</h3><p>Professional cameras and crew for weddings, brands and big events.</p><p class="from">Price based on package and needs</p><a class="btn btn-ghost" href="?mode=professional#packages" data-mode-link="professional">View professional packages</a></div>
  </div>
</div></section>
<section class="section-tight" id="packages"><div class="wrap" id="films-packages">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} PACKAGES &amp; PRICING</span><h2 class="h2" data-mhead>Instant packages</h2></div></div>
  <div class="modes" data-modes>
    <button class="mode" type="button" data-mode="instant" aria-pressed="true"><strong>Instant</strong><small>Phone · fast · affordable</small></button>
    <button class="mode" type="button" data-mode="professional" aria-pressed="false"><strong>Professional</strong><small>Cinema cameras · crew</small></button>
  </div>
  <div class="filters mt-m" role="tablist" aria-label="Package categories" data-tabs></div>
  <div class="grid g3" data-grid aria-live="polite" style="padding-top:12px"></div>
  <p class="note mt-m">Prices are starting prices, plus GST. Your final price is confirmed before you book.</p>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW BOOKING WORKS</span><h2 class="h2">Four simple <span class="chrome">steps.</span></h2></div></div>
  {steps([('Enquire', 'Share your date and occasion'), ('Check', 'We confirm availability and price'), ('Confirm', 'You approve the quote'), ('Shoot', 'We shoot and deliver')])}
</div></section>
<section class="section-tight" id="trust" hidden><div class="wrap"><div class="logos" id="trust-logos"></div><div class="grid g3" id="trust-quotes"></div></div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} QUESTIONS</span><h2 class="h2">Before you <span class="chrome">book.</span></h2></div><a class="btn btn-ghost" href="faq.html">All questions ↗</a></div>
  <div class="max-760" id="films-faq"></div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW BOOKING WORKS</span><h2 class="h2">Simple <span class="chrome">and clear.</span></h2></div></div>
  {steps([('Enquire', 'Share the date, venue and what you need'), ('Check', 'We confirm availability and price'), ('Confirm', 'Your date is booked once you confirm'), ('Shoot &amp; deliver', 'We shoot, edit and send your files')])}
</div></section>
''' + contact_band('Let’s plan <span class="chrome">your shoot.</span>', 'Share your date and occasion. We will check availability and price.', 'Hi Shooting Stars, I am looking for a photo or video shoot. Can you share availability and price?', 'enquiry.html'))

# ---------------- WORK ----------------
PAGES['work.html'] = dict(
    title='Our Work: Reels, Films, Branding & Campaigns', page='work', scripts=('reels.js',),
    desc='Our work: brand films, Instagram reels, weddings, events and marketing projects by Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Our Work'), 'OUR WORK',
        'Our work. <span class="chrome">Your possibilities.</span>',
        'Explore the brands, businesses and moments we have helped bring to life.') + f'''
<section class="section-tight"><div class="wrap">
  <div class="filters" id="work-filters" role="group" aria-label="Choose a category"></div>
  <div id="work-reels-wrap"><div id="work-reels"></div></div>
  <div id="work-projects-wrap"><div class="grid g3 compact-m mt-m" id="work-projects"></div><p class="note mt-m">Concept projects show the kind of work we do. They are not client results.</p></div>
</div></section>
''' + contact_band('Like what <span class="chrome">you see?</span>', 'Tell us what you need. We will show you similar work.', 'Hi Shooting Stars, I saw your work and would like to discuss a project.'))

# ---------------- SERVICE ----------------
PAGES['service.html'] = dict(
    title='Service', page='service', scripts=('reels.js',),
    desc='Marketing services by Shooting Stars Marketing Labs.',
    body=detail_hero(crumbs(('Home', 'index.html'), ('Marketing', 'labs.html'), '#svc-crumb'), 'svc',
        '<a class="btn btn-primary btn-lg" href="#strategy-call" data-strategy id="svc-call">Book a strategy call</a><a class="btn btn-ghost btn-lg" data-svc-link href="proposal.html">Get a plan ↗</a><span data-svc-wa></span>') + f'''
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} WHAT CHANGES FOR YOU</span><h2 class="h2">Why it <span class="chrome">matters.</span></h2></div></div>
  <ol class="gets" id="svc-gets"></ol>
</div></section>
<section class="section-tight"><div class="wrap grid g2 svc-scope">
  <div class="card stack reveal"><span class="eyebrow">WHAT IS INCLUDED</span><ul class="ticks big" id="svc-includes"></ul><p class="muted" id="svc-output"></p></div>
  <div class="card stack reveal"><span class="eyebrow">TIME &amp; PRICE</span><p><b>Timeline:</b> agreed in your plan, based on the work.</p><p><b>Price:</b> a clear quote after we talk. No hidden charges.</p><a class="btn btn-primary" href="#strategy-call" data-strategy>Talk to us</a></div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW WE DO IT</span><h2 class="h2" id="svc-steps-title">Step by <span class="chrome">step.</span></h2></div></div>
  <ol class="flow" id="svc-steps"></ol>
</div></section>
''' + work_section('svc') + f'''
<section class="section-tight"><div class="wrap grid g2 svc-faq-wrap">
  <div class="stack"><span class="eyebrow">{STAR} THE PROBLEM IT SOLVES</span><p class="h3" id="svc-problem"></p></div>
  <div class="stack"><span class="eyebrow">{STAR} QUESTIONS</span><div id="svc-faq"></div></div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="who-card reveal"><span class="eyebrow">WHO IT IS FOR</span><p class="lead" id="svc-who"></p></div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><h2 class="h2" id="svc-more-title">More services</h2></div><a class="btn btn-ghost" href="labs.html#services">All services ↗</a></div>
  <div class="grid g3 compact-m" id="svc-more"></div>
</div></section>
''' + contact_band('Need this for <span class="chrome">your business?</span>', 'Tell us a little. We will call you with a plan.', 'Hi Shooting Stars, I would like to know more about your marketing services.', 'proposal.html'))

# ---------------- INDUSTRIES ----------------
PAGES['industries.html'] = dict(
    title='Industries We Serve', page='industries',
    desc='Marketing for your type of business: hospitals and clinics, retail stores, hotels and restaurants, schools, factories, online stores and startups.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Marketing', 'labs.html'), 'Industries'), 'INDUSTRIES',
        'Marketing for <span class="chrome">your type of business.</span>',
        'Every business is different. We help you find the right way to reach your customers.') + '''
<section class="section-tight"><div class="wrap"><div class="grid g3 ind-grid" id="ind-grid"></div></div></section>''' + contact_band())

PAGES['industry.html'] = dict(
    title='Industry', page='industry', scripts=('reels.js',),
    desc='Marketing for your industry by Shooting Stars Marketing Labs.',
    body=detail_hero(crumbs(('Home', 'index.html'), ('Marketing', 'labs.html'), ('Industries', 'industries.html'), '#ind-crumb'), 'ind',
        '<a class="btn btn-primary btn-lg" href="#strategy-call" data-strategy>Book a strategy call</a><a class="btn btn-ghost btn-lg" data-ind-link href="proposal.html">Get a plan ↗</a>') + f'''
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} WHAT MAKES IT HARD</span><h2 class="h2">We know your <span class="chrome">market.</span></h2></div></div>
  <ol class="gets" id="ind-challenges"></ol>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW WE HELP</span><h2 class="h2">Services that <span class="chrome">fit.</span></h2></div></div>
  <div class="grid g3 compact-m" id="ind-services"></div>
  <p class="note mt-m" id="ind-note" hidden>Healthcare promotion follows the rules that apply to medical advertising. We plan content with that in mind.</p>
</div></section>
''' + work_section('ind') + f'''
<section class="section-tight"><div class="wrap stack" id="ind-stages"></div></section>
''' + contact_band())

# ---------------- SHOOT (one occasion) ----------------
PAGES['shoot.html'] = dict(
    title='Shoot', page='shoot', scripts=('reels.js',),
    desc='Photo and video shoots by Shooting Stars Films.',
    body=detail_hero(crumbs(('Home', 'index.html'), ('Photography & Films', 'films.html'), '#sh-crumb'), 'sh',
        '<a class="btn btn-primary btn-lg" data-sh-link href="enquiry.html">Check availability &amp; price ↗</a><span data-sh-wa></span>') + f'''
<section class="section-tight"><div class="wrap grid g2 svc-scope">
  <div class="card stack reveal"><span class="eyebrow">WHAT WE COVER</span><ul class="ticks big" id="sh-cover"></ul></div>
  <div class="card stack reveal"><span class="eyebrow">WHAT YOU GET</span><ul class="ticks big" id="sh-gets"></ul><p class="price-chip" id="sh-price" hidden></p></div>
</div></section>
<section class="section-tight nebula" id="sh-constellation-section" hidden><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} A WEDDING, STAR BY STAR</span><h2 class="h2">Every ceremony, <span class="chrome">its own star.</span></h2></div></div>
  <div class="constellation reveal" id="sh-constellation"></div>
</div></section>
<section class="section-tight" id="sh-reels-section"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} OUR WORK</span><h2 class="h2">Shot by <span class="chrome">us.</span></h2></div></div>
  <div id="sh-reels"></div>
</div></section>
<section class="section-tight" id="compare"><div class="wrap grid g2">
  <div class="card stack reveal mode-card"><span class="eyebrow">INSTANT · PHONE</span><h3 class="h3">Quick and affordable</h3><p>Reels and short videos, ready fast.</p><p class="from">From <b>₹1,699</b> + GST</p><a class="btn btn-ghost" href="films.html?mode=instant#packages">Instant packages</a></div>
  <div class="card stack reveal mode-card"><span class="eyebrow">PROFESSIONAL · CINEMA CAMERAS</span><h3 class="h3">Cinematic photos and films</h3><p>Professional crew and full editing.</p><p class="from">Price based on package</p><a class="btn btn-ghost" href="films.html?mode=professional#packages">Professional packages</a></div>
</div></section>
<section class="section-tight"><div class="wrap">
  <div class="section-head"><div class="stack"><span class="eyebrow">{STAR} HOW BOOKING WORKS</span><h2 class="h2">Simple <span class="chrome">and clear.</span></h2></div></div>
  {steps([('Enquire', 'Share the date, venue and what you need'), ('Check', 'We confirm availability and price'), ('Confirm', 'Your date is booked once you confirm'), ('Shoot &amp; deliver', 'We shoot, edit and send your files')])}
</div></section>
''' + contact_band('Let’s plan <span class="chrome">your shoot.</span>', 'Share your date and venue. We will check availability and price.', 'Hi Shooting Stars, I am looking for a photo or video shoot.', 'enquiry.html'))

# ---------------- START (get a quote) ----------------
PAGES['start.html'] = dict(
    title='Get a Quote', page='start',
    desc='Get a quote: book a photo or video shoot with Shooting Stars Films, or get a marketing plan from Marketing Labs.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Get a Quote'), 'GET A QUOTE',
        'What do you <span class="chrome">need?</span>', 'Pick one. It takes a minute.') + f'''
<section class="section-tight"><div class="wrap">
  <div class="grid g2">
    <a class="card card-link reveal start-card" data-keepq href="enquiry.html"><span class="eyebrow">SHOOTING STARS FILMS</span><h2 class="h2">A photo or <span class="chrome">video shoot</span></h2><p>Weddings, reels, events, product and brand shoots.</p><span class="btn btn-primary">Check availability &amp; price ↗</span></a>
    <a class="card card-link reveal start-card" data-keepq href="proposal.html"><span class="eyebrow">MARKETING LABS</span><h2 class="h2">Marketing for <span class="chrome">my business</span></h2><p>Branding, social media, websites and online ads.</p><span class="btn btn-primary">Request a callback ↗</span></a>
  </div>
  <div class="row mt-m" data-contact-buttons data-wa="Hi Shooting Stars, I would like a quote."></div>
  <p class="note mt-s">Nothing is booked until you approve our quote.</p>
</div></section>''')

# ---------------- PROPOSAL (marketing enquiry: short) ----------------
NEEDS = ['I am starting a new business', 'I need social media management', 'I want more customers', 'I need a website', 'I need photos and videos', 'I need branding', 'I am not sure. I need your advice']
BIZ = ['Restaurant / Café', 'Retail store / Brand', 'Hospital / Clinic', 'School / College', 'Hotel / Travel', 'Factory / Industrial', 'Online store', 'Real estate', 'Startup', 'Other']
PAGES['proposal.html'] = dict(
    title='Marketing Enquiry', page='proposal', scripts=('forms.js',),
    desc='Tell us about your business. Get a callback and a free marketing plan from Shooting Stars Marketing Labs.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Marketing', 'labs.html'), 'Enquiry'), 'MARKETING LABS',
        'Tell us about <span class="chrome">your business.</span>', 'Share a few details and our team will get in touch.') + f'''
<section class="section-tight"><div class="wrap form-layout">
  <form class="card form" id="form-labs" novalidate>
    <p class="picked" data-picked hidden></p>
    <div class="two">
      <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Phone or WhatsApp *</span>{PHONE_FIELD}</label>
    </div>
    <fieldset class="field"><legend>What do you need?</legend>
      <div class="checks">{''.join(f'<label class="check"><input type="checkbox" name="services" data-group value="{s}"><span>{s}</span></label>' for s in NEEDS)}</div>
    </fieldset>
    <details class="more"><summary>Add more details (optional)</summary>
      <div class="two">
        <label class="field"><span>Business name</span><input type="text" name="business" maxlength="160" autocomplete="organization"></label>
        <label class="field"><span>Type of business</span><select name="industry"><option value="">Select</option>{opt(BIZ)}</select></label>
      </div>
      <label class="field"><span>Email</span><input type="email" name="email" maxlength="160" autocomplete="email"></label>
      <label class="field"><span>Anything else?</span><textarea name="challenge" maxlength="3000"></textarea></label>
    </details>
    {consent()}
    <button class="btn btn-primary" type="submit">{STAR} Request a callback</button>
  </form>
  <aside class="card stack side-steps">
    <span class="eyebrow">WHAT HAPPENS NEXT</span>
    <ol><li>We receive your request.</li><li>Our team calls you.</li><li>We understand what you need.</li><li>We share a plan and price.</li></ol>
    <div class="row" data-contact-buttons data-wa="Hi Shooting Stars, I would like to know more about your marketing services."></div>
  </aside>
</div></section>''')

# ---------------- ENQUIRY (films: one step) ----------------
SHOOTS = ['Instant Reel', 'Wedding / Engagement / Function', 'Birthday / Party', 'Store Launch', 'Commercial / Brand Shoot', 'Product Photography', 'Corporate Event', 'Sports Event', 'Real Estate', 'Movie Promotion', 'Other / Not sure']
PKGS = ['Not sure — please suggest', 'Quick Shoot', 'Half Day', 'Event Highlights', 'Launch & Event Coverage', 'Product Reel', 'Wedding Essential', 'Wedding Silver', 'Wedding Gold', 'Wedding Platinum', 'Match Highlights', 'League Coverage', 'Brand Shoot', 'Product Commercial', 'Corporate Film', 'Signature Wedding Film', 'Pre-Wedding Film']
PROD = ['Instant (phone)', 'Professional (cinema cameras)', 'Not sure']
PAGES['enquiry.html'] = dict(
    title='Check Availability & Price', page='enquiry', scripts=('forms.js',),
    desc='Plan your shoot: check availability and price for weddings, reels, events, product and brand shoots with Shooting Stars Films.',
    body=page_hero(crumbs(('Home', 'index.html'), ('Photography & Films', 'films.html'), 'Enquiry'), 'SHOOTING STARS FILMS',
        'Let’s plan <span class="chrome">your shoot.</span>', 'Share your event details to check availability and price.') + f'''
<section class="section-tight"><div class="wrap form-layout">
  <form class="card form" id="form-films" novalidate>
    <p class="picked" data-picked hidden></p>
    <div class="two">
      <label class="field"><span>Your name *</span><input type="text" name="name" required maxlength="120" autocomplete="name"></label>
      <label class="field"><span>Phone or WhatsApp *</span>{PHONE_FIELD}</label>
    </div>
    <div class="two">
      <label class="field"><span>Occasion *</span><select name="shoot_type" required><option value="">Select</option>{opt(SHOOTS)}</select></label>
      <label class="field"><span>Package</span><select name="package">{opt(PKGS)}</select></label>
    </div>
    <div class="two">
      <label class="field"><span>Preferred date</span><input type="date" name="shoot_date"><label class="inline-check"><input type="checkbox" name="date_unknown" value="yes"> Date not fixed yet</label></label>
      <label class="field"><span>Location or venue</span><input type="text" name="location" maxlength="200" placeholder="Venue, city (or not fixed yet)"></label>
    </div>
    <div class="priority" aria-live="polite"></div>
    <fieldset class="field"><legend>Type of shoot</legend>
      <div class="checks inline">{''.join(f'<label class="check"><input type="radio" name="production" value="{p}"{" checked" if i == 2 else ""}><span>{p}</span></label>' for i, p in enumerate(PROD))}</div>
    </fieldset>
    <label class="field"><span>Anything else?</span><textarea name="notes" maxlength="3000" placeholder="Number of events, hours, photos or reels you want…"></textarea></label>
    <label class="field"><span>Email (optional)</span><input type="email" name="email" maxlength="160" autocomplete="email"></label>
    {consent()}
    <button class="btn btn-primary" type="submit">{STAR} Check availability &amp; price</button>
    <p class="note">Not a booking. We confirm the date and price first.</p>
  </form>
  <aside class="card stack side-steps">
    <span class="eyebrow">WHAT HAPPENS NEXT</span>
    <ol><li>You send the details.</li><li>We check availability.</li><li>We call with the price.</li><li>You confirm. Then it is booked.</li></ol>
    <div class="row" data-contact-buttons data-wa="Hi Shooting Stars, I am looking for a photo or video shoot. Can you share availability and price?"></div>
  </aside>
</div></section>''')

# ---------------- ABOUT ----------------
PAGES['about.html'] = dict(
    title='About Us', page='about',
    desc='About Shooting Stars Media: a marketing agency and production house. Marketing Labs grows businesses; Shooting Stars Films captures moments.',
    body=page_hero(crumbs(('Home', 'index.html'), 'About Us'), 'ABOUT US',
        'We grow brands. <span class="chrome">We capture stories.</span>',
        'Shooting Stars Media is a creative partner for marketing, content, photography and films.') + f'''
<section class="section-tight"><div class="wrap grid g2">
  <div class="card stack reveal accent-labs"><span class="eyebrow">MARKETING LABS · FOR YOUR BUSINESS</span><h2 class="h3">Branding, social media, websites and ads.</h2><p>We help businesses look professional, reach more people and get more enquiries.</p><a class="btn btn-ghost" href="labs.html" style="align-self:flex-start">Marketing services ↗</a></div>
  <div class="card stack reveal accent-films"><span class="eyebrow">SHOOTING STARS FILMS · FOR YOUR MOMENTS</span><h2 class="h3">Reels, photos and films.</h2><p>From quick phone reels to weddings and brand films with cinema cameras.</p><a class="btn btn-ghost" href="films.html" style="align-self:flex-start">Shoots &amp; packages ↗</a></div>
</div></section>
<section class="section-tight"><div class="wrap why">
  <div class="stack"><span class="eyebrow">{STAR} HOW WE WORK TOGETHER</span><h2 class="h2">One team. <span class="chrome">From idea to execution.</span></h2><p class="lead">Marketing Labs plans what to say and where. Films shoots it. The same team takes it live.</p></div>
  <ul class="why-list" id="about-why"></ul>
</div></section>
<section class="section-tight"><div class="wrap grid g2">
  <div class="card stack reveal"><span class="eyebrow">WHERE WE ARE</span><p class="lead" data-where-full>Ask us about your city.</p></div>
  <div class="card stack reveal" id="about-team"><span class="eyebrow">THE TEAM</span><p class="lead">Marketers, designers, photographers, videographers and editors under one roof.</p><a class="link" href="careers.html" style="align-self:flex-start">Join us ↗</a></div>
</div></section>
''' + contact_band())

# ---------------- CONTACT ----------------
PAGES['contact.html'] = dict(
    title='Contact Us', page='contact',
    desc='Contact Shooting Stars Media: WhatsApp, call or request a callback for marketing services or a photo and video shoot.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Contact'), 'CONTACT US',
        'Talk to <span class="chrome">our team.</span>', 'WhatsApp, call, or leave your number and we will call you.') + f'''
<section class="section-tight"><div class="wrap form-layout">
  <div class="stack" style="gap:18px">
    <div class="card stack"><span class="eyebrow">QUICKEST</span><div class="row" data-contact-buttons data-wa="Hi Shooting Stars, I would like to talk about a project."></div><p class="muted small" data-contact-none>Leave your number and we will call you.</p></div>
    <div class="card stack"><span class="eyebrow">DETAILED ENQUIRY</span><div class="row"><a class="btn btn-ghost" href="enquiry.html">Plan a shoot ↗</a><a class="btn btn-ghost" href="proposal.html">Marketing for my business ↗</a></div></div>
    <div class="card stack"><span class="eyebrow">FIND US</span><p data-where-full>Ask us about your city.</p><div class="row" id="contact-direct"></div></div>
  </div>
  {callback_form('form-callback', 'Request a callback')}
</div></section>''')

# ---------------- TERMS ----------------
PAGES['terms.html'] = dict(
    title='Terms & Booking Policy', page='terms',
    desc='Terms and conditions and booking, payment and cancellation policy of Shooting Stars Media.',
    body=page_hero(crumbs(('Home', 'index.html'), 'Terms'), 'TERMS', 'Terms &amp; <span class="chrome">booking policy.</span>', '<em>[Draft for your lawyer to review. Replace every bracket before launch.]</em>') + '''
<section class="section-tight"><div class="wrap"><div class="max-760 prose">
<h2>Quotes and bookings</h2><p>An enquiry is not a booking. A date is booked only when you accept our written quote and pay the advance of [amount or %].</p>
<h2>Prices</h2><p>Website prices are starting prices and exclude GST. Your quote lists the final price, what is included and any extra charges such as travel or extra hours.</p>
<h2>Payment</h2><p>[Advance amount], balance [when]. Payment methods: [UPI / bank transfer / …].</p>
<h2>Rescheduling and cancellation</h2><p>[How much notice is needed, what happens to the advance, and when rescheduling is free.]</p>
<h2>Delivery</h2><p>Delivery times are written in your quote. Revisions included: [number]. Raw footage: [included / on request / extra].</p>
<h2>Use of work</h2><p>[Who owns the final work, and whether we may show it in our portfolio and social media.]</p>
<h2>Marketing services</h2><p>[Monthly terms, notice period, ad budget paid separately to Google/Meta, reporting.]</p>
<h2>Contact</h2><p>[Shooting Stars Media Pvt. Ltd.], [registered address], [email].</p>
<p class="note">Last updated: [date].</p>
</div></div></section>''')
