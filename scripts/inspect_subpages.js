const fs = require('fs');

const subpages = [
  'rooms/index.html',
  'homestay-near-isha-yoga-center/index.html',
  'rooms-near-adiyogi/index.html',
  'budget-stay-isha/index.html',
  'location/index.html',
  '404.html',
  'blog/index.html',
  'blog/budget-stay-near-isha-yoga-center/index.html',
  'blog/family-stay-near-isha-yoga-center/index.html',
  'blog/isha-yoga-center-visitor-accommodation-guide/index.html',
  'blog/rooms-near-isha-yoga-center/index.html',
  'blog/semmedu-travel-guide/index.html',
  'blog/where-to-stay-near-adiyogi/index.html'
];

subpages.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const hasLangSelector = content.includes('lang-selector');
  const hasTranslations = content.includes('translations.js');
  const hasScript = content.includes('script.js');
  const hasFonts = content.includes('Noto+Sans');
  const navMatch = content.match(/<nav[^>]*id=["']nav["'][^>]*>([\s\S]*?)<\/nav>/);
  console.log(`${file}:
  hasLangSelector: ${hasLangSelector}
  hasTranslations: ${hasTranslations}
  hasScript: ${hasScript}
  hasFonts: ${hasFonts}
  navExists: ${!!navMatch}
  navLength: ${navMatch ? navMatch[0].length : 0}`);
});
