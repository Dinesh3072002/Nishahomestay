const fs = require('fs');
const t = require('../translations.js');

// 1. Add missing index.html & dynamic script.js keys to all 4 languages
const newKeys = {
  en: {
    "carousel_label": "Guest reviews",
    "carousel_prev": "Previous reviews",
    "carousel_next": "Next reviews",
    "carousel_pause": "Pause slideshow",
    "carousel_play": "Play slideshow",
    "carousel_paused": "Motion paused",
    "menu_open": "Open navigation menu",
    "menu_close": "Close navigation menu",
    "review_visit_listing": "Visit Google listing ↗",
    "review_google_label": "Google Review",
    "review_excerpts_link": "Review excerpts on Google Travel ↗",
    "review_q1": "\"Nisha Homestay is the one homestay you can have a peaceful experience at. Very silent and peaceful. Both Nisha mam and her son Ashwin took good care during our stay. They even prepared good food at very short notice and provided us during dinner and breakfast. Easy to reach to Isha foundation as it is only 10 mins away.\"",
    "review_q2": "\"Very clean and very hospitable, highly recommended, they can also arrange home cooked food if needed. Thank you!\"",
    "review_q3": "\"I stayed here while preparing for Samyama. The hosts provided an exceptionally peaceful atmosphere; they were non-intrusive, responsive, and deeply caring. The food was freshly prepared according to the program's dietary requirements. Thank you from the bottom of my heart for an incredible stay!\"",
    "review_ex1_html": "“They make incredible home cooked meals and offer fresh fruit.” <strong>— Gisela Dés Alcala</strong>",
    "review_ex2_html": "“Superb place to stay here good and clean rooms superb service.” <strong>— mahesh iyyappan</strong>",
    "addr_line1": "330/1, NGR Street, Semmedu",
    "addr_line2": "Coimbatore, Tamil Nadu 641114",
    "addr_city": "Semmedu, Coimbatore, Tamil Nadu 641114",
    "price_guest_1_upper": "1 GUEST",
    "price_guest_2_upper": "2 GUESTS",
    "price_guest_3_upper": "3 GUESTS",
    "price_guest_4_5_upper": "4–5 GUESTS",
    "price_guest_6_7_upper": "6–7 GUESTS"
  },
  ta: {
    "carousel_label": "விருந்தினர் கருத்துக்கள்",
    "carousel_prev": "முந்தைய கருத்துக்கள்",
    "carousel_next": "அடுத்த கருத்துக்கள்",
    "carousel_pause": "ஸ்லைடுஷோவை இடைநிறுத்து",
    "carousel_play": "ஸ்லைடுஷோவை இயக்கு",
    "carousel_paused": "இயக்கம் நிறுத்தப்பட்டது",
    "menu_open": "வழிசெலுத்தல் மெனுவைத் திற",
    "menu_close": "வழிசெலுத்தல் மெனுவை மூடு",
    "review_visit_listing": "Google பட்டியலைப் பார்க்க ↗",
    "review_google_label": "Google விமர்சனம்",
    "review_excerpts_link": "Google Travel-இல் விமர்சனங்கள் ↗",
    "review_q1": "\"நிஷா ஹோம்ஸ்டே அமைதியான அனுபவத்தைப் பெறக்கூடிய சிறந்த தங்குமிடம். மிகவும் அமைதியானது. நிஷா அம்மா மற்றும் அவரது மகன் அஸ்வின் இருவரும் எங்களை நன்றாகக் கவனித்துக்கொண்டார்கள். குறுகிய நேர அறிவிப்பிலும் இரவு மற்றும் காலை உணவு சமைத்துக் கொடுத்தார்கள். ஈஷா மையத்திற்கு 10 நிமிடங்களில் செல்ல முடியும்.\"",
    "review_q2": "\"மிகவும் சுத்தமான மற்றும் சிறந்த உபசரிப்பு, மிகவும் பரிந்துரைக்கிறேன், தேவைப்பட்டால் வீட்டு உணவும் ஏற்பாடு செய்வார்கள். நன்றி!\"",
    "review_q3": "\"சம்யமா பயிற்சிக்காக இங்கு தங்கினேன். உரிமையாளர்கள் மிகவும் அமைதியான சூழலை உருவாக்கிக் கொடுத்தார்கள்; இடையூறு இல்லாமல், அக்கறையுடன் உதவினார்கள். நிகழ்ச்சியின் உணவு முறைக்கு ஏற்ப புதிதாக உணவு தயாரிக்கப்பட்டது. மனமார்ந்த நன்றி!\"",
    "review_ex1_html": "“அருமையான வீட்டு உணவு சமைக்கிறார்கள் மற்றும் புதிய பழங்கள் தருகிறார்கள்.” <strong>— Gisela Dés Alcala</strong>",
    "review_ex2_html": "“தங்குவதற்கு அருமையான இடம், நல்ல சுத்தமான அறைகள் மற்றும் சிறந்த சேவை.” <strong>— mahesh iyyappan</strong>",
    "addr_line1": "330/1, NGR தெரு, செம்மேடு",
    "addr_line2": "கோயம்புத்தூர், தமிழ்நாடு 641114",
    "addr_city": "செம்மேடு, கோயம்புத்தூர், தமிழ்நாடு 641114",
    "price_guest_1_upper": "1 விருந்தினர்",
    "price_guest_2_upper": "2 விருந்தினர்கள்",
    "price_guest_3_upper": "3 விருந்தினர்கள்",
    "price_guest_4_5_upper": "4–5 விருந்தினர்கள்",
    "price_guest_6_7_upper": "6–7 விருந்தினர்கள்"
  },
  hi: {
    "carousel_label": "मेहमानों की समीक्षाएं",
    "carousel_prev": "पिछली समीक्षाएं",
    "carousel_next": "अगली समीक्षाएं",
    "carousel_pause": "स्लाइडशो रोकें",
    "carousel_play": "स्लाइडशो चलाएं",
    "carousel_paused": "मोशन रुका हुआ",
    "menu_open": "नेविगेशन मेनू खोलें",
    "menu_close": "नेविगेशन मेनू बंद करें",
    "review_visit_listing": "Google लिस्टिंग देखें ↗",
    "review_google_label": "Google समीक्षा",
    "review_excerpts_link": "Google Travel पर समीक्षाएं देखें ↗",
    "review_q1": "\"निशा होमस्टे एक ऐसा होमस्टे है जहाँ आपको शांतिपूर्ण अनुभव मिलता है। बहुत शांत और सुखद। निशा मैम और उनके बेटे अश्विन दोनों ने हमारे ठहरने के दौरान बहुत अच्छा ध्यान रखा। उन्होंने कम समय में भी रात और सुबह का अच्छा खाना बनाकर दिया। ईशा फाउंडेशन यहाँ से केवल 10 मिनट दूर है।\"",
    "review_q2": "\"बहुत साफ और अतिथि सत्कार करने वाले, अत्यधिक अनुशंसित, जरूरत पड़ने पर घर का बना खाना भी उपलब्ध कराते हैं। धन्यवाद!\"",
    "review_q3": "\"मैं संयम कार्यक्रम की तैयारी के दौरान यहाँ रुका था। मेजबानों ने बेहद शांत वातावरण दिया; वे बहुत सहयोगी और ध्यान रखने वाले थे। कार्यक्रम के आहार नियमों के अनुसार ताज़ा भोजन तैयार किया गया। शानदार ठहराव के लिए दिल से धन्यवाद!\"",
    "review_ex1_html": "“वे शानदार घर का बना खाना बनाते हैं और ताज़े फल देते हैं।” <strong>— Gisela Dés Alcala</strong>",
    "review_ex2_html": "“ठहरने के लिए शानदार जगह, अच्छे और साफ कमरे, बेहतरीन सेवा।” <strong>— mahesh iyyappan</strong>",
    "addr_line1": "330/1, NGR स्ट्रीट, सेम्मेडु",
    "addr_line2": "कोयंबटूर, तमिलनाडु 641114",
    "addr_city": "सेम्मेडु, कोयंबटूर, तमिलनाडु 641114",
    "price_guest_1_upper": "1 अतिथि",
    "price_guest_2_upper": "2 अतिथि",
    "price_guest_3_upper": "3 अतिथि",
    "price_guest_4_5_upper": "4–5 अतिथि",
    "price_guest_6_7_upper": "6–7 अतिथि"
  },
  ml: {
    "carousel_label": "അതിഥികളുടെ അഭിപ്രായങ്ങൾ",
    "carousel_prev": "മുൻ അഭിപ്രായങ്ങൾ",
    "carousel_next": "അടുത്ത അഭിപ്രായങ്ങൾ",
    "carousel_pause": "സ്ലൈഡ്‌ഷോ നിർത്തുക",
    "carousel_play": "സ്ലൈഡ്‌ഷോ പ്രവർത്തിപ്പിക്കുക",
    "carousel_paused": "ചലനം നിർത്തി",
    "menu_open": "നാവിഗേഷൻ മെനു തുറക്കുക",
    "menu_close": "നാവിഗേഷൻ മെനു അടയ്ക്കുക",
    "review_visit_listing": "Google ലിസ്റ്റിംഗ് കാണുക ↗",
    "review_google_label": "Google റിവ്യൂ",
    "review_excerpts_link": "Google Travel-ലെ റിവ്യൂകൾ കാണുക ↗",
    "review_q1": "\"സമാധാനപരമായ അനുഭവം ലഭിക്കുന്ന മികച്ച ഹോംസ്റ്റേയാണ് Nisha Homestay. വളരെ ശാന്തമായ അന്തരീക്ഷം. നിഷ മാമും മകൻ അശ്വിനും ഞങ്ങളെ നന്നായി പരിചരിച്ചു. കുറഞ്ഞ സമയത്തിനുള്ളിൽ തന്നെ രാത്രിയും രാവിലെയും നല്ല ഭക്ഷണം തയ്യാറാക്കി തന്നു. ഈശ ഫൗണ്ടേഷനിലേക്ക് 10 മിനിറ്റ് മാത്രമേയുള്ളൂ.\"",
    "review_q2": "\"വളരെ വൃത്തിയുള്ളതും മികച്ച ആതിഥേയത്വവുമുള്ള ഇടം, ആവശ്യമെങ്കിൽ വീട്ടിലുണ്ടാക്കിയ ഭക്ഷണവും നൽകുന്നു. നന്ദി!\"",
    "review_q3": "\"സംയമ പരിപാടിക്കുള്ള തയ്യാറെടുപ്പിനിടെ ഞാൻ ഇവിടെ താമസിച്ചു. ആതിഥേയർ വളരെ ശാന്തമായ അന്തരീക്ഷം ഒരുക്കി; വളരെ കരുതലോടെ സഹായിച്ചു. പരിപാടിയുടെ ഭക്ഷണക്രമം അനുസരിച്ച് പുതുതായി ഭക്ഷണം തയ്യാറാക്കി തന്നു. ഹൃദയം നിറഞ്ഞ നന്ദി!\"",
    "review_ex1_html": "“അവർ മികച്ച വീട്ടിലുണ്ടാക്കിയ ഭക്ഷണവും പുതിയ പഴങ്ങളും നൽകുന്നു.” <strong>— Gisela Dés Alcala</strong>",
    "review_ex2_html": "“താമസിക്കാൻ മികച്ച സ്ഥലം, വൃത്തിയുള്ള മുറികൾ, മികച്ച സേവനം.” <strong>— mahesh iyyappan</strong>",
    "addr_line1": "330/1, NGR സ്ട്രീറ്റ്, സെമ്മേട്",
    "addr_line2": "കോയമ്പത്തൂർ, തമിഴ്നാട് 641114",
    "addr_city": "സെമ്മേട്, കോയമ്പത്തൂർ, തമിഴ്നാട് 641114",
    "price_guest_1_upper": "1 അതിഥി",
    "price_guest_2_upper": "2 അതിഥികൾ",
    "price_guest_3_upper": "3 അതിഥികൾ",
    "price_guest_4_5_upper": "4–5 അതിഥികൾ",
    "price_guest_6_7_upper": "6–7 അതിഥികൾ"
  }
};

