const fs = require('fs');
const path = require('path');

function getHtmlFiles(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git') res = res.concat(getHtmlFiles(full));
    } else if (f.endsWith('.html')) res.push(full);
  });
  return res;
}

getHtmlFiles('.').forEach(file => {
  const c = fs.readFileSync(file, 'utf8');
  const matches = c.match(/style=["'][^"']*font-size:[^"']*["']/g);
  if (matches) {
    console.log(file, matches);
  }
});
