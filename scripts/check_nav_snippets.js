const fs = require('fs');

console.log('--- rooms/index.html NAV ---');
const roomsHtml = fs.readFileSync('rooms/index.html', 'utf8');
const roomsNav = roomsHtml.match(/<nav[\s\S]*?<\/nav>/);
console.log(roomsNav ? roomsNav[0] : 'None');

console.log('--- rooms/index.html SCRIPTS ---');
const roomsScripts = roomsHtml.match(/<script[\s\S]*?<\/script>/g);
console.log(roomsScripts ? roomsScripts.join('\n') : 'None');

console.log('--- blog/budget-stay-near-isha-yoga-center/index.html NAV ---');
const blogHtml = fs.readFileSync('blog/budget-stay-near-isha-yoga-center/index.html', 'utf8');
const blogNav = blogHtml.match(/<nav[\s\S]*?<\/nav>/);
console.log(blogNav ? blogNav[0] : 'None');

console.log('--- blog/budget-stay-near-isha-yoga-center/index.html SCRIPTS ---');
const blogScripts = blogHtml.match(/<script[\s\S]*?<\/script>/g);
console.log(blogScripts ? blogScripts.join('\n') : 'None');
