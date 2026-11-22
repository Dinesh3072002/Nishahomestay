const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const widths = [320, 360, 375, 390, 430, 768, 1024, 1101, 1150, 1180, 1200, 1280, 1440];
  const indexPath = 'file://' + path.resolve('index.html').replace(/\\/g, '/');

  console.log('--- Testing Lang Switch Layout ---');
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: 700 } });
    await page.goto(indexPath);
    
    // Inject the lang-selector into #nav with our proposed CSS
    await page.evaluate(() => {
      const style = document.createElement('style');
      style.textContent = `
        .lang-selector {
          position: relative;
          display: inline-block;
          font-family: var(--sans);
        }
        .lang-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(22, 61, 52, 0.7);
          color: #ffffff;
          border: 1px solid rgba(237, 189, 101, 0.4);
          border-radius: 20px;
          padding: 6px 14px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          outline: none;
          white-space: nowrap;
        }
        .lang-btn:hover, .lang-btn:focus-visible {
          background: rgba(22, 61, 52, 0.95);
          border-color: #edbd65;
          color: #edbd65;
        }
        .lang-btn svg {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }
        .lang-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: #12392f;
          border: 1px solid rgba(237, 189, 101, 0.3);
          border-radius: 12px;
          padding: 6px;
          min-width: 120px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          list-style: none;
          margin: 0;
          z-index: 100;
        }
        .lang-dropdown[hidden] {
          display: none;
        }
        .lang-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: 8px 12px;
          border: none;
          background: transparent;
          color: #ffffff;
          font-size: 13px;
          font-weight: 500;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
        }
        .lang-option:hover, .lang-option:focus-visible {
          background: rgba(237, 189, 101, 0.15);
          color: #edbd65;
        }
        .lang-option.active {
          color: #edbd65;
          font-weight: 700;
          background: rgba(237, 189, 101, 0.1);
        }
        /* Mobile menu styling when #nav is active drawer */
        @media (max-width: 1100px) {
          .lang-selector {
            order: -1;
            margin-bottom: 8px;
            align-self: flex-start;
          }
          .lang-btn {
            font-size: 14px;
            padding: 8px 16px;
          }
          .lang-dropdown {
            position: static;
            margin-top: 6px;
            background: rgba(0,0,0,0.25);
          }
        }
        /* Tight screen fit on 1101-1180px */
        @media (min-width: 1101px) and (max-width: 1180px) {
          .lang-btn {
            padding: 4px 6px;
            font-size: 11px;
            gap: 3px;
          }
          .lang-btn .lang-label-text {
            display: none;
          }
          .lang-btn .lang-code-text {
            display: inline;
          }
        }
        @media (min-width: 1181px) {
          .lang-btn .lang-code-text {
            display: none;
          }
        }
      `;
      document.head.appendChild(style);

      const nav = document.getElementById('nav');
      const langDiv = document.createElement('div');
      langDiv.className = 'lang-selector';
      langDiv.id = 'langSelector';
      langDiv.innerHTML = `
        <button type="button" class="lang-btn" id="langBtn" aria-haspopup="true" aria-expanded="false" aria-label="Change language">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          <span class="lang-label-text">English</span>
          <span class="lang-code-text" style="display:none;">EN</span>
          <svg aria-hidden="true" style="width:10px;height:10px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <ul class="lang-dropdown" id="langDropdown" role="menu" hidden>
          <li><button type="button" class="lang-option active" data-lang="en">English</button></li>
          <li><button type="button" class="lang-option" data-lang="ta">தமிழ்</button></li>
          <li><button type="button" class="lang-option" data-lang="hi">हिन्दी</button></li>
        </ul>
      `;
      nav.appendChild(langDiv);
    });

    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientW = await page.evaluate(() => document.documentElement.clientWidth);
    console.log(`${w}px: overflow=${hasOverflow} (scroll=${scrollW}, client=${clientW})`);
    await page.close();
  }

  await browser.close();
})();
