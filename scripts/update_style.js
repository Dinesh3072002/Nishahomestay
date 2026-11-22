const fs = require('fs');

let css = fs.readFileSync('style.css', 'utf8');

const marker = '/* Text overflow and word wrapping protection */';
if (css.includes(marker)) {
  css = css.split(marker)[0].trim() + '\n';
}

const additionalRules = `/* Text overflow and word wrapping protection */
h1, h2, h3, h4, p, .section-heading, .international-copy h2 {
  overflow-wrap: break-word;
  word-break: normal;
}

/* Ensure flex-actions wrap on narrow screens if content exceeds width */
.hero-actions {
  flex-wrap: wrap;
}

/* Responsive desktop navbar spacing between 1101px and 1240px */
@media (min-width: 1101px) and (max-width: 1240px) {
  .nav {
    gap: 8px;
    font-size: 12px;
  }
  .nav a {
    padding-inline: 2px;
  }
  .nav-call {
    padding: 6px 10px;
    font-size: 11.5px;
  }
  .nav-whatsapp {
    padding: 6px 12px;
    font-size: 11.5px;
  }
}

/* Tamil & Hindi desktop navbar fit within container */
html[lang='ta'] .nav,
html[lang='hi'] .nav {
  gap: 8px;
  font-size: 12px;
}

html[lang='ta'] .nav-call,
html[lang='hi'] .nav-call {
  padding: 7px 10px;
  font-size: 11.5px;
}

html[lang='ta'] .nav-whatsapp,
html[lang='hi'] .nav-whatsapp {
  padding: 7px 12px;
  font-size: 11.5px;
}

@media (min-width: 1101px) and (max-width: 1240px) {
  html[lang='ta'] .nav,
  html[lang='hi'] .nav {
    gap: 6px;
    font-size: 11px;
  }
  html[lang='ta'] .nav a,
  html[lang='hi'] .nav a {
    padding-inline: 1px;
  }
  html[lang='ta'] .nav-call,
  html[lang='hi'] .nav-call {
    padding: 6px 8px;
    font-size: 10.5px;
  }
  html[lang='ta'] .nav-whatsapp,
  html[lang='hi'] .nav-whatsapp {
    padding: 6px 10px;
    font-size: 10.5px;
  }
}
`;

css += additionalRules;
fs.writeFileSync('style.css', css, 'utf8');
console.log('style.css updated successfully');
