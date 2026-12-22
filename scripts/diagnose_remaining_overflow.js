const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });

  async function check(file, width, lang) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const url = 'file://' + path.resolve(__dirname, '..', file).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (lang !== 'en') await page.evaluate(l => window.setLanguage(l), lang);

    const res = await page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const scrollW = document.documentElement.scrollWidth;
      const bad = [];
      document.querySelectorAll('*').forEach(el => {
        if (el.closest('.review-slider') || el.className === 'reviews-grid review-slider') return;
        const r = el.getBoundingClientRect();
        if (r.right > docW + 1) {
          bad.push({ tag: el.tagName, cls: el.className, id: el.id, rRight: Math.round(r.right), w: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 35) });
        }
      });
      return { docW, scrollW, bad: bad.slice(0, 8) };
    });
    console.log(`${file} [${lang}] @ ${width}px: clientW=${res.docW}, scrollW=${res.scrollW}`);
    console.log('  bad:', res.bad);
    await page.close();
  }

  await check('budget-stay-isha/index.html', 1280, 'en');
  await check('index.html', 1280, 'ta');
  await check('index.html', 1280, 'ml');
  await check('index.html', 320, 'ta');

  await browser.close();
})();
