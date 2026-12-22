const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const translations = require('../translations.js');

// Fix 5 Call to Book links in index.html
let idxHtml = fs.readFileSync('index.html', 'utf8');
idxHtml = idxHtml.replace(
  /<a class="price-link price-call" href="tel:\+916381397636" data-track="pricing_call_(\d+)">Call to Book: \+91 63813 97636<\/a>/g,
  '<a class="price-link price-call" href="tel:+916381397636" data-track="pricing_call_$1" data-i18n="price_call_prefix">Call to Book: +91 63813 97636</a>'
);
fs.writeFileSync('index.html', idxHtml, 'utf8');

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

const norm = s => s.replace(/\s+/g, ' ').trim();
const existingEnToKey = new Map();
for (const [k, v] of Object.entries(translations.en)) {
  const n = norm(v.replace(/&amp;/g, '&'));
  if (!existingEnToKey.has(n)) existingEnToKey.set(n, k);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const newEnStrings = {}; // key -> { en, hasHtml }
  const htmlToKey = new Map();
  let counter = 1;

  for (const file of subpages) {
    const url = 'file://' + path.resolve(__dirname, '..', file).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    const items = await page.evaluate(() => {
      const selectors = [
        'h1', 'h2', 'h3', 'h4', 'p', 'li', 'th', 'td',
        'a.btn', 'a.text-link', 'a.price-link', 'a.blog-card-link',
        '.breadcrumbs', '.section-label', '.blog-category-badge', '.blog-category-pill',
        '.blog-article-meta', '.blog-card-footer', '.popular', '.price-guests',
        '.price-period', '.location-badge span', '.experience-card span',
        '.footer-column > span', '.faq-question', '.faq-answer', '.blog-toc h4',
        '.blog-callout h4', '.blog-author-info h4', '.blog-author-info p'
      ];
      const els = document.querySelectorAll(selectors.join(','));
      const out = [];
      els.forEach(el => {
        if (el.closest('script, style, #langSelector, #nav')) return;
        if (el.hasAttribute('data-i18n') || el.closest('[data-i18n]') || el.querySelector('[data-i18n]')) return;
        const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
        if (!text || text.length < 2) return;
        if (/^[₹0-9\s\+\-–•·↗→←.,:*\/()]+$/.test(text)) return;
        const inner = el.innerHTML.trim();
        const hasHtml = el.children.length > 0;
        out.push({ tag: el.tagName.toLowerCase(), text, inner, hasHtml });
      });
      return out;
    });

    let fileHtml = fs.readFileSync(file, 'utf8');
    let taggedCount = 0;

    for (const item of items) {
      const nText = norm(item.text);
      const nInner = norm(item.inner);
      let key = existingEnToKey.get(nText) || existingEnToKey.get(nInner);

      if (!key) {
        if (htmlToKey.has(nInner)) {
          key = htmlToKey.get(nInner);
        } else {
          key = 'sp_' + String(counter++).padStart(3, '0') + (item.hasHtml ? '_html' : '');
          htmlToKey.set(nInner, key);
          newEnStrings[key] = item.inner.replace(/\s+/g, ' ').trim();
        }
      }

      // Escape regex special chars in item.inner
      const escapedInner = item.inner
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\s+/g, '\\s+');
      const tagRegex = new RegExp(`(<${item.tag}(?![^>]*data-i18n=)[^>]*>)(\\s*${escapedInner}\\s*)(</${item.tag}>)`, 'g');
      const attr = item.hasHtml && !key.endsWith('_html') ? ` data-i18n="${key}" data-i18n-html="true"` : ` data-i18n="${key}"`;
      const before = fileHtml;
      fileHtml = fileHtml.replace(tagRegex, `$1$2$3`.replace('$1', '$1').replace(/^(<[^>]+)(>)/, `$1${attr}$2`));
      // Wait: $1 inside replacement string needs function replacer
      fileHtml = before.replace(tagRegex, (m, openTag, inner, closeTag) => {
        if (openTag.includes('data-i18n=')) return m;
        taggedCount++;
        return openTag.slice(0, -1) + attr + '>' + inner + closeTag;
      });
    }

    fs.writeFileSync(file, fileHtml, 'utf8');
    console.log(`${file}: tagged ${taggedCount} elements`);
  }

  await browser.close();
  fs.writeFileSync('scripts/subpage_en_strings.json', JSON.stringify(newEnStrings, null, 2), 'utf8');
  console.log(`Total unique new subpage strings extracted: ${Object.keys(newEnStrings).length}`);
})();
