const fs = require('fs');
const path = require('path');

function getHtmlFiles(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git') res = res.concat(getHtmlFiles(full));
    } else if (f.endsWith('.html')) res.push(full.replace(/\\/g, '/'));
  });
  return res;
}

// 1. Update Malayalam label in all 14 HTML files
getHtmlFiles('.').filter(f => !f.includes('googlebad')).forEach(file => {
  let c = fs.readFileSync(file, 'utf8');
  c = c.replace(/Malayalam \(മലയാളം\)/g, 'മലയാളം');
  fs.writeFileSync(file, c, 'utf8');
  console.log(`[HTML] Updated Malayalam label in ${file}`);
});

// 2. Update lang_ml in translations.js
const t = require('../translations.js');
for (const lang of Object.keys(t)) {
  t[lang].lang_ml = 'മലയാളം';
}
fs.writeFileSync('translations.js', `/**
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
`, 'utf8');
console.log('[JS] Updated lang_ml in translations.js');

// 3. Refine style.css for compact dropdown & responsive nav alignment across all 4 languages
let css = fs.readFileSync('style.css', 'utf8');
css = css.replace(/min-width:\s*185px;/g, 'min-width: 132px;');

const navPolishMarker = '/* Responsive Nav Alignment & No-Wrap Protection across 4 Languages */';
if (!css.includes(navPolishMarker)) {
  css += `
${navPolishMarker}
.nav a,
.nav-call,
.nav-whatsapp {
  white-space: nowrap;
  flex-shrink: 0;
}

@media (min-width: 1101px) {
  .nav {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
  }
  .nav-call,
  .nav-whatsapp {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .nav-whatsapp span {
    margin-left: 4px;
  }
}

/* Smooth scaling for 1101px-1280px across English, Tamil, Hindi, Malayalam */
@media (min-width: 1101px) and (max-width: 1280px) {
  .nav {
    gap: 12px;
  }
  html[lang='ta'] .nav,
  html[lang='hi'] .nav,
  html[lang='ml'] .nav {
    gap: 8px;
  }
  html[lang='ta'] .nav a,
  html[lang='hi'] .nav a,
  html[lang='ml'] .nav a {
    font-size: 12px !important;
  }
  html[lang='ta'] .nav-call,
  html[lang='hi'] .nav-call,
  html[lang='ml'] .nav-call,
  html[lang='ta'] .nav-whatsapp,
  html[lang='hi'] .nav-whatsapp,
  html[lang='ml'] .nav-whatsapp {
    padding: 6px 10px;
    font-size: 11.5px !important;
  }
}
`;
}

fs.writeFileSync('style.css', css, 'utf8');
console.log('[CSS] Updated dropdown width & responsive nav rules in style.css');
