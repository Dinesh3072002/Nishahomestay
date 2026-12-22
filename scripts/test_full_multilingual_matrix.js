const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8099;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const WORKSPACE = path.resolve(__dirname, '..');

function startServer() {
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json; charset=utf-8'
  };

  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url.split('?')[0]);
    if (reqPath.endsWith('/')) reqPath += 'index.html';
    const filePath = path.join(WORKSPACE, reqPath);

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('404 Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });

  return new Promise(resolve => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

const routes = [
  '/',
  '/rooms/',
  '/homestay-near-isha-yoga-center/',
  '/rooms-near-adiyogi/',
  '/budget-stay-isha/',
  '/location/',
  '/blog/',
  '/blog/budget-stay-near-isha-yoga-center/',
  '/404.html'
];

const langs = [
  { code: 'en', label: 'English', pricing: 'Pricing', scriptCheck: /[A-Za-z]/ },
  { code: 'ta', label: 'தமிழ்', pricing: 'கட்டணம்', scriptCheck: /[\u0B80-\u0BFF]/ },
  { code: 'hi', label: 'हिन्दी', pricing: 'दरें', scriptCheck: /[\u0900-\u097F]/ },
  { code: 'ml', label: 'മലയാളം', pricing: 'നിരക്കുകൾ', scriptCheck: /[\u0D00-\u0D7F]/ }
];

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const results = { total: 0, passed: 0, failed: 0 };

  function assert(cond, msg) {
    results.total++;
    if (cond) {
      results.passed++;
    } else {
      results.failed++;
      console.error(`[FAIL] ${msg}`);
    }
  }

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });

    // 1. Check exact dropdown option labels
    await page.click('#langBtn');
    const optionLabels = await page.$$eval('.lang-option', els => els.map(e => e.textContent.trim()));
    assert(
      optionLabels.length === 4 &&
      optionLabels[0] === 'English' &&
      optionLabels[1] === 'தமிழ்' &&
      optionLabels[2] === 'हिन्दी' &&
      optionLabels[3] === 'മലയാളം',
      `Language selector labels exact: [${optionLabels.join(', ')}]`
    );
    await page.keyboard.press('Escape');

    // 2. Full Matrix across all 4 languages and all 9 routes
    for (const lang of langs) {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate((l) => window.setLanguage(l), lang.code);

      const btnText = await page.$eval('#langBtn .lang-label-text', el => el.textContent.trim());
      assert(btnText === lang.label, `Selector displays "${lang.label}" when ${lang.code} selected (got "${btnText}")`);

      for (const route of routes) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
        const check = await page.evaluate(() => {
          const htmlLang = document.documentElement.lang;
          const pricing = document.querySelector('#nav a[data-i18n="nav_pricing"]');
          const h1 = document.querySelector('h1');
          const footer = document.querySelector('.footer p');
          const navLinks = Array.from(document.querySelectorAll('#nav > a, #langSelector'));
          let navOverlap = false;
          for (let i = 0; i < navLinks.length - 1; i++) {
            const r1 = navLinks[i].getBoundingClientRect();
            const r2 = navLinks[i + 1].getBoundingClientRect();
            if (r1.width > 0 && r2.width > 0 && r1.right > r2.left + 1) {
              navOverlap = true;
            }
          }
          const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
          return {
            htmlLang,
            pricingText: pricing ? pricing.textContent.trim() : '',
            pricingVisible: pricing ? (pricing.getBoundingClientRect().width > 0) : false,
            h1Text: h1 ? h1.textContent.trim() : '',
            footerText: footer ? footer.textContent.trim() : '',
            navOverlap,
            overflow
          };
        });

        assert(check.htmlLang === lang.code, `${route} [${lang.code}] html lang="${check.htmlLang}"`);
        assert(check.pricingVisible && check.pricingText === lang.pricing, `${route} [${lang.code}] Pricing="${check.pricingText}"`);
        assert(lang.scriptCheck.test(check.h1Text), `${route} [${lang.code}] H1 translated ("${check.h1Text.slice(0, 30)}")`);
        assert(lang.scriptCheck.test(check.footerText), `${route} [${lang.code}] Footer translated`);
        assert(!check.navOverlap, `${route} [${lang.code}] Zero nav item overlap at 1280px`);
        assert(!check.overflow, `${route} [${lang.code}] Zero horizontal overflow at 1280px`);
      }

      // Browser back/forward persistence check
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
      await page.goto(`${BASE_URL}/rooms/`, { waitUntil: 'domcontentloaded' });
      await page.goBack({ waitUntil: 'domcontentloaded' });
      assert((await page.evaluate(() => document.documentElement.lang)) === lang.code, `Back navigation preserves ${lang.code}`);
      await page.goForward({ waitUntil: 'domcontentloaded' });
      assert((await page.evaluate(() => document.documentElement.lang)) === lang.code, `Forward navigation preserves ${lang.code}`);
      await page.reload({ waitUntil: 'domcontentloaded' });
      assert((await page.evaluate(() => document.documentElement.lang)) === lang.code, `Browser refresh preserves ${lang.code}`);
    }

    // 3. Mobile 375px check across all 4 languages
    await page.setViewportSize({ width: 375, height: 800 });
    for (const lang of langs) {
      await page.goto(`${BASE_URL}/rooms/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate((l) => window.setLanguage(l), lang.code);
      await page.click('#menuToggle');
      const mobileOk = await page.evaluate(() => {
        const navOpen = document.getElementById('nav').classList.contains('active');
        const pricing = document.querySelector('#nav a[data-i18n="nav_pricing"]');
        const pricingVis = pricing && pricing.getBoundingClientRect().height > 0;
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        return { navOpen, pricingVis, overflow };
      });
      assert(mobileOk.navOpen && mobileOk.pricingVis && !mobileOk.overflow, `Mobile 375px [${lang.code}] drawer + Pricing + 0 overflow`);
    }

    assert(consoleErrors.length === 0, `Zero console errors (found ${consoleErrors.length})`);
    await context.close();

    console.log(`\n========================================`);
    console.log(`MULTILINGUAL MATRIX RESULTS: ${results.passed}/${results.total} PASSED, ${results.failed} FAILED`);
    console.log(`========================================`);
    if (results.failed > 0) process.exit(1);
  } finally {
    await browser.close();
    server.close();
  }
})();
