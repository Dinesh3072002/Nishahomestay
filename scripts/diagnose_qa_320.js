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

(async () => {
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 700 } });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });

    await page.click('#menuToggle');
    await page.click('#menuToggle');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    const info = await page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const scrollW = document.documentElement.scrollWidth;
      const bad = [];
      document.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > docW + 1) {
          bad.push({
            tag: el.tagName,
            id: el.id,
            cls: el.className,
            rRight: Math.round(r.right),
            sw: el.scrollWidth,
            cw: el.clientWidth,
            text: (el.textContent || '').trim().slice(0, 40)
          });
        }
      });
      return { docW, scrollW, bad };
    });

    console.log('ClientW:', info.docW, 'ScrollW:', info.scrollW);
    console.log('Bad elements:', info.bad);
    await page.close();
  } finally {
    await browser.close();
    server.close();
  }
})();
