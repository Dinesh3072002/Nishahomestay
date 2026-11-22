const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const indexPath = 'file://' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/');

  async function check(width, lang) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(indexPath, { waitUntil: 'domcontentloaded' });
    await page.evaluate((l) => window.setLanguage(l), lang);
    const docW = await page.evaluate(() => document.documentElement.clientWidth);
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(`\nWidth: ${width}px | Lang: ${lang} | clientWidth=${docW}, scrollWidth=${scrollW}, diff=${scrollW - docW}`);
    
    if (scrollW > docW) {
      const bad = await page.evaluate(() => {
        const docW = document.documentElement.clientWidth;
        const items = [];
        document.querySelectorAll('*').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.right > docW + 1) {
            items.push({
              tag: el.tagName,
              id: el.id,
              className: el.className,
              rectRight: Math.round(rect.right),
              width: Math.round(rect.width),
              text: (el.textContent || '').trim().slice(0, 40)
            });
          }
        });
        return items;
      });
      console.log('Overflowing elements:', bad);
    }
    await page.close();
  }

  await check(320, 'ta');
  await check(1101, 'en');
  await check(1101, 'ta');
  await check(1280, 'ta');

  await browser.close();
})();
