const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 768, height: 800 } });
  const indexPath = 'file://' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/');
  await page.goto(indexPath, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => window.setLanguage('ta'));

  const bad = await page.evaluate(() => {
    const docW = document.documentElement.clientWidth;
    const items = [];
    document.querySelectorAll('*').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.right > docW + 1) {
        items.push({
          tag: el.tagName,
          id: el.id,
          cls: el.className,
          rectRight: Math.round(r.right),
          sw: el.scrollWidth,
          cw: el.clientWidth,
          text: (el.textContent || '').trim().slice(0, 40)
        });
      }
    });
    return items;
  });

  console.log('Bad elements at 768px in Tamil:', bad);
  await browser.close();
})();
