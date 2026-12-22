const fs = require('fs');
const path = require('path');
const t = require('../translations.js');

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

const usedKeys = new Set();
getHtmlFiles('.').forEach(file => {
  const c = fs.readFileSync(file, 'utf8');
  const matches = [...c.matchAll(/data-i18n(?:-placeholder|-aria)?="([^"]+)"/g)];
  matches.forEach(m => usedKeys.add(m[1]));
});

let errors = 0;
for (const key of usedKeys) {
  for (const lang of ['en', 'ta', 'hi', 'ml']) {
    if (!t[lang][key]) {
      console.error(`MISSING KEY "${key}" in language "${lang}"`);
      errors++;
    }
  }
}

console.log(`Checked ${usedKeys.size} unique data-i18n keys used in HTML across [en, ta, hi, ml]. Errors: ${errors}`);
if (errors > 0) process.exit(1);
