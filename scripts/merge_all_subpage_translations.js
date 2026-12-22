const fs = require('fs');
const t = require('../translations.js');
const enStrings = require('./subpage_en_strings.json');
const b1 = require('./subpage_trans_batch1.js');
const b2 = require('./subpage_trans_batch2.js');
const b3 = require('./subpage_trans_batch3.js');
const b4 = require('./subpage_trans_batch4.js');

// Merge EN
for (const [k, v] of Object.entries(enStrings)) {
  t.en[k] = k.endsWith('_html') ? v : v.replace(/&amp;/g, '&');
}

// Merge TA, HI, ML
for (const lang of ['ta', 'hi', 'ml']) {
  const merged = Object.assign({}, b1[lang], b2[lang], b3[lang], b4[lang]);
  for (const [k, v] of Object.entries(merged)) {
    let clean = k.endsWith('_html') ? v : v.replace(/&amp;/g, '&');
    if (lang === 'ml') {
      clean = clean
        .replace(/ആദ[\u0900-\u097F\u0D00-\u0D7F]{1,6}(?:ഗി|\u0917\u093F)/g, 'ആദിയോഗി')
        .replace(/ലിविंग/g, 'ലിവിംഗ്');
    }
    t[lang][k] = clean;
  }
}

// Verify 100% parity
const enKeys = Object.keys(t.en);
for (const lang of ['ta', 'hi', 'ml']) {
  const missing = enKeys.filter(k => !t[lang][k]);
  const extra = Object.keys(t[lang]).filter(k => !t.en[k]);
  if (missing.length || extra.length) {
    console.error(`Parity error in ${lang}: missing=${missing.length} (${missing.slice(0, 5)}), extra=${extra.length}`);
    process.exit(1);
  }
}

// Check for stray Devanagari in ml/ta, stray Malayalam in hi/ta, stray Tamil in hi/ml
const devanagari = /[\u0900-\u097F]/;
const tamil = /[\u0B80-\u0BFF]/;
const malayalam = /[\u0D00-\u0D7F]/;

for (const [k, v] of Object.entries(t.ml)) {
  if (k === 'lang_hi' || k === 'lang_ta') continue;
  if (devanagari.test(v) || tamil.test(v)) console.error(`Cross-script leak in ml.${k}: ${v}`);
}
for (const [k, v] of Object.entries(t.ta)) {
  if (k === 'lang_hi' || k === 'lang_ml') continue;
  if (devanagari.test(v) || malayalam.test(v)) console.error(`Cross-script leak in ta.${k}: ${v}`);
}
for (const [k, v] of Object.entries(t.hi)) {
  if (k === 'lang_ta' || k === 'lang_ml') continue;
  if (tamil.test(v) || malayalam.test(v)) console.error(`Cross-script leak in hi.${k}: ${v}`);
}

const out = `/**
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

fs.writeFileSync('translations.js', out, 'utf8');
console.log(`Merged successfully! Total keys per language: ${enKeys.length} across [en, ta, hi, ml].`);
