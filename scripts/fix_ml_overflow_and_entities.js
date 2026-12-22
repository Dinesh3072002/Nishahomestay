const fs = require('fs');

// 1. Fix &amp; in non-_html keys in translations.js
const t = require('../translations.js');
for (const lang of Object.keys(t)) {
  for (const key of Object.keys(t[lang])) {
    if (!key.endsWith('_html') && typeof t[lang][key] === 'string' && t[lang][key].includes('&amp;')) {
      t[lang][key] = t[lang][key].replace(/&amp;/g, '&');
    }
  }
}

const tOutput = `/**
 * Nisha Home Stay – Centralized Multi-Language Translation Dictionary
 * Languages Supported: English ('en'), Tamil ('ta'), Hindi ('hi'), Malayalam ('ml')
 * All keys are strictly verified to exist in all four languages.
 */

(function(root) {
  'use strict';

  const translations = ${JSON.stringify(t, null, 2)};

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = translations;
  } else {
    root.NISHA_TRANSLATIONS = translations;
  }
})(typeof window !== 'undefined' ? window : global);
`;
fs.writeFileSync('translations.js', tOutput, 'utf8');
console.log('Cleaned &amp; in non-_html keys in translations.js');

// 2. Add grid min-width: 0 & overflow-wrap protection to style.css
let css = fs.readFileSync('style.css', 'utf8');
const fixMarker = '/* Grid & flex min-width overflow protection for Indic scripts */';
if (!css.includes(fixMarker)) {
  css += `
${fixMarker}
.trust-item,
.trust-item > div,
.why-card,
.feature-card,
.price-card {
  min-width: 0;
  overflow-wrap: break-word;
}
@media (max-width: 760px) {
  .trust-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}
@media (max-width: 360px) {
  .trust-item strong,
  .trust-item span {
    overflow-wrap: anywhere;
  }
}
@media (min-width: 761px) and (max-width: 1023px) {
  .why-grid,
  .stay-features,
  .pricing-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
`;
  fs.writeFileSync('style.css', css, 'utf8');
  console.log('Added Indic grid overflow protection to style.css');
}
