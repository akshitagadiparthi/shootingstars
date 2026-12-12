/*
 * Site content.
 *
 * Reels, jobs and packages below are fallbacks. The Google Sheet's "Reels",
 * "Jobs" and "Packages" tabs replace them live.
 */
window.SS_DATA = (function () {
  const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  /* ---------- Marketing Labs ---------- */
  // key = internal id (pictures, mockups); name = what customers read
  const services = [
    { key: 'Brand Identity', name: 'Logo & Branding', intro: 'Give your business a professional look that customers remember.',
      who: 'New businesses, and businesses that look different everywhere.', problem: 'Customers trust businesses that look professional and consistent.',
      includes: ['Logo design', 'Colours and fonts', 'Business cards and stationery', 'Brand guide your team can follow'], output: 'Logo, colours, fonts and a simple brand guide.' },
    { key: 'Social Media', name: 'Social Media Management', intro: 'We create and manage content for your social media pages.',
      who: 'Businesses that want to post regularly but have no time or team.', problem: 'Pages that post rarely look inactive, and customers move on.',
      includes: ['Monthly content plan', 'Posts, reels and stories', 'Captions and hashtags', 'Posting and monthly report'], output: 'A monthly plan, posts and reels, posted for you.' },
    { key: 'Websites', name: 'Website Design', intro: 'A professional website that helps customers find and contact you.',
      who: 'Businesses with no website, or an old one that brings no enquiries.', problem: 'Customers search online first. No website means fewer calls.',
      includes: ['Design for phone and computer', 'Your services, photos and prices', 'WhatsApp, call and enquiry buttons', 'Google-friendly setup'], output: 'A fast website with clear contact buttons.' },
    { key: 'Performance Marketing', name: 'Online Advertising', intro: 'Reach more customers with Google, Instagram and Facebook ads.',
      who: 'Businesses that want more enquiries, walk-ins or online sales.', problem: 'Ads without a plan spend money and bring the wrong people.',
      includes: ['Ad plan and budget advice', 'Ad designs and videos', 'Targeting your area and customers', 'Weekly results in simple words'], output: 'Ads, budget advice and simple reports.' },
    { key: 'Lead Generation & Calling', name: 'Customer Enquiries & Follow-ups', intro: 'Find interested customers and follow up every enquiry.',
      who: 'Businesses that get enquiries but lose them before they buy.', problem: 'A slow reply loses the customer to someone faster.',
      includes: ['Enquiry forms and WhatsApp setup', 'Calling and follow-up', 'Simple customer list (CRM)', 'Weekly enquiry report'], output: 'Every enquiry answered and tracked.' },
    { key: 'Content Production', name: 'Photos, Videos & Reels', intro: 'Professional photos and videos for your business.',
      who: 'Businesses that need better pictures for social media, menus or ads.', problem: 'Poor photos make good products look ordinary.',
      includes: ['Product and shop photos', 'Reels and short videos', 'Team and behind-the-scenes content', 'Edited and ready to post'], output: 'Photos and reels ready to post.' },
    { key: 'E-commerce Onboarding', name: 'Start Selling Online', intro: 'Get your products ready to sell online.',
      who: 'Shops and brands moving to Amazon, Flipkart, Meesho or their own store.', problem: 'Weak photos and listings mean buyers scroll past.',
      includes: ['Product photos', 'Listing titles and descriptions', 'Store or marketplace setup', 'Catalogue design'], output: 'Product photos, listings and catalogue.' },
    { key: 'Print & Brochures', name: 'Brochures & Print Design', intro: 'Professional menus, brochures and promotional materials.',
      who: 'Restaurants, clinics, schools and shops that hand out printed material.', problem: 'Untidy print makes a business look careless.',
      includes: ['Menus and brochures', 'Flyers and posters', 'Hoardings and banners', 'Print-ready files'], output: 'Print-ready designs.' },
    { key: 'SEO', name: 'SEO & Local Search', intro: 'Show up when nearby customers search on Google and Maps.',
      who: 'Shops, clinics, cafés and services that customers search for nearby.', problem: 'If you are not in the top results, customers call someone else.',
      includes: ['Google Business Profile setup', 'Website SEO basics', 'Reviews and local listings', 'Monthly ranking report'], output: 'Better Google and Maps visibility, with a monthly report.' },
    { key: 'Growth Strategy', name: 'Business Marketing Plan', intro: 'Find the right marketing for your business and budget.',
      who: 'Businesses not sure where to spend on marketing.', problem: 'Spending on everything means nothing works well.',
      includes: ['Review of your business and competitors', 'Who your customers are', 'Which channels to use', 'A simple monthly plan'], output: 'A clear plan you can follow.' }
  ].map((x) => ({ ...x, slug: slug(x.name) }));

  // What customers say they need (Marketing page): each opens the right service or the form
  const needs = [
    { label: 'I am starting a new business', service: 'Logo & Branding' },
    { label: 'I want more customers', service: 'Online Advertising' },
    { label: 'I need someone to manage my social media', service: 'Social Media Management' },
    { label: 'I need a website', service: 'Website Design' },
    { label: 'I want to show up on Google', service: 'SEO & Local Search' },
    { label: 'I want to sell products online', service: 'Start Selling Online' },
    { label: 'I need professional photos and videos', service: 'Photos, Videos & Reels' },
    { label: 'I need help growing my business', service: 'Business Marketing Plan' },
    { label: 'I am not sure where to start', service: '' }
  ];

  const whyUs = [
    ['Marketing and production under one roof', 'One team plans, shoots and runs it.'],
    ['Options for every budget', 'From a ₹1,699 reel to full campaigns.'],
    ['Built around your business', 'We start with what you need, not a fixed package.'],
    ['Clear communication', 'Simple updates on WhatsApp or a call.'],
    ['One team from start to finish', 'The same people from planning to delivery.']
  ];

  const labWork = [
    { service: 'Logo & Branding', client: 'Concept project · Premium brand launch', title: 'BUILT TO\nSTAND OUT.', work: 'Brand identity', tags: ['Brand strategy', 'Visual identity', 'Design'], group: 'strategy' },
    { service: 'Social Media Management', client: 'Concept project · Healthcare brand', title: 'STORIES\nTHAT STICK.', work: 'Healthcare social', tags: ['Social media', 'Content planning', 'Creative'], group: 'content' },
    { service: 'Website Design', client: 'Concept project · Hospitality business', title: 'A BETTER\nFIRST CLICK.', work: 'Website UX', tags: ['Website', 'UI/UX', 'Content'], group: 'content' },
    { service: 'Online Advertising', client: 'Concept project · Consumer business', title: 'TURN\nATTENTION.', work: 'Campaign concept', tags: ['Performance', 'Ads', 'Analytics'], group: 'growth' },
    { service: 'Customer Enquiries & Follow-ups', client: 'Concept project · Clinic enquiries', title: 'DON’T MISS\nTHE LEAD.', work: 'Enquiry follow-up', tags: ['Lead generation', 'Calling', 'CRM'], group: 'growth' },
    { service: 'Business Marketing Plan', client: 'Concept project · Retail brand', title: 'NEXT\nMOVE.', work: 'Go-to-market plan', tags: ['Strategy', 'Research', 'Growth'], group: 'strategy' }
  ];

  const process = [
    ['01', 'Discuss', 'Tell us what you need.'],
    ['02', 'Plan', 'We recommend the right approach.'],
    ['03', 'Create', 'Our team brings it to life.'],
    ['04', 'Deliver', 'You receive the agreed work.']
  ];

  const challenges = [
    { title: 'Visibility & trust', lead: 'Get found. Get believed.', body: 'Brand, website, photos, social, brochures.', cta: 'Talk visibility ↗', service: 'Brand Identity' },
    { title: 'Demand & conversion', lead: 'Turn interest into enquiries.', body: 'Ads, landing pages, lead handling, growth plans.', cta: 'Talk leads ↗', service: 'Performance Marketing' }
  ];

  const industries = [
    ['Hospitals & Clinics', 'Build patient trust and get found locally.', ['Logo & Branding', 'Social Media Management', 'Website Design'], 'healthcare'],
    ['Retail Stores & Brands', 'Bring more people into your store.', ['Photos, Videos & Reels', 'Online Advertising', 'Social Media Management'], 'store'],
    ['Hotels, Restaurants & Cafés', 'Food photos, reels and local ads.', ['Photos, Videos & Reels', 'Brochures & Print Design', 'Online Advertising'], 'cake'],
    ['Schools & Colleges', 'Stand out at admission time.', ['Social Media Management', 'Online Advertising', 'Brochures & Print Design'], 'pen'],
    ['Factories & Industrial Businesses', 'Look credible to big buyers.', ['Logo & Branding', 'Website Design', 'Photos, Videos & Reels'], 'factory'],
    ['Online Stores & Brands', 'Better listings, more sales.', ['Start Selling Online', 'Online Advertising', 'Photos, Videos & Reels'], 'product'],
    ['New Businesses & Startups', 'Launch with the right look and plan.', ['Logo & Branding', 'Website Design', 'Business Marketing Plan'], 'rocket']
  ].map(([name, intro, svcs, icon]) => ({ name, slug: slug(name), intro, svcs, icon }));
  // "Who we help" on the home page (label → industry page)
  const helpList = [
    ['Restaurants & cafés', 'hotels-restaurants-and-cafes'], ['Retail stores & brands', 'retail-stores-and-brands'], ['Hospitals & clinics', 'hospitals-and-clinics'],
    ['Schools & colleges', 'schools-and-colleges'], ['Startups', 'new-businesses-and-startups'], ['Corporate & industrial', 'factories-and-industrial-businesses']
  ];

  const startupStages = [
    ['Idea & Validation', 'Research, positioning, test landing pages.'],
    ['MVP', 'Messaging, demos, first users.'],
    ['Initial Launch', 'Launch plan, creative, website, video.'],
    ['Growth', 'Ads, tracking, retention.']
  ];

  const projects = [
    { title: 'Healthcare brand presence', type: 'labs', industry: 'Hospitals & Clinics', desc: 'Trust and visibility', tags: ['Social Media Management', 'Photos, Videos & Reels', 'Business Marketing Plan'] },
    { title: 'Retail store launch', type: 'films', industry: 'Retail Stores & Brands', desc: 'Launch reel and store coverage', tags: ['Instant Reels', 'Store Launches'] },
    { title: 'Consumer product campaign', type: 'both', industry: 'Retail Stores & Brands', desc: 'Campaign and production', tags: ['Logo & Branding', 'Photos, Videos & Reels', 'Online Advertising'] },
    { title: 'Sports league coverage', type: 'films', industry: 'Sports', desc: 'League reels and match days', tags: ['Instant Reels', 'Sports Coverage'] },
    { title: 'B2B brand storytelling', type: 'both', industry: 'Factories & Industrial Businesses', desc: 'Brand film and digital', tags: ['Photos, Videos & Reels', 'Business Marketing Plan', 'Professional'] },
    { title: 'MVP product launch', type: 'labs', industry: 'New Businesses & Startups', desc: 'Positioning, landing page, launch', tags: ['Website Design', 'Logo & Branding', 'Online Advertising'] }
  ].map((p) => ({ ...p, slug: slug(p.title) }));

  /* ---------- Trust ----------
   * Only real, approved material goes here; the sections stay hidden while empty.
   * testimonials: { quote: '…', name: 'Priya R.', role: 'Owner, Café Name' }
   * clients:      { name: 'Client name', logo: 'assets/clients/name.svg' }  (with permission)
   */
  const testimonials = [];
  /* ---------- Tailored detail pages ----------
   * svcDetail: one entry per marketing service (by slug)
   * occDetail: one entry per shoot occasion (by slug)
   * indDetail: one entry per industry (by slug)
   * media: img / video shown in the page's top section; work: client reel categories shown as examples
   */
  const svcDetail = {
    'logo-and-branding': { cat: 'Brand strategy', media: { img: 'assets/work/cafe-cake.webp' }, work: ['cafes', 'retail'],
      gets: ['A logo that works on a signboard and a phone screen', 'One look across shop, menu, social and packaging', 'A guide so every designer gets it right'],
      steps: [['Discover', 'Your story, customers and competitors'], ['Explore', 'Two or three design directions'], ['Refine', 'One direction, polished with your feedback'], ['Hand over', 'All files and a simple brand guide']],
      faq: [['Can you refresh my existing logo?', 'Yes. We can modernise it and keep what customers already recognise.'], ['Which files do I get?', 'Print and web files (PNG, SVG, PDF), plus colours and fonts.'], ['Can you design packaging and signboards too?', 'Yes. Tell us in your request.']] },
    'social-media-management': { cat: 'Content creation', media: { img: 'assets/work/cafe-paneer.webp' }, work: ['cafes', 'healthcare', 'retail'],
      gets: ['A page that looks active and cared for', 'Posts planned around your offers and festivals', 'A monthly report in simple words'],
      steps: [['Plan', 'A monthly calendar for your approval'], ['Shoot', 'Photos and reels at your place'], ['Post', 'Captions, hashtags and posting on time'], ['Review', 'What worked, and what we change next month']],
      faq: [['Which platforms do you manage?', 'Instagram and Facebook mainly. YouTube and LinkedIn on request.'], ['Do I need to send photos?', 'No. We can shoot at your place, or use what you have.'], ['Can I approve posts first?', 'Yes. You see the month’s plan before anything goes live.']] },
    'website-design': { cat: 'Website', media: { mock: 'Websites' }, work: [],
      gets: ['A site that opens fast on any phone', 'WhatsApp, call and enquiry buttons on every page', 'Pages Google can read and rank'],
      steps: [['Map', 'The pages and what each must do'], ['Design', 'A look that matches your brand'], ['Build', 'Fast, phone-first, with your content'], ['Launch', 'Domain, Google setup and handover']],
      faq: [['Do you write the content?', 'Yes. We can write it, or polish what you have.'], ['Can I update it myself?', 'Yes. We set it up so simple changes are easy, or we do them for you.'], ['Do you handle domain and hosting?', 'Yes. We can set both up in your name.']] },
    'online-advertising': { cat: 'Performance', media: { img: 'assets/work/footwear-sandals.webp' }, work: ['retail', 'cafes'],
      gets: ['Ads shown to people near you who are likely to buy', 'Every rupee tracked to calls, chats or visits', 'Weekly results you can understand'],
      steps: [['Audit', 'Your offer, area and budget'], ['Create', 'Ad designs and short videos'], ['Launch', 'Targeting, tracking and budget split'], ['Improve', 'Weekly changes to cut waste']],
      faq: [['What budget do I need?', 'It depends on your area and goal. We suggest a starting budget in your plan.'], ['Which platforms?', 'Google, Instagram and Facebook. We pick based on where your customers are.'], ['Is the ad budget included in your fee?', 'No. Ad spend is paid to the platform; our fee covers the work.']] },
    'customer-enquiries-and-follow-ups': { cat: 'Performance', media: { img: 'assets/work/footwear-boots.webp' }, work: ['retail', 'healthcare'],
      gets: ['Every enquiry answered quickly', 'One list of every lead and where it came from', 'Fewer customers lost after the first call'],
      steps: [['Capture', 'Forms and WhatsApp set up to collect leads'], ['Respond', 'Quick calls and messages to each enquiry'], ['Track', 'A simple list (CRM) of every lead'], ['Report', 'A weekly view of enquiries and results']],
      faq: [['Do you call customers for us?', 'Yes, if you want. Or we set it up so your team can.'], ['Which tools do you use?', 'Simple ones: WhatsApp Business, Google Sheets or a CRM if you have one.'], ['Will it work with my ads?', 'Yes. It works best together with online advertising.']] },
    'photos-videos-and-reels': { cat: 'Video production', media: { video: 'assets/work/r4.mp4', img: 'assets/work/r4.webp' }, work: ['cafes', 'retail', 'healthcare'],
      gets: ['Reels made to stop the scroll', 'Photos that make your product look its best', 'Content edited and ready to post'],
      steps: [['Idea', 'Hooks and a shot list for your brand'], ['Shoot', 'On location, phone or cinema camera'], ['Edit', 'Cuts, captions, music and colour'], ['Deliver', 'Files sized for every platform']],
      faq: [['Phone or professional camera?', 'Both. Phone for fast, everyday reels; cinema cameras for ads and films.'], ['Do you provide models?', 'We can arrange models and props on request.'], ['How fast is delivery?', 'We agree the timeline before the shoot.']] },
    'start-selling-online': { cat: 'Website', media: { img: 'assets/work/footwear-boots.webp' }, work: ['retail'],
      gets: ['Product photos that sell', 'Listings written to be found', 'A store or marketplace ready to take orders'],
      steps: [['Choose', 'The right marketplace or your own store'], ['Shoot', 'Clean product photos and videos'], ['List', 'Titles, descriptions and prices'], ['Go live', 'Store setup, checks and launch']],
      faq: [['Which marketplaces?', 'Amazon, Flipkart, Meesho, or your own online store.'], ['Can you shoot many products?', 'Yes. We plan the shoot so large catalogues are quick.'], ['Do you run ads for the store?', 'Yes, together with online advertising.']] },
    'brochures-and-print-design': { cat: 'Content creation', media: { img: 'assets/work/hospital-post.webp' }, work: ['healthcare', 'cafes'],
      gets: ['Print that looks as good as your work', 'Menus, brochures and banners in one style', 'Files ready for any printer'],
      steps: [['Brief', 'What it is for and where it goes'], ['Design', 'Layout, images and copy'], ['Proof', 'Changes until you are happy'], ['Print-ready', 'Final files for your printer']],
      faq: [['Do you print as well?', 'We can arrange printing, or send files to your printer.'], ['Can you write the text?', 'Yes, in English and Telugu.'], ['Hoardings and banners?', 'Yes, any size.']] },
    'business-marketing-plan': { cat: 'Brand strategy', media: { img: 'assets/work/cafe-coffee.webp' }, work: [],
      gets: ['Clarity on where to spend and where to stop', 'A plan sized to your budget', 'Monthly steps your team can follow'],
      steps: [['Review', 'Your business, customers and competitors'], ['Choose', 'The channels that suit you'], ['Plan', 'A simple month-by-month plan'], ['Support', 'We can run it with you, or hand it over']],
      faq: [['Is this only for big businesses?', 'No. Small and new businesses benefit the most.'], ['What do I get at the end?', 'A clear written plan with priorities and budget.'], ['Can you carry out the plan?', 'Yes. Every part of it is a service we offer.']] },
    'seo-and-local-search': { cat: 'SEO & local search', media: { mock: 'SEO' }, work: ['healthcare', 'cafes'],
      gets: ['Your business on Google Maps with the right details', 'More calls from “near me” searches', 'A monthly view of where you rank'],
      steps: [['Check', 'Where you appear today, and competitors'], ['Fix', 'Google Business Profile, listings and site basics'], ['Grow', 'Reviews, posts and local pages'], ['Report', 'Rankings and calls, every month']],
      faq: [['How long until results?', 'Local changes often show within weeks; steady growth takes a few months.'], ['Do I need a website?', 'It helps a lot. We can build one if you need it.'], ['Can you get us more reviews?', 'We set up simple ways to ask happy customers. We never post fake reviews.']] }
  };

  const occDetail = {
    'instant-reels': { media: { video: 'assets/work/r6.mp4', img: 'assets/work/r6.webp' }, cover: ['Reels shot on the latest phones', 'Same-day or next-day edits', 'Trending formats and music', 'Vertical, ready for Instagram'], gets: ['Fast turnaround', 'Affordable, from ₹1,699 + GST', 'Content you can post right away'] },
    'weddings-and-functions': { cover: ['Engagement, haldi, mehendi, sangeeth, wedding', 'Candid and traditional photos', 'Cinematic film and highlight reels', 'Drone on request'], gets: ['Every ceremony covered', 'A film you will rewatch', 'Reels to share the same week'] },
    'birthdays-and-parties': { cover: ['Birthdays and house parties', 'Family photos and candids', 'Short reels of the best moments', 'Decor and cake details'], gets: ['Stress-free coverage', 'Photos for the family album', 'Reels for social media'] },
    'store-launches': { media: { video: 'assets/work/f2-loop.mp4', img: 'assets/work/f2.webp' }, cover: ['Ribbon cutting and guests', 'Store walkthrough', 'Offer and product highlights', 'Launch-day reels'], gets: ['Buzz on opening day', 'Content for ads after launch', 'Photos of the team and space'] },
    'commercial-and-brand-shoots': { media: { video: 'assets/work/f1.mp4', img: 'assets/work/f1.webp' }, cover: ['Brand films and ads', 'Model and lifestyle shoots', 'Scripts and storyboards', 'Cinema cameras and lighting'], gets: ['A film that sells the brand', 'Cut-downs for every platform', 'Stills from the same shoot'] },
    'product-photography': { media: { img: 'assets/work/footwear-sandals.webp' }, cover: ['White-background catalogue photos', 'Lifestyle and styled shots', 'Short product videos', 'Marketplace-ready sizes'], gets: ['Products that look their best', 'Photos ready for listings', 'One look across the catalogue'] },
    'corporate-events': { cover: ['Conferences and seminars', 'Launches and award nights', 'Speaker and stage coverage', 'Same-day highlight reel'], gets: ['A record of the day', 'Content for LinkedIn and press', 'Highlights to share fast'] },
    'sports-coverage': { cover: ['Cricket, pickleball and leagues', 'Match highlights and player reels', 'Action photos', 'Live-day social content'], gets: ['Every key moment', 'Reels for teams and sponsors', 'Photos for players'] },
    'real-estate': { cover: ['Property walkthrough videos', 'Interior and exterior photos', 'Drone views on request', 'Reels for listings'], gets: ['Listings that stand out', 'Fewer wasted site visits', 'Content for ads'] },
    'movie-promotions': { cover: ['Promo reels and teasers', 'Event and press-meet coverage', 'Behind-the-scenes content', 'Fast edits for release week'], gets: ['Buzz before release', 'Content for every platform', 'Quick turnaround'] }
  };

  const indDetail = {
    'hospitals-and-clinics': { media: { video: 'assets/work/h2.mp4', img: 'assets/work/h2.webp' }, work: ['healthcare'], challenges: ['Patients search on Google before they call', 'Trust matters more than offers', 'Health content must stay accurate and within the rules'] },
    'retail-stores-and-brands': { media: { video: 'assets/work/f2-loop.mp4', img: 'assets/work/f2.webp' }, work: ['retail'], challenges: ['Footfall depends on being seen nearby', 'Offers need to reach people fast', 'Online shoppers compare before visiting'] },
    'hotels-restaurants-and-cafes': { media: { video: 'assets/work/r3.mp4', img: 'assets/work/r3.webp' }, work: ['cafes'], challenges: ['People choose with their eyes first', 'New places open every week', 'Reviews and Maps decide where people go'] },
    'schools-and-colleges': { media: {}, work: [], challenges: ['Admissions come in a short season', 'Parents compare many options', 'Results and facilities must be shown clearly'] },
    'factories-and-industrial-businesses': { media: {}, work: [], challenges: ['Big buyers check you online first', 'Old photos make strong businesses look small', 'Complex products need simple explanations'] },
    'online-stores-and-brands': { media: { img: 'assets/work/footwear-boots.webp' }, work: ['retail'], challenges: ['Buyers scroll past weak photos', 'Listings must be found in search', 'Ads costs rise without good creative'] },
    'new-businesses-and-startups': { media: {}, work: [], challenges: ['You get one chance at a first impression', 'Budgets are tight', 'Too many choices on where to start'] }
  };

  // Client logos (shared by the client with permission to show)
  const clients = [
    ['Rapport', 'rapport'], ['Kava Café', 'kava-cafe'], ['Bread Box', 'bread-box'], ['Asram Hospitals', 'asram'], ['Sandhya Eye Hospitals', 'sandhya-eye-hospitals'],
    ['Popular Shoe Mart', 'popular-shoe-mart'], ['Rusted Spoon', 'rusted-spoon'], ['Mohan', 'mohan'], ['Laila Group', 'laila-group'], ['Allchem', 'allchem'],
    ['Profit Shoe Company', 'profit-shoe-company'], ['Visudha Ayurveda', 'visudha-ayurveda'], ['Cinderella Laundry & Dry Cleaners', 'cinderella-laundry']
  ].map(([name, f]) => ({ name, logo: `assets/clients/${f}.webp` }));

  // The six things we do (home page). slug = the service page each one opens.
  const categories = [
    { label: 'Performance', services: ['Online Advertising', 'Customer Enquiries & Follow-ups'], title: 'Ads that bring customers.', line: 'Google, Instagram and Facebook ads, tracked to every enquiry.', slug: 'online-advertising', img: 'assets/work/footwear-sandals.webp' },
    { label: 'Video production', services: ['Photos, Videos & Reels'], title: 'Reels people stop for.', line: 'Shoots, edits and reels for your brand.', slug: 'photos-videos-and-reels', video: 'assets/work/r6.mp4', img: 'assets/work/r6.webp' },
    { label: 'Content creation', services: ['Social Media Management', 'Brochures & Print Design'], title: 'Posts that look the part.', line: 'Monthly content and posting, done for you.', slug: 'social-media-management', img: 'assets/work/cafe-paneer.webp' },
    { label: 'Brand strategy', services: ['Logo & Branding', 'Business Marketing Plan'], title: 'A brand people remember.', line: 'Logo, look and message that fit together.', slug: 'logo-and-branding', img: 'assets/work/cafe-cake.webp' },
    { label: 'Website', services: ['Website Design', 'Start Selling Online'], title: 'A website that gets calls.', line: 'Fast sites with WhatsApp and call buttons.', slug: 'website-design', mock: 'Websites' },
    { label: 'SEO & local search', services: ['SEO & Local Search'], title: 'Be found on Google and Maps.', line: 'Rank for the searches near you.', slug: 'seo-and-local-search', mock: 'SEO' }
  ];

  // Real client work, hosted on this site so it plays instantly.
  const clientReels = [
    ['f2', 'retail', 'Store promotion'], ['r3', 'cafes', 'Café reel'], ['h2', 'healthcare', 'Doctor talk'], ['r4', 'cafes', 'Kitchen story'],
    ['f1', 'retail', 'Brand showcase'], ['h3', 'healthcare', 'Patient story'], ['r6', 'cafes', 'Café walkthrough'], ['h1', 'healthcare', 'Eye care tips'],
    ['r2', 'cafes', 'Food reel'], ['h4', 'healthcare', 'Health awareness'], ['r5', 'cafes', 'Drinks reel'], ['r1', 'cafes', 'Menu reel']
  ].map(([f, category, title], i) => ({ id: 'cw-' + f, kind: 'reel', category, title, video: `assets/work/${f}.mp4`, poster: `assets/work/${f}.webp`, order: -100 + i, visible: true, featured: true, client: true }));
  const clientPhotos = [
    ['cafe-nachos', 'Cafés & restaurants'], ['footwear-boots', 'Retail & footwear'], ['cafe-coffee', 'Cafés & restaurants'], ['hospital-post', 'Hospitals'], ['cafe-cake', 'Cafés & restaurants'], ['footwear-sandals', 'Retail & footwear']
  ].map(([f, label]) => ({ img: `assets/work/${f}.webp`, label }));

  /* ---------- Films ---------- */
  // reelCategory links each occasion to the reels shown on its page.
  const occasions = [
    { name: 'Instant Reels', title: 'QUICK\nREELS.', work: 'Phone-shot reels, ready fast', reelCategory: 'instant', form: 'Instant Reel', icon: 'social' },
    { name: 'Weddings & Functions', title: 'ALL THE\nFEELS.', work: 'Weddings, engagements, haldi, sangeeth', reelCategory: 'weddings', form: 'Wedding / Engagement / Function', icon: 'rings' },
    { name: 'Birthdays & Parties', title: 'KEEP THE\nMOMENT.', work: 'Birthdays, house parties, family events', reelCategory: 'celebrations', form: 'Birthday / Party', icon: 'cake' },
    { name: 'Store Launches', title: 'OPEN\nBIG.', work: 'Opening day reels and photos', reelCategory: 'store', form: 'Store Launch', icon: 'store' },
    { name: 'Commercial & Brand Shoots', title: 'SHOW\nTHE BRAND.', work: 'Brand films, ads and model shoots', reelCategory: 'brand', form: 'Commercial / Brand Shoot', icon: 'camera' },
    { name: 'Product Photography', title: 'SHOW\nTHE DETAIL.', work: 'Product photos and videos', reelCategory: 'photography', form: 'Product Photography', icon: 'product' },
    { name: 'Corporate Events', title: 'MAKE IT\nCOUNT.', work: 'Conferences, launches, award nights', reelCategory: 'corporate', form: 'Corporate Event', icon: 'mic' },
    { name: 'Sports Coverage', title: 'GAME\nON.', work: 'Cricket, pickleball and league days', reelCategory: 'sports', form: 'Sports Event', icon: 'sports' },
    { name: 'Real Estate', title: 'EVERY\nANGLE.', work: 'Property walkthroughs and photos', reelCategory: 'realestate', form: 'Real Estate', icon: 'house' },
    { name: 'Movie Promotions', title: 'NOW\nSHOWING.', work: 'Promo reels for film releases', reelCategory: 'movies', form: 'Movie Promotion', icon: 'clapper' }
  ].map((o) => ({ ...o, slug: slug(o.name) }));

  const shootIntro = {
    'sports-coverage': 'Cricket, pickleball and league coverage: reels, photos, highlights.',
    _default: 'Coverage made for your occasion.'
  };

  const packages = {
    instant: {
      'Instant Packages': [
        { tag: 'SOCIAL-FIRST', title: 'Quick Shoot', price: '₹1,699', suffix: 'onwards + GST', desc: 'One reel or quick moment.', features: ['Short coverage', 'iPhone, social-first', 'Reel or clips'], popular: false },
        { tag: 'FLEXIBLE COVERAGE', title: 'Half Day', price: '₹3,999', suffix: 'onwards + GST', desc: 'Up to half a day of coverage.', features: ['Half-day window', 'Reels and highlights', 'Any format'], popular: true },
        { tag: 'EVENTS & ACTIVATIONS', title: 'Event Highlights', price: 'Custom quote', suffix: '', desc: 'Launches, parties, community events.', features: ['Event coverage', 'Reels or highlights', 'Hours scoped'], popular: false }
      ],
      'Business Packages': [
        { tag: 'BRAND EVENTS', title: 'Launch & Event Coverage', price: 'Custom quote', suffix: '', desc: 'Launches, exhibitions, activations.', features: ['Brand shot list', 'Event reels', 'Interviews on request'], popular: true },
        { tag: 'PRODUCT CONTENT', title: 'Product Reel', price: 'Custom quote', suffix: '', desc: 'Short product content for social and stores.', features: ['Product capture', 'Vertical and square', 'Priced per product'], popular: false }
      ],
      'Wedding & Celebrations': [
        { tag: 'ONE EVENT', title: 'Wedding Essential', price: 'Custom quote', suffix: '', desc: 'Reels from one key event.', features: ['One event', 'Social-ready reels', 'Family moments'], popular: false },
        { tag: 'MULTI-EVENT', title: 'Wedding Silver', price: 'Custom quote', suffix: '', desc: 'Reels across several functions.', features: ['Multiple functions', 'Edited reels', 'Short clips'], popular: false },
        { tag: 'EXTENDED COVERAGE', title: 'Wedding Gold', price: 'Custom quote', suffix: '', desc: 'More events, more moments.', features: ['Multiple events', 'Wider coverage', 'Highlights and edits'], popular: true },
        { tag: 'COMPLETE EXPERIENCE', title: 'Wedding Platinum', price: 'Custom quote', suffix: '', desc: 'The full celebration.', features: ['Multi-day coverage', 'Custom reel mix', 'Extra creators'], popular: false }
      ],
      'Sports Leagues': [
        { tag: 'SINGLE MATCH', title: 'Match Highlights', price: 'Custom quote', suffix: '', desc: 'Quick content from one match.', features: ['Match action', 'Key moments', 'Social reels'], popular: false },
        { tag: 'TOURNAMENT', title: 'League Coverage', price: 'Custom quote', suffix: '', desc: 'Every fixture, every match day.', features: ['Fixture plan', 'Match-day highlights', 'Players and sponsors'], popular: true },
        { tag: 'SOCIAL ENGAGEMENT', title: 'Player & Team Reels', price: 'Custom quote', suffix: '', desc: 'Player, team and sponsor stories.', features: ['Player content', 'Interviews on request', 'Vertical edits'], popular: false }
      ]
    },
    professional: {
      'Brand & Business': [
        { tag: 'CAMPAIGN READY', title: 'Brand Shoot', price: 'Custom quote', suffix: '', desc: 'Cinema-camera shoot for your campaign.', features: ['Shot planning', 'Pro camera setup', 'Edit and grade'], popular: true },
        { tag: 'PRODUCT & COMMERCE', title: 'Product Commercial', price: 'Custom quote', suffix: '', desc: 'Premium product photos and video.', features: ['Studio or location', 'Lighting design', 'Campaign formats'], popular: false },
        { tag: 'EVENT FILM', title: 'Corporate Film', price: 'Custom quote', suffix: '', desc: 'Films for company milestones.', features: ['Pro production', 'Interviews and events', 'Short or long film'], popular: false }
      ],
      'Wedding & Luxe': [
        { tag: 'CINEMATIC WEDDING', title: 'Signature Wedding Film', price: 'Custom quote', suffix: '', desc: 'Cinematic wedding film.', features: ['Cinema cameras', 'Story-led edit', 'Multi-event crew'], popular: true },
        { tag: 'PRE-WEDDING', title: 'Pre-Wedding Film', price: 'Custom quote', suffix: '', desc: 'Concept film for the couple.', features: ['Creative concept', 'Location and lighting', 'Music and edit'], popular: false }
      ],
      'Sports & Events': [
        { tag: 'LEAGUE FILM', title: 'Sports Documentary', price: 'Custom quote', suffix: '', desc: 'Match-day stories and league recaps.', features: ['Cinema coverage', 'Multi-camera', 'Interviews'], popular: true },
        { tag: 'LIVE EVENTS', title: 'Event Highlight Film', price: 'Custom quote', suffix: '', desc: 'Highlight films for concerts and events.', features: ['Crew by scale', 'Pro audio', 'Cinematic edit'], popular: false }
      ]
    }
  };

  /* ---------- Reels ----------
   * id        the code in the Instagram link: instagram.com/reel/<id>/
   * kind      'reel' or 'p' (photo post)
   * category  one of the keys in reelCategories
   * chapter   for weddings: the ceremony, used by the wedding constellation
   * video     optional MP4 you host (e.g. 'assets/reels/haldi.mp4'). Shows a play
   *           button; plays in the card and full screen. Always works.
   * poster    optional cover image for the video (e.g. 'assets/reels/haldi.jpg')
   * embed     false = Instagram won't let this reel play outside its app
   *           (checked 6 Nov 2026). It stays hidden until a video file is added.
   */
  const reelCategories = {
    cafes: 'Cafés & restaurants',
    retail: 'Retail & footwear',
    healthcare: 'Hospitals & clinics',
    latest: 'Latest',
    featured: 'Featured',
    weddings: 'Weddings',
    sports: 'Sports',
    store: 'Store launches',
    brand: 'Model & brand shoots',
    automotive: 'Automotive',
    movies: 'Movie promotions',
    photography: 'Photography',
    celebrations: 'Celebrations',
    realestate: 'Real estate',
    corporate: 'Corporate'
  };

  const reels = [
    { id: 'DeefV69P6ei', embed: false, kind: 'reel', category: 'featured', title: 'Featured reel', featured: true },
    { id: 'Dc6VVI4JGmp', kind: 'reel', category: 'weddings', chapter: 'Engagement', title: 'Engagement', featured: true },
    { id: 'Dc7pyMAJFdG', embed: false, kind: 'reel', category: 'weddings', chapter: 'Bride to be', title: 'Bride to be' },
    { id: 'Dc6WiDMpMnn', embed: false, kind: 'reel', category: 'weddings', chapter: 'Pasupu', title: 'Pasupu' },
    { id: 'DdEelL3pEOE', kind: 'reel', category: 'weddings', chapter: 'Haldi', title: 'Haldi', featured: true },
    { id: 'DVU5kgLid40', kind: 'reel', category: 'weddings', chapter: 'Haldi', title: 'Haldi' },
    { id: 'DdG7Y3rJE0S', kind: 'reel', category: 'weddings', chapter: 'Mehendi', title: 'Mehendi', featured: true },
    { id: 'DdBMfjGpCKf', embed: false, kind: 'reel', category: 'weddings', chapter: 'Sangeeth', title: 'Sangeeth', featured: true },
    { id: 'Dc-h4-kJ2fp', kind: 'reel', category: 'weddings', chapter: 'Sangeeth', title: 'Sangeeth' },
    { id: 'DdLTdmYJFEd', kind: 'reel', category: 'weddings', chapter: 'Pellikoduku', title: 'Pellikoduku', featured: true },
    { id: 'DaUmKTFylJp', kind: 'reel', category: 'sports', title: 'Sporting event', featured: true },
    { id: 'DetXGpUvQKu', embed: false, kind: 'reel', category: 'sports', title: 'Sporting event' },
    { id: 'DSCLLhLkyjB', kind: 'reel', category: 'sports', title: 'Sporting event' },
    { id: 'DUznJNIjxK5', kind: 'reel', category: 'store', title: 'Store launch', featured: true },
    { id: 'DUupmqJE8yE', kind: 'reel', category: 'store', title: 'Store launch' },
    { id: 'DWWQ69ykytz', kind: 'reel', category: 'brand', title: 'Model shoot', featured: true },
    { id: 'DUaqGPkk5_a', embed: false, kind: 'reel', category: 'automotive', title: 'Car shoot', featured: true },
    { id: 'DaXpjSng9n4', kind: 'reel', category: 'movies', title: 'Movie promotion', featured: true },
    { id: 'DerXr-dgfj-', kind: 'p', category: 'photography', title: 'Photography', featured: true }
  ].map((r, i) => ({ order: i + 1, visible: true, featured: false, video: '', poster: '', ...r }));

  // The order the wedding constellation is drawn in.
  const weddingChapters = ['Engagement', 'Bride to be', 'Pasupu', 'Haldi', 'Mehendi', 'Sangeeth', 'Pellikoduku'];

  const jobs = [
    { title: 'Graphic Designer', location: '', type: '', description: 'Details coming soon.', active: false },
    { title: 'Content Writer', location: '', type: '', description: 'Details coming soon.', active: false },
    { title: 'Video Editor', location: '', type: '', description: 'Details coming soon.', active: false },
    { title: 'Marketing Operations', location: '', type: '', description: 'Details coming soon.', active: false },
    { title: 'Internship & Trainee', location: '', type: '', description: 'Details coming soon.', active: false }
  ];

  const faqs = [
    ['Does sending an enquiry book my date?', 'No. We first check availability and send you the price. Your date is booked only after you confirm.'],
    ['Are the prices final?', 'Prices shown are starting prices plus GST. Your final price depends on hours, location and what you need.'],
    ['I have not fixed my date or venue yet. Can I still ask?', 'Yes. Send what you know and we will help you plan.'],
    ['Do you charge for travel?', 'Travel outside the city may be extra. We tell you before you book.'],
    ['Can I get help with more than one marketing service?', 'Yes. Pick everything you need in one request, or ask us to suggest the right mix.'],
    ['How fast do you reply?', 'Usually the same day. Requests after 4 PM get a call the next day.']
  ];

  // Films priority defaults; the Sheet's Settings tab overrides these.
  const settings = { superUrgentMaxDays: 2, priorityMaxDays: 5 };

  return { slug, svcDetail, occDetail, indDetail, categories, clientReels, clientPhotos, services, needs, whyUs, helpList, labWork, process, challenges, industries, startupStages, projects, occasions, shootIntro, packages, reelCategories, reels, weddingChapters, jobs, faqs, settings, testimonials, clients };
})();
