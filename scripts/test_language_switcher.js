const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PORT = 8092;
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
  const results = { total: 0, passed: 0, failed: 0, errors: [] };

  function assert(condition, message) {
    results.total++;
    if (condition) {
      results.passed++;
      console.log(`[PASS] ${message}`);
    } else {
      results.failed++;
      console.error(`[FAIL] ${message}`);
      results.errors.push(message);
    }
  }

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();

    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    console.log('\n--- 1. Initial Load (English Default) ---');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    
    const initialLang = await page.evaluate(() => document.documentElement.lang);
    assert(initialLang === 'en', `Default html lang attribute is "en" (got "${initialLang}")`);

    const langBtnText = await page.$eval('#langBtn .lang-label-text', el => el.textContent.trim());
    assert(langBtnText === 'English', `Language button displays "English" initially (got "${langBtnText}")`);

    const isDropdownHidden = await page.$eval('#langDropdown', el => el.hidden);
    assert(isDropdownHidden === true, `Language dropdown is hidden by default`);

    const initialH1 = await page.$eval('h1', el => el.textContent.trim());
    assert(initialH1.includes('Affordable Homestay') || initialH1.includes('Stay Near Isha'), `H1 is in English initially: "${initialH1}"`);

    console.log('\n--- 2. Dropdown Interaction ---');
    await page.click('#langBtn');
    const isDropdownOpen = await page.$eval('#langDropdown', el => !el.hidden);
    const ariaExpanded = await page.$eval('#langBtn', el => el.getAttribute('aria-expanded'));
    assert(isDropdownOpen === true, `Clicking button opens dropdown`);
    assert(ariaExpanded === 'true', `Button aria-expanded is set to "true"`);

    const optionCount = await page.$$eval('.lang-option', els => els.length);
    assert(optionCount === 4, `Dropdown contains 4 language options (found ${optionCount})`);

    const optionLabels = await page.$$eval('.lang-option', els => els.map(e => e.textContent.trim()));
    assert(optionLabels.includes('English') && optionLabels.includes('தமிழ்') && optionLabels.includes('हिन्दी') && optionLabels.includes('മലയാളം'), 
      `Dropdown has English, தமிழ், हिन्दी, മലയാളം options: [${optionLabels.join(', ')}]`);

    console.log('\n--- 3. Switching to Tamil ---');
    await page.click('.lang-option[data-lang="ta"]');
    
    const taHidden = await page.$eval('#langDropdown', el => el.hidden);
    assert(taHidden === true, `Dropdown closes immediately after selecting Tamil`);

    const taHtmlLang = await page.evaluate(() => document.documentElement.lang);
    assert(taHtmlLang === 'ta', `document.documentElement.lang updated to "ta"`);

    const taSaved = await page.evaluate(() => localStorage.getItem('nisha_language'));
    assert(taSaved === 'ta', `localStorage saved "ta"`);

    const taBtnLabel = await page.$eval('#langBtn .lang-label-text', el => el.textContent.trim());
    assert(taBtnLabel === 'தமிழ்', `Language button label updated to "தமிழ்" (got "${taBtnLabel}")`);

    const taH1 = await page.$eval('h1', el => el.textContent.trim());
    assert(taH1.includes('ஈஷா யோகா மையம்') || taH1.includes('அமைதியான தங்குமிடம்'), `H1 translated to Tamil: "${taH1}"`);

    const taNavHome = await page.$eval('[data-i18n="nav_home"]', el => el.textContent.trim());
    assert(taNavHome === 'முகப்பு', `Nav Home translated to "முகப்பு" (got "${taNavHome}")`);

    const taNavRooms = await page.$eval('[data-i18n="nav_rooms"]', el => el.textContent.trim());
    assert(taNavRooms === 'அறைகள்', `Nav Rooms translated to "அறைகள்" (got "${taNavRooms}")`);

    const taAbout = await page.$eval('[data-i18n="about_welcome_label"]', el => el.textContent.trim());
    assert(taAbout === 'நிஷா ஹோம் ஸ்டேக்கு நல்வரவு', `About label translated to Tamil: "${taAbout}"`);

    const taFaqQ1 = await page.$eval('[data-i18n="faq_q1"]', el => el.textContent.trim());
    assert(taFaqQ1.includes('ஈஷா யோகா மையம்'), `FAQ Q1 translated to Tamil: "${taFaqQ1}"`);

    console.log('\n--- 4. Switching to Hindi ---');
    await page.click('#langBtn');
    await page.click('.lang-option[data-lang="hi"]');

    const hiHtmlLang = await page.evaluate(() => document.documentElement.lang);
    assert(hiHtmlLang === 'hi', `document.documentElement.lang updated to "hi"`);

    const hiSaved = await page.evaluate(() => localStorage.getItem('nisha_language'));
    assert(hiSaved === 'hi', `localStorage saved "hi"`);

    const hiBtnLabel = await page.$eval('#langBtn .lang-label-text', el => el.textContent.trim());
    assert(hiBtnLabel === 'हिन्दी', `Language button label updated to "हिन्दी" (got "${hiBtnLabel}")`);

    const hiH1 = await page.$eval('h1', el => el.textContent.trim());
    assert(hiH1.includes('ईशा योग केंद्र') || hiH1.includes('किफायती होमस्टे'), `H1 translated to Hindi: "${hiH1}"`);

    const hiNavHome = await page.$eval('[data-i18n="nav_home"]', el => el.textContent.trim());
    assert(hiNavHome === 'मुख्य पृष्ठ', `Nav Home translated to "मुख्य पृष्ठ" (got "${hiNavHome}")`);

    const hiFaqQ1 = await page.$eval('[data-i18n="faq_q1"]', el => el.textContent.trim());
    assert(hiFaqQ1.includes('ईशा योग केंद्र और आदियोगी'), `FAQ Q1 translated to Hindi: "${hiFaqQ1}"`);

    console.log('\n--- 5. Switching back to English ---');
    await page.click('#langBtn');
    await page.click('.lang-option[data-lang="en"]');

    const enHtmlLang = await page.evaluate(() => document.documentElement.lang);
    assert(enHtmlLang === 'en', `document.documentElement.lang restored to "en"`);

    const enNavHome = await page.$eval('[data-i18n="nav_home"]', el => el.textContent.trim());
    assert(enNavHome === 'Home', `Nav Home restored to "Home"`);

    console.log('\n--- 6. Persistence & Page Reopening ---');
    // Set to Tamil, reload page, check it remains Tamil
    await page.click('#langBtn');
    await page.click('.lang-option[data-lang="ta"]');
    await page.reload({ waitUntil: 'domcontentloaded' });

    const reloadedLang = await page.evaluate(() => document.documentElement.lang);
    assert(reloadedLang === 'ta', `On page reload, saved language "ta" is automatically restored`);

    const reloadedH1 = await page.$eval('h1', el => el.textContent.trim());
    assert(reloadedH1.includes('ஈஷா யோகா மையம்'), `On page reload, content remains translated to Tamil: "${reloadedH1}"`);

    // Reset back to English for standard baseline
    await page.click('#langBtn');
    await page.click('.lang-option[data-lang="en"]');

    console.log('\n--- 7. Viewport Responsiveness & Overflow Tests across Languages ---');
    const testWidths = [320, 360, 375, 390, 430, 768, 1024, 1101, 1280];
    for (const w of testWidths) {
      const vContext = await browser.newContext({ viewport: { width: w, height: 700 } });
      const vPage = await vContext.newPage();
      await vPage.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });

      // Test English overflow
      let overflow = await vPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(!overflow, `Zero horizontal overflow in English at ${w}px`);

      // Test Tamil overflow
      await vPage.evaluate(() => window.setLanguage('ta'));
      overflow = await vPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(!overflow, `Zero horizontal overflow in Tamil at ${w}px`);

      // Test Hindi overflow
      await vPage.evaluate(() => window.setLanguage('hi'));
      overflow = await vPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert(!overflow, `Zero horizontal overflow in Hindi at ${w}px`);

      await vContext.close();
    }

    assert(consoleErrors.length === 0, `Zero browser console errors (found ${consoleErrors.length})`);

    console.log('\n========================================');
    console.log(`TEST RESULTS: ${results.passed}/${results.total} PASSED, ${results.failed} FAILED`);
    console.log('========================================');

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }
})();
