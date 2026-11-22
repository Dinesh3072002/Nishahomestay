const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8097;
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

const viewports = [320, 375, 425, 768, 1024, 1280, 1440, 1920];

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });

  try {
    for (const w of viewports) {
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });

      const typography = await page.evaluate(() => {
        const getStyle = (selector) => {
          const el = document.querySelector(selector);
          if (!el) return null;
          const s = window.getComputedStyle(el);
          return {
            fontSize: s.fontSize,
            lineHeight: s.lineHeight,
            fontWeight: s.fontWeight
          };
        };

        return {
          heroH1: getStyle('.hero h1'),
          sectionH2: getStyle('h2:not(.hero-subtitle)'),
          subheadingH3: getStyle('h3'),
          heroSubtitle: getStyle('.hero-subtitle'),
          body: getStyle('body'),
          p: getStyle('p'),
          heroP: getStyle('.hero-copy p'),
          navA: getStyle('.nav a'),
          btn: getStyle('.btn'),
          smallCopy: getStyle('.small-copy')
        };
      });

      console.log(`\n=== VIEWPORT: ${w}px ===`);
      console.log('Hero H1:       ', typography.heroH1?.fontSize, ' | target: ' + (w < 768 ? '32px' : w < 1024 ? '40px' : w < 1440 ? '48px' : 'max 52px'));
      console.log('Section H2:    ', typography.sectionH2?.fontSize, ' | target: ' + (w < 768 ? '26px' : w < 1024 ? '30px' : w < 1440 ? '36px' : 'max 40px'));
      console.log('Subheading H3: ', typography.subheadingH3?.fontSize, ' | target: ' + (w < 768 ? '20px' : w < 1024 ? '22px' : '24px'));
      console.log('Hero Subtitle: ', typography.heroSubtitle?.fontSize, ' | target: ' + (w < 768 ? '20px' : w < 1024 ? '22px' : '24px'));
      console.log('Body:          ', typography.body?.fontSize, ' | target: ' + (w < 1024 ? '16px' : '17px'));
      console.log('Paragraph:     ', typography.p?.fontSize, ' | target: ' + (w < 1024 ? '16px' : '17px'));
      console.log('Nav Link:      ', typography.navA?.fontSize, ' | target: ' + (w < 1024 ? '14px' : '15px (or compact)'));
      console.log('Button:        ', typography.btn?.fontSize, ' | target: ' + (w < 768 ? '14px' : '15px'));
      console.log('Small Copy:    ', typography.smallCopy?.fontSize, ' | target: 13px');

      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
