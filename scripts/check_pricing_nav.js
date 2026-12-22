const fs = require('fs');
const files = [
  'index.html',
  'rooms/index.html',
  'homestay-near-isha-yoga-center/index.html',
  'rooms-near-adiyogi/index.html',
  'budget-stay-isha/index.html',
  'location/index.html',
  '404.html',
  'blog/index.html'
];

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const hasPricingId = c.includes('id="pricing"') || c.includes("id='pricing'");
  const nav = c.match(/<nav[^>]*id=["']nav["'][^>]*>([\s\S]*?)<\/nav>/);
  const hasPricingLink = nav && nav[1].includes('nav_pricing');
  console.log(`${f}: has #pricing section=${hasPricingId}, has nav_pricing=${hasPricingLink}`);
});
