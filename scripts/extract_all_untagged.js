const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const translations = require('../translations.js');

const files = [
  'index.html',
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

// Build reverse lookup of existing English translations (normalized)
const norm = s => s.replace(/\s+/g, ' ').trim();
const existingEnMap = new Map();
for (const [k, v] of Object.entries(translations.en)) {
  const n = norm(v.replace(/&amp;/g, '&'));
  if (!existingEnMap.has(n)) existingEnMap.set(n, k);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const uniqueNew = new Map(); // normalized text/html -> { tag, html, text, pages: [] }
  const reusableMatches = [];

  for (const file of files) {
    const url = 'file://' + path.resolve(__dirname, '..', file).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    const items = await page.evaluate(() => {
      // Target leaf/block text elements that don't have data-i18n and aren't inside one
      const selectors = [
        'h1', 'h2', 'h3', 'h4', 'p', 'li', 'th', 'td',
        'a.btn', 'a.text-link', 'a.price-link', 'a.blog-card-link',
        '.breadcrumbs', '.section-label', '.blog-category-badge', '.blog-category-pill',
        '.blog-article-meta', '.blog-card-footer', '.popular', '.price-guests',
        '.price-period', '.location-badge span', '.experience-card span',
        '.footer-column > span', '.review-source', '.verified-excerpts strong',
        '.verified-excerpts a', '.faq-question', '.faq-answer', '.about-highlights > div > span:last-child',
        '.rating-display span', '.reviews-cta p', '.reviews-cta a', '.trust-item strong', '.trust-item span:not(.trust-icon)'
      ];
      const els = document.querySelectorAll(selectors.join(','));
      const out = [];
      els.forEach(el => {
        if (el.closest('script, style, #langSelector, #nav')) return;
        if (el.hasAttribute('data-i18n') || el.closest('[data-i18n]') || el.querySelector('[data-i18n]')) return;
        const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
        if (!text || text.length < 2) return;
        if (/^[₹0-9\s\+\-–•·↗→←.,:*\/()]+$/.test(text)) return;
        // Skip review quotes & author names (user-submitted proper names/reviews or keep?)
        // Actually let's check what's in there
        const inner = el.innerHTML.trim().replace(/\s+/g, ' ');
        out.push({ tag: el.tagName, text, html: inner, cls: el.className });
      });
      return out;
    });

    items.forEach(item => {
      const nText = norm(item.text);
      const nHtml = norm(item.html);
      if (existingEnMap.has(nText) || existingEnMap.has(nHtml)) {
        reusableMatches.push({ file, key: existingEnMap.get(nText) || existingEnMap.get(nHtml), text: nText });
      } else {
        const keySig = nHtml;
        if (!uniqueNew.has(keySig)) {
          uniqueNew.set(keySig, { tag: item.tag, text: nText, html: nHtml, pages: [file] });
        } else {
          const entry = uniqueNew.get(keySig);
          if (!entry.pages.includes(file)) entry.pages.push(file);
        }
      }
    });
  }

  await browser.close();

  const outObj = {
    reusableCount: reusableMatches.length,
    uniqueNewCount: uniqueNew.size,
    items: Array.from(uniqueNew.values())
  };
  fs.writeFileSync('scripts/untagged_strings.json', JSON.stringify(outObj, null, 2), 'utf8');
  console.log(`Reusable existing key matches: ${reusableMatches.length}`);
  console.log(`Unique new untagged blocks across all 14 pages: ${uniqueNew.size}`);
})();
