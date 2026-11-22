const fs = require('fs');
const path = require('path');

const indexPath = path.resolve(__dirname, '../index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Update Google Fonts in <head>
html = html.replace(
  'family=DM+Sans:wght@400;500;600;700&amp;family=Playfair+Display:wght@500;600;700&amp;display=swap',
  'family=DM+Sans:wght@400;500;600;700&amp;family=Playfair+Display:wght@500;600;700&amp;family=Noto+Sans+Tamil:wght@400;500;600;700&amp;family=Noto+Sans+Devanagari:wght@400;500;600;700&amp;display=swap'
);

// 2. Skip to content
html = html.replace(
  '<a class="skip-link" href="#main">Skip to content</a>',
  '<a class="skip-link" href="#main" data-i18n="skip_content">Skip to content</a>'
);

// 3. Logo text subtitle
html = html.replace(
  '<small>STAY · RELAX · RECONNECT</small>',
  '<small data-i18n="logo_subtitle">STAY · RELAX · RECONNECT</small>'
);

// 4. Header nav & Language Selector
const langSelectorHtml = `<div class="lang-selector" id="langSelector">
<button aria-expanded="false" aria-haspopup="true" aria-label="Change language" class="lang-btn" id="langBtn" type="button">
<svg aria-hidden="true" class="lang-globe-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
<span class="lang-label-text">English</span>
<span class="lang-code-text" style="display:none;">EN</span>
<svg aria-hidden="true" class="lang-chevron-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
</button>
<ul class="lang-dropdown" hidden="" id="langDropdown" role="menu">
<li><button class="lang-option active" data-lang="en" type="button">English</button></li>
<li><button class="lang-option" data-lang="ta" type="button">தமிழ்</button></li>
<li><button class="lang-option" data-lang="hi" type="button">हिन्दी</button></li>
</ul>
</div>`;

const oldNav = `<nav class="nav" id="nav">
<a href="#home">Home</a>
<a href="rooms/">Rooms</a>
<a href="homestay-near-isha-yoga-center/">Near Isha</a>
<a href="rooms-near-adiyogi/">Near Adiyogi</a>
<a href="blog/">Blog</a>
<a href="location/">Location</a>
<a href="#pricing">Pricing</a>
<a class="nav-call" href="tel:+916381397636" data-track="header_call"><svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> Call Now</a>
<a class="nav-whatsapp" href="#booking">Book / Enquire <span>→</span></a>
</nav>`;

const newNav = `<nav class="nav" id="nav">
<a href="#home" data-i18n="nav_home">Home</a>
<a href="rooms/" data-i18n="nav_rooms">Rooms</a>
<a href="homestay-near-isha-yoga-center/" data-i18n="nav_near_isha">Near Isha</a>
<a href="rooms-near-adiyogi/" data-i18n="nav_near_adiyogi">Near Adiyogi</a>
<a href="blog/" data-i18n="nav_blog">Blog</a>
<a href="location/" data-i18n="nav_location">Location</a>
<a href="#pricing" data-i18n="nav_pricing">Pricing</a>
<a class="nav-call" href="tel:+916381397636" data-track="header_call" data-i18n="nav_call"><svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> Call Now</a>
<a class="nav-whatsapp" href="#booking" data-i18n="nav_book">Book / Enquire <span>→</span></a>
${langSelectorHtml}
</nav>`;

html = html.replace(oldNav, newNav);

// 5. Hero Section
html = html.replace(
  '<div class="eyebrow">WELCOME TO <span></span></div>',
  '<div class="eyebrow" data-i18n="hero_eyebrow">WELCOME TO <span></span></div>'
);
html = html.replace(
  '<h1>Affordable Homestay &amp; <em>Stay Near Isha Yoga Center Coimbatore</em></h1>',
  '<h1 data-i18n="hero_h1_html">Affordable Homestay &amp; <em>Stay Near Isha Yoga Center Coimbatore</em></h1>'
);
html = html.replace(
  '<h2 class="hero-subtitle">In Semmedu, Coimbatore – Peaceful Stay Near Adiyogi</h2>',
  '<h2 class="hero-subtitle" data-i18n="hero_subtitle">In Semmedu, Coimbatore – Peaceful Stay Near Adiyogi</h2>'
);
html = html.replace(
  '<p>Looking for a homestay near Isha Yoga Center in Coimbatore? Nisha Home Stay offers furnished 1BHK accommodation with AC and Non-AC options for families and visitors seeking a comfortable stay near Adiyogi.</p>',
  '<p data-i18n="hero_p">Looking for a homestay near Isha Yoga Center in Coimbatore? Nisha Home Stay offers furnished 1BHK accommodation with AC and Non-AC options for families and visitors seeking a comfortable stay near Adiyogi.</p>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="hero_call">\n<svg aria-hidden="true" class="ui-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>\nCall Now\n</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="hero_call" data-i18n="hero_call">\n<svg aria-hidden="true" class="ui-icon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>\nCall Now\n</a>'
);
html = html.replace(
  '<a class="btn btn-light" href="#booking" data-track="hero_whatsapp">WhatsApp <span>→</span></a>',
  '<a class="btn btn-light" href="#booking" data-track="hero_whatsapp" data-i18n="hero_whatsapp">WhatsApp <span>→</span></a>'
);
html = html.replace(
  '<strong>8 Mins to Isha • 10 Mins to Adiyogi</strong>',
  '<strong data-i18n="hero_note_time">8 Mins to Isha • 10 Mins to Adiyogi</strong>'
);
html = html.replace(
  '330/1, NGR Street, Semmedu, Coimbatore</span>',
  '<span data-i18n="hero_note_address">330/1, NGR Street, Semmedu, Coimbatore</span></span>'
);
html = html.replace(
  '<span class="image-note">Artistically enhanced property photograph</span>',
  '<span class="image-note" data-i18n="hero_img_note">Artistically enhanced property photograph</span>'
);

// 6. Trust Bar
html = html.replace(
  '<strong>Feel at home</strong><span>Three furnished 1BHK units</span>',
  '<strong data-i18n="trust_1_title">Feel at home</strong><span data-i18n="trust_1_sub">Three furnished 1BHK units</span>'
);
html = html.replace(
  '<strong>Room for everyone</strong><span>Up to 7 guests per unit</span>',
  '<strong data-i18n="trust_2_title">Room for everyone</strong><span data-i18n="trust_2_sub">Up to 7 guests per unit</span>'
);
html = html.replace(
  '<strong>From ₹1,500</strong><span>Per 24-hour stay</span>',
  '<strong data-i18n="trust_3_title">From ₹1,500</strong><span data-i18n="trust_3_sub">Per 24-hour stay</span>'
);
html = html.replace(
  '<strong>Guest experiences</strong><span>Explore Google reviews →</span>',
  '<strong data-i18n="trust_4_title">Guest experiences</strong><span data-i18n="trust_4_sub">Explore Google reviews →</span>'
);

// 7. About Section
html = html.replace(
  '<span class="section-label">WELCOME TO NISHA HOME STAY</span>',
  '<span class="section-label" data-i18n="about_welcome_label">WELCOME TO NISHA HOME STAY</span>'
);
html = html.replace(
  '<h2>A Peaceful <em>Family Homestay</em> Near Isha Yoga Center</h2>',
  '<h2 data-i18n="about_h2_html">A Peaceful <em>Family Homestay</em> Near Isha Yoga Center</h2>'
);
html = html.replace(
  '<p class="lead">Looking for accommodation near Isha Foundation? Nisha Home Stay is a family-run homestay in Semmedu at 330/1, NGR Street, Coimbatore, Tamil Nadu 641114. Our furnished 1BHK rooms offer a comfortable base for visiting Isha Yoga Center, Adiyogi, Dhyanalinga and the Velliangiri Hills area.</p>',
  '<p class="lead" data-i18n="about_lead">Looking for accommodation near Isha Foundation? Nisha Home Stay is a family-run homestay in Semmedu at 330/1, NGR Street, Coimbatore, Tamil Nadu 641114. Our furnished 1BHK rooms offer a comfortable base for visiting Isha Yoga Center, Adiyogi, Dhyanalinga and the Velliangiri Hills area.</p>'
);
html = html.replace(
  '<p>Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving). Our property is ideal for yoga participants, families, and travelers seeking rest in a calm village environment with clean mountain air.</p>',
  '<p data-i18n="about_p_dist">Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving). Our property is ideal for yoga participants, families, and travelers seeking rest in a calm village environment with clean mountain air.</p>'
);
html = html.replace('<div><span>✓</span> AC &amp; Non-AC Rooms</div>', '<div><span>✓</span> <span data-i18n="about_hl_1">AC &amp; Non-AC Rooms</span></div>');
html = html.replace('<div><span>✓</span> Attached Bathrooms</div>', '<div><span>✓</span> <span data-i18n="about_hl_2">Attached Bathrooms</span></div>');
html = html.replace('<div><span>✓</span> Wi-Fi Available</div>', '<div><span>✓</span> <span data-i18n="about_hl_3">Wi-Fi Available</span></div>');
html = html.replace('<div><span>✓</span> Car &amp; Bike Parking</div>', '<div><span>✓</span> <span data-i18n="about_hl_4">Car &amp; Bike Parking</span></div>');
html = html.replace(
  '<a class="btn btn-outline" href="rooms/">View Room Details →</a>',
  '<a class="btn btn-outline" href="rooms/" data-i18n="about_btn_rooms">View Room Details →</a>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="about_call">Call +91 63813 97636</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="about_call" data-i18n="about_btn_call">Call +91 63813 97636</a>'
);

// 8. Why Stay Section
html = html.replace(
  '<span class="section-label">WHY STAY WITH US?</span>',
  '<span class="section-label" data-i18n="why_label">WHY STAY WITH US?</span>'
);
html = html.replace(
  '<h2>Comfort, Proximity &amp; Warm Family Hospitality</h2>',
  '<h2 data-i18n="why_title">Comfort, Proximity &amp; Warm Family Hospitality</h2>'
);
html = html.replace(
  '<p>Enjoy a relaxed stay near Isha Yoga Center Coimbatore, with peaceful surroundings, private attached bathrooms and warm family hospitality at Nisha Home Stay.</p>',
  '<p data-i18n="why_lead">Enjoy a relaxed stay near Isha Yoga Center Coimbatore, with peaceful surroundings, private attached bathrooms and warm family hospitality at Nisha Home Stay.</p>'
);
html = html.replace('<h3>Excellent Location (Near Isha &amp; Adiyogi)</h3>', '<h3 data-i18n="why_1_title">Excellent Location (Near Isha &amp; Adiyogi)</h3>');
html = html.replace(
  '<p>Our homestay is located in Semmedu. Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving) and Adiyogi Shiva Statue is approximately 2.2 km (10 minutes driving). Avoid city traffic and enjoy tranquil rural surroundings.</p>',
  '<p data-i18n="why_1_p">Our homestay is located in Semmedu. Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving) and Adiyogi Shiva Statue is approximately 2.2 km (10 minutes driving). Avoid city traffic and enjoy tranquil rural surroundings.</p>'
);
html = html.replace('<h3>Warm Family Hospitality</h3>', '<h3 data-i18n="why_2_title">Warm Family Hospitality</h3>');
html = html.replace(
  '<p>We are a caring Tamil family welcoming guests from around India and the world. We assist with transportation, local guidance, taxi arrangements, and scooter rentals.</p>',
  '<p data-i18n="why_2_p">We are a caring Tamil family welcoming guests from around India and the world. We assist with transportation, local guidance, taxi arrangements, and scooter rentals.</p>'
);
html = html.replace('<h3>Home-Cooked Vegetarian Meals</h3>', '<h3 data-i18n="why_3_title">Home-Cooked Vegetarian Meals</h3>');
html = html.replace(
  '<p>Enjoy fresh, traditional South Indian vegetarian food prepared with care in our family kitchen upon advance request.</p>',
  '<p data-i18n="why_3_p">Enjoy fresh, traditional South Indian vegetarian food prepared with care in our family kitchen upon advance request.</p>'
);
html = html.replace('<h3>Spacious 1BHK Accommodations</h3>', '<h3 data-i18n="why_4_title">Spacious 1BHK Accommodations</h3>');
html = html.replace(
  '<p>Three clean, independent 1BHK units featuring bedroom, hall, private attached bathroom, and kitchen space. Accommodates 1 to 7 guests comfortably.</p>',
  '<p data-i18n="why_4_p">Three clean, independent 1BHK units featuring bedroom, hall, private attached bathroom, and kitchen space. Accommodates 1 to 7 guests comfortably.</p>'
);
html = html.replace('<h3>Convenient Services</h3>', '<h3 data-i18n="why_5_title">Convenient Services</h3>');
html = html.replace('<li>Scooter rental on request</li>', '<li data-i18n="why_5_li1">Scooter rental on request</li>');
html = html.replace('<li>Laundry facilities &amp; washing machine</li>', '<li data-i18n="why_5_li2">Laundry facilities &amp; washing machine</li>');
html = html.replace('<li>High-speed Wi-Fi</li>', '<li data-i18n="why_5_li3">High-speed Wi-Fi</li>');
html = html.replace('<li>Hot water &amp; power backup</li>', '<li data-i18n="why_5_li4">Hot water &amp; power backup</li>');
html = html.replace('<li>Transportation assistance</li>', '<li data-i18n="why_5_li5">Transportation assistance</li>');
html = html.replace('<h3>International Guests Welcome</h3>', '<h3 data-i18n="why_6_title">International Guests Welcome</h3>');
html = html.replace(
  '<p>We welcome international devotees and travelers visiting Isha Foundation, providing full assistance with official <em>C-Form registration</em>.</p>',
  '<p data-i18n="why_6_p_html">We welcome international devotees and travelers visiting Isha Foundation, providing full assistance with official <em>C-Form registration</em>.</p>'
);

// 9. Stay Features Section
html = html.replace(
  '<span class="section-label">YOUR PRIVATE SPACE</span>',
  '<span class="section-label" data-i18n="stay_label">YOUR PRIVATE SPACE</span>'
);
html = html.replace(
  '<h2>Furnished 1BHK Rooms Near Isha Yoga Center</h2>',
  '<h2 data-i18n="stay_h2">Furnished 1BHK Rooms Near Isha Yoga Center</h2>'
);
html = html.replace(
  '<p>Our three fully furnished 1BHK units in Semmedu feature AC and Non-AC room choices with private attached bathrooms, suited for short visits and extended long stays. Each unit accommodates up to 7 guests.</p>',
  '<p data-i18n="stay_lead">Our three fully furnished 1BHK units in Semmedu feature AC and Non-AC room choices with private attached bathrooms, suited for short visits and extended long stays. Each unit accommodates up to 7 guests.</p>'
);
html = html.replace('<h3>AC &amp; Non-AC Rooms Near Isha</h3>', '<h3 data-i18n="stay_card1_h3">AC &amp; Non-AC Rooms Near Isha</h3>');
html = html.replace(
  '<p>Stay comfortably with air conditioning or natural ventilation, private attached bathroom with hot water, Wi-Fi, and kitchen facilities.</p>',
  '<p data-i18n="stay_card1_p">Stay comfortably with air conditioning or natural ventilation, private attached bathroom with hot water, Wi-Fi, and kitchen facilities.</p>'
);
html = html.replace('<h3>Family Stay Near Adiyogi (Up to 7 Guests)</h3>', '<h3 data-i18n="stay_card2_h3">Family Stay Near Adiyogi (Up to 7 Guests)</h3>');
html = html.replace(
  '<p>Spacious living hall and bedroom layout ideal for families and group travelers visiting Isha Yoga Center together.</p>',
  '<p data-i18n="stay_card2_p">Spacious living hall and bedroom layout ideal for families and group travelers visiting Isha Yoga Center together.</p>'
);
html = html.replace('<h3>Long Stays &amp; Volunteer Rentals</h3>', '<h3 data-i18n="stay_card3_h3">Long Stays &amp; Volunteer Rentals</h3>');
html = html.replace(
  '<p>Looking for monthly or yearly 1BHK rental near Isha Yoga Center? Enjoy home comforts, quiet environment, and weekly/monthly rates.</p>',
  '<p data-i18n="stay_card3_p">Looking for monthly or yearly 1BHK rental near Isha Yoga Center? Enjoy home comforts, quiet environment, and weekly/monthly rates.</p>'
);

// Room call & details buttons
html = html.replaceAll(
  'Call to Book</a>',
  'Call to Book</a>'
);
html = html.replaceAll(
  '<a class="btn btn-primary btn-sm" href="tel:+916381397636"',
  '<a class="btn btn-primary btn-sm" href="tel:+916381397636" data-i18n="btn_call_book"'
);
html = html.replaceAll(
  '<a class="text-link" href="rooms/">View Details →</a>',
  '<a class="text-link" href="rooms/" data-i18n="btn_view_details">View Details →</a>'
);

// 10. Gallery
html = html.replace(
  '<span class="section-label">A GLIMPSE INSIDE</span>',
  '<span class="section-label" data-i18n="gallery_label">A GLIMPSE INSIDE</span>'
);
html = html.replace(
  '<h2>A little closer<br/>to home.</h2>',
  '<h2 data-i18n="gallery_h2_html">A little closer<br/>to home.</h2>'
);
html = html.replace(
  '<p>Explore our rooms, everyday comforts and peaceful surroundings in Semmedu.</p>',
  '<p data-i18n="gallery_p">Explore our rooms, everyday comforts and peaceful surroundings in Semmedu.</p>'
);
html = html.replace(
  '<a class="btn btn-dark" href="tel:+916381397636" data-track="gallery_call">Call for Availability →</a>',
  '<a class="btn btn-dark" href="tel:+916381397636" data-track="gallery_call" data-i18n="gallery_btn">Call for Availability →</a>'
);
html = html.replace('<span>Exterior ↗</span>', '<span data-i18n="gallery_item_ext">Exterior ↗</span>');
html = html.replace('<span>Bedroom ↗</span>', '<span data-i18n="gallery_item_bed">Bedroom ↗</span>');
html = html.replace('<span>Living room ↗</span>', '<span data-i18n="gallery_item_living">Living room ↗</span>');
html = html.replace('<span>Kitchen ↗</span>', '<span data-i18n="gallery_item_kitchen">Kitchen ↗</span>');
html = html.replace('<span>Bathroom ↗</span>', '<span data-i18n="gallery_item_bath">Bathroom ↗</span>');
html = html.replace('<span>Surroundings ↗</span>', '<span data-i18n="gallery_item_surround">Surroundings ↗</span>');

// 11. Amenities
html = html.replace(
  '<span class="section-label">COMFORTS &amp; AMENITIES</span>',
  '<span class="section-label" data-i18n="amenities_label">COMFORTS &amp; AMENITIES</span>'
);
html = html.replace(
  '<h2>Everything you need <em>for a comfortable stay.</em></h2>',
  '<h2 data-i18n="amenities_h2_html">Everything you need <em>for a comfortable stay.</em></h2>'
);
html = html.replace('<h3>Air Conditioning</h3>\n<p>Cool AC rooms for complete comfort.</p>', '<h3 data-i18n="amenity_ac_title">Air Conditioning</h3>\n<p data-i18n="amenity_ac_desc">Cool AC rooms for complete comfort.</p>');
html = html.replace('<h3>High-Speed Wi-Fi</h3>\n<p>Seamless internet access for guests.</p>', '<h3 data-i18n="amenity_wifi_title">High-Speed Wi-Fi</h3>\n<p data-i18n="amenity_wifi_desc">Seamless internet access for guests.</p>');
html = html.replace('<h3>Attached Bathrooms</h3>\n<p>Private clean bathroom with hot water.</p>', '<h3 data-i18n="amenity_bath_title">Attached Bathrooms</h3>\n<p data-i18n="amenity_bath_desc">Private clean bathroom with hot water.</p>');
html = html.replace('<h3>Refrigerator</h3>\n<p>Store your fresh fruits and essentials.</p>', '<h3 data-i18n="amenity_fridge_title">Refrigerator</h3>\n<p data-i18n="amenity_fridge_desc">Store your fresh fruits and essentials.</p>');
html = html.replace('<h3>Washing Machine</h3>\n<p>Convenient laundry for longer stays.</p>', '<h3 data-i18n="amenity_wm_title">Washing Machine</h3>\n<p data-i18n="amenity_wm_desc">Convenient laundry for longer stays.</p>');
html = html.replace('<h3>Secure Parking</h3>\n<p>On-site parking for cars and two-wheelers.</p>', '<h3 data-i18n="amenity_parking_title">Secure Parking</h3>\n<p data-i18n="amenity_parking_desc">On-site parking for cars and two-wheelers.</p>');
html = html.replace('<h3>Power Backup</h3>\n<p>Inverter backup for uninterrupted light &amp; fan.</p>', '<h3 data-i18n="amenity_power_title">Power Backup</h3>\n<p data-i18n="amenity_power_desc">Inverter backup for uninterrupted light &amp; fan.</p>');
html = html.replace('<h3>Meditation Space</h3>\n<p>Quiet setting for your daily yoga practices.</p>', '<h3 data-i18n="amenity_meditation_title">Meditation Space</h3>\n<p data-i18n="amenity_meditation_desc">Quiet setting for your daily yoga practices.</p>');
html = html.replace('<h3>Scooter Rental</h3>\n<p>Easy two-wheeler rental to commute to Isha.</p>', '<h3 data-i18n="amenity_scooter_title">Scooter Rental</h3>\n<p data-i18n="amenity_scooter_desc">Easy two-wheeler rental to commute to Isha.</p>');
html = html.replace('<h3>Local Guidance</h3>\n<p>Advice on ashram timings, buses and cabs.</p>', '<h3 data-i18n="amenity_guide_title">Local Guidance</h3>\n<p data-i18n="amenity_guide_desc">Advice on ashram timings, buses and cabs.</p>');

// 12. Pricing
html = html.replace(
  '<span class="section-label">SIMPLE &amp; TRANSPARENT TARIFF</span>',
  '<span class="section-label" data-i18n="pricing_label">SIMPLE &amp; TRANSPARENT TARIFF</span>'
);
html = html.replace(
  '<h2>Budget Rooms Near Isha Yoga Center</h2>',
  '<h2 data-i18n="pricing_h2">Budget Rooms Near Isha Yoga Center</h2>'
);
html = html.replace(
  '<p>Plan an affordable budget stay near Isha Yoga Center with rates based transparently on the number of guests in each furnished 1BHK unit. Prices start at ₹1,500 per 24-hour stay, subject to applicable occupancy and booking conditions. <a href="budget-stay-isha/" style="color: #edbd65; text-decoration: underline; font-weight: 600;">Explore our complete Budget Stay Guide →</a></p>',
  '<p data-i18n="pricing_p_html">Plan an affordable budget stay near Isha Yoga Center with rates based transparently on the number of guests in each furnished 1BHK unit. Prices start at ₹1,500 per 24-hour stay, subject to applicable occupancy and booking conditions. <a href="budget-stay-isha/" style="color: #edbd65; text-decoration: underline; font-weight: 600;">Explore our complete Budget Stay Guide →</a></p>'
);
html = html.replace('<span class="popular">POPULAR</span>', '<span class="popular" data-i18n="price_popular_badge">POPULAR</span>');
html = html.replaceAll('<span class="price-period">per 24-hour stay</span>', '<span class="price-period" data-i18n="price_per_24h">per 24-hour stay</span>');
html = html.replace('<p>Ideal for solo spiritual seekers &amp; meditators.</p>', '<p data-i18n="price_1_desc">Ideal for solo spiritual seekers &amp; meditators.</p>');
html = html.replace('<p>Ideal for couples or two friends.</p>', '<p data-i18n="price_2_desc">Ideal for couples or two friends.</p>');
html = html.replace('<p>Spacious accommodation for small families.</p>', '<p data-i18n="price_3_desc">Spacious accommodation for small families.</p>');
html = html.replace('<p>Comfortable choice for families and group visits.</p>', '<p data-i18n="price_4_desc">Comfortable choice for families and group visits.</p>');
html = html.replace('<p>Maximum unit capacity for full family stay.</p>', '<p data-i18n="price_6_desc">Maximum unit capacity for full family stay.</p>');

// 13. Long Stay
html = html.replace(
  '<span class="section-label">LONG STAYS &amp; MONTHLY RENTALS</span>',
  '<span class="section-label" data-i18n="longstay_label">LONG STAYS &amp; MONTHLY RENTALS</span>'
);
html = html.replace(
  '<h3>Planning an Extended Stay for Isha Programs?</h3>',
  '<h3 data-i18n="longstay_h3">Planning an Extended Stay for Isha Programs?</h3>'
);
html = html.replace(
  '<p>Special weekly, monthly, and yearly stay arrangements are available for program participants and volunteers. Call us directly for custom quotes.</p>',
  '<p data-i18n="longstay_p">Special weekly, monthly, and yearly stay arrangements are available for program participants and volunteers. Call us directly for custom quotes.</p>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="longstay_call">Call for Long Stay Rates →</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="longstay_call" data-i18n="longstay_btn">Call for Long Stay Rates →</a>'
);

// 14. Nearby
html = html.replace(
  '<span class="section-label">EXPLORE THE AREA</span>',
  '<span class="section-label" data-i18n="nearby_label">EXPLORE THE AREA</span>'
);
html = html.replace(
  '<h2>Close to the Places <em>You Came to Experience.</em></h2>',
  '<h2 data-i18n="nearby_h2_html">Close to the Places <em>You Came to Experience.</em></h2>'
);
html = html.replace(
  '<p>Staying in Semmedu places you right on the primary route to Isha Yoga Center, Adiyogi Shiva Statue, and the sacred Velliangiri Foothills.</p>',
  '<p data-i18n="nearby_p">Staying in Semmedu places you right on the primary route to Isha Yoga Center, Adiyogi Shiva Statue, and the sacred Velliangiri Foothills.</p>'
);
html = html.replace(
  '<strong>Isha Yoga Center (~1.8 km)</strong>\n<span>8 minutes driving via Semmedu–Poondi Road</span>',
  '<strong data-i18n="nearby_isha_title">Isha Yoga Center (~1.8 km)</strong>\n<span data-i18n="nearby_isha_sub">8 minutes driving via Semmedu–Poondi Road</span>'
);
html = html.replace(
  '<strong>Adiyogi Shiva Statue (~2.2 km)</strong>\n<span>10 minutes driving • 7:00 PM Divya Darshanam</span>',
  '<strong data-i18n="nearby_adiyogi_title">Adiyogi Shiva Statue (~2.2 km)</strong>\n<span data-i18n="nearby_adiyogi_sub">10 minutes driving • 7:00 PM Divya Darshanam</span>'
);
html = html.replace(
  '<strong>Velliangiri Foothills &amp; Trekking (~5 km)</strong>\n<span>Starting point for temple pilgrimage &amp; nature trails</span>',
  '<strong data-i18n="nearby_velliangiri_title">Velliangiri Foothills &amp; Trekking (~5 km)</strong>\n<span data-i18n="nearby_velliangiri_sub">Starting point for temple pilgrimage &amp; nature trails</span>'
);
html = html.replace(
  '<a class="btn btn-outline" href="location/">Read Complete Directions &amp; Transit Guide →</a>',
  '<a class="btn btn-outline" href="location/" data-i18n="nearby_btn_directions">Read Complete Directions &amp; Transit Guide →</a>'
);
html = html.replace(
  '<strong>8 MINS TO ISHA</strong>',
  '<strong data-i18n="nearby_badge_text">8 MINS TO ISHA</strong>'
);

// 15. International
html = html.replace(
  '<span class="section-label">A WELCOMING HOMESTAY</span>',
  '<span class="section-label" data-i18n="intl_label">A WELCOMING HOMESTAY</span>'
);
html = html.replace(
  '<h2>Travelling from <em>Foreign Countries?</em></h2>',
  '<h2 data-i18n="intl_h2_html">Travelling from <em>Foreign Countries?</em></h2>'
);
html = html.replace(
  '<p>Nisha Home Stay warmly welcomes international devotees and visitors traveling to the Isha Yoga Center in Coimbatore from overseas. We assist with all required foreigner documentation including <strong>C-Form registration</strong>.</p>',
  '<p data-i18n="intl_p1_html">Nisha Home Stay warmly welcomes international devotees and visitors traveling to the Isha Yoga Center in Coimbatore from overseas. We assist with all required foreigner documentation including <strong>C-Form registration</strong>.</p>'
);
html = html.replace(
  '<p class="small-copy">Feel secure and comfortable in a peaceful family environment with home food and friendly local assistance.</p>',
  '<p class="small-copy" data-i18n="intl_p2">Feel secure and comfortable in a peaceful family environment with home food and friendly local assistance.</p>'
);
html = html.replace(
  '<a class="btn btn-light" href="tel:+916381397636" data-track="international_call">Call Us: +91 63813 97636</a>',
  '<a class="btn btn-light" href="tel:+916381397636" data-track="international_call" data-i18n="intl_btn">Call Us: +91 63813 97636</a>'
);

// 16. Food
html = html.replace(
  '<span class="section-label">HOME COOKED MEALS</span>',
  '<span class="section-label" data-i18n="food_label">HOME COOKED MEALS</span>'
);
html = html.replace(
  '<h2>A Taste of <em>Home.</em></h2>',
  '<h2 data-i18n="food_h2_html">A Taste of <em>Home.</em></h2>'
);
html = html.replace(
  '<p>Need healthy, wholesome home-cooked food during your stay? Fresh South Indian vegetarian breakfast, lunch, and dinner can be prepared on advance request.</p>',
  '<p data-i18n="food_p1">Need healthy, wholesome home-cooked food during your stay? Fresh South Indian vegetarian breakfast, lunch, and dinner can be prepared on advance request.</p>'
);
html = html.replace(
  '<p class="small-copy">Please inform us during booking or prior to check-in so we can prepare fresh meals according to your requirements.</p>',
  '<p class="small-copy" data-i18n="food_p2">Please inform us during booking or prior to check-in so we can prepare fresh meals according to your requirements.</p>'
);
html = html.replace(
  '<a class="btn btn-outline" href="tel:+916381397636" data-track="food_call">Enquire About Meals</a>',
  '<a class="btn btn-outline" href="tel:+916381397636" data-track="food_call" data-i18n="food_btn">Enquire About Meals</a>'
);

// 17. Reviews
html = html.replace(
  '<span class="section-label">GUEST EXPERIENCES</span>',
  '<span class="section-label" data-i18n="reviews_label">GUEST EXPERIENCES</span>'
);
html = html.replace(
  '<h2>What Our Guests <em>Say.</em></h2>',
  '<h2 data-i18n="reviews_h2_html">What Our Guests <em>Say.</em></h2>'
);
html = html.replace(
  '<span>Authentic feedback from real guests</span>',
  '<span data-i18n="reviews_rating_text">Authentic feedback from real guests</span>'
);
html = html.replace(
  '<a class="text-link" href="https://maps.app.goo.gl/rpPwsUReKJ6btsKZ8" rel="noopener noreferrer" target="_blank">Read all Google reviews →</a>',
  '<a class="text-link" href="https://maps.app.goo.gl/rpPwsUReKJ6btsKZ8" rel="noopener noreferrer" target="_blank" data-i18n="reviews_all_link">Read all Google reviews →</a>'
);
html = html.replace(
  '<p class="small-copy">Guest feedback reproduced from verified public listings. Visit Google for live reviews and ratings.</p>',
  '<p class="small-copy" data-i18n="reviews_disclaimer">Guest feedback reproduced from verified public listings. Visit Google for live reviews and ratings.</p>'
);

// 18. FAQ
html = html.replace(
  '<span class="section-label">FREQUENTLY ASKED QUESTIONS</span>',
  '<span class="section-label" data-i18n="faq_label">FREQUENTLY ASKED QUESTIONS</span>'
);
html = html.replace(
  '<h2>Everything you <em>may want to know.</em></h2>',
  '<h2 data-i18n="faq_h2_html">Everything you <em>may want to know.</em></h2>'
);
html = html.replace(
  '<p>Need more information about rooms, distance, or directions? Call us directly or message on WhatsApp.</p>',
  '<p data-i18n="faq_lead">Need more information about rooms, distance, or directions? Call us directly or message on WhatsApp.</p>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="faq_call">Call: +91 63813 97636</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="faq_call" data-i18n="faq_btn_call">Call: +91 63813 97636</a>'
);
html = html.replace(
  '<a class="text-link" href="https://wa.me/916381397636" rel="noopener noreferrer" target="_blank" data-track="faq_whatsapp">Ask us on WhatsApp →</a>',
  '<a class="text-link" href="https://wa.me/916381397636" rel="noopener noreferrer" target="_blank" data-track="faq_whatsapp" data-i18n="faq_btn_wa">Ask us on WhatsApp →</a>'
);

for (let i = 1; i <= 10; i++) {
  html = html.replace(
    new RegExp(`<button class="faq-question">\\s*<span>([^<]+)</span>`, 'm'),
    `<button class="faq-question">\n<span data-i18n="faq_q${i}">$1</span>`
  );
  html = html.replace(
    new RegExp(`<div class="faq-answer">\\s*<p>([^<]+(?:<strong>[^<]+</strong>[^<]+)?)</p>`, 'm'),
    `<div class="faq-answer">\n<p data-i18n="faq_a${i}">$1</p>`
  );
}

// 19. Booking Section
html = html.replace(
  '<span class="section-label">PLAN YOUR STAY</span>',
  '<span class="section-label" data-i18n="book_label">PLAN YOUR STAY</span>'
);
html = html.replace(
  '<h2>Ready to Reserve <em>Your Comfortable Stay?</em></h2>',
  '<h2 data-i18n="book_h2_html">Ready to Reserve <em>Your Comfortable Stay?</em></h2>'
);
html = html.replace(
  '<p>Direct phone booking is fastest. Call us now or send your stay details below to check availability and confirm price directly on WhatsApp.</p>',
  '<p data-i18n="book_lead">Direct phone booking is fastest. Call us now or send your stay details below to check availability and confirm price directly on WhatsApp.</p>'
);
html = html.replace(
  '<span>PRIMARY BOOKING (CALL)</span>',
  '<span data-i18n="book_call_primary">PRIMARY BOOKING (CALL)</span>'
);
html = html.replace(
  '<span>LOCATION</span>',
  '<span data-i18n="book_loc_label">LOCATION</span>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="booking_section_call">Call Now to Reserve</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="booking_section_call" data-i18n="book_call_btn">Call Now to Reserve</a>'
);
html = html.replace(
  '<label for="name">Full Name *</label>',
  '<label for="name" data-i18n="form_name_short">Full Name *</label>'
);
html = html.replace(
  '<input autocomplete="name" id="name" name="name" placeholder="Your name" required="" type="text"/>',
  '<input autocomplete="name" id="name" name="name" placeholder="Your name" data-i18n-placeholder="form_name_placeholder" required="" type="text"/>'
);
html = html.replace(
  '<label for="phone">WhatsApp Number *</label>',
  '<label for="phone" data-i18n="form_phone_short">WhatsApp Number *</label>'
);
html = html.replace(
  '<input autocomplete="tel" id="phone" name="phone" placeholder="+91" required="" type="tel"/>',
  '<input autocomplete="tel" id="phone" name="phone" placeholder="+91" data-i18n-placeholder="form_phone_placeholder" required="" type="tel"/>'
);
html = html.replace(
  '<label for="checkin">Check-in *</label>',
  '<label for="checkin" data-i18n="form_checkin_short">Check-in *</label>'
);
html = html.replace(
  '<label for="checkout">Check-out *</label>',
  '<label for="checkout" data-i18n="form_checkout_short">Check-out *</label>'
);
html = html.replace(
  '<label for="guests">Number of Guests *</label>',
  '<label for="guests" data-i18n="form_guests_label">Number of Guests *</label>'
);
html = html.replace(
  '<label for="message">Anything else you\'d like us to know?</label>',
  '<label for="message" data-i18n="form_message_label">Anything else you\'d like us to know?</label>'
);
html = html.replace(
  '<textarea id="message" name="message" placeholder="For example: AC or Non-AC preference, Isha program, arrival time..." rows="3"></textarea>',
  '<textarea id="message" name="message" placeholder="For example: AC or Non-AC preference, Isha program, arrival time..." data-i18n-placeholder="form_message_placeholder" rows="3"></textarea>'
);
html = html.replace(
  '<button class="btn btn-dark btn-full" type="submit">Send Booking Request on WhatsApp <span>→</span></button>',
  '<button class="btn btn-dark btn-full" type="submit" data-i18n="form_submit_full">Send Booking Request on WhatsApp <span>→</span></button>'
);
html = html.replace(
  '<p class="form-note">Your request will open WhatsApp with your dates. Your stay is confirmed when availability is verified.</p>',
  '<p class="form-note" data-i18n="form_note">Your request will open WhatsApp with your dates. Your stay is confirmed when availability is verified.</p>'
);

// 20. Location Map
html = html.replace(
  '<span class="section-label">HOW TO REACH US</span>',
  '<span class="section-label" data-i18n="loc_label">HOW TO REACH US</span>'
);
html = html.replace(
  '<h2>Nisha Home Stay <em>in Semmedu Near Isha.</em></h2>',
  '<h2 data-i18n="loc_h2_html">Nisha Home Stay <em>in Semmedu Near Isha.</em></h2>'
);
html = html.replace(
  '<p style="margin: 8px 0 0; color: var(--muted); font-size: 14px;">330/1, NGR Street, Semmedu, Coimbatore, Tamil Nadu 641114 • Approximately 1.8 km (8 mins drive) to Isha Yoga Center</p>',
  '<p style="margin: 8px 0 0; color: var(--muted); font-size: 14px;" data-i18n="loc_sub">330/1, NGR Street, Semmedu, Coimbatore, Tamil Nadu 641114 • Approximately 1.8 km (8 mins drive) to Isha Yoga Center</p>'
);
html = html.replace(
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="location_call">Call for Directions</a>',
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="location_call" data-i18n="loc_btn_directions">Call for Directions</a>'
);
html = html.replace(
  '<a class="btn btn-outline" href="https://maps.app.goo.gl/rpPwsUReKJ6btsKZ8" rel="noopener noreferrer" target="_blank" data-track="location_map_btn">Open in Google Maps →</a>',
  '<a class="btn btn-outline" href="https://maps.app.goo.gl/rpPwsUReKJ6btsKZ8" rel="noopener noreferrer" target="_blank" data-track="location_map_btn" data-i18n="loc_btn_map">Open in Google Maps →</a>'
);

// 21. Footer
html = html.replace(
  '<p>Comfortable fully furnished Three 1BHK units with AC and Non-AC rooms in Semmedu, approximately 1.8 km from Isha Yoga Center and 2.2 km from Adiyogi.</p>',
  '<p data-i18n="footer_desc">Comfortable fully furnished Three 1BHK units with AC and Non-AC rooms in Semmedu, approximately 1.8 km from Isha Yoga Center and 2.2 km from Adiyogi.</p>'
);
html = html.replace('<h4>Explore</h4>', '<h4 data-i18n="footer_col_explore">Explore</h4>');
html = html.replace('<h4>Nearby Attractions</h4>', '<h4 data-i18n="footer_col_quick">Nearby Attractions</h4>');
html = html.replace('<h4>Direct Booking</h4>', '<h4 data-i18n="footer_col_contact">Direct Booking</h4>');
html = html.replace(
  '<span>Website Designed &amp; Developed By</span>',
  '<span data-i18n="footer_dev_title">Website Designed &amp; Developed By</span>'
);
html = html.replace(
  '<p class="dev-card-tagline">Creative Websites. Digital Growth.</p>',
  '<p class="dev-card-tagline" data-i18n="footer_dev_tagline">Creative Websites. Digital Growth.</p>'
);
html = html.replace(
  '<span>Call Now</span>\n</a>',
  '<span data-i18n="footer_dev_call">Call Now</span>\n</a>'
);
html = html.replace(
  '<span>© 2026 Nisha Home Stay. All rights reserved.</span>',
  '<span data-i18n="footer_rights">© 2026 Nisha Home Stay. All rights reserved.</span>'
);

// 22. Floating WhatsApp & Popup Enquiry
html = html.replace(
  '<a aria-label="Chat with Nisha Home Stay on WhatsApp" class="whatsapp-float"',
  '<a aria-label="Chat with Nisha Home Stay on WhatsApp" class="whatsapp-float" data-i18n-aria="wa_float_aria"'
);
html = html.replace(
  '<span>Chat with us</span>\n</a>',
  '<span data-i18n="wa_float_text">Chat with us</span>\n</a>'
);
html = html.replace(
  '<span class="section-label">YOUR SEMMEDU GETAWAY</span>',
  '<span class="section-label" data-i18n="popup_label">YOUR SEMMEDU GETAWAY</span>'
);
html = html.replace(
  '<h2 id="enquiryTitle">Plan your peaceful stay</h2>',
  '<h2 id="enquiryTitle" data-i18n="popup_h2">Plan your peaceful stay</h2>'
);
html = html.replace(
  '<p>Share your dates to check availability near Isha Yoga Center.</p>',
  '<p data-i18n="popup_p">Share your dates to check availability near Isha Yoga Center.</p>'
);
html = html.replace(
  '<div class="popup-rate">From <strong>₹1,500</strong> / 24-hour stay</div>',
  '<div class="popup-rate" data-i18n="popup_rate_html">From <strong>₹1,500</strong> / 24-hour stay</div>'
);
html = html.replace(
  '<input autocomplete="name" id="popup-name" name="name" placeholder="Your name" required="" type="text"/>',
  '<input autocomplete="name" id="popup-name" name="name" placeholder="Your name" data-i18n-placeholder="form_name_placeholder" required="" type="text"/>'
);
html = html.replace(
  '<input autocomplete="tel" id="popup-phone" name="phone" placeholder="+91" required="" type="tel"/>',
  '<input autocomplete="tel" id="popup-phone" name="phone" placeholder="+91" data-i18n-placeholder="form_phone_placeholder" required="" type="tel"/>'
);
html = html.replace(
  '<textarea id="popup-message" name="message" placeholder="For example: AC/Non-AC preference, arrival time..." rows="2"></textarea>',
  '<textarea id="popup-message" name="message" placeholder="For example: AC/Non-AC preference, arrival time..." data-i18n-placeholder="form_message_placeholder" rows="2"></textarea>'
);
html = html.replace(
  '<button class="btn btn-dark btn-full" type="submit">Send enquiry on WhatsApp</button>',
  '<button class="btn btn-dark btn-full" type="submit" data-i18n="form_submit_full">Send enquiry on WhatsApp</button>'
);

// 23. Add translations.js script before script.js
html = html.replace(
  '<script defer="" src="script.js"></script>',
  '<script src="translations.js"></script>\n<script defer="" src="script.js"></script>'
);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully updated index.html with all translation attributes and language switcher!');
