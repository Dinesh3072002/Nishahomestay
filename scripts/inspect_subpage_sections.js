const fs = require('fs');

const files = [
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
  const hasFooter = c.includes('class="footer"');
  const hasBookingForm = c.includes('id="bookingForm"');
  const hasPopup = c.includes('id="enquiryDialog"');
  const h2s = (c.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  console.log(`=== ${f} ===`);
  console.log(`  footer=${hasFooter}, bookingForm=${hasBookingForm}, popup=${hasPopup}`);
  console.log(`  h2s:`, h2s);
});
