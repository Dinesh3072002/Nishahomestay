const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8094;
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

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });

  try {
    // 1. Desktop 1280px - English with dropdown open
    const pageDesktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await pageDesktop.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await pageDesktop.click('#langBtn');
    await pageDesktop.screenshot({ path: path.join(ARTIFACT_DIR, 'lang-switcher-desktop-open.png'), clip: { x: 0, y: 0, width: 1280, height: 350 } });

    // 2. Desktop 1280px - Tamil active
    await pageDesktop.click('.lang-option[data-lang="ta"]');
    await pageDesktop.waitForTimeout(300);
    await pageDesktop.screenshot({ path: path.join(ARTIFACT_DIR, 'lang-switcher-desktop-ta.png'), clip: { x: 0, y: 0, width: 1280, height: 600 } });

    // 3. Desktop 1280px - Hindi active
    await pageDesktop.click('#langBtn');
    await pageDesktop.click('.lang-option[data-lang="hi"]');
    await pageDesktop.waitForTimeout(300);
    await pageDesktop.screenshot({ path: path.join(ARTIFACT_DIR, 'lang-switcher-desktop-hi.png'), clip: { x: 0, y: 0, width: 1280, height: 600 } });

    await pageDesktop.close();

    // 4. Mobile 375px - Mobile menu open with language button
    const pageMobile = await browser.newPage({ viewport: { width: 375, height: 700 } });
    await pageMobile.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await pageMobile.click('#menuToggle');
    await pageMobile.waitForTimeout(300);
    await pageMobile.screenshot({ path: path.join(ARTIFACT_DIR, 'lang-switcher-mobile-drawer.png'), clip: { x: 0, y: 0, width: 375, height: 500 } });

    // 5. Mobile 320px - Tamil view (ensure no horizontal overflow)
    const page320 = await browser.newPage({ viewport: { width: 320, height: 700 } });
    await page320.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page320.evaluate(() => window.setLanguage('ta'));
    await page320.waitForTimeout(300);
    await page320.screenshot({ path: path.join(ARTIFACT_DIR, 'lang-switcher-mobile-320px-ta.png'), clip: { x: 0, y: 0, width: 320, height: 500 } });
    await page320.close();

    console.log('Screenshots captured successfully in artifact directory.');
  } finally {
    await browser.close();
    server.close();
  }
})();
