const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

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

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  for (const file of files) {
    const url = 'file://' + path.resolve(__dirname, '..', file).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => window.setLanguage('ml'));

    // Find visible elements containing English words that are NOT inside a data-i18n element
    const stats = await page.evaluate(() => {
      const blocks = document.querySelectorAll('h1, h2, h3, h4, p, li, th, td, a.btn, a.text-link, a.price-link, .breadcrumbs, .section-label, .blog-category-badge, .blog-category-pill, .blog-article-meta, .blog-card-footer, .popular, .price-guests, .price-period, .location-badge span, .experience-card span');
      let total = 0;
      let untagged = 0;
      const samples = [];
      blocks.forEach(el => {
        // skip if inside #nav (already tagged) or script/style
        if (el.closest('script, style, #langSelector')) return;
        const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
        if (!text || text.length < 2) return;
        // Skip pure numbers/symbols/phone/prices
        if (/^[₹0-9\s\+\-–•·↗→←.,:*\/()]+$/.test(text)) return;
        total++;
        const hasI18n = el.hasAttribute('data-i18n') || el.closest('[data-i18n]') || el.querySelector('[data-i18n]');
        if (!hasI18n) {
          untagged++;
          if (samples.length < 6) samples.push(el.tagName + ': ' + text.slice(0, 60));
        }
      });
      return { total, untagged, samples };
    });

    console.log(`${file}: total=${stats.total}, untagged=${stats.untagged}`);
    if (stats.samples.length) console.log('  samples:', stats.samples);
  }

  await browser.close();
})();
