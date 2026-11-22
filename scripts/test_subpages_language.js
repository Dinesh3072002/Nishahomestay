const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8093;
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

const testPages = [
  '/',
  '/rooms/',
  '/homestay-near-isha-yoga-center/',
  '/rooms-near-adiyogi/',
  '/budget-stay-isha/',
  '/location/',
  '/blog/',
  '/blog/budget-stay-near-isha-yoga-center/'
];

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  let passed = 0;
  let failed = 0;

  try {
    for (const urlPath of testPages) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      const consoleErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.goto(`${BASE_URL}${urlPath}`, { waitUntil: 'domcontentloaded' });
      
      const hasSelector = await page.$eval('#langSelector', el => !!el).catch(() => false);
      const initialLang = await page.evaluate(() => document.documentElement.lang);
      
      // Test switching to Tamil
      await page.click('#langBtn');
      await page.click('.lang-option[data-lang="ta"]');
      const taLang = await page.evaluate(() => document.documentElement.lang);
      const taNavHome = await page.$eval('[data-i18n="nav_home"]', el => el.textContent.trim()).catch(() => '');

      // Check overflow
      const overflowTa = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

      // Reset to English
      await page.click('#langBtn');
      await page.click('.lang-option[data-lang="en"]');
      const enLang = await page.evaluate(() => document.documentElement.lang);

      if (hasSelector && taLang === 'ta' && taNavHome === 'முகப்பு' && !overflowTa && consoleErrors.length === 0) {
        passed++;
        console.log(`[PASS] ${urlPath} -> Language switcher works perfectly (TA translated, no overflow, 0 errors)`);
      } else {
        failed++;
        console.error(`[FAIL] ${urlPath} -> hasSelector: ${hasSelector}, taLang: ${taLang}, taNavHome: "${taNavHome}", overflowTa: ${overflowTa}, errors: ${consoleErrors.join('; ')}`);
      }

      await page.close();
    }

    console.log(`\n========================================`);
    console.log(`SUBPAGE TESTS: ${passed}/${testPages.length} PASSED, ${failed} FAILED`);
    console.log(`========================================`);
  } finally {
    await browser.close();
    server.close();
  }
})();
