const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const indexPath = 'file://' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/');

  for (const w of [320, 768]) {
    const page = await browser.newPage({ viewport: { width: w, height: 800 } });
    await page.goto(indexPath, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => window.setLanguage('ml'));

    const res = await page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const scrollW = document.documentElement.scrollWidth;
      const bad = [];
      document.querySelectorAll('*').forEach(el => {
        if (el.className === 'reviews-grid review-slider') return;
        const r = el.getBoundingClientRect();
        if (r.right > docW + 1 && !el.closest('.review-slider')) {
          bad.push({
            tag: el.tagName,
            id: el.id,
            cls: el.className,
            rRight: Math.round(r.right),
            sw: el.scrollWidth,
            cw: el.clientWidth,
            text: (el.textContent || '').trim().slice(0, 50)
          });
        }
      });
      return { docW, scrollW, bad };
    });

    console.log(`\nWidth ${w}px ML: clientW=${res.docW}, scrollW=${res.scrollW}`);
    console.log('Bad:', res.bad.slice(0, 12));
    await page.close();
  }

  await browser.close();
})();
