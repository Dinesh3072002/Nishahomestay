const fs = require('fs');

let tjs = fs.readFileSync('translations.js', 'utf8');

// Replace nav_call and nav_book in Tamil
tjs = tjs.replace('"nav_call": "இப்போது அழைக்கவும்"', '"nav_call": "அழைக்கவும்"');
tjs = tjs.replace('"nav_book": "முன்பதிவு / விசாரிக்க"', '"nav_book": "முன்பதிவு"');

// Replace nav_call and nav_book in Hindi
tjs = tjs.replace('"nav_call": "अभी कॉल करें"', '"nav_call": "कॉल करें"');
tjs = tjs.replace('"nav_book": "बुक करें / पूछताछ करें"', '"nav_book": "बुक करें"');

// Replace intl_heading in Tamil to split long compound word
tjs = tjs.replace('"intl_heading": "வெளிநாட்டிலிருந்து வருகை தருகிறீர்களா?"', '"intl_heading": "வெளிநாட்டில் இருந்து வருகை தருகிறீர்களா?"');

fs.writeFileSync('translations.js', tjs, 'utf8');
console.log('translations.js updated successfully');
