const fs = require('fs');
const path = require('path');

const subpages = [
  { file: 'rooms/index.html', depth: 1, h1Key: 'rooms_page_h1' },
  { file: 'homestay-near-isha-yoga-center/index.html', depth: 1, h1Key: 'isha_page_h1' },
  { file: 'rooms-near-adiyogi/index.html', depth: 1, h1Key: 'adiyogi_page_h1' },
  { file: 'budget-stay-isha/index.html', depth: 1, h1Key: 'budget_page_h1' },
  { file: 'location/index.html', depth: 1, h1Key: null },
  { file: '404.html', depth: 0, h1Key: 'error_404_h1' },
  { file: 'blog/index.html', depth: 1, h1Key: 'blog_hub_h1' },
  { file: 'blog/budget-stay-near-isha-yoga-center/index.html', depth: 2, h1Key: null },
  { file: 'blog/family-stay-near-isha-yoga-center/index.html', depth: 2, h1Key: null },
  { file: 'blog/isha-yoga-center-visitor-accommodation-guide/index.html', depth: 2, h1Key: null },
  { file: 'blog/rooms-near-isha-yoga-center/index.html', depth: 2, h1Key: null },
  { file: 'blog/semmedu-travel-guide/index.html', depth: 2, h1Key: null },
  { file: 'blog/where-to-stay-near-adiyogi/index.html', depth: 2, h1Key: null }
];

const langSelectorHtml = `<div class="lang-selector" id="langSelector">
<button aria-expanded="false" aria-haspopup="true" aria-label="Change language" class="lang-btn" id="langBtn" type="button" data-i18n-aria="lang_btn_aria">
<svg aria-hidden="true" class="lang-globe-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
<span class="lang-label-text" id="langCurrentLabel">English</span>
<span class="lang-code-text" id="langCurrentCode" aria-hidden="true">EN</span>
<svg aria-hidden="true" class="lang-chevron-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
</button>
<ul class="lang-dropdown" hidden="" id="langDropdown" role="listbox" aria-label="Select language">
<li role="presentation"><button type="button" class="lang-option active" role="option" aria-selected="true" data-lang="en">English</button></li>
<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="ta">தமிழ்</button></li>
<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="hi">हिन्दी</button></li>
</ul>
</div>`;

const fullFontsLink = '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">';

subpages.forEach(({ file, depth, h1Key }) => {
  let content = fs.readFileSync(file, 'utf8');

  // 1. Google Fonts
  if (!content.includes('Noto+Sans+Tamil')) {
    // Replace existing fonts link
    content = content.replace(/<link[^>]*href=["'][^"']*fonts\.googleapis\.com\/css2\?[^"']*["'][^>]*>/i, fullFontsLink);
  }

  // 2. Add translations.js script before script.js
  const scriptRel = depth === 2 ? '../../translations.js' : (depth === 1 ? '../translations.js' : 'translations.js');
  if (!content.includes('translations.js')) {
    const targetScript = depth === 2 ? '../../script.js' : (depth === 1 ? '../script.js' : 'script.js');
    content = content.replace(
      new RegExp(`(<script[^>]*src=["']${targetScript.replace(/\./g, '\\.')}["'][^>]*>)`),
      `<script src="${scriptRel}"></script>\n$1`
    );
  }

  // 3. Update <nav class="nav" id="nav">
  const navRegex = /<nav class="nav" id="nav">([\s\S]*?)<\/nav>/;
  const navMatch = content.match(navRegex);
  if (navMatch && !navMatch[1].includes('lang-selector')) {
    let innerNav = navMatch[1];
    
    // Add data-i18n to links
    innerNav = innerNav.replace(/<a([^>]*?)>Home<\/a>/i, '<a$1 data-i18n="nav_home">Home</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Rooms<\/a>/i, '<a$1 data-i18n="nav_rooms">Rooms</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Near Isha<\/a>/i, '<a$1 data-i18n="nav_near_isha">Near Isha</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Near Adiyogi<\/a>/i, '<a$1 data-i18n="nav_near_adiyogi">Near Adiyogi</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Blog<\/a>/i, '<a$1 data-i18n="nav_blog">Blog</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Location<\/a>/i, '<a$1 data-i18n="nav_location">Location</a>');
    innerNav = innerNav.replace(/<a([^>]*?)>Pricing<\/a>/i, '<a$1 data-i18n="nav_pricing">Pricing</a>');

    // Add data-i18n to nav-call
    innerNav = innerNav.replace(
      /<a class="nav-call"([^>]*?)>([\s\S]*?)Call Now<\/a>/i,
      '<a class="nav-call"$1 data-i18n="nav_call">$2Call Now</a>'
    );

    // Add data-i18n to nav-whatsapp
    innerNav = innerNav.replace(
      /<a class="nav-whatsapp"([^>]*?)>([\s\S]*?)Book \/ Enquire([\s\S]*?)<\/a>/i,
      '<a class="nav-whatsapp"$1 data-i18n="nav_book">$2Book / Enquire$3</a>'
    );

    // Append langSelectorHtml
    innerNav = innerNav.trim() + '\n' + langSelectorHtml + '\n';
    content = content.replace(navRegex, `<nav class="nav" id="nav">\n${innerNav}</nav>`);
  }

  // 4. Update H1 if key provided
  if (h1Key) {
    const h1Regex = /<h1([^>]*)>([\s\S]*?)<\/h1>/;
    if (!content.includes(`data-i18n="${h1Key}"`)) {
      content = content.replace(h1Regex, `<h1$1 data-i18n="${h1Key}">$2</h1>`);
    }
  }

  // 5. Update footer if present
  if (content.includes('footer-brand') && !content.includes('data-i18n="footer_desc"')) {
    content = content.replace(
      /<p>Affordable, peaceful homestay accommodation located in Semmedu[\s\S]*?<\/p>/,
      '<p data-i18n="footer_desc">Affordable, peaceful homestay accommodation located in Semmedu, Coimbatore — just ~1.8 km from Isha Yoga Center and ~2.2 km from Adiyogi Shiva Statue. Clean rooms, modern amenities, warm hospitality.</p>'
    );
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log(`Updated ${file}`);
});
