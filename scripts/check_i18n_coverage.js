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

getHtmlFiles('.').forEach(file => {
  if (file.includes('googlebad')) return;
  const c = fs.readFileSync(file, 'utf8');
  const i18nCount = (c.match(/data-i18n=/g) || []).length;
  const placeholderCount = (c.match(/data-i18n-placeholder=/g) || []).length;
  const ariaCount = (c.match(/data-i18n-aria=/g) || []).length;
  console.log(`${file}: data-i18n=${i18nCount}, placeholder=${placeholderCount}, aria=${ariaCount}`);
});
