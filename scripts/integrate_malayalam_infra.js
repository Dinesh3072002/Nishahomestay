const fs = require('fs');
const path = require('path');

function getHtmlFiles(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git') res = res.concat(getHtmlFiles(full));
    } else if (f.endsWith('.html')) res.push(full.replace(/\\/g, '/'));
  });
  return res;
}

const htmlFiles = getHtmlFiles('.').filter(f => !f.includes('googlebad'));

// 1. Update Google Fonts & langDropdown in all 14 HTML files
htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Add Noto Sans Malayalam to Google Fonts link
  if (!content.includes('Noto+Sans+Malayalam')) {
    if (content.includes('Noto+Sans+Devanagari:wght@400;500;600;700')) {
      content = content.replace(
        'Noto+Sans+Devanagari:wght@400;500;600;700',
        'Noto+Sans+Devanagari:wght@400;500;600;700&amp;family=Noto+Sans+Malayalam:wght@400;500;600;700'
      );
    } else if (content.includes('Noto+Sans+Devanagari')) {
      content = content.replace(
        'Noto+Sans+Tamil:wght@400;500;600;700',
        'Noto+Sans+Tamil:wght@400;500;600;700&amp;family=Noto+Sans+Malayalam:wght@400;500;600;700'
      );
    }
  }

  // Add Malayalam option to #langDropdown if not already present
  if (!content.includes('data-lang="ml"')) {
    if (content.includes('<li><button class="lang-option" data-lang="hi" type="button">हिन्दी</button></li>')) {
      content = content.replace(
        '<li><button class="lang-option" data-lang="hi" type="button">हिन्दी</button></li>',
        '<li><button class="lang-option" data-lang="hi" type="button">हिन्दी</button></li>\n<li><button class="lang-option" data-lang="ml" type="button">Malayalam (മലയാളം)</button></li>'
      );
    } else if (content.includes('<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="hi">हिन्दी</button></li>')) {
      content = content.replace(
        '<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="hi">हिन्दी</button></li>',
        '<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="hi">हिन्दी</button></li>\n<li role="presentation"><button type="button" class="lang-option" role="option" aria-selected="false" data-lang="ml">Malayalam (മലയാളം)</button></li>'
      );
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log(`[HTML] Updated ${file}`);
});

// 2. Update style.css
let css = fs.readFileSync('style.css', 'utf8');

if (!css.includes('Noto Sans Malayalam')) {
  css = css.replace(
    "'DM Sans','Noto Sans Tamil','Noto Sans Devanagari',Arial,sans-serif",
    "'DM Sans','Noto Sans Tamil','Noto Sans Devanagari','Noto Sans Malayalam',Arial,sans-serif"
  );
}

// Widen lang-dropdown slightly for "Malayalam (മലയാളം)"
css = css.replace(/min-width:\s*124px;/, 'min-width: 185px;');

// Add active nav class & Malayalam typography rules if not present
if (!css.includes("html[lang='ml']")) {
  const mlCss = `
/* Active Navigation Link Indicator */
.nav a.nav-active {
  color: #efc777 !important;
}

/* ==========================================================================
   MALAYALAM TYPOGRAPHY POLISH
   ========================================================================== */
html[lang='ml'] h1,
html[lang='ml'] h2,
html[lang='ml'] h3,
html[lang='ml'] .hero-subtitle,
html[lang='ml'] .price {
  font-family: 'Noto Sans Malayalam', var(--sans);
}

html[lang='ml'] h1,
html[lang='ml'] h2 {
  line-height: 1.25 !important;
}

html[lang='ml'] body,
html[lang='ml'] p {
  line-height: 1.7 !important;
}

/* Malayalam Desktop Nav fit */
@media (min-width: 1024px) and (max-width: 1340px) {
  html[lang='ml'] .nav {
    gap: 6px;
    font-size: 11.5px !important;
  }
  html[lang='ml'] .nav a {
    font-size: 11.5px !important;
    padding-inline: 1px;
  }
  html[lang='ml'] .nav-call {
    padding: 6px 8px;
    font-size: 11px !important;
  }
  html[lang='ml'] .nav-whatsapp {
    padding: 6px 10px;
    font-size: 11px !important;
  }
}

@media (min-width: 1341px) {
  html[lang='ml'] .nav {
    gap: 8px;
    font-size: 13px !important;
  }
  html[lang='ml'] .nav a {
    font-size: 13px !important;
  }
  html[lang='ml'] .nav-call {
    padding: 7px 10px;
    font-size: 12px !important;
  }
  html[lang='ml'] .nav-whatsapp {
    padding: 7px 12px;
    font-size: 12px !important;
  }
}
`;
  css += mlCss;
}

fs.writeFileSync('style.css', css, 'utf8');
console.log('[CSS] Updated style.css');
