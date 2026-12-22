const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8096;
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

const allRoutes = [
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

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const results = { total: 0, passed: 0, failed: 0 };

  function assert(cond, msg) {
    results.total++;
    if (cond) {
      results.passed++;
      console.log(`[PASS] ${msg}`);
    } else {
      results.failed++;
      console.error(`[FAIL] ${msg}`);
    }
  }

  try {
    console.log('\n=== 1. PRICING NAVIGATION VISIBILITY ACROSS ALL PAGES ===');
    for (const route of allRoutes) {
      for (const width of [1280, 375]) {
        const page = await browser.newPage({ viewport: { width, height: 800 } });
        const errors = [];
        page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
        if (width === 375) {
          await page.click('#menuToggle');
        }
        const pricingLink = await page.$('#nav a[data-i18n="nav_pricing"]');
        const isVisible = pricingLink ? await pricingLink.isVisible() : false;
        const href = pricingLink ? await pricingLink.getAttribute('href') : null;
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

        assert(!!pricingLink && isVisible, `Pricing nav visible on ${route} at ${width}px (href="${href}")`);
        assert(!overflow, `No horizontal overflow on ${route} at ${width}px`);
        assert(errors.length === 0, `0 console errors on ${route} at ${width}px`);
        await page.close();
      }
    }

    console.log('\n=== 2. MALAYALAM LANGUAGE SWITCHING & PERSISTENCE ===');
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.click('#langBtn');
    const optionCount = await page.$$eval('.lang-option', els => els.length);
    const optionLabels = await page.$$eval('.lang-option', els => els.map(e => e.textContent.trim()));
    assert(optionCount === 4, `Dropdown has 4 options (found ${optionCount})`);
    assert(optionLabels.includes('English') && optionLabels.includes('Malayalam (മലയാളം)'), `Dropdown includes English and Malayalam (മലയാളം): [${optionLabels.join(', ')}]`);

    // Switch to Malayalam
    await page.click('.lang-option[data-lang="ml"]');
    const mlLang = await page.evaluate(() => document.documentElement.lang);
    const mlSaved = await page.evaluate(() => localStorage.getItem('nisha_language'));
    const mlBtnLabel = await page.$eval('#langBtn .lang-label-text', el => el.textContent.trim());
    const mlNavPricing = await page.$eval('#nav a[data-i18n="nav_pricing"]', el => el.textContent.trim());
    const mlH1 = await page.$eval('h1', el => el.textContent.trim());
    const mlFont = await page.$eval('h1', el => window.getComputedStyle(el).fontFamily);

    assert(mlLang === 'ml', `document.documentElement.lang updated to "ml"`);
    assert(mlSaved === 'ml', `localStorage saved "ml"`);
    assert(mlBtnLabel === 'മലയാളം', `Button label updated to "മലയാളം" (got "${mlBtnLabel}")`);
    assert(mlNavPricing === 'നിരക്കുകൾ', `Nav Pricing translated to "നിരക്കുകൾ" (got "${mlNavPricing}")`);
    assert(mlH1.includes('ഈശ യോഗ കേന്ദ്രത്തിന് സമീപം'), `Homepage H1 translated to Malayalam`);
    assert(mlFont.includes('Noto Sans Malayalam'), `Malayalam H1 uses Noto Sans Malayalam`);

    // Reload persistence
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert(await page.evaluate(() => document.documentElement.lang) === 'ml', `Reload retains "ml"`);

    // Navigate to Rooms, Near Isha, Location, Blog in Malayalam
    for (const sub of ['/rooms/', '/homestay-near-isha-yoga-center/', '/rooms-near-adiyogi/', '/budget-stay-isha/', '/location/', '/blog/']) {
      await page.goto(`${BASE_URL}${sub}`, { waitUntil: 'domcontentloaded' });
      const subLang = await page.evaluate(() => document.documentElement.lang);
      const subPricing = await page.$eval('#nav a[data-i18n="nav_pricing"]', el => el.textContent.trim());
      const subH1 = await page.$eval('h1', el => el.textContent.trim());
      const subOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(subLang === 'ml' && subPricing === 'നിരക്കുകൾ' && !subOverflow, `Navigating to ${sub} retains Malayalam ("${subH1.slice(0, 30)}...") with 0 overflow`);
    }

    // Active indicator test for #pricing
    await page.goto(`${BASE_URL}/#pricing`, { waitUntil: 'domcontentloaded' });
    const hasActivePricing = await page.$eval('#nav a[data-i18n="nav_pricing"]', el => el.classList.contains('nav-active'));
    assert(hasActivePricing, `Pricing nav link shows active indicator when #pricing is targeted`);

    // Switch back to English
    await page.click('#langBtn');
    await page.click('.lang-option[data-lang="en"]');
    assert(await page.evaluate(() => document.documentElement.lang) === 'en', `Switching back to English restores lang="en"`);
    assert(await page.$eval('#nav a[data-i18n="nav_pricing"]', el => el.textContent.trim()) === 'Pricing', `Nav Pricing restored to "Pricing"`);

    // Multi-viewport Malayalam overflow check
    for (const w of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
      const vp = await browser.newPage({ viewport: { width: w, height: 800 } });
      await vp.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
      await vp.evaluate(() => window.setLanguage('ml'));
      const overflow = await vp.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(!overflow, `Zero horizontal overflow in Malayalam at ${w}px`);
      await vp.close();
    }

    assert(consoleErrors.length === 0, `Zero console errors during Malayalam & Navigation tests (found ${consoleErrors.length})`);
    await context.close();

    console.log(`\n========================================`);
    console.log(`VERIFICATION SUMMARY: ${results.passed}/${results.total} PASSED, ${results.failed} FAILED`);
    console.log(`========================================`);
    if (results.failed > 0) process.exit(1);
  } finally {
    await browser.close();
    server.close();
  }
})();
