const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf8');

const marker = '/* Responsive Nav Alignment & No-Wrap Protection across 4 Languages */';
if (css.includes(marker)) {
  css = css.split(marker)[0].trim() + '\n';
}

css += `
/* Responsive Nav Alignment & No-Wrap Protection across 4 Languages */
.nav a,
.nav-call,
.nav-whatsapp {
  white-space: nowrap;
  flex-shrink: 0;
}

@media (min-width: 1101px) {
  .nav {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
  }
  .nav-call,
  .nav-whatsapp {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .nav-whatsapp span {
    margin-left: 3px;
  }
}

/* Smooth scaling for 1101px-1360px across English, Tamil, Hindi, Malayalam */
@media (min-width: 1101px) and (max-width: 1360px) {
  .nav-container {
    gap: 12px;
  }
  .logo-text strong {
    font-size: 15px;
  }
  .nav {
    gap: 10px;
  }
  .nav a {
    font-size: 13px !important;
  }
  .nav-call,
  .nav-whatsapp {
    padding: 7px 11px;
    font-size: 12.5px !important;
  }
  html[lang='ta'] .nav,
  html[lang='hi'] .nav,
  html[lang='ml'] .nav {
    gap: 5px;
  }
  html[lang='ta'] .nav a,
  html[lang='hi'] .nav a,
  html[lang='ml'] .nav a {
    font-size: 10.5px !important;
    padding-inline: 1px;
  }
  html[lang='ta'] .nav-call,
  html[lang='hi'] .nav-call,
  html[lang='ml'] .nav-call,
  html[lang='ta'] .nav-whatsapp,
  html[lang='hi'] .nav-whatsapp,
  html[lang='ml'] .nav-whatsapp {
    padding: 5px 7px;
    font-size: 10.5px !important;
  }
  html[lang='ta'] .lang-btn,
  html[lang='hi'] .lang-btn,
  html[lang='ml'] .lang-btn {
    padding: 5px 8px;
    font-size: 11.5px;
  }
}

/* Amenities & general grid min-width overflow protection for Indic scripts */
.amenities-grid {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.amenity {
  min-width: 0;
  overflow-wrap: break-word;
}
.amenity h3,
.amenity p {
  overflow-wrap: break-word;
}
@media (max-width: 760px) {
  .amenities-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}
@media (max-width: 360px) {
  .amenity h3,
  .amenity p {
    overflow-wrap: anywhere;
  }
}
`;

fs.writeFileSync('style.css', css, 'utf8');
console.log('Updated style.css with responsive nav & amenities grid fixes.');