for (const lang of ['en', 'ta', 'hi', 'ml']) {
  Object.assign(t[lang], newKeys[lang]);
}

fs.writeFileSync('translations.js', `/**
 * Nisha Home Stay – Centralized Multi-Language Translation Dictionary
 * Languages Supported: English ('en'), Tamil ('ta'), Hindi ('hi'), Malayalam ('ml')
 * All keys are strictly verified to exist in all four languages.
 */

(function(root) {
  'use strict';

  const translations = ${JSON.stringify(t, null, 2)};

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = translations;
  } else {
    root.NISHA_TRANSLATIONS = translations;
  }
})(typeof window !== 'undefined' ? window : global);
`, 'utf8');

// 2. Tag remaining elements in index.html
let idxHtml = fs.readFileSync('index.html', 'utf8');

const idxReplacements = [
  ['<span>Feel at home</span>', '<span data-i18n="trust_1_title">Feel at home</span>'],
  ['<h3>Air Conditioning</h3>', '<h3 data-i18n="amenity_ac_title">Air Conditioning</h3>'],
  ['<p>Cool AC rooms for complete comfort.</p>', '<p data-i18n="amenity_ac_desc">Cool AC rooms for complete comfort.</p>'],
  ['<h3>High-Speed Wi-Fi</h3>', '<h3 data-i18n="amenity_wifi_title">High-Speed Wi-Fi</h3>'],
  ['<p>Seamless internet access for guests.</p>', '<p data-i18n="amenity_wifi_desc">Seamless internet access for guests.</p>'],
  ['<h3>Attached Bathrooms</h3>', '<h3 data-i18n="amenity_bath_title">Attached Bathrooms</h3>'],
  ['<p>Private clean bathroom with hot water.</p>', '<p data-i18n="amenity_bath_desc">Private clean bathroom with hot water.</p>'],
  ['<h3>Refrigerator</h3>', '<h3 data-i18n="amenity_fridge_title">Refrigerator</h3>'],
  ['<p>Store your fresh fruits and essentials.</p>', '<p data-i18n="amenity_fridge_desc">Store your fresh fruits and essentials.</p>'],
  ['<h3>Washing Machine</h3>', '<h3 data-i18n="amenity_wm_title">Washing Machine</h3>'],
  ['<p>Convenient laundry for longer stays.</p>', '<p data-i18n="amenity_wm_desc">Convenient laundry for longer stays.</p>'],
  ['<h3>Secure Parking</h3>', '<h3 data-i18n="amenity_parking_title">Secure Parking</h3>'],
  ['<p>On-site parking for cars and two-wheelers.</p>', '<p data-i18n="amenity_parking_desc">On-site parking for cars and two-wheelers.</p>'],
  ['<h3>Power Backup</h3>', '<h3 data-i18n="amenity_power_title">Power Backup</h3>'],
  ['<p>Inverter backup for uninterrupted light &amp; fan.</p>', '<p data-i18n="amenity_power_desc">Inverter backup for uninterrupted light &amp; fan.</p>'],
  ['<h3>Meditation Space</h3>', '<h3 data-i18n="amenity_meditation_title">Meditation Space</h3>'],
  ['<p>Quiet setting for your daily yoga practices.</p>', '<p data-i18n="amenity_meditation_desc">Quiet setting for your daily yoga practices.</p>'],
  ['<h3>Scooter Rental</h3>', '<h3 data-i18n="amenity_scooter_title">Scooter Rental</h3>'],
  ['<p>Easy two-wheeler rental to commute to Isha.</p>', '<p data-i18n="amenity_scooter_desc">Easy two-wheeler rental to commute to Isha.</p>'],
  ['<h3>Local Guidance</h3>', '<h3 data-i18n="amenity_guide_title">Local Guidance</h3>'],
  ['<p>Advice on ashram timings, buses and cabs.</p>', '<p data-i18n="amenity_guide_desc">Advice on ashram timings, buses and cabs.</p>'],
  ['<span class="price-guests">1 GUEST</span>', '<span class="price-guests" data-i18n="price_guest_1_upper">1 GUEST</span>'],
  ['<span class="price-guests">2 GUESTS</span>', '<span class="price-guests" data-i18n="price_guest_2_upper">2 GUESTS</span>'],
  ['<span class="price-guests">3 GUESTS</span>', '<span class="price-guests" data-i18n="price_guest_3_upper">3 GUESTS</span>'],
  ['<span class="price-guests">4–5 GUESTS</span>', '<span class="price-guests" data-i18n="price_guest_4_5_upper">4–5 GUESTS</span>'],
  ['<span class="price-guests">6–7 GUESTS</span>', '<span class="price-guests" data-i18n="price_guest_6_7_upper">6–7 GUESTS</span>'],
  ['<p>"Nisha Homestay is the one homestay you can have a peaceful experience at. Very silent and peaceful. Both Nisha mam and her son Ashwin took good care during our stay. They even prepared good food at very short notice and provided us during dinner and breakfast. Easy to reach to Isha foundation as it is only 10 mins away."</p>', '<p data-i18n="review_q1">"Nisha Homestay is the one homestay you can have a peaceful experience at. Very silent and peaceful. Both Nisha mam and her son Ashwin took good care during our stay. They even prepared good food at very short notice and provided us during dinner and breakfast. Easy to reach to Isha foundation as it is only 10 mins away."</p>'],
  ['<p>"Very clean and very hospitable, highly recommended, they can also arrange home cooked food if needed. Thank you!"</p>', '<p data-i18n="review_q2">"Very clean and very hospitable, highly recommended, they can also arrange home cooked food if needed. Thank you!"</p>'],
  ['<p>"I stayed here while preparing for Samyama. The hosts provided an exceptionally peaceful atmosphere; they were non-intrusive, responsive, and deeply caring. The food was freshly prepared according to the program\'s dietary requirements. Thank you from the bottom of my heart for an incredible stay!"</p>', '<p data-i18n="review_q3">"I stayed here while preparing for Samyama. The hosts provided an exceptionally peaceful atmosphere; they were non-intrusive, responsive, and deeply caring. The food was freshly prepared according to the program\'s dietary requirements. Thank you from the bottom of my heart for an incredible stay!"</p>'],
  ['<small>Google Review</small>', '<small data-i18n="review_google_label">Google Review</small>'],
  ['>Visit Google listing ↗</a>', ' data-i18n="review_visit_listing">Visit Google listing ↗</a>'],
  ['<p>“They make incredible home cooked meals and offer fresh fruit.” <strong>— Gisela Dés Alcala</strong></p>', '<p data-i18n="review_ex1_html">“They make incredible home cooked meals and offer fresh fruit.” <strong>— Gisela Dés Alcala</strong></p>'],
  ['<p>“Superb place to stay here good and clean rooms superb service.” <strong>— mahesh iyyappan</strong></p>', '<p data-i18n="review_ex2_html">“Superb place to stay here good and clean rooms superb service.” <strong>— mahesh iyyappan</strong></p>'],
  ['>Review excerpts on Google Travel ↗</a>', ' data-i18n="review_excerpts_link">Review excerpts on Google Travel ↗</a>'],
  ['<p>Semmedu, Coimbatore, Tamil Nadu 641114</p>', '<p data-i18n="addr_city">Semmedu, Coimbatore, Tamil Nadu 641114</p>'],
  ['<span>330/1, NGR Street, Semmedu</span>', '<span data-i18n="addr_line1">330/1, NGR Street, Semmedu</span>'],
  ['<span>Coimbatore, Tamil Nadu 641114</span>', '<span data-i18n="addr_line2">Coimbatore, Tamil Nadu 641114</span>'],
  ['<p class="form-note">Your request will open WhatsApp. Your stay is confirmed when availability is verified.</p>', '<p class="form-note" data-i18n="form_note">Your request will open WhatsApp. Your stay is confirmed when availability is verified.</p>']
];

idxReplacements.forEach(([target, repl]) => {
  if (!idxHtml.includes(repl)) {
    idxHtml = idxHtml.split(target).join(repl);
  }
});

// Also fix hero Call Now button in index.html if untagged
idxHtml = idxHtml.replace(
  /(<a class="btn btn-primary" href="tel:\+916381397636" data-track="hero_call">)\s*<svg/,
  '<a class="btn btn-primary" href="tel:+916381397636" data-track="hero_call" data-i18n="hero_call">\n<svg'
);

fs.writeFileSync('index.html', idxHtml, 'utf8');
console.log('Updated index.html & translations.js successfully!');
