const fs = require('fs');

const files = [
  'rooms/index.html',
  'homestay-near-isha-yoga-center/index.html',
  'rooms-near-adiyogi/index.html',
  'budget-stay-isha/index.html',
  '404.html'
];

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const h1 = c.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  console.log(`=== ${f} ===\nH1: ${h1 ? h1[0] : 'None'}`);
});
