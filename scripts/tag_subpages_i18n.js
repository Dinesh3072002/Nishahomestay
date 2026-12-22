const fs = require('fs');

const subpages = [
  'rooms/index.html',
  'homestay-near-isha-yoga-center/index.html',
  'rooms-near-adiyogi/index.html',
  'budget-stay-isha/index.html',
  'location/index.html',
  '404.html',
  'blog/index.html',
  'blog/budget-stay-near-isha-yoga-center/index.html',
  'blog/family-stay-near-isha-yoga-center/index.html',
  'blog/isha-yoga-center-visitor-accommodation-guide/index.html',
  'blog/rooms-near-isha-yoga-center/index.html',
  'blog/semmedu-travel-guide/index.html',
  'blog/where-to-stay-near-adiyogi/index.html'
];

subpages.forEach(file => {
  let c = fs.readFileSync(file, 'utf8');

  // 1. Skip link
  c = c.replace('<a class="skip-link" href="#main">Skip to content</a>', '<a class="skip-link" href="#main" data-i18n="skip_content">Skip to content</a>');

  // 2. Floating WhatsApp button
  c = c.replace('<span>Chat with us</span>', '<span data-i18n="wa_float_text">Chat with us</span>');
  c = c.replace('aria-label="Chat with Nisha Home Stay on WhatsApp"', 'aria-label="Chat with Nisha Home Stay on WhatsApp" data-i18n-aria="wa_float_aria"');

  // 3. Footer shared columns & links
  c = c.replace('<h4>Explore</h4>', '<h4 data-i18n="footer_sub_explore">Explore</h4>');
  c = c.replace('<h4>Quick Links</h4>', '<h4 data-i18n="footer_col_quick">Quick Links</h4>');
  c = c.replace('<h4>Nearby Places</h4>', '<h4 data-i18n="footer_sub_nearby">Nearby Places</h4>');
  c = c.replace('<h4>Direct Booking</h4>', '<h4 data-i18n="footer_sub_booking">Direct Booking</h4>');
  c = c.replace('<h4>Contact</h4>', '<h4 data-i18n="footer_col_contact">Contact</h4>');

  c = c.replace(/>Rooms &amp; Rates<\/a>/g, ' data-i18n="sub_rooms_rates">Rooms &amp; Rates</a>');
  c = c.replace(/>Near Isha Yoga Center<\/a>/g, ' data-i18n="sub_near_isha">Near Isha Yoga Center</a>');
  c = c.replace(/>Budget Stay Near Isha<\/a>/g, ' data-i18n="sub_budget_isha">Budget Stay Near Isha</a>');
  c = c.replace(/>Near Adiyogi<\/a>/g, ' data-i18n="sub_near_adiyogi">Near Adiyogi</a>');
  c = c.replace(/>Travel Blog &amp; Guides<\/a>/g, ' data-i18n="sub_blog_guides">Travel Blog &amp; Guides</a>');
  c = c.replace(/>Location &amp; Directions<\/a>/g, ' data-i18n="sub_loc_dir">Location &amp; Directions</a>');
  c = c.replace(/>WhatsApp Chat<\/a>/g, ' data-i18n="sub_wa_chat">WhatsApp Chat</a>');

  // Footer Dev Card
  c = c.replace('Website Designed &amp; Developed By', '<span data-i18n="footer_dev_title">Website Designed &amp; Developed By</span>');
  c = c.replace('<p class="dev-card-tagline">Creative Websites. Digital Growth.</p>', '<p class="dev-card-tagline" data-i18n="footer_dev_tagline">Creative Websites. Digital Growth.</p>');
  c = c.replace(/(class="dev-card-call"[\s\S]*?<\/svg>\s*)Call Now/g, '$1<span data-i18n="footer_dev_call">Call Now</span>');

  // 4. Booking form fields (on commercial subpages)
  c = c.replace('<label for="name">Full Name *</label>', '<label for="name" data-i18n="form_name_short">Full Name *</label>');
  c = c.replace('placeholder="Your full name"', 'placeholder="Your full name" data-i18n-placeholder="form_name_placeholder"');
  c = c.replace('<label for="phone">WhatsApp Number *</label>', '<label for="phone" data-i18n="form_phone_short">WhatsApp Number *</label>');
  c = c.replace('placeholder="+91 98765 43210"', 'placeholder="+91 98765 43210" data-i18n-placeholder="form_phone_placeholder"');
  c = c.replace('<label for="checkin">Check-in *</label>', '<label for="checkin" data-i18n="form_checkin_short">Check-in *</label>');
  c = c.replace('<label for="checkout">Check-out *</label>', '<label for="checkout" data-i18n="form_checkout_short">Check-out *</label>');
  c = c.replace('<label for="guests">Guests *</label>', '<label for="guests" data-i18n="form_guests_label">Guests *</label>');
  c = c.replace('<option value="1 Guest (₹1,500)">1 Guest (₹1,500)</option>', '<option value="1 Guest (₹1,500)" data-i18n="form_guest_opt_1">1 Guest (₹1,500)</option>');
  c = c.replace('<option value="2 Guests (₹2,000)">2 Guests (₹2,000)</option>', '<option value="2 Guests (₹2,000)" data-i18n="form_guest_opt_2">2 Guests (₹2,000)</option>');
  c = c.replace('<option value="3 Guests (₹2,500)">3 Guests (₹2,500)</option>', '<option value="3 Guests (₹2,500)" data-i18n="form_guest_opt_3">3 Guests (₹2,500)</option>');
  c = c.replace('<option value="4–5 Guests (₹3,000)">4–5 Guests (₹3,000)</option>', '<option value="4–5 Guests (₹3,000)" data-i18n="form_guest_opt_4_5">4–5 Guests (₹3,000)</option>');
  c = c.replace('<option value="6–7 Guests (₹3,500)">6–7 Guests (₹3,500)</option>', '<option value="6–7 Guests (₹3,500)" data-i18n="form_guest_opt_6_7">6–7 Guests (₹3,500)</option>');
  c = c.replace('<label for="message">Message / Preferences</label>', '<label for="message" data-i18n="form_message_label">Message / Preferences</label>');
  c = c.replace('placeholder="Mention AC or Non-AC preference, arrival time, or family requirements..."', 'placeholder="Mention AC or Non-AC preference, arrival time, or family requirements..." data-i18n-placeholder="form_message_placeholder"');
  c = c.replace('>Send Booking Request on WhatsApp</button>', ' data-i18n="form_submit_full">Send Booking Request on WhatsApp</button>');
  c = c.replace('<p class="form-note">Your request will open WhatsApp with your dates. Your stay is confirmed when availability is verified.</p>', '<p class="form-note" data-i18n="form_note">Your request will open WhatsApp with your dates. Your stay is confirmed when availability is verified.</p>');

  // 5. Page-specific hero leads & 404
  if (file === 'rooms/index.html') {
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="rooms_page_lead">');
  } else if (file === 'homestay-near-isha-yoga-center/index.html') {
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="isha_page_lead">');
  } else if (file === 'rooms-near-adiyogi/index.html') {
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="adiyogi_page_lead">');
  } else if (file === 'budget-stay-isha/index.html') {
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="budget_page_lead">');
  } else if (file === 'location/index.html') {
    c = c.replace('<h1', '<h1 data-i18n="loc_page_h1"');
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="loc_page_lead">');
  } else if (file === 'blog/index.html') {
    c = c.replace('<p class="lead">', '<p class="lead" data-i18n="blog_hub_lead">');
  } else if (file === '404.html') {
    c = c.replace('<p style="font-size: 18px; color: var(--muted); margin-bottom: 30px;">', '<p style="font-size: 18px; color: var(--muted); margin-bottom: 30px;" data-i18n="error_404_lead">');
    c = c.replace('>Return to Homepage →</a>', ' data-i18n="error_404_btn">Return to Homepage →</a>');
  }

  // Clean accidental double data-i18n if re-run
  c = c.replace(/data-i18n="([^"]+)"\s+data-i18n="\1"/g, 'data-i18n="$1"');
  c = c.replace(/<h1 data-i18n="loc_page_h1" data-i18n="loc_page_h1"/g, '<h1 data-i18n="loc_page_h1"');

  fs.writeFileSync(file, c, 'utf8');
  console.log(`Tagged ${file}`);
});
