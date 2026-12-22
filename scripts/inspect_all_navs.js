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
  const c = fs.readFileSync(file, 'utf8');
  const nav = c.match(/<nav[^>]*id=["']nav["'][^>]*>([\s\S]*?)<\/nav>/);
  console.log('=== ' + file + ' ===');
  if (nav) {
    const links = nav[1].match(/<a[^>]*>[\s\S]*?<\/a>/g) || [];
    links.forEach(l => console.log('  ' + l.replace(/\s+/g, ' ').trim()));
  } else {
    console.log('  NO NAV');
  }
});
