const fs = require('fs');
const translations = require('../translations.js');

// 1. Tag the 5 "Call to Book: +91 63813 97636" links in index.html
let idxHtml = fs.readFileSync('index.html', 'utf8');
idxHtml = idxHtml.replace(
  /<a class="price-link-sub" href="tel:\+916381397636" data-track="pricing_call">Call to Book: \+91 63813 97636<\/a>/g,
  '<a class="price-link-sub" href="tel:+916381397636" data-track="pricing_call" data-i18n="price_call_prefix">Call to Book: +91 63813 97636</a>'
);
fs.writeFileSync('index.html', idxHtml, 'utf8');

// 2. Also reuse existing keys across all 13 subpages where exact innerHTML/text matches
const subpages = [
  'rooms/index.html',
  'homestay-near-isha-yoga-center/index.html',
  'rooms-near-adiyogi/index.html',
  'budget-stay-isha/index.html',
  'location/index.html',
  '404.html',
  'blog/index.html',
  'blog/budget-stay-near-isha-yoga-center/index.html',
  'blog/where-to-stay-near-adiyogi/index.html',
  'blog/rooms-near-isha-yoga-center/index.html',
  'blog/family-stay-near-isha-yoga-center/index.html',
  'blog/semmedu-travel-guide/index.html',
  'blog/isha-yoga-center-visitor-accommodation-guide/index.html'
];

const commonReplacements = [
  ['<span>330/1, NGR Street, Semmedu</span>', '<span data-i18n="addr_line1">330/1, NGR Street, Semmedu</span>'],
  ['<span>Coimbatore, Tamil Nadu 641114</span>', '<span data-i18n="addr_line2">Coimbatore, Tamil Nadu 641114</span>'],
  ['>WhatsApp →</a>', ' data-i18n="hero_whatsapp">WhatsApp <span>→</span></a>'],
  ['>Call to Book: +91 63813 97636</a>', ' data-i18n="price_call_prefix">Call to Book: +91 63813 97636</a>'],
  ['>Book This Stay</a>', ' data-i18n="price_btn_book">Book This Stay</a>'],
  ['>Book This Room</a>', ' data-i18n="room_btn_book">Book This Room</a>'],
  ['>Per 24-hour stay</span>', ' data-i18n="price_per_24h">Per 24-hour stay</span>'],
  ['>1 Guest</span>', ' data-i18n="price_guest_1">1 Guest</span>'],
  ['>2 Guests</span>', ' data-i18n="price_guest_2">2 Guests</span>'],
  ['>3 Guests</span>', ' data-i18n="price_guest_3">3 Guests</span>'],
  ['>4–5 Guests</span>', ' data-i18n="price_guest_4_5">4–5 Guests</span>'],
  ['>6–7 Guests</span>', ' data-i18n="price_guest_6_7">6–7 Guests</span>'],
  ['>1 GUEST</span>', ' data-i18n="price_guest_1_upper">1 GUEST</span>'],
  ['>2 GUESTS</span>', ' data-i18n="price_guest_2_upper">2 GUESTS</span>'],
  ['>3 GUESTS</span>', ' data-i18n="price_guest_3_upper">3 GUESTS</span>'],
  ['>4–5 GUESTS</span>', ' data-i18n="price_guest_4_5_upper">4–5 GUESTS</span>'],
  ['>6–7 GUESTS</span>', ' data-i18n="price_guest_6_7_upper">6–7 GUESTS</span>'],
  ['>POPULAR</span>', ' data-i18n="price_popular_badge">POPULAR</span>'],
  ['>PRIMARY BOOKING (CALL)</span>', ' data-i18n="book_call_primary">PRIMARY BOOKING (CALL)</span>'],
  ['>LOCATION</span>', ' data-i18n="book_loc_label">LOCATION</span>'],
  ['>Call Now to Reserve</a>', ' data-i18n="book_call_btn">Call Now to Reserve</a>'],
  ['>Google Maps ↗</a>', ' data-i18n="loc_btn_map">Google Maps ↗</a>'],
  ['>Open in Google Maps →</a>', ' data-i18n="loc_btn_map">Open in Google Maps →</a>']
];

subpages.forEach(file => {
  let c = fs.readFileSync(file, 'utf8');
  // Add data-i18n="hero_call" to Call Now buttons in page-hero
  c = c.replace(/(<a class="btn btn-primary" href="tel:\+916381397636"[^>]*)(>\s*<svg[\s\S]*?Call Now\s*<\/a>)/g, (m, p1, p2) => {
    if (p1.includes('data-i18n=')) return m;
    return p1 + ' data-i18n="hero_call"' + p2;
  });
  commonReplacements.forEach(([target, repl]) => {
    if (!c.includes(repl)) {
      c = c.split(target).join(repl);
    }
  });
  // Clean accidental duplicate attributes
  c = c.replace(/data-i18n="([^"]+)"\s+data-i18n="\1"/g, 'data-i18n="$1"');
  fs.writeFileSync(file, c, 'utf8');
});

console.log('Applied index.html & common subpage reusable tags.');
