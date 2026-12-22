const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find where Air Conditioning and Call Now appear without data-i18n
['Air Conditioning', 'High-Speed Wi-Fi', 'Feel at home', '1 GUEST', 'Visit Google listing', 'Review excerpts on Google Travel'].forEach(s => {
  let idx = 0;
  while ((idx = html.indexOf(s, idx)) !== -1) {
    console.log(`[${s}] at ${idx}:`, html.slice(Math.max(0, idx - 80), idx + 80).replace(/\s+/g, ' '));
    idx += s.length;
  }
});
