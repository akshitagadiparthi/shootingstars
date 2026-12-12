/*
 * Site settings. This is the only file you need to edit to go live.
 *
 * API_URL   The Google Apps Script web-app URL (ends in /exec).
 *           See README.md › "Connect the Google Sheet". Leave empty until then:
 *           forms will offer WhatsApp/email instead of failing silently.
 * WHATSAPP  Business WhatsApp number in international format, digits only
 *           (e.g. "919876543210"). Leave empty to hide WhatsApp buttons.
 * PHONE     Number for "Call us" buttons, as people should dial it (e.g. "+91 98765 43210").
 * EMAIL     Public enquiries address shown on Contact and used as a fallback.
 * LOCATION  Where you are based, shown in the hero, footer and Contact (e.g. "Vijayawada, Andhra Pradesh").
 * CITIES    The cities you work in, shown in the hero, footer and Contact.
 * AREAS     Extra cities you work in, shown on Contact and About (e.g. ['Vijayawada', 'Guntur', 'Hyderabad']).
 * ADDRESS   Office address, if you want it shown. Leave empty to hide.
 * TELUGU    true = show "We speak Telugu" next to the contact options.
 * Anything left empty is simply not shown.
 * HERO_VIDEO The reel that plays by itself at the top of the home page.
 *           Instagram does not allow its player to start on its own, so this
 *           must be an MP4 file. Put it at assets/reels/hero.mp4 (see
 *           assets/reels/README.md). Until the file exists, the home page shows
 *           the first featured Instagram reel with a play button instead.
 */
window.SS_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycby7Z5wXNlRXPAhnOtiqM_Pd0w0Q0BaTpTzPhWzUjFV3yC680aqfsvCJnjWRwZ9k9iYzEQ/exec',
  WHATSAPP: '',
  PHONE: '',
  EMAIL: '',
  LOCATION: '',
  AREAS: [],
  CITIES: ['Vijayawada', 'Hyderabad', 'Vizag', 'Bangalore'],
  ADDRESS: '',
  TELUGU: false,
  INSTAGRAM_FILMS: 'https://www.instagram.com/shootingstars_films/',
  INSTAGRAM_LABS: 'https://www.instagram.com/shootingstars_marketinglabs/',
  COMPANY: 'Shooting Stars Media Pvt. Ltd.',
  NUDGE_SECONDS: 60,
  HERO_VIDEO: 'assets/reels/hero.mp4',
  HERO_POSTER: 'assets/reels/hero.webp',
  // How long the browser keeps live content (reels, packages, jobs) before asking again.
  CONTENT_CACHE_MINUTES: 5
};
