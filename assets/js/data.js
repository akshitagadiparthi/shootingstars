/*
 * Site content.
 *
 * Reels, jobs and packages below are fallbacks. The Google Sheet's "Reels",
 * "Jobs" and "Packages" tabs replace them live.
 */
window.SS_DATA = (function () {
  const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  /* ---------- Marketing Labs ---------- */
  const services = [
    ['Brand Identity', 'A brand people recognise and trust.', 'Mixed messages and visuals confuse customers.', 'Strategy, identity, messaging, guidelines.'],
    ['Social Media', 'Consistent, on-brand social channels.', 'Irregular posting erodes trust.', 'Strategy, calendars, design, video, management.'],
    ['Websites', 'A site that turns visitors into enquiries.', 'A dated site loses customers.', 'UX, design, build, conversion.'],
    ['Performance Marketing', 'Ads tied to business goals.', 'Untracked spend can’t improve.', 'Planning, creative testing, landing pages, reports.'],
    ['Lead Generation & Calling', 'Faster replies to every enquiry.', 'Slow follow-up loses leads.', 'Lead handling, calling, CRM, reports.'],
    ['Content Production', 'Content made for where it runs.', 'Pretty assets alone don’t sell.', 'Photo, video, reels, campaigns.'],
    ['E-commerce Onboarding', 'Products ready to sell online.', 'Weak listings lose buyers.', 'Product shoots, listings, catalogues.'],
    ['Print & Brochures', 'Print that matches your brand.', 'Inconsistent print looks unprofessional.', 'Brochures, profiles, print-ready files.'],
    ['Growth Strategy', 'Clear, repeatable growth.', 'No measurement, no plan.', 'Audits, positioning, channels, tracking.']
  ].map(([name, intro, problem, output]) => ({ name, slug: slug(name), intro, problem, output }));

  const labWork = [
    { service: 'Brand Identity', client: 'Example · Premium brand launch', title: 'BUILT TO\nSTAND OUT.', work: 'Brand positioning & identity exploration', tags: ['Brand strategy', 'Visual identity', 'Design'], group: 'strategy' },
    { service: 'Social Media', client: 'Example · Healthcare brand', title: 'STORIES\nTHAT STICK.', work: 'Social content for a healthcare audience', tags: ['Social media', 'Content planning', 'Creative'], group: 'content' },
    { service: 'Websites', client: 'Example · Hospitality business', title: 'A BETTER\nFIRST CLICK.', work: 'Website UX and digital presence', tags: ['Website', 'UI/UX', 'Content'], group: 'content' },
    { service: 'Performance Marketing', client: 'Example · Consumer business', title: 'TURN\nATTENTION.', work: 'Performance-led campaign concept', tags: ['Performance', 'Ads', 'Analytics'], group: 'growth' },
    { service: 'Lead Generation & Calling', client: 'Example · Clinic enquiry journey', title: 'DON’T MISS\nTHE LEAD.', work: 'Lead follow-up and enquiry management', tags: ['Lead generation', 'Calling', 'CRM'], group: 'growth' },
    { service: 'Growth Strategy', client: 'Example · Emerging retail brand', title: 'NEXT\nMOVE.', work: 'Business growth and go-to-market planning', tags: ['Strategy', 'Research', 'Growth'], group: 'strategy' }
  ];

  const process = [
    ['01 · DISCOVER', 'Share the challenge', 'Who are you missing, and why?'],
    ['02 · PLAN', 'Pick the right mix', 'Channels, content, production.'],
    ['03 · EXECUTE', 'Make it', 'Strategy and crew, one brief.'],
    ['04 · IMPROVE', 'Measure', 'Track leads and results.']
  ];

  const challenges = [
    { title: 'Visibility & trust', lead: 'Get found. Get believed.', body: 'Brand, website, photos, social, brochures.', cta: 'Talk visibility ↗', service: 'Brand Identity' },
    { title: 'Demand & conversion', lead: 'Turn interest into enquiries.', body: 'Ads, landing pages, lead handling, growth plans.', cta: 'Talk leads ↗', service: 'Performance Marketing' }
  ];

  const industries = [
    ['Healthcare', 'Patient trust and visibility.'],
    ['Retail & Consumer', 'Stores and products that sell.'],
    ['Hospitality & Travel', 'Get discovered. Get booked.'],
    ['Education', 'Stand out at admissions.'],
    ['Manufacturing & B2B', 'Credibility for long sales cycles.'],
    ['E-commerce & D2C', 'Better listings, more conversions.'],
    ['Startups & Emerging Businesses', 'From idea to traction.']
  ].map(([name, intro]) => ({ name, slug: slug(name), intro }));

  const startupStages = [
    ['Idea & Validation', 'Research, positioning, test landing pages.'],
    ['MVP', 'Messaging, demos, first users.'],
    ['Initial Launch', 'Launch plan, creative, website, video.'],
    ['Growth', 'Ads, tracking, retention.']
  ];

  const projects = [
    { title: 'Healthcare brand presence', type: 'labs', industry: 'Healthcare', desc: 'Trust and visibility', tags: ['Social Media', 'Content Production', 'Growth Strategy'] },
    { title: 'Retail store launch', type: 'films', industry: 'Retail & Consumer', desc: 'Launch reel and store coverage', tags: ['Instant — iPhone', 'Store Launch'] },
    { title: 'Consumer product campaign', type: 'both', industry: 'Retail & Consumer', desc: 'Campaign and production', tags: ['Brand Identity', 'Content Production', 'Performance Marketing'] },
    { title: 'Sports league coverage', type: 'films', industry: 'Sports', desc: 'League reels and match days', tags: ['Instant — iPhone', 'Sports Leagues'] },
    { title: 'B2B brand storytelling', type: 'both', industry: 'Manufacturing & B2B', desc: 'Brand film and digital', tags: ['Content Production', 'Growth Strategy', 'Professional'] },
    { title: 'MVP product launch', type: 'labs', industry: 'Startups & Emerging Businesses', desc: 'Positioning, landing page, launch', tags: ['Websites', 'Brand Identity', 'Performance Marketing'] }
  ].map((p) => ({ ...p, slug: slug(p.title) }));

  /* ---------- Films ---------- */
  // reelCategory links each occasion to the reels shown on its page.
  const occasions = [
    { name: 'Store Launch', title: 'OPEN\nBIG.', work: 'Store opening reels & event highlights', reelCategory: 'store', form: 'Store / Product Launch' },
    { name: 'Brand & Product', title: 'SHOW\nTHE DETAIL.', work: 'Brand film and product photography', reelCategory: 'brand', form: 'Brand & Product Shoot' },
    { name: 'Weddings & Functions', title: 'ALL THE\nFEELS.', work: 'Celebration highlights and candid moments', reelCategory: 'weddings', form: 'Wedding / Function' },
    { name: 'Sports Leagues', title: 'GAME\nON.', work: 'Pickleball, cricket and multi-day sports coverage', reelCategory: 'sports', form: 'Sports League — Other' },
    { name: 'Real Estate', title: 'EVERY\nANGLE.', work: 'Walkthrough video and property stills', reelCategory: 'realestate', form: 'Real Estate' },
    { name: 'Corporate Events', title: 'MAKE IT\nCOUNT.', work: 'Corporate event production and reels', reelCategory: 'corporate', form: 'Corporate / Concert' },
    { name: 'Movie Promotions', title: 'NOW\nSHOWING.', work: 'Promotional reels for film releases and events', reelCategory: 'movies', form: 'Other / Not Sure' },
    { name: 'Birthday & Parties', title: 'KEEP THE\nMOMENT.', work: 'Birthday and party highlights', reelCategory: 'celebrations', form: 'Birthday / House Party' }
  ].map((o) => ({ ...o, slug: slug(o.name) }));

  const shootIntro = {
    'sports-leagues': 'Pickleball, cricket and league coverage: reels, photos, highlights.',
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
    ['Does sending a request book my shoot?', 'No. We confirm date, crew and price first.'],
    ['Are Instant prices final?', 'No. They are starting prices. Final quote depends on the brief.'],
    ['Can I pick several marketing services?', 'Yes. Select all that apply in one brief.'],
    ['Can I freelance while employed?', 'Yes, if your employer allows it.']
  ];

  // Films priority defaults; the Sheet's Settings tab overrides these.
  const settings = { superUrgentMaxDays: 2, priorityMaxDays: 5 };

  return { slug, services, labWork, process, challenges, industries, startupStages, projects, occasions, shootIntro, packages, reelCategories, reels, weddingChapters, jobs, faqs, settings };
})();
