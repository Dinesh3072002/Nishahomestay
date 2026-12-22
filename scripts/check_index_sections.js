const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('class="amenities-grid"');
const end = html.indexOf('</section>', start);
console.log('=== AMENITIES ===');
console.log(html.slice(start, end).match(/<h3[\s\S]*?<\/h3>|<p[\s\S]*?<\/p>/g).join('\n'));

const revStart = html.indexOf('id="reviews"');
const revEnd = html.indexOf('</section>', revStart);
console.log('=== REVIEWS ===');
console.log(html.slice(revStart, revEnd).match(/<p[\s\S]*?<\/p>|<strong[\s\S]*?<\/strong>|<a [^>]*class="review-source"[\s\S]*?<\/a>|<a [^>]*Google Travel[\s\S]*?<\/a>/g).join('\n'));
