const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '../index.html');
let html = fs.readFileSync(file, 'utf8');

const startIdx = html.indexOf('<nav class="nav" id="nav">');
const endIdx = html.indexOf('</nav>', startIdx) + 6;

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not find nav tags');
  process.exit(1);
}

const target = html.slice(startIdx, endIdx);
console.log('Original nav block length:', target.length);

const replacement = `<nav class="nav" id="nav">
<a href="#home" data-i18n="nav_home">Home</a>
<a href="rooms/" data-i18n="nav_rooms">Rooms</a>
<a href="homestay-near-isha-yoga-center/" data-i18n="nav_near_isha">Near Isha</a>
<a href="rooms-near-adiyogi/" data-i18n="nav_near_adiyogi">Near Adiyogi</a>
<a href="blog/" data-i18n="nav_blog">Blog</a>
<a href="location/" data-i18n="nav_location">Location</a>
<a href="#pricing" data-i18n="nav_pricing">Pricing</a>
<a class="nav-call" href="tel:+916381397636" data-track="header_call" data-i18n="nav_call"><svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> Call Now</a>
<a class="nav-whatsapp" href="#booking" data-i18n="nav_book">Book / Enquire <span>→</span></a>
<div class="lang-selector" id="langSelector">
<button aria-expanded="false" aria-haspopup="true" aria-label="Change language" class="lang-btn" id="langBtn" type="button">
<svg aria-hidden="true" class="lang-globe-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
<span class="lang-label-text">English</span>
<span class="lang-code-text" style="display:none;">EN</span>
<svg aria-hidden="true" class="lang-chevron-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
</button>
<ul class="lang-dropdown" hidden="" id="langDropdown" role="menu">
<li><button class="lang-option active" data-lang="en" type="button">English</button></li>
<li><button class="lang-option" data-lang="ta" type="button">தமிழ்</button></li>
<li><button class="lang-option" data-lang="hi" type="button">हिन्दी</button></li>
</ul>
</div>
</nav>`;

html = html.replace(target, replacement);
fs.writeFileSync(file, html, 'utf8');
console.log('Successfully updated nav in index.html!');
