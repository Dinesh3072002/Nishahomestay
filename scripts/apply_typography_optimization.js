const fs = require('fs');

let css = fs.readFileSync('style.css', 'utf8');

// Strip previous typography & nav adjustments block to keep style.css clean and idempotent
const marker = '/* Text overflow and word wrapping protection */';
if (css.includes(marker)) {
  css = css.split(marker)[0].trim() + '\n';
}

const typographyCSS = `/* Text overflow and word wrapping protection */
h1, h2, h3, h4, p, .section-heading, .international-copy h2 {
  overflow-wrap: break-word;
  word-break: normal;
}

/* Ensure flex-actions and long-stay wrap on narrow screens if content exceeds width */
.hero-actions,
.long-stay {
  flex-wrap: wrap;
}

@media (max-width: 900px) {
  .long-stay .btn {
    margin-top: 14px;
  }
}

/* ==========================================================================
   OPTIMIZED RESPONSIVE TYPOGRAPHY
   Breakpoints:
   - Mobile: 320px–767px
   - Tablet: 768px–1023px
   - Desktop: 1024px–1439px
   - Large Desktop: 1440px and above
   ========================================================================== */

/* --- Mobile (320px–767px) --- */
@media (max-width: 767px) {
  /* Hero heading: 32px */
  h1,
  .hero h1,
  .page-hero h1 {
    font-size: 32px !important;
    line-height: 1.18 !important;
    letter-spacing: -0.5px !important;
    font-weight: 500 !important;
    margin-bottom: 14px !important;
  }

  /* Section heading: 26px */
  h2,
  .section h2,
  h2:not(.hero-subtitle),
  .section-heading h2,
  .why-section h2,
  .why-stay h2,
  .food-content h2,
  .international-copy h2,
  .location-header h2,
  .booking-copy h2,
  .enquiry-dialog h2,
  .blog-featured-content h2,
  .blog-body h2 {
    font-size: 26px !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
    font-weight: 500 !important;
    margin-bottom: 12px !important;
  }

  /* Subheading: 20px */
  h3,
  .hero-subtitle,
  .page-hero .lead,
  .spec-card h3,
  .feature-card h3,
  .why-card h3,
  .booking-form h3,
  .blog-card-title,
  .blog-body h3,
  .blog-cta-banner h3 {
    font-size: 20px !important;
    line-height: 1.35 !important;
    font-weight: 500 !important;
    margin-bottom: 10px !important;
  }

  /* Body: 16px */
  body {
    font-size: 16px !important;
    line-height: 1.6 !important;
  }
  p,
  .hero-copy p,
  .lead,
  .feature-card p,
  .about-highlights,
  .blog-body,
  .blog-body p {
    font-size: 16px !important;
    line-height: 1.6 !important;
  }

  /* Navigation: 14px */
  .nav,
  .nav a,
  .nav-sublink {
    font-size: 14px !important;
    line-height: 1.4 !important;
  }

  /* Buttons: 14px */
  .btn,
  .btn-primary,
  .btn-dark,
  .btn-outline,
  .btn-light,
  .hero-actions .btn,
  .nav-call,
  .nav-whatsapp {
    font-size: 14px !important;
    font-weight: 600 !important;
  }

  /* Small text: 13px */
  small:not(.logo-text small),
  .small-copy,
  .form-note,
  .breadcrumbs,
  .image-note,
  .trust-item strong,
  .trust-item span:not(.trust-icon),
  .amenity p,
  .amenity h3,
  .footer-bottom,
  .footer-column > a,
  .footer-column > span,
  .dev-card-tagline,
  .dev-card-call,
  .dev-card-insta {
    font-size: 13px !important;
    line-height: 1.5 !important;
  }
  .section-label {
    font-size: 12px !important;
    letter-spacing: 2px !important;
    font-weight: 700 !important;
  }

  /* Strict logo preservation: Keep brand emblem tagline compact */
  .logo-text small {
    font-size: 8px !important;
    letter-spacing: 2.5px !important;
  }
}

/* --- Tablet (768px–1023px) --- */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Hero heading: 40px */
  h1,
  .hero h1,
  .page-hero h1 {
    font-size: 40px !important;
    line-height: 1.15 !important;
    letter-spacing: -1px !important;
    font-weight: 500 !important;
  }

  /* Section heading: 30px */
  h2,
  .section h2,
  h2:not(.hero-subtitle),
  .section-heading h2,
  .why-section h2,
  .why-stay h2,
  .food-content h2,
  .international-copy h2,
  .location-header h2,
  .booking-copy h2,
  .enquiry-dialog h2,
  .blog-featured-content h2,
  .blog-body h2 {
    font-size: 30px !important;
    line-height: 1.22 !important;
    letter-spacing: -0.5px !important;
    font-weight: 500 !important;
  }

  /* Subheading: 22px */
  h3,
  .hero-subtitle,
  .page-hero .lead,
  .spec-card h3,
  .why-card h3,
  .blog-card-title,
  .blog-body h3 {
    font-size: 22px !important;
    line-height: 1.35 !important;
    font-weight: 500 !important;
  }

  /* Body: 16px */
  body {
    font-size: 16px !important;
    line-height: 1.65 !important;
  }
  p,
  .hero-copy p,
  .lead,
  .feature-card p,
  .blog-body,
  .blog-body p {
    font-size: 16px !important;
    line-height: 1.65 !important;
  }

  /* Navigation: 14px */
  .nav,
  .nav a,
  .nav-sublink {
    font-size: 14px !important;
  }

  /* Buttons: 14px–15px (15px) */
  .btn,
  .hero-actions .btn,
  .nav-call,
  .nav-whatsapp {
    font-size: 15px !important;
    font-weight: 600 !important;
  }

  /* Small text: 13px */
  small:not(.logo-text small),
  .small-copy,
  .form-note,
  .breadcrumbs {
    font-size: 13px !important;
  }
  .section-label {
    font-size: 12px !important;
    letter-spacing: 2px !important;
    font-weight: 700 !important;
  }
  .logo-text small {
    font-size: 8px !important;
    letter-spacing: 2.5px !important;
  }
}

/* --- Desktop (1024px–1439px) --- */
@media (min-width: 1024px) and (max-width: 1439px) {
  /* Hero heading: 48px */
  h1,
  .hero h1,
  .page-hero h1 {
    font-size: 48px !important;
    line-height: 1.15 !important;
    letter-spacing: -1.5px !important;
    font-weight: 500 !important;
  }

  /* Section heading: 36px */
  h2,
  .section h2,
  h2:not(.hero-subtitle),
  .section-heading h2,
  .why-section h2,
  .why-stay h2,
  .food-content h2,
  .international-copy h2,
  .location-header h2,
  .booking-copy h2,
  .enquiry-dialog h2,
  .blog-featured-content h2,
  .blog-body h2 {
    font-size: 36px !important;
    line-height: 1.2 !important;
    letter-spacing: -0.8px !important;
    font-weight: 500 !important;
  }

  /* Subheading: 24px */
  h3,
  .hero-subtitle,
  .page-hero .lead,
  .spec-card h3,
  .why-card h3,
  .blog-card-title,
  .blog-body h3 {
    font-size: 24px !important;
    line-height: 1.3 !important;
    font-weight: 500 !important;
  }

  /* Body: 17px */
  body {
    font-size: 17px !important;
    line-height: 1.65 !important;
  }
  p,
  .hero-copy p,
  .lead,
  .feature-card p,
  .blog-body,
  .blog-body p {
    font-size: 17px !important;
    line-height: 1.65 !important;
  }

  /* Navigation: 15px */
  .nav,
  .nav a,
  .nav-sublink {
    font-size: 15px !important;
  }

  /* Buttons: 15px */
  .btn,
  .hero-actions .btn,
  .nav-call,
  .nav-whatsapp {
    font-size: 15px !important;
    font-weight: 600 !important;
  }

  /* Small text: 13px */
  small:not(.logo-text small),
  .small-copy,
  .form-note,
  .breadcrumbs {
    font-size: 13px !important;
  }
  .section-label {
    font-size: 12.5px !important;
    letter-spacing: 2px !important;
    font-weight: 700 !important;
  }
}

/* Intermediate compacting between 1024px and 1220px to prevent header overflow */
@media (min-width: 1024px) and (max-width: 1220px) {
  .nav {
    gap: 10px;
  }
  .nav a {
    font-size: 13.5px !important;
  }
  .nav-call,
  .nav-whatsapp {
    font-size: 13px !important;
    padding: 6px 10px;
  }
}

/* --- Large Desktop (1440px and above) --- */
@media (min-width: 1440px) {
  /* Hero heading: maximum 52px */
  h1,
  .hero h1,
  .page-hero h1 {
    font-size: 52px !important;
    line-height: 1.15 !important;
    letter-spacing: -2px !important;
    font-weight: 500 !important;
  }

  /* Section heading: maximum 40px */
  h2,
  .section h2,
  h2:not(.hero-subtitle),
  .section-heading h2,
  .why-section h2,
  .why-stay h2,
  .food-content h2,
  .international-copy h2,
  .location-header h2,
  .booking-copy h2,
  .enquiry-dialog h2,
  .blog-featured-content h2,
  .blog-body h2 {
    font-size: 40px !important;
    line-height: 1.2 !important;
    letter-spacing: -1px !important;
    font-weight: 500 !important;
  }

  /* Subheading: 24px */
  h3,
  .hero-subtitle,
  .page-hero .lead,
  .spec-card h3,
  .why-card h3,
  .blog-card-title,
  .blog-body h3 {
    font-size: 24px !important;
    line-height: 1.3 !important;
    font-weight: 500 !important;
  }

  /* Body: 17px */
  body {
    font-size: 17px !important;
    line-height: 1.65 !important;
  }
  p,
  .hero-copy p,
  .lead,
  .feature-card p,
  .blog-body,
  .blog-body p {
    font-size: 17px !important;
    line-height: 1.65 !important;
  }

  /* Navigation: 15px */
  .nav,
  .nav a,
  .nav-sublink {
    font-size: 15px !important;
  }

  /* Buttons: 15px */
  .btn,
  .hero-actions .btn,
  .nav-call,
  .nav-whatsapp {
    font-size: 15px !important;
    font-weight: 600 !important;
  }

  /* Small text: 13px */
  small:not(.logo-text small),
  .small-copy,
  .form-note,
  .breadcrumbs {
    font-size: 13px !important;
  }
  .section-label {
    font-size: 13px !important;
    letter-spacing: 2px !important;
    font-weight: 700 !important;
  }
}

/* ==========================================================================
   TAMIL & HINDI TYPOGRAPHY POLISH
   ========================================================================== */
html[lang='ta'] h1,
html[lang='ta'] h2,
html[lang='ta'] h3,
html[lang='ta'] .hero-subtitle,
html[lang='ta'] .price {
  font-family: 'Noto Sans Tamil', var(--sans);
}

html[lang='hi'] h1,
html[lang='hi'] h2,
html[lang='hi'] h3,
html[lang='hi'] .hero-subtitle,
html[lang='hi'] .price {
  font-family: 'Noto Sans Devanagari', var(--sans);
}

html[lang='ta'] h1,
html[lang='ta'] h2,
html[lang='hi'] h1,
html[lang='hi'] h2 {
  line-height: 1.25 !important;
}

html[lang='ta'] body,
html[lang='ta'] p,
html[lang='hi'] body,
html[lang='hi'] p {
  line-height: 1.7 !important;
}

/* Tamil & Hindi Desktop Nav fit */
@media (min-width: 1024px) and (max-width: 1340px) {
  html[lang='ta'] .nav,
  html[lang='hi'] .nav {
    gap: 6px;
    font-size: 11.5px !important;
  }
  html[lang='ta'] .nav a,
  html[lang='hi'] .nav a {
    font-size: 11.5px !important;
    padding-inline: 1px;
  }
  html[lang='ta'] .nav-call,
  html[lang='hi'] .nav-call {
    padding: 6px 8px;
    font-size: 11px !important;
  }
  html[lang='ta'] .nav-whatsapp,
  html[lang='hi'] .nav-whatsapp {
    padding: 6px 10px;
    font-size: 11px !important;
  }
}

@media (min-width: 1341px) {
  html[lang='ta'] .nav,
  html[lang='hi'] .nav {
    gap: 8px;
    font-size: 13px !important;
  }
  html[lang='ta'] .nav a,
  html[lang='hi'] .nav a {
    font-size: 13px !important;
  }
  html[lang='ta'] .nav-call,
  html[lang='hi'] .nav-call {
    padding: 7px 10px;
    font-size: 12px !important;
  }
  html[lang='ta'] .nav-whatsapp,
  html[lang='hi'] .nav-whatsapp {
    padding: 7px 12px;
    font-size: 12px !important;
  }
}
`;

css += typographyCSS;
fs.writeFileSync('style.css', css, 'utf8');
console.log('style.css updated with refined responsive typography system successfully');
