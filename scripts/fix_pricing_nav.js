const fs = require('fs');

const updates = [
  {
    file: 'rooms/index.html',
    target: '<a href="../location/" data-i18n="nav_location">Location</a>',
    replacement: '<a href="../location/" data-i18n="nav_location">Location</a>\n<a href="#pricing" data-i18n="nav_pricing">Pricing</a>'
  },
  {
    file: 'homestay-near-isha-yoga-center/index.html',
    target: '<a href="../location/" data-i18n="nav_location">Location</a>',
    replacement: '<a href="../location/" data-i18n="nav_location">Location</a>\n<a href="../#pricing" data-i18n="nav_pricing">Pricing</a>'
  },
  {
    file: 'rooms-near-adiyogi/index.html',
    target: '<a href="../location/" data-i18n="nav_location">Location</a>',
    replacement: '<a href="../location/" data-i18n="nav_location">Location</a>\n<a href="../#pricing" data-i18n="nav_pricing">Pricing</a>'
  },
  {
    file: 'budget-stay-isha/index.html',
    target: '<a href="../location/" data-i18n="nav_location">Location</a>',
    replacement: '<a href="../location/" data-i18n="nav_location">Location</a>\n<a href="#pricing" data-i18n="nav_pricing">Pricing</a>'
  },
  {
    file: 'location/index.html',
    target: '<a class="nav-sublink" href="../location/" style="color:#efc777;" data-i18n="nav_location">Location</a>',
    replacement: '<a class="nav-sublink" href="../location/" style="color:#efc777;" data-i18n="nav_location">Location</a>\n<a href="../#pricing" data-i18n="nav_pricing">Pricing</a>'
  },
  {
    file: '404.html',
    target: '<a href="/location/" data-i18n="nav_location">Location</a>',
    replacement: '<a href="/location/" data-i18n="nav_location">Location</a>\n<a href="/#pricing" data-i18n="nav_pricing">Pricing</a>'
  }
];

updates.forEach(({ file, target, replacement }) => {
  let c = fs.readFileSync(file, 'utf8');
  if (c.includes('data-i18n="nav_pricing"')) {
    console.log(`[SKIP] ${file} already has nav_pricing`);
    return;
  }
  if (!c.includes(target)) {
    console.error(`[ERROR] Target not found in ${file}`);
    return;
  }
  c = c.replace(target, replacement);
  // Also add Book / Enquire to 404.html if missing
  if (file === '404.html' && !c.includes('data-i18n="nav_book"')) {
    c = c.replace(
      /(<a class="nav-call"[\s\S]*?<\/a>)/,
      '$1\n<a class="nav-whatsapp" href="/#booking" data-i18n="nav_book">Book / Enquire <span>→</span></a>'
    );
  }
  fs.writeFileSync(file, c, 'utf8');
  console.log(`[FIXED] Added Pricing nav link to ${file}`);
});
