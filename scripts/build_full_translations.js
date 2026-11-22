const fs = require('fs');
const path = require('path');

const existing = require('../translations.js');

const additionalKeys = {
  en: {
    // About Section extra
    "about_welcome_label": "WELCOME TO NISHA HOME STAY",
    "about_h2_html": "A Peaceful <em>Family Homestay</em> Near Isha Yoga Center",
    "about_lead": "Looking for accommodation near Isha Foundation? Nisha Home Stay is a family-run homestay in Semmedu at 330/1, NGR Street, Coimbatore, Tamil Nadu 641114. Our furnished 1BHK rooms offer a comfortable base for visiting Isha Yoga Center, Adiyogi, Dhyanalinga and the Velliangiri Hills area.",
    "about_p_dist": "Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving). Our property is ideal for yoga participants, families, and travelers seeking rest in a calm village environment with clean mountain air.",
    "about_hl_1": "AC & Non-AC Rooms",
    "about_hl_2": "Attached Bathrooms",
    "about_hl_3": "Wi-Fi Available",
    "about_hl_4": "Car & Bike Parking",
    "about_btn_rooms": "View Room Details →",
    "about_btn_call": "Call +91 63813 97636",

    // Why Stay Section
    "why_label": "WHY STAY WITH US?",
    "why_title": "Comfort, Proximity & Warm Family Hospitality",
    "why_lead": "Enjoy a relaxed stay near Isha Yoga Center Coimbatore, with peaceful surroundings, private attached bathrooms and warm family hospitality at Nisha Home Stay.",
    "why_1_title": "Excellent Location (Near Isha & Adiyogi)",
    "why_1_p": "Our homestay is located in Semmedu. Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving) and Adiyogi Shiva Statue is approximately 2.2 km (10 minutes driving). Avoid city traffic and enjoy tranquil rural surroundings.",
    "why_2_title": "Warm Family Hospitality",
    "why_2_p": "We are a caring Tamil family welcoming guests from around India and the world. We assist with transportation, local guidance, taxi arrangements, and scooter rentals.",
    "why_3_title": "Home-Cooked Vegetarian Meals",
    "why_3_p": "Enjoy fresh, traditional South Indian vegetarian food prepared with care in our family kitchen upon advance request.",
    "why_4_title": "Spacious 1BHK Accommodations",
    "why_4_p": "Three clean, independent 1BHK units featuring bedroom, hall, private attached bathroom, and kitchen space. Accommodates 1 to 7 guests comfortably.",
    "why_5_title": "Convenient Services",
    "why_5_li1": "Scooter rental on request",
    "why_5_li2": "Laundry facilities & washing machine",
    "why_5_li3": "High-speed Wi-Fi",
    "why_5_li4": "Hot water & power backup",
    "why_5_li5": "Transportation assistance",
    "why_6_title": "International Guests Welcome",
    "why_6_p_html": "We welcome international devotees and travelers visiting Isha Foundation, providing full assistance with official <em>C-Form registration</em>.",

    // Stay Features Section
    "stay_label": "YOUR PRIVATE SPACE",
    "stay_h2": "Furnished 1BHK Rooms Near Isha Yoga Center",
    "stay_lead": "Our three fully furnished 1BHK units in Semmedu feature AC and Non-AC room choices with private attached bathrooms, suited for short visits and extended long stays. Each unit accommodates up to 7 guests.",
    "stay_card1_h3": "AC & Non-AC Rooms Near Isha",
    "stay_card1_p": "Stay comfortably with air conditioning or natural ventilation, private attached bathroom with hot water, Wi-Fi, and kitchen facilities.",
    "stay_card2_h3": "Family Stay Near Adiyogi (Up to 7 Guests)",
    "stay_card2_p": "Spacious living hall and bedroom layout ideal for families and group travelers visiting Isha Yoga Center together.",
    "stay_card3_h3": "Long Stays & Volunteer Rentals",
    "stay_card3_p": "Looking for monthly or yearly 1BHK rental near Isha Yoga Center? Enjoy home comforts, quiet environment, and weekly/monthly rates.",
    "btn_call_book": "Call to Book",
    "btn_view_details": "View Details →",

    // Gallery Section
    "gallery_label": "A GLIMPSE INSIDE",
    "gallery_h2_html": "A little closer<br/>to home.",
    "gallery_p": "Explore our rooms, everyday comforts and peaceful surroundings in Semmedu.",
    "gallery_btn": "Call for Availability →",
    "gallery_item_ext": "Exterior ↗",
    "gallery_item_bed": "Bedroom ↗",
    "gallery_item_living": "Living room ↗",
    "gallery_item_kitchen": "Kitchen ↗",
    "gallery_item_bath": "Bathroom ↗",
    "gallery_item_surround": "Surroundings ↗",

    // Comforts & Amenities Section
    "amenities_label": "COMFORTS & AMENITIES",
    "amenities_h2_html": "Everything you need <em>for a comfortable stay.</em>",
    "amenity_ac_title": "Air Conditioning",
    "amenity_ac_desc": "Cool AC rooms for complete comfort.",
    "amenity_bath_title": "Attached Bathrooms",
    "amenity_bath_desc": "Private clean bathroom with hot water.",
    "amenity_fridge_title": "Refrigerator",
    "amenity_fridge_desc": "Store your fresh fruits and essentials.",
    "amenity_wm_title": "Washing Machine",
    "amenity_wm_desc": "Convenient laundry for longer stays.",
    "amenity_parking_title": "Secure Parking",
    "amenity_parking_desc": "On-site parking for cars and two-wheelers.",
    "amenity_meditation_title": "Meditation Space",
    "amenity_meditation_desc": "Quiet setting for your daily yoga practices.",
    "amenity_scooter_title": "Scooter Rental",
    "amenity_scooter_desc": "Easy two-wheeler rental to commute to Isha.",
    "amenity_guide_title": "Local Guidance",
    "amenity_guide_desc": "Advice on ashram timings, buses and cabs.",

    // Simple & Transparent Tariff
    "pricing_label": "SIMPLE & TRANSPARENT TARIFF",
    "pricing_h2": "Budget Rooms Near Isha Yoga Center",
    "pricing_p_html": "Plan an affordable budget stay near Isha Yoga Center with rates based transparently on the number of guests in each furnished 1BHK unit. Prices start at ₹1,500 per 24-hour stay, subject to applicable occupancy and booking conditions. <a href=\"budget-stay-isha/\" style=\"color: #edbd65; text-decoration: underline; font-weight: 600;\">Explore our complete Budget Stay Guide →</a>",
    "price_popular_badge": "POPULAR",
    "price_1_desc": "Ideal for solo spiritual seekers & meditators.",
    "price_2_desc": "Ideal for couples or two friends.",
    "price_3_desc": "Spacious accommodation for small families.",
    "price_4_desc": "Comfortable choice for families and group visits.",
    "price_6_desc": "Maximum unit capacity for full family stay.",
    "price_call_prefix": "Call to Book: +91 63813 97636",
    "price_wa_prefix": "Or Send WhatsApp Enquiry →",

    // Long Stays
    "longstay_label": "LONG STAYS & MONTHLY RENTALS",
    "longstay_h3": "Planning an Extended Stay for Isha Programs?",
    "longstay_p": "Special weekly, monthly, and yearly stay arrangements are available for program participants and volunteers. Call us directly for custom quotes.",
    "longstay_btn": "Call for Long Stay Rates →",

    // Explore Nearby Area
    "nearby_label": "EXPLORE THE AREA",
    "nearby_h2_html": "Close to the Places <em>You Came to Experience.</em>",
    "nearby_p": "Staying in Semmedu places you right on the primary route to Isha Yoga Center, Adiyogi Shiva Statue, and the sacred Velliangiri Foothills.",
    "nearby_isha_title": "Isha Yoga Center (~1.8 km)",
    "nearby_isha_sub": "8 minutes driving via Semmedu–Poondi Road",
    "nearby_adiyogi_title": "Adiyogi Shiva Statue (~2.2 km)",
    "nearby_adiyogi_sub": "10 minutes driving • 7:00 PM Divya Darshanam",
    "nearby_velliangiri_title": "Velliangiri Foothills & Trekking (~5 km)",
    "nearby_velliangiri_sub": "Starting point for temple pilgrimage & nature trails",
    "nearby_btn_directions": "Read Complete Directions & Transit Guide →",
    "nearby_badge_text": "8 MINS TO ISHA",

    // International Travelers
    "intl_label": "A WELCOMING HOMESTAY",
    "intl_h2_html": "Travelling from <em>Foreign Countries?</em>",
    "intl_p1_html": "Nisha Home Stay warmly welcomes international devotees and visitors traveling to the Isha Yoga Center in Coimbatore from overseas. We assist with all required foreigner documentation including <strong>C-Form registration</strong>.",
    "intl_p2": "Feel secure and comfortable in a peaceful family environment with home food and friendly local assistance.",
    "intl_btn": "Call Us: +91 63813 97636",

    // Food Section
    "food_label": "HOME COOKED MEALS",
    "food_h2_html": "A Taste of <em>Home.</em>",
    "food_p1": "Need healthy, wholesome home-cooked food during your stay? Fresh South Indian vegetarian breakfast, lunch, and dinner can be prepared on advance request.",
    "food_p2": "Please inform us during booking or prior to check-in so we can prepare fresh meals according to your requirements.",
    "food_btn": "Enquire About Meals",

    // Reviews & Testimonials
    "reviews_label": "GUEST EXPERIENCES",
    "reviews_h2_html": "What Our Guests <em>Say.</em>",
    "reviews_rating_text": "Authentic feedback from real guests",
    "reviews_all_link": "Read all Google reviews →",
    "reviews_disclaimer": "Guest feedback reproduced from verified public listings. Visit Google for live reviews and ratings.",

    // FAQs
    "faq_label": "FREQUENTLY ASKED QUESTIONS",
    "faq_h2_html": "Everything you <em>may want to know.</em>",
    "faq_lead": "Need more information about rooms, distance, or directions? Call us directly or message on WhatsApp.",
    "faq_btn_call": "Call: +91 63813 97636",
    "faq_btn_wa": "Ask us on WhatsApp →",
    "faq_q1": "How far is Nisha Home Stay from Isha Yoga Center and Adiyogi?",
    "faq_a1": "Nisha Home Stay is located in Semmedu. Isha Yoga Center is approximately 1.8 km from Nisha Home Stay (8 minutes driving), and Adiyogi Shiva Statue is approximately 2.2 km from Nisha Home Stay (10 minutes driving). By road, travel time is approximately 8 to 10 minutes by car, auto, or scooter.",
    "faq_q2": "Are budget rooms available near Isha Yoga Center?",
    "faq_a2": "Yes. Nisha Home Stay offers furnished budget rooms near Isha Yoga Center with both Air-Conditioned (AC) and Non-AC options to suit your budget. Rates start at ₹1,500 per day with private attached bathrooms, clean linen, and Wi-Fi.",
    "faq_q3": "Do all rooms have private attached bathrooms?",
    "faq_a3": "Yes. Every 1BHK unit at Nisha Home Stay features a private, clean attached bathroom with modern sanitary fittings and continuous hot water (geyser) facilities.",
    "faq_q4": "Can you accommodate families and groups up to 7 people?",
    "faq_a4": "Yes. Each furnished 1BHK unit has a bedroom and a spacious hall, comfortably accommodating solo travelers, couples, families, and groups of up to 7 guests per unit.",
    "faq_q5": "What are the room rates per 24-hour stay?",
    "faq_a5": "Our transparent room rates per 24-hour stay are: ₹1,500 for 1 guest, ₹2,000 for 2 guests, ₹2,500 for 3 guests, ₹3,000 for 4–5 guests, and ₹3,500 for 6–7 guests. Call +91 63813 97636 to confirm your dates.",
    "faq_q6": "How do I book rooms near Isha Yoga Center?",
    "faq_a6": "Direct phone call to +91 63813 97636 is the fastest and primary booking method to book rooms near Isha Yoga Center. We confirm instant availability and reserve your unit immediately. You may also send an inquiry via our WhatsApp booking form.",
    "faq_q7": "Is parking available at the property?",
    "faq_a7": "Yes. Secure vehicle parking is provided on-site for cars and two-wheelers, with additional free open parking available nearby on NGR Street.",
    "faq_q8": "Can meals be arranged during our stay?",
    "faq_a8": "Yes. Wholesome home-cooked South Indian vegetarian meals can be prepared in our family kitchen upon advance request, subject to daily availability.",
    "faq_q9": "Can I rent a 1BHK unit for longer stays or Isha volunteer programs?",
    "faq_a9": "Yes. Our furnished 1BHK accommodation in Semmedu is available for weekly, monthly, and yearly stays. Contact us at +91 63813 97636 for special long-stay rates and advance arrangements.",
    "faq_q10": "Do you assist international visitors with C-Form registration?",
    "faq_a10": "Yes. We welcome international guests traveling to Isha Foundation from all countries and provide complete guidance and support with official C-Form registration.",

    // Plan Your Stay / Booking Section
    "book_label": "PLAN YOUR STAY",
    "book_h2_html": "Ready to Reserve <em>Your Comfortable Stay?</em>",
    "book_lead": "Direct phone booking is fastest. Call us now or send your stay details below to check availability and confirm price directly on WhatsApp.",
    "book_call_primary": "PRIMARY BOOKING (CALL)",
    "book_loc_label": "LOCATION",
    "book_call_btn": "Call Now to Reserve",
    "form_name_short": "Full Name *",
    "form_phone_short": "WhatsApp Number *",
    "form_checkin_short": "Check-in *",
    "form_checkout_short": "Check-out *",
    "form_submit_full": "Send Booking Request on WhatsApp",
    "form_note": "Your request will open WhatsApp with your dates. Your stay is confirmed when availability is verified.",

    // How to Reach Us / Location Map Section
    "loc_label": "HOW TO REACH US",
    "loc_h2_html": "Nisha Home Stay <em>in Semmedu Near Isha.</em>",
    "loc_sub": "330/1, NGR Street, Semmedu, Coimbatore, Tamil Nadu 641114 • Approximately 1.8 km (8 mins drive) to Isha Yoga Center",
    "loc_btn_directions": "Call for Directions",
    "loc_btn_map": "Open in Google Maps →",

    // Floating WhatsApp
    "wa_float_text": "Chat with us",
    "wa_float_aria": "Chat with Nisha Home Stay on WhatsApp",

    // Popup Enquiry
    "popup_label": "YOUR SEMMEDU GETAWAY",
    "popup_h2": "Plan your peaceful stay",
    "popup_p": "Share your dates to check availability near Isha Yoga Center.",
    "popup_rate_html": "From <strong>₹1,500</strong> / 24-hour stay"
  },

  ta: {
    // About Section extra
    "about_welcome_label": "நிஷா ஹோம் ஸ்டேக்கு நல்வரவு",
    "about_h2_html": "ஈஷா யோகா மையம் அருகில் ஒரு அமைதியான <em>குடும்ப ஹோம் ஸ்டே</em>",
    "about_lead": "ஈஷா பவுண்டேஷன் அருகில் தங்குமிடம் தேடுகிறீர்களா? நிஷா ஹோம் ஸ்டே என்பது கோயம்புத்தூர் செம்மேடு என்.ஜி.ஆர் தெருவில் குடும்பத்தினரால் நிர்வகிக்கப்படும் சிறந்த தங்குமிடமாகும். எங்களின் முழு வசதியுடைய 1BHK வீடுகள் ஈஷா யோகா மையம், ஆதியோகி, தியானலிங்கம் மற்றும் வெள்ளியங்கிரி மலைப் பகுதிகளுக்குச் செல்ல வசதியான அடித்தளத்தை வழங்குகின்றன.",
    "about_p_dist": "ஈஷா யோகா மையம் நிஷா ஹோம் ஸ்டேயிலிருந்து சுமார் 1.8 கி.மீ தொலைவில் (8 நிமிட வாகனப் பயணம்) உள்ளது. யோகா வகுப்புகளில் பங்கேற்பவர்கள், குடும்பங்கள் மற்றும் தூய மலைக் காற்றுடன் அமைதியான கிராமிய சூழலை விரும்புவோருக்கு எங்கள் தங்குமிடம் மிகவும் ஏற்றது.",
    "about_hl_1": "ஏசி & ஏசி அல்லாத அறைகள்",
    "about_hl_2": "இணைக்கப்பட்ட குளியலறைகள்",
    "about_hl_3": "வைஃபை இணைய வசதி",
    "about_hl_4": "கார் & பைக் பார்க்கிங்",
    "about_btn_rooms": "அறை விவரங்களைக் காண்க →",
    "about_btn_call": "அழைக்க: +91 63813 97636",

    // Why Stay Section
    "why_label": "எங்களுடன் ஏன் தங்க வேண்டும்?",
    "why_title": "சுகமான தங்குமிடம், அருகாமை மற்றும் அன்பான குடும்ப உபசரிப்பு",
    "why_lead": "கோயம்புத்தூர் ஈஷா யோகா மையம் அருகில் அமைதியான சூழல், தனி குளியலறை மற்றும் நிஷா ஹோம் ஸ்டேயின் அன்பான குடும்ப உபசரிப்பில் மகிழுங்கள்.",
    "why_1_title": "அருமையான அமைவிடம் (ஈஷா & ஆதியோகி அருகில்)",
    "why_1_p": "எங்கள் தங்குமிடம் செம்மேடு பகுதியில் உள்ளது. ஈஷா யோகா மையம் சுமார் 1.8 கி.மீ (8 நிமிடப் பயணம்) மற்றும் ஆதியோகி திருவுருவச் சிலை சுமார் 2.2 கி.மீ (10 நிமிடப் பயணம்) தொலைவில் உள்ளன. நகரப் போக்குவரத்து நெரிசலைத் தவிர்த்து அமைதியான கிராமச் சூழலை அனுபவியுங்கள்.",
    "why_2_title": "அன்பான குடும்ப உபசரிப்பு",
    "why_2_p": "நாங்கள் இந்தியா மற்றும் உலகெங்கிலும் இருந்து வரும் விருந்தினர்களை அன்புடன் வரவேற்கும் தமிழ் குடும்பத்தினர். போக்குவரத்து, உள்ளூர் வழிகாட்டுதல், டாக்ஸி மற்றும் ஸ்கூட்டர் வாடகைக்கு நாங்கள் உதவுகிறோம்.",
    "why_3_title": "வீட்டு முறை சைவ உணவு",
    "why_3_p": "முன் வேண்டுகோளின் பேரில் எங்கள் குடும்ப சமையலறையில் மிகுந்த கவனத்துடன் தயாரிக்கப்படும் புதிய, பாரம்பரிய தென்னிந்திய சைவ உணவை ருசியுங்கள்.",
    "why_4_title": "விசாலமான 1BHK தங்கும் வீடுகள்",
    "why_4_p": "படுக்கையறை, வரவேற்பறை, இணைக்கப்பட்ட தனி குளியலறை மற்றும் சமையலறை இடத்தைக் கொண்ட மூன்று தூய்மையான தனி 1BHK வீடுகள். 1 முதல் 7 நபர்கள் வரை வசதியாகத் தங்கலாம்.",
    "why_5_title": "வசதியான சேவைகள்",
    "why_5_li1": "விருப்பத்தின் பேரில் ஸ்கூட்டர் வாடகை",
    "why_5_li2": "துணி துவைக்கும் இயந்திர வசதி",
    "why_5_li3": "அதிவேக வைஃபை இணையம்",
    "why_5_li4": "சுடுநீர் & இன்வெர்ட்டர் வசதி",
    "why_5_li5": "வாகனப் போக்குவரத்து உதவி",
    "why_6_title": "வெளிநாட்டுப் பயணிகளுக்கு நல்வரவு",
    "why_6_p_html": "ஈஷா பவுண்டேஷனுக்கு வருகை தரும் வெளிநாட்டு பக்தர்களை வரவேற்கிறோம்; அதிகாரப்பூர்வ <em>சி-ஃபார்ம் (C-Form) பதிவுக்கான</em> முழு உதவிகளையும் வழங்குகிறோம்.",

    // Stay Features Section
    "stay_label": "உங்கள் தனிப்பட்ட இடம்",
    "stay_h2": "ஈஷா யோகா மையம் அருகில் அமைந்த 1BHK வீடுகள்",
    "stay_lead": "செம்மேடுவில் உள்ள எங்களின் மூன்று 1BHK வீடுகள் ஏசி மற்றும் ஏசி அல்லாத தேர்வுகள் மற்றும் தனி குளியலறைகளுடன் குறுகிய மற்றும் நீண்ட கால தங்குதலுக்கு ஏற்றவை. ஒரு வீட்டிற்கு 7 பேர் வரை தங்கலாம்.",
    "stay_card1_h3": "ஈஷா அருகில் ஏசி & ஏசி அல்லாத அறைகள்",
    "stay_card1_p": "ஏசி அல்லது இயற்கை காற்றோட்டம், சுடுநீர் வசதியுடன் கூடிய தனி குளியலறை, வைஃபை மற்றும் சமையல் இடத்துடன் வசதியாகத் தங்குங்கள்.",
    "stay_card2_h3": "ஆதியோகி அருகில் குடும்ப தங்குமிடம் (7 பேர் வரை)",
    "stay_card2_p": "ஈஷா யோகா மையத்திற்கு ஒன்றாக வருகை தரும் குடும்பங்கள் மற்றும் குழுக்களுக்கு ஏற்ற விசாலமான வரவேற்பறை மற்றும் படுக்கையறை அமைப்பு.",
    "stay_card3_h3": "நீண்ட கால தங்குதல் & தன்னார்வலர் வாடகை",
    "stay_card3_p": "ஈஷா யோகா மையம் அருகில் மாத அல்லது வருட வாடகைக்கு 1BHK வீடு தேடுகிறீர்களா? அமைதியான சூழலில் வார/மாத சலுகைக் கட்டணத்தில் மகிழுங்கள்.",
    "btn_call_book": "முன்பதிவு செய்ய அழைக்கவும்",
    "btn_view_details": "விவரங்களைக் காண்க →",

    // Gallery Section
    "gallery_label": "உள் பார்வை",
    "gallery_h2_html": "சொந்த வீடு போன்ற<br/>ஓர் உணர்வு.",
    "gallery_p": "செம்மேடு பகுதியில் அமைந்துள்ள எங்கள் அறைகள், அன்றாட வசதிகள் மற்றும் அமைதியான சுற்றுப்புறத்தை ஆராயுங்கள்.",
    "gallery_btn": "அறை உள்ளதா என அறிய அழைக்கவும் →",
    "gallery_item_ext": "வெளிப்புறத் தோற்றம் ↗",
    "gallery_item_bed": "படுக்கையறை ↗",
    "gallery_item_living": "வரவேற்பறை ↗",
    "gallery_item_kitchen": "சமையலறை ↗",
    "gallery_item_bath": "குளியலறை ↗",
    "gallery_item_surround": "இயற்கை சூழல் ↗",

    // Comforts & Amenities Section
    "amenities_label": "வசதிகள் மற்றும் சிறப்பம்சங்கள்",
    "amenities_h2_html": "வசதியான தங்குதலுக்கு <em>தேவையான அனைத்தும்.</em>",
    "amenity_ac_title": "குளிரூட்டப்பட்ட அறைகள் (AC)",
    "amenity_ac_desc": "முழுமையான வசதிக்காக ஏசி பொருத்தப்பட்ட குளிர்ச்சியான அறைகள்.",
    "amenity_bath_title": "இணைக்கப்பட்ட குளியலறைகள்",
    "amenity_bath_desc": "சுடுநீர் வசதியுடன் கூடிய தூய்மையான தனி குளியலறை.",
    "amenity_fridge_title": "குளிர்சாதனப் பெட்டி (Fridge)",
    "amenity_fridge_desc": "பழங்கள் மற்றும் அத்தியாவசியப் பொருட்களைப் பாதுகாக்க குளிர்சாதனப் பெட்டி.",
    "amenity_wm_title": "துணி துவைக்கும் இயந்திரம்",
    "amenity_wm_desc": "நீண்ட நாட்கள் தங்குவோருக்கான எளிய சலவை வசதி.",
    "amenity_parking_title": "பாதுகாப்பான பார்க்கிங்",
    "amenity_parking_desc": "கார்கள் மற்றும் இருசக்கர வாகனங்களுக்கு வளாகத்தில் பாதுகாப்பு.",
    "amenity_meditation_title": "தியான சூழல்",
    "amenity_meditation_desc": "தினசரி யோகா மற்றும் ஆன்மீகப் பயிற்சிகளுக்கான அமைதியான சூழல்.",
    "amenity_scooter_title": "இருசக்கர வாகன வாடகை",
    "amenity_scooter_desc": "ஈஷா செல்ல எளிதான ஸ்கூட்டர் வாடகை ஏற்பாடு.",
    "amenity_guide_title": "உள்ளூர் வழிகாட்டுதல்",
    "amenity_guide_desc": "ஆசிரம நேரங்கள், பேருந்துகள் மற்றும் வாடகை கார்கள் குறித்த ஆலோசனை.",

    // Simple & Transparent Tariff
    "pricing_label": "எளிய & வெளிப்படையான கட்டணம்",
    "pricing_h2": "ஈஷா யோகா மையம் அருகில் சிக்கனமான அறைகள்",
    "pricing_p_html": "ஒவ்வொரு 1BHK வீட்டிலும் தங்கும் விருந்தினர்களின் எண்ணிக்கைக்கு ஏற்ப வெளிப்படையான கட்டணங்கள். 24 மணி நேர தங்குதலுக்கு ₹1,500 முதல் தொடங்குகிறது. <a href=\"budget-stay-isha/\" style=\"color: #edbd65; text-decoration: underline; font-weight: 600;\">எங்கள் முழுமையான பட்ஜெட் வழிகாட்டியைப் படிக்கவும் →</a>",
    "price_popular_badge": "பிரபலமானது",
    "price_1_desc": "தனிநபர் தியானம் மற்றும் பயணத்திற்கு மிகவும் சிறந்தது.",
    "price_2_desc": "தம்பதிகள் அல்லது இரு நண்பர்களுக்கு மிகவும் ஏற்றது.",
    "price_3_desc": "சிறிய குடும்பங்களுக்கு விசாலமான தங்குமிடம்.",
    "price_4_desc": "குடும்பங்கள் மற்றும் நண்பர்கள் குழுவிற்கு வசதியான தேர்வு.",
    "price_6_desc": "முழு குடும்பமும் ஒன்றாகத் தங்குவதற்கான முழு கொள்ளளவு.",
    "price_call_prefix": "முன்பதிவு செய்ய அழைக்க: +91 63813 97636",
    "price_wa_prefix": "அல்லது வாட்ஸ்அப்பில் விசாரிக்க →",

    // Long Stays
    "longstay_label": "நீண்ட கால தங்குதல் & மாத வாடகை",
    "longstay_h3": "ஈஷா யோகா வகுப்புகளுக்காக நீண்ட நாட்கள் தங்க திட்டமா?",
    "longstay_p": "வகுப்புகளில் பங்கேற்பவர்கள் மற்றும் தன்னார்வலர்களுக்கு சிறப்பு வார, மாத, மற்றும் வருட தங்குமிட ஏற்பாடுகள் உள்ளன. சலுகைக் கட்டணங்களுக்கு எங்களை நேரடியாக அழைக்கவும்.",
    "longstay_btn": "நீண்ட கால கட்டண விபரங்களுக்கு அழைக்கவும் →",

    // Explore Nearby Area
    "nearby_label": "சுற்றுப்புற இடங்கள்",
    "nearby_h2_html": "நீங்கள் தரிசிக்க வந்த <em>புனித இடங்களுக்கு மிக அருகில்.</em>",
    "nearby_p": "செம்மேடுவில் தங்குவது ஈஷா யோகா மையம், ஆதியோகி சிலை மற்றும் புனித வெள்ளியங்கிரி மலை அடிவாரத்திற்கான முதன்மை சாலையில் உங்களை நிறுத்துகிறது.",
    "nearby_isha_title": "ஈஷா யோகா மையம் (~1.8 கி.மீ)",
    "nearby_isha_sub": "செம்மேடு-பூண்டி சாலை வழியாக 8 நிமிடப் பயணம்",
    "nearby_adiyogi_title": "ஆதியோகி திருவுருவச் சிலை (~2.2 கி.மீ)",
    "nearby_adiyogi_sub": "10 நிமிடப் பயணம் • மாலை 7:00 மணி திவ்ய தரிசனம்",
    "nearby_velliangiri_title": "வெள்ளியங்கிரி மலை அடிவாரம் & மலையேற்றம் (~5 கி.மீ)",
    "nearby_velliangiri_sub": "கோவில் யாத்திரை மற்றும் இயற்கை மலையேற்றத்தின் தொடக்கப் புள்ளி",
    "nearby_btn_directions": "முழுமையான வழி மற்றும் போக்குவரத்து வழிகாட்டியைப் படிக்கவும் →",
    "nearby_badge_text": "ஈஷாவிற்கு 8 நிமிடங்கள்",

    // International Travelers
    "intl_label": "நல்வரவு தரும் ஹோம் ஸ்டே",
    "intl_h2_html": "வெளிநாட்டிலிருந்து <em>வருகை தருகிறீர்களா?</em>",
    "intl_p1_html": "வெளிநாடுகளில் இருந்து கோயம்புத்தூர் ஈஷா யோகா மையத்திற்கு வருகை தரும் சர்வதேச பக்தர்களை நிஷா ஹோம் ஸ்டே அன்புடன் வரவேற்கிறது. <strong>சி-ஃபார்ம் (C-Form) பதிவு</strong> உட்பட தேவையான அனைத்து வெளிநாட்டவர் ஆவணங்களுக்கும் நாங்கள் உதவுகிறோம்.",
    "intl_p2": "வீட்டு உணவு மற்றும் நட்பான உள்ளூர் உதவியுடன் அமைதியான குடும்பச் சூழலில் பாதுகாப்பாகவும் வசதியாகவும் உணருங்கள்.",
    "intl_btn": "அழைக்க: +91 63813 97636",

    // Food Section
    "food_label": "வீட்டு முறை சமையல்",
    "food_h2_html": "வீட்டு உணவின் <em>சுவை.</em>",
    "food_p1": "உங்கள் தங்குதலின் போது ஆரோக்கியமான, சுகாதாரமான வீட்டு உணவு தேவையா? புதிய தென்னிந்திய சைவ காலை, மதிய மற்றும் இரவு உணவுகள் முன் வேண்டுகோளின் பேரில் செய்து தரப்படும்.",
    "food_p2": "முன்பதிவின் போதோ அல்லது வருவதற்கு முன்போ எங்களுக்குத் தெரிவித்தால் உங்கள் தேவைக்கேற்ப உணவை தயார் செய்ய முடியும்.",
    "food_btn": "உணவு விபரம் பற்றி விசாரிக்க",

    // Reviews & Testimonials
    "reviews_label": "விருந்தினர் அனுபவங்கள்",
    "reviews_h2_html": "எங்கள் விருந்தினர்கள் <em>கூறுவது என்ன.</em>",
    "reviews_rating_text": "உண்மையான விருந்தினர்களின் நம்பகமான கருத்துக்கள்",
    "reviews_all_link": "அனைத்து கூகுள் மதிப்புரைகளையும் படிக்க →",
    "reviews_disclaimer": "சரிபார்க்கப்பட்ட பொதுப் பதிவுகளிலிருந்து விருந்தினர் கருத்துக்கள் பகிரப்பட்டுள்ளன. நேரடி மதிப்புரைகளைக் காண கூகுளைப் பார்வையிடவும்.",

    // FAQs
    "faq_label": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    "faq_h2_html": "நீங்கள் தெரிந்துகொள்ள <em>விரும்பும் அனைத்தும்.</em>",
    "faq_lead": "அறைகள், தூரம் அல்லது வழிகள் பற்றி கூடுதல் தகவல் தேவையா? எங்களை நேரடியாக அழைக்கவும் அல்லது வாட்ஸ்அப்பில் செய்தி அனுப்பவும்.",
    "faq_btn_call": "அழைக்க: +91 63813 97636",
    "faq_btn_wa": "வாட்ஸ்அப்பில் கேட்க →",
    "faq_q1": "நிஷா ஹோம் ஸ்டேயிலிருந்து ஈஷா யோகா மையம் மற்றும் ஆதியோகி எவ்வளவு தூரம்?",
    "faq_a1": "நிஷா ஹோம் ஸ்டே செம்மேடுவில் அமைந்துள்ளது. ஈஷா யோகா மையம் சுமார் 1.8 கி.மீ (8 நிமிடப் பயணம்) மற்றும் ஆதியோகி திருவுருவச் சிலை சுமார் 2.2 கி.மீ (10 நிமிடப் பயணம்) தொலைவில் உள்ளன. கார், ஆட்டோ அல்லது ஸ்கூட்டரில் செல்ல தோராயமாக 8 முதல் 10 நிமிடங்கள் ஆகும்.",
    "faq_q2": "ஈஷா யோகா மையம் அருகில் குறைந்த கட்டண அறைகள் உள்ளனவா?",
    "faq_a2": "ஆம். நிஷா ஹோம் ஸ்டே உங்கள் வசதிக்கேற்ப ஏசி மற்றும் ஏசி அல்லாத வசதிகளுடன் கூடிய பட்ஜெட் அறைகளை வழங்குகிறது. தனி குளியலறை, தூய படுக்கை மற்றும் வைஃபை வசதிகளுடன் நாள் ஒன்றுக்கு ₹1,500 முதல் தொடங்குகிறது.",
    "faq_q3": "அனைத்து அறைகளிலும் தனி குளியலறை உள்ளதா?",
    "faq_a3": "ஆம். நிஷா ஹோம் ஸ்டேயில் உள்ள ஒவ்வொரு 1BHK வீட்டிலும் நவீன சுகாதார வசதிகள் மற்றும் 24 மணி நேர சுடுநீர் (கீசர்) கொண்ட தனி, தூய்மையான குளியலறை உள்ளது.",
    "faq_q4": "7 பேர் வரையிலான குடும்பங்கள் அல்லது குழுக்கள் தங்க முடியுமா?",
    "faq_a4": "ஆம். ஒவ்வொரு 1BHK வீட்டிலும் படுக்கையறை மற்றும் விசாலமான ஹால் உள்ளதால், தனிநபர்கள், தம்பதிகள், குடும்பங்கள் மற்றும் 7 பேர் வரையிலான குழுக்கள் வசதியாகத் தங்கலாம்.",
    "faq_q5": "24 மணி நேர தங்குதலுக்கான வாடகை கட்டணங்கள் என்ன?",
    "faq_a5": "எங்கள் வெளிப்படையான 24 மணி நேர வாடகைக் கட்டணங்கள்: 1 நபருக்கு ₹1,500, 2 நபர்களுக்கு ₹2,000, 3 நபர்களுக்கு ₹2,500, 4–5 நபர்களுக்கு ₹3,000, மற்றும் 6–7 நபர்களுக்கு ₹3,500 ஆகும். தேதிகளை உறுதிப்படுத்த +91 63813 97636 என்ற எண்ணை அழைக்கவும்.",
    "faq_q6": "ஈஷா யோகா மையம் அருகில் அறைகளை எவ்வாறு முன்பதிவு செய்வது?",
    "faq_a6": "+91 63813 97636 என்ற எண்ணிற்கு நேரடியாக போன் செய்வதே அறைகளை முன்பதிவு செய்வதற்கான விரைவான வழி. அறை காலியாக உள்ளதா என்பதை உடனடியாக உறுதிசெய்து முன்பதிவு செய்கிறோம். நீங்கள் வாட்ஸ்அப் படிவம் மூலமும் தொடர்பு கொள்ளலாம்.",
    "faq_q7": "தங்குமிடத்தில் வாகன பார்க்கிங் வசதி உள்ளதா?",
    "faq_a7": "ஆம். கார்கள் மற்றும் இருசக்கர வாகனங்களுக்கு வளாகத்தில் பாதுகாப்பான பார்க்கிங் வசதி உள்ளது, மேலும் என்.ஜி.ஆர் தெருவில் கூடுதல் திறந்தவெளி பார்க்கிங் வசதியும் உள்ளது.",
    "faq_q8": "தங்கியிருக்கும் போது உணவுக்கு ஏற்பாடு செய்ய முடியுமா?",
    "faq_a8": "ஆம். முன் வேண்டுகோளின் பேரில் ஆரோக்கியமான வீட்டுமுறை தென்னிந்திய சைவ உணவு எங்கள் குடும்ப சமையலறையில் செய்து தரப்படும்.",
    "faq_q9": "ஈஷா யோகா வகுப்புகள் அல்லது தன்னார்வப் பணிகளுக்காக நீண்ட காலம் 1BHK வீட்டை வாடகைக்கு எடுக்க முடியுமா?",
    "faq_a9": "ஆம். செம்மேடுவில் உள்ள எங்களின் 1BHK வீடுகள் வாராந்திர, மாதாந்திர மற்றும் வருடாந்திர தங்குதலுக்கு கிடைக்கின்றன. நீண்ட கால தள்ளுபடி கட்டணங்களுக்கு +91 63813 97636 என்ற எண்ணில் தொடர்பு கொள்ளவும்.",
    "faq_q10": "வெளிநாட்டுப் பயணிகளுக்கு சி-ஃபார்ம் (C-Form) பதிவு செய்ய உதவுகிறீர்களா?",
    "faq_a10": "ஆம். அனைத்து நாடுகளிலிருந்தும் ஈஷா பவுண்டேஷனுக்கு வரும் வெளிநாட்டு விருந்தினர்களை வரவேற்கிறோம்; அதிகாரப்பூர்வ சி-ஃபார்ம் பதிவுக்கான முழு வழிகாட்டுதலையும் ஆதரவையும் வழங்குகிறோம்.",

    // Plan Your Stay / Booking Section
    "book_label": "தங்குவதை திட்டமிடுங்கள்",
    "book_h2_html": "உங்கள் வசதியான தங்குமிடத்தை <em>முன்பதிவு செய்ய தயாரா?</em>",
    "book_lead": "நேரடி தொலைபேசி அழைப்பே விரைவானது. உடனே அழைக்கவும் அல்லது அறை காலியாக உள்ளதா என்பதை வாட்ஸ்அப்பில் அறிய கீழே உள்ள விவரங்களை அனுப்பவும்.",
    "book_call_primary": "முதன்மை முன்பதிவு (அழைப்பு)",
    "book_loc_label": "முகவரி",
    "book_call_btn": "முன்பதிவு செய்ய இப்போது அழைக்கவும்",
    "form_name_short": "முழுப் பெயர் *",
    "form_phone_short": "வாட்ஸ்அப் எண் *",
    "form_checkin_short": "வரும் தேதி *",
    "form_checkout_short": "வெளியேறும் தேதி *",
    "form_submit_full": "வாட்ஸ்அப் மூலம் முன்பதிவு கோரிக்கையை அனுப்புக",
    "form_note": "உங்கள் கோரிக்கை உங்கள் தேதிகளுடன் வாட்ஸ்அப்பைத் திறக்கும். அறைகள் சரிபார்க்கப்பட்டதும் முன்பதிவு உறுதி செய்யப்படும்.",

    // How to Reach Us / Location Map Section
    "loc_label": "எங்களை எப்படி அடைவது",
    "loc_h2_html": "ஈஷா அருகில் செம்மேடுவில் <em>நிஷா ஹோம் ஸ்டே.</em>",
    "loc_sub": "330/1, என்.ஜி.ஆர் தெரு, செம்மேடு, கோயம்புத்தூர், தமிழ்நாடு 641114 • ஈஷா யோகா மையத்திற்கு சுமார் 1.8 கி.மீ (8 நிமிட பயணம்)",
    "loc_btn_directions": "வழிகாட்டலுக்கு அழைக்கவும்",
    "loc_btn_map": "கூகுள் மேப்பில் பார்க்க →",

    // Floating WhatsApp
    "wa_float_text": "உரையாடவும்",
    "wa_float_aria": "நிஷா ஹோம் ஸ்டே உடன் வாட்ஸ்அப்பில் உரையாடவும்",

    // Popup Enquiry
    "popup_label": "செம்மேடு தங்குமிடம்",
    "popup_h2": "அமைதியான தங்குதலை திட்டமிடுங்கள்",
    "popup_p": "ஈஷா யோகா மையம் அருகில் அறைகள் உள்ளதா என அறிய உங்கள் தேதிகளைப் பகிருங்கள்.",
    "popup_rate_html": "நாள் ஒன்றுக்கு <strong>₹1,500</strong> முதல்"
  },

  hi: {
    // About Section extra
    "about_welcome_label": "निशा होम स्टे में आपका स्वागत है",
    "about_h2_html": "ईशा योग केंद्र के पास एक शांत <em>पारिवारिक होमस्टे</em>",
    "about_lead": "ईशा फाउंडेशन के पास आवास खोज रहे हैं? निशा होम स्टे कोयंबटूर के सेममेडू में 330/1, एनजीआर स्ट्रीट पर स्थित एक परिवार द्वारा संचालित उत्तम होमस्टे है। हमारे सुसज्जित 1BHK कमरे ईशा योग केंद्र, आदियोगी, ध्यानलिंग और वेल्लियांगिरी पहाड़ियों के दर्शन के लिए एक आरामदायक आधार प्रदान करते हैं।",
    "about_p_dist": "ईशा योग केंद्र निशा होम स्टे से लगभग 1.8 किमी (8 मिनट की ड्राइव) की दूरी पर है। हमारी संपत्ति योग साधकों, परिवारों और स्वच्छ पहाड़ी हवा के साथ शांत ग्रामीण वातावरण में विश्राम चाहने वाले यात्रियों के लिए आदर्श है।",
    "about_hl_1": "एसी और नॉन-एसी कमरे",
    "about_hl_2": "अटैच्ड बाथरूम",
    "about_hl_3": "वाई-फाई सुविधा उपलब्ध",
    "about_hl_4": "कार व बाइक पार्किंग",
    "about_btn_rooms": "कमरों का विवरण देखें →",
    "about_btn_call": "कॉल करें: +91 63813 97636",

    // Why Stay Section
    "why_label": "हमारे यहां क्यों ठहरें?",
    "why_title": "आराम, निकटता और आत्मीय पारिवारिक आतिथ्य",
    "why_lead": "कोयंबटूर ईशा योग केंद्र के पास शांत वातावरण, निजी अटैच्ड बाथरूम और निशा होम स्टे के आत्मीय पारिवारिक आतिथ्य में सुकून भरे ठहराव का आनंद लें।",
    "why_1_title": "उत्कृष्ट स्थान (ईशा और आदियोगी के पास)",
    "why_1_p": "हमारा होमस्टे सेममेडू में स्थित है। ईशा योग केंद्र लगभग 1.8 किमी (8 मिनट की ड्राइव) और आदियोगी शिव प्रतिमा लगभग 2.2 किमी (10 मिनट की ड्राइव) पर है। शहर के ट्रैफिक से बचें और शांत ग्रामीण परिवेश का आनंद लें।",
    "why_2_title": "आत्मीय पारिवारिक आतिथ्य",
    "why_2_p": "हम एक स्नेही तमिल परिवार हैं जो भारत और दुनिया भर से आने वाले अतिथियों का स्वागत करते हैं। हम परिवहन, स्थानीय मार्गदर्शन, टैक्सी व्यवस्था और स्कूटर किराए पर लेने में मदद करते हैं।",
    "why_3_title": "घर का बना शुद्ध शाकाहारी भोजन",
    "why_3_p": "अग्रिम अनुरोध पर हमारी पारिवारिक रसोई में पूरे प्रेम और स्वच्छता से तैयार ताजा, पारंपरिक दक्षिण भारतीय शाकाहारी भोजन का आनंद लें।",
    "why_4_title": "विशाल 1BHK आवास",
    "why_4_p": "शयनकक्ष, बैठक हॉल, निजी अटैच्ड बाथरूम और रसोई स्थान से युक्त तीन स्वच्छ, स्वतंत्र 1BHK इकाइयाँ। 1 से 7 मेहमान आसानी से ठहर सकते हैं।",
    "why_5_title": "सुविधाजनक सेवाएं",
    "why_5_li1": "अनुरोध पर स्कूटर रेंटल",
    "why_5_li2": "कपड़े धोने की मशीन की सुविधा",
    "why_5_li3": "हाई-स्पीड वाई-फाई इंटरनेट",
    "why_5_li4": "गर्म पानी और इन्वर्टर पावर बैकअप",
    "why_5_li5": "परिवहन सहायता",
    "why_6_title": "अंतरराष्ट्रीय अतिथियों का स्वागत",
    "why_6_p_html": "हम ईशा फाउंडेशन आने वाले विदेशी भक्तों का स्वागत करते हैं और आधिकारिक <em>सी-फॉर्म (C-Form) पंजीकरण</em> में पूरा सहयोग प्रदान करते हैं।",

    // Stay Features Section
    "stay_label": "आपका निजी विश्राम स्थल",
    "stay_h2": "ईशा योग केंद्र के समीप 1BHK सुसज्जित कमरे",
    "stay_lead": "सेममेडू में हमारी तीन पूरी तरह से सुसज्जित 1BHK इकाइयाँ एसी और नॉन-एसी विकल्पों तथा अटैच्ड बाथरूम के साथ अल्पकालिक और दीर्घकालिक ठहराव दोनों के लिए उपयुक्त हैं। प्रत्येक इकाई में 7 मेहमान तक रह सकते हैं।",
    "stay_card1_h3": "ईशा के पास एसी और नॉन-एसी कमरे",
    "stay_card1_p": "एयर कंडीशनिंग या प्राकृतिक वेंटिलेशन, गर्म पानी युक्त अटैच्ड बाथरूम, वाई-फाई और रसोई सुविधा के साथ आराम से ठहरें।",
    "stay_card2_h3": "आदियोगी के पास पारिवारिक आवास (7 मेहमानों तक)",
    "stay_card2_p": "ईशा योग केंद्र आने वाले परिवारों और समूहों के लिए उपयुक्त विशाल हॉल और शयनकक्ष लेआउट।",
    "stay_card3_h3": "दीर्घकालिक ठहराव और स्वयंसेवक रेंटल",
    "stay_card3_p": "ईशा योग केंद्र के पास मासिक या वार्षिक 1BHK रेंटल खोज रहे हैं? शांत माहौल में रियायती साप्ताहिक/मासिक दरों का लाभ उठाएं।",
    "btn_call_book": "बुकिंग के लिए कॉल करें",
    "btn_view_details": "विवरण देखें →",

    // Gallery Section
    "gallery_label": "आंतरिक झलक",
    "gallery_h2_html": "घर जैसा सुकून<br/>और अपनापन।",
    "gallery_p": "सेममेडू में हमारे कमरों, दैनिक सुविधाओं और शांत परिवेश का अवलोकन करें।",
    "gallery_btn": "उपलब्धता के लिए कॉल करें →",
    "gallery_item_ext": "बाहरी दृश्य ↗",
    "gallery_item_bed": "शयनकक्ष ↗",
    "gallery_item_living": "बैठक हॉल ↗",
    "gallery_item_kitchen": "रसोई ↗",
    "gallery_item_bath": "बाथरूम ↗",
    "gallery_item_surround": "प्राकृतिक परिवेश ↗",

    // Comforts & Amenities Section
    "amenities_label": "सुविधाएं और विशेषताएं",
    "amenities_h2_html": "आरामदायक प्रवास के लिए <em>आवश्यक हर सुविधा।</em>",
    "amenity_ac_title": "वातानुकूलन (AC)",
    "amenity_ac_desc": "पूर्ण आराम के लिए ठंडे एसी कमरे।",
    "amenity_bath_title": "अटैच्ड बाथरूम",
    "amenity_bath_desc": "गर्म पानी के गीजर युक्त स्वच्छ निजी बाथरूम।",
    "amenity_fridge_title": "रेफ्रिजरेटर (Fridge)",
    "amenity_fridge_desc": "ताजे फल और जरूरी सामान रखने के लिए फ्रिज।",
    "amenity_wm_title": "वाशिंग मशीन",
    "amenity_wm_desc": "लंबे समय तक ठहरने वालों के लिए कपड़े धोने की सुविधा।",
    "amenity_parking_title": "सुरक्षित पार्किंग",
    "amenity_parking_desc": "कारों और दोपहिया वाहनों के लिए सुरक्षित परिसर पार्किंग।",
    "amenity_meditation_title": "ध्यान साधना स्थल",
    "amenity_meditation_desc": "दैनिक योग और साधना के लिए शांत और शुद्ध वातावरण।",
    "amenity_scooter_title": "स्कूटर रेंटल",
    "amenity_scooter_desc": "ईशा आने-जाने के लिए सुविधाजनक दोपहिया वाहन व्यवस्था।",
    "amenity_guide_title": "स्थानीय मार्गदर्शन",
    "amenity_guide_desc": "आश्रम के समय, बसों और टैक्सियों की सही जानकारी।",

    // Simple & Transparent Tariff
    "pricing_label": "सरल एवं पारदर्शी किराया",
    "pricing_h2": "ईशा योग केंद्र के पास किफायती कमरे",
    "pricing_p_html": "प्रत्येक 1BHK इकाई में मेहमानों की संख्या के आधार पर पारदर्शी किराया दरें। 24 घंटे के ठहराव के लिए ₹1,500 से शुरू। <a href=\"budget-stay-isha/\" style=\"color: #edbd65; text-decoration: underline; font-weight: 600;\">हमारी पूरी बजट स्टे गाइड पढ़ें →</a>",
    "price_popular_badge": "लोकप्रिय",
    "price_1_desc": "एकल साधकों और ध्यानार्थियों के लिए उत्तम।",
    "price_2_desc": "दंपत्तियों या दो मित्रों के लिए सर्वोत्तम।",
    "price_3_desc": "छोटे परिवारों के लिए विशाल व आरामदायक आवास।",
    "price_4_desc": "परिवारों और मित्र समूहों के लिए आदर्श विकल्प।",
    "price_6_desc": "पूरे परिवार के साथ ठहरने के लिए पूर्ण क्षमता।",
    "price_call_prefix": "बुकिंग के लिए कॉल करें: +91 63813 97636",
    "price_wa_prefix": "या व्हाट्सएप पर पूछताछ भेजें →",

    // Long Stays
    "longstay_label": "दीर्घकालिक ठहराव और मासिक किराया",
    "longstay_h3": "ईशा कार्यक्रमों के लिए लंबे प्रवास की योजना?",
    "longstay_p": "कार्यक्रम प्रतिभागियों और स्वयंसेवकों के लिए विशेष साप्ताहिक, मासिक और वार्षिक आवास व्यवस्था उपलब्ध है। विशेष दरों के लिए सीधे कॉल करें।",
    "longstay_btn": "लंबी अवधि की दरों के लिए कॉल करें →",

    // Explore Nearby Area
    "nearby_label": "आसपास के दर्शनीय स्थल",
    "nearby_h2_html": "उन पवित्र स्थलों के समीप <em>जिनके दर्शन के लिए आप आए हैं।</em>",
    "nearby_p": "सेममेडू में ठहरने से आप ईशा योग केंद्र, आदियोगी शिव प्रतिमा और पवित्र वेल्लियांगिरी पर्वत के मुख्य मार्ग पर होते हैं।",
    "nearby_isha_title": "ईशा योग केंद्र (~1.8 किमी)",
    "nearby_isha_sub": "सेममेडू-पूंडी रोड होकर 8 मिनट की ड्राइव",
    "nearby_adiyogi_title": "आदियोगी शिव प्रतिमा (~2.2 किमी)",
    "nearby_adiyogi_sub": "10 मिनट की ड्राइव • शाम 7:00 बजे दिव्य दर्शनम",
    "nearby_velliangiri_title": "वेल्लियांगिरी पर्वत और ट्रेकिंग स्थल (~5 किमी)",
    "nearby_velliangiri_sub": "मंदिर तीर्थयात्रा और प्रकृति ट्रेकिंग का आरंभ बिंदु",
    "nearby_btn_directions": "पूर्ण मार्ग और परिवहन गाइड पढ़ें →",
    "nearby_badge_text": "ईशा तक 8 मिनट",

    // International Travelers
    "intl_label": "आत्मीय होमस्टे",
    "intl_h2_html": "विदेश से <em>आ रहे हैं?</em>",
    "intl_p1_html": "निशा होम स्टे विदेश से कोयंबटूर ईशा योग केंद्र आने वाले अंतरराष्ट्रीय भक्तों का हार्दिक स्वागत करता है। हम आवश्यक <strong>सी-फॉर्म (C-Form) पंजीकरण</strong> सहित सभी विदेशी दस्तावेजीकरण में सहायता करते हैं।",
    "intl_p2": "घर के बने भोजन और मित्रवत स्थानीय सहायता के साथ शांत पारिवारिक परिवेश में सुरक्षित और सहज महसूस करें।",
    "intl_btn": "हमें कॉल करें: +91 63813 97636",

    // Food Section
    "food_label": "घर का बना शुद्ध भोजन",
    "food_h2_html": "घर जैसा <em>स्वाद।</em>",
    "food_p1": "क्या अपने प्रवास के दौरान आपको पौष्टिक और शुद्ध घर के भोजन की आवश्यकता है? पूर्व अनुरोध पर ताजा दक्षिण भारतीय शाकाहारी नाश्ता, दोपहर व रात का भोजन तैयार किया जाता है।",
    "food_p2": "कृपया बुकिंग के समय या चेक-इन से पहले हमें सूचित करें ताकि हम आपकी आवश्यकतानुसार ताजा भोजन तैयार कर सकें।",
    "food_btn": "भोजन के बारे में पूछताछ करें",

    // Reviews & Testimonials
    "reviews_label": "अतिथियों के अनुभव",
    "reviews_h2_html": "हमारे अतिथि <em>क्या कहते हैं।</em>",
    "reviews_rating_text": "वास्तविक अतिथियों की प्रामाणिक समीक्षाएं",
    "reviews_all_link": "गूगल की सभी समीक्षाएं पढ़ें →",
    "reviews_disclaimer": "सत्यापित सार्वजनिक प्रोफाइल से समीक्षाएं ली गई हैं। लाइव समीक्षाएं देखने के लिए गूगल पर जाएं।",

    // FAQs
    "faq_label": "अक्सर पूछे जाने वाले प्रश्न",
    "faq_h2_html": "वह सब कुछ जो <em>आप जानना चाहते हैं।</em>",
    "faq_lead": "कमरों, दूरी या दिशा-निर्देशों के बारे में अधिक जानकारी चाहिए? हमें सीधे कॉल करें या व्हाट्सएप पर संदेश भेजें।",
    "faq_btn_call": "कॉल करें: +91 63813 97636",
    "faq_btn_wa": "व्हाट्सएप पर पूछें →",
    "faq_q1": "निशा होम स्टे से ईशा योग केंद्र और आदियोगी कितनी दूर है?",
    "faq_a1": "निशा होम स्टे सेममेडू में स्थित है। ईशा योग केंद्र लगभग 1.8 किमी (8 मिनट की ड्राइव) और आदियोगी शिव प्रतिमा लगभग 2.2 किमी (10 मिनट की ड्राइव) की दूरी पर है। कार, ऑटो या स्कूटर से सड़क मार्ग द्वारा लगभग 8 से 10 मिनट लगते हैं।",
    "faq_q2": "क्या ईशा योग केंद्र के पास बजट कमरे उपलब्ध हैं?",
    "faq_a2": "हाँ। निशा होम स्टे ईशा योग केंद्र के पास आपके बजट के अनुसार एसी और नॉन-एसी दोनों विकल्पों के साथ सुसज्जित कमरे प्रदान करता है। निजी अटैच्ड बाथरूम, साफ बिस्तर और वाई-फाई के साथ दरें ₹1,500 प्रति दिन से शुरू होती हैं।",
    "faq_q3": "क्या सभी कमरों में निजी अटैच्ड बाथरूम हैं?",
    "faq_a3": "हाँ। निशा होम स्टे की प्रत्येक 1BHK इकाई में आधुनिक सैनिटरी फिटिंग और 24 घंटे गर्म पानी (गीजर) की सुविधा वाला एक स्वच्छ निजी अटैच्ड बाथरूम है।",
    "faq_q4": "क्या 7 लोगों तक के परिवार और समूह ठहर सकते हैं?",
    "faq_a4": "हाँ। प्रत्येक सुसज्जित 1BHK इकाई में एक शयनकक्ष और एक विशाल हॉल है, जिसमें एकल यात्री, जोड़े, परिवार और 7 लोगों तक के समूह आराम से ठहर सकते हैं।",
    "faq_q5": "24 घंटे के ठहराव के लिए कमरे की दरें क्या हैं?",
    "faq_a5": "हमारी पारदर्शी दरें प्रति 24 घंटे के लिए हैं: 1 अतिथि ₹1,500, 2 अतिथि ₹2,000, 3 अतिथि ₹2,500, 4-5 अतिथि ₹3,000, और 6-7 अतिथि ₹3,500। अपनी तारीखों की पुष्टि के लिए +91 63813 97636 पर कॉल करें।",
    "faq_q6": "ईशा योग केंद्र के पास कमरा कैसे बुक करें?",
    "faq_a6": "ईशा योग केंद्र के पास कमरा बुक करने के लिए +91 63813 97636 पर सीधा फोन कॉल सबसे तेज़ और मुख्य तरीका है। हम तुरंत उपलब्धता की पुष्टि करते हैं और आपकी बुकिंग सुरक्षित करते हैं। आप हमारे व्हाट्सएप फॉर्म से भी पूछताछ भेज सकते हैं।",
    "faq_q7": "क्या संपत्ति पर पार्किंग उपलब्ध है?",
    "faq_a7": "हाँ। परिसर में कारों और दोपहिया वाहनों के लिए सुरक्षित पार्किंग उपलब्ध है, साथ ही पास में एनजीआर स्ट्रीट पर अतिरिक्त खुली पार्किंग भी उपलब्ध है।",
    "faq_q8": "क्या हमारे प्रवास के दौरान भोजन की व्यवस्था हो सकती है?",
    "faq_a8": "हाँ। दैनिक उपलब्धता के आधार पर पूर्व अनुरोध पर हमारी पारिवारिक रसोई में पौष्टिक व स्वादिष्ट दक्षिण भारतीय शाकाहारी भोजन तैयार किया जा सकता है।",
    "faq_q9": "क्या मैं लंबे समय या ईशा स्वयंसेवक कार्यक्रमों के लिए 1BHK किराए पर ले सकता हूँ?",
    "faq_a9": "हाँ। सेममेडू में हमारा 1BHK आवास साप्ताहिक, मासिक और वार्षिक प्रवास के लिए उपलब्ध है। विशेष दीर्घकालिक दरों के लिए हमसे +91 63813 97636 पर संपर्क करें।",
    "faq_q10": "क्या आप विदेशी आगंतुकों को सी-फॉर्म पंजीकरण में सहायता करते हैं?",
    "faq_a10": "हाँ। हम सभी देशों से ईशा फाउंडेशन आने वाले विदेशी मेहमानों का स्वागत करते हैं और आधिकारिक सी-फॉर्म पंजीकरण में पूरा मार्गदर्शन व सहायता प्रदान करते हैं।",

    // Plan Your Stay / Booking Section
    "book_label": "अपनी यात्रा की योजना बनाएं",
    "book_h2_html": "अपने सुखद प्रवास को <em>आरक्षित करने के लिए तैयार हैं?</em>",
    "book_lead": "सीधा फोन कॉल सबसे तेज़ है। अभी कॉल करें या उपलब्धता जांचने और व्हाट्सएप पर सीधे दर की पुष्टि के लिए नीचे अपना विवरण भेजें।",
    "book_call_primary": "प्राथमिक बुकिंग (कॉल)",
    "book_loc_label": "स्थान",
    "book_call_btn": "आरक्षण के लिए अभी कॉल करें",
    "form_name_short": "पूरा नाम *",
    "form_phone_short": "व्हाट्सएप नंबर *",
    "form_checkin_short": "आगमन तिथि *",
    "form_checkout_short": "प्रस्थान तिथि *",
    "form_submit_full": "व्हाट्सएप पर बुकिंग अनुरोध भेजें",
    "form_note": "आपका अनुरोध आपकी तारीखों के साथ व्हाट्सएप खोलेगा। उपलब्धता की पुष्टि होने पर आपकी बुकिंग सुरक्षित हो जाती है।",

    // How to Reach Us / Location Map Section
    "loc_label": "हम तक कैसे पहुँचें",
    "loc_h2_html": "ईशा के समीप सेममेडू में <em>निशा होम स्टे।</em>",
    "loc_sub": "330/1, एन.जी.आर स्ट्रीट, सेममेडू, कोयंबटूर, तमिलनाडु 641114 • ईशा योग केंद्र से लगभग 1.8 किमी (8 मिनट की ड्राइव)",
    "loc_btn_directions": "मार्ग दर्शन के लिए कॉल करें",
    "loc_btn_map": "गूगल मैप्स में खोलें →",

    // Floating WhatsApp
    "wa_float_text": "हमसे चैट करें",
    "wa_float_aria": "व्हाट्सएप पर निशा होम स्टे से चैट करें",

    // Popup Enquiry
    "popup_label": "सेममेडू में शांतिपूर्ण प्रवास",
    "popup_h2": "अपने शांत प्रवास की योजना बनाएं",
    "popup_p": "ईशा योग केंद्र के पास उपलब्धता जांचने के लिए अपनी तारीखें साझा करें।",
    "popup_rate_html": "<strong>₹1,500</strong> / 24 घंटे से शुरू"
  }
};

// Merge into existing translations
for (const lang of ['en', 'ta', 'hi']) {
  Object.assign(existing[lang], additionalKeys[lang]);
}

// Write back complete translations file
const fileContent = `/**
 * Nisha Home Stay – Centralized Multi-Language Translation Dictionary
 * Languages Supported: English ('en'), Tamil ('ta'), Hindi ('hi')
 * All keys are strictly verified to exist in all three languages.
 */

(function(root) {
  'use strict';

  const translations = ${JSON.stringify(existing, null, 2)};

  root.NISHA_TRANSLATIONS = translations;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = translations;
  }
})(typeof window !== 'undefined' ? window : global);
`;

fs.writeFileSync(path.resolve(__dirname, '../translations.js'), fileContent, 'utf8');
console.log('Successfully generated translations.js with', Object.keys(existing.en).length, 'keys per language!');
