const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8098;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const WORKSPACE = path.resolve(__dirname, '..');
const ARTIFACT_DIR = 'C:/Users/dhars/.gemini/antigravity/brain/bc7b3e8e-56fa-4ec2-93e9-d14783bd8ce6';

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

const viewports = [320, 375, 425, 768, 1024, 1280, 1440, 1920];
const languages = ['en', 'ta', 'hi'];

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
    for (const w of viewports) {
      console.log(`\n========================================`);
      console.log(`TESTING VIEWPORT: ${w}px`);
      console.log(`========================================`);

      for (const lang of languages) {
        const page = await browser.newPage({ viewport: { width: w, height: 900 } });
        await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
        if (lang !== 'en') {
          await page.evaluate((l) => window.setLanguage(l), lang);
        }

        // 1. Horizontal overflow test
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
        const clientW = await page.evaluate(() => document.documentElement.clientWidth);
        assert(!overflow, `Zero horizontal overflow at ${w}px in [${lang.toUpperCase()}] (clientWidth=${clientW}, scrollWidth=${scrollW})`);

        // 2. Computed font sizes match guidelines
        const fonts = await page.evaluate(() => {
          const h1 = document.querySelector('.hero h1');
          const h2 = document.querySelector('h2:not(.hero-subtitle)');
          const p = document.querySelector('p');
          const body = document.body;
          return {
            h1Size: parseFloat(window.getComputedStyle(h1).fontSize),
            h2Size: parseFloat(window.getComputedStyle(h2).fontSize),
            bodySize: parseFloat(window.getComputedStyle(body).fontSize),
            h1LineHeight: parseFloat(window.getComputedStyle(h1).lineHeight),
            h1FontFamily: window.getComputedStyle(h1).fontFamily
          };
        });

        if (w < 768) {
          assert(fonts.h1Size === 32, `Mobile H1 is 32px (got ${fonts.h1Size}px) in [${lang}]`);
          assert(fonts.h2Size === 26, `Mobile H2 is 26px (got ${fonts.h2Size}px) in [${lang}]`);
          assert(fonts.bodySize === 16, `Mobile Body is 16px (got ${fonts.bodySize}px) in [${lang}]`);
        } else if (w < 1024) {
          assert(fonts.h1Size === 40, `Tablet H1 is 40px (got ${fonts.h1Size}px) in [${lang}]`);
          assert(fonts.h2Size === 30, `Tablet H2 is 30px (got ${fonts.h2Size}px) in [${lang}]`);
          assert(fonts.bodySize === 16, `Tablet Body is 16px (got ${fonts.bodySize}px) in [${lang}]`);
        } else if (w < 1440) {
          assert(fonts.h1Size === 48, `Desktop H1 is 48px (got ${fonts.h1Size}px) in [${lang}]`);
          assert(fonts.h2Size === 36, `Desktop H2 is 36px (got ${fonts.h2Size}px) in [${lang}]`);
          assert(fonts.bodySize === 17, `Desktop Body is 17px (got ${fonts.bodySize}px) in [${lang}]`);
        } else {
          assert(fonts.h1Size <= 52, `Large Desktop H1 is max 52px (got ${fonts.h1Size}px) in [${lang}]`);
          assert(fonts.h2Size <= 40, `Large Desktop H2 is max 40px (got ${fonts.h2Size}px) in [${lang}]`);
          assert(fonts.bodySize === 17, `Large Desktop Body is 17px (got ${fonts.bodySize}px) in [${lang}]`);
        }

        // 3. Language specific font families
        if (lang === 'ta') {
          assert(fonts.h1FontFamily.includes('Noto Sans Tamil'), `Tamil H1 uses Noto Sans Tamil (got "${fonts.h1FontFamily}")`);
        } else if (lang === 'hi') {
          assert(fonts.h1FontFamily.includes('Noto Sans Devanagari'), `Hindi H1 uses Noto Sans Devanagari (got "${fonts.h1FontFamily}")`);
        }

        // 4. Capture screenshot for visual inspection at key viewports (375px mobile, 768px tablet, 1280px desktop, 1440px large desktop)
        if ([375, 768, 1280, 1440].includes(w)) {
          const shotName = `typography-${w}px-${lang}.png`;
          await page.screenshot({
            path: path.join(ARTIFACT_DIR, shotName),
            clip: { x: 0, y: 0, width: w, height: Math.min(850, 900) }
          });
        }

        await page.close();
      }
    }

    console.log(`\n========================================`);
    console.log(`TYPOGRAPHY VALIDATION SUMMARY:`);
    console.log(`Passed: ${results.passed} / ${results.total}`);
    console.log(`Failed: ${results.failed}`);
    console.log(`========================================`);

  } finally {
    await browser.close();
    server.close();
  }
})();
