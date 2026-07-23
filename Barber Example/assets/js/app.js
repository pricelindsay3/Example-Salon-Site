/* =============================================================================
   app.js — render engine + interactions
   Reads window.SITE_CONFIG (see config.js) and builds every section.
   No frameworks, no build step, no external runtime dependencies.
   ========================================================================== */
(function () {
  "use strict";
  const CFG = window.SITE_CONFIG;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + n;

  /* ---- Service-icon sprite geometry -------------------------------------
     Sheet: 1448 x 1086. Each of the 8 circular emblems is cropped by its
     measured centre (the emblems are NOT on a perfectly even grid and each
     has a tool offset to one side, so per-emblem centres are used rather than
     a naive grid). CROP_S is the square crop size around each centre.
     If you swap the sheet, update these centres (x,y in source pixels).      */
  const SHEET_W = 1448, SHEET_H = 1086;
  const CROP_S = 300;                                // crop box around each emblem centre
  const EMBLEM_CENTERS = [
    { x: 218, y: 288 },  // 0 Classic
    { x: 563, y: 288 },  // 1 Skin Fade
    { x: 893, y: 290 },  // 2 Kids
    { x: 1229, y: 289 }, // 3 Senior
    { x: 216, y: 724 },  // 4 Beard Trim
    { x: 556, y: 724 },  // 5 Lineup & Edge-up
    { x: 893, y: 725 },  // 6 Hot Towel
    { x: 1223, y: 724 }  // 7 Premium
  ];

  function spriteStyleFor(iconIndex, windowPx) {
    const cen = EMBLEM_CENTERS[iconIndex] || EMBLEM_CENTERS[0];
    const scale = windowPx / CROP_S;
    return (
      `background-image:url('${CFG.media.serviceIconSheet}');` +
      `width:${SHEET_W * scale}px;height:${SHEET_H * scale}px;` +
      `left:${-(cen.x - CROP_S / 2) * scale}px;top:${-(cen.y - CROP_S / 2) * scale}px;` +
      `background-size:${SHEET_W * scale}px ${SHEET_H * scale}px;`
    );
  }
  function serviceSprite(iconIndex, size = 76) {
    return `<span class="svc-sprite" aria-hidden="true" style="width:${size}px;height:${size}px">
      <i style="${spriteStyleFor(iconIndex, size)}"></i></span>`;
  }

  /* ---- Inline SVG icons -------------------------------------------------- */
  const I = {
    clock:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z"/></svg>',
    mail:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    check:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
    info:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    star:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.8 6.1 20.8l1.3-6.6L2.5 9l6.6-.8z"/></svg>',
    calendar:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
    ext:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>',
    plus:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    scissors:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
    instagram:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h2.5l.5-3H13v-2c0-.6.4-1 1-1z"/></svg>',
    tiktok: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.1 1.6 3.8 3.8 4v2.6c-1.4 0-2.7-.4-3.8-1.1v5.6a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.7a2.9 2.9 0 1 0 2 2.8V3z"/></svg>'
  };

  const isSet = (v) => v && !/^\[.*\]$/.test(v);          // false for [PLACEHOLDER]
  const href = (v) => isSet(v) ? v : "#";

  /* ===================================================================== */
  /* RENDER                                                                */
  /* ===================================================================== */
  function renderBrand() {
    const m = CFG.media.logoMark;
    const parts = CFG.business.name.split(" ");
    return `<a class="brand" href="#home" aria-label="${esc(CFG.business.name)} — home">
      <span class="brand__mark" style="background-image:url('${m}')" aria-hidden="true"></span>
      <span class="brand__name">${esc(CFG.business.name)}</span>
    </a>`;
  }

  const NAV = [
    ["Home", "home"], ["Services", "services"], ["Pricing", "pricing"],
    ["Barbers", "barbers"], ["Gallery", "gallery"], ["About", "about"],
    ["Reviews", "reviews"], ["FAQ", "faq"], ["Contact", "contact"]
  ];

  function renderHeader() {
    const links = NAV.map(([label, id]) =>
      `<button class="nav__link" data-scroll="${id}">${label}</button>`).join("");
    $("#header").innerHTML = `<div class="container header__inner">
      ${renderBrand()}
      <nav class="nav" id="primary-nav" aria-label="Primary">
        ${links}
        <span class="nav__cta"><button class="btn btn--gold btn--sm" data-scroll="barbers">Book Appointment</button></span>
      </nav>
      <button class="hamburger" id="hamburger" aria-label="Open menu" aria-controls="primary-nav" aria-expanded="false"><span></span></button>
    </div>`;
  }

  function renderHero() {
    const b = CFG.business;
    $("#home").innerHTML = `
      <div class="hero__bg" style="background-image:url('${CFG.media.heroPhoto}')" role="img" aria-label="Interior of the barber studio"></div>
      <div class="hero__overlay"></div>
      <div class="container hero__inner">
        <p class="hero__eyebrow">Modern Barber Studio</p>
        <h1 class="hero__title">${esc(b.name)}</h1>
        <p class="hero__headline">${esc(b.tagline)}</p>
        <p class="hero__text">Explore our services, choose your barber, and reserve an appointment online in just a few taps. Walk out looking sharp — pay in person at the shop.</p>
        <div class="hero__actions">
          <button class="btn btn--gold" data-scroll="barbers">Book an Appointment</button>
          <button class="btn btn--outline" data-scroll="pricing">View Pricing</button>
        </div>
        <div class="hero__meta">
          <div class="hero__meta-item"><span class="ico">${I.clock}</span><span><span class="lbl">Hours</span><span class="val">${esc(b.hoursSummary)}</span></span></div>
          <div class="hero__meta-item"><span class="ico">${I.pin}</span><span><span class="lbl">Location</span><span class="val">${esc(b.locationSummary)}</span></span></div>
        </div>
      </div>`;
  }

  function renderServices() {
    const cards = CFG.services.map((s, i) => `
      <article class="svc-card reveal">
        ${serviceSprite(s.icon, 76)}
        <h3>${esc(s.name)}</h3>
        <p class="desc">${esc(s.desc)}</p>
        <div class="svc-meta">
          <span class="svc-price">${money(s.price)} <small>from</small></span>
          <span class="svc-dur">${I.clock}${esc(s.duration)}</span>
        </div>
        <button class="btn btn--ghost btn--sm btn--full" data-scroll="barbers">Book This Service</button>
      </article>`).join("");
    $("#services").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">What We Do</p>
        <h2 class="section-title">Our Services</h2>
        <p class="section-sub">Classic craft and modern styles — every service finished with precision and care.</p>
      </div>
      <div class="services-grid">${cards}</div>
    </div>`;
  }

  function renderPricing() {
    const rows = CFG.services.map(s => `
      <div class="price-row">
        <span class="p-name">${esc(s.name)}</span>
        <span class="p-dur">${esc(s.duration)}</span>
        <span class="p-cost">${money(s.price)}</span>
      </div>`).join("");
    $("#pricing").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">Sample Menu</p>
        <h2 class="section-title">Pricing</h2>
        <p class="section-sub">Transparent, informational pricing. Reserve online — settle up in person.</p>
      </div>
      <div class="price-list">${rows}</div>
      <div class="notice notice--center"><span class="ico">${I.info}</span><span>${esc(CFG.pricingNotice)}</span></div>
    </div>`;
  }

  function renderBarbers() {
    const cards = CFG.employees.map(e => {
      const on = e.bookingEnabled;
      const badge = on
        ? `<span class="barber-badge barber-badge--on"><span class="dot"></span>Booking Online</span>`
        : `<span class="barber-badge barber-badge--off"><span class="dot"></span>Book In-Shop</span>`;
      const tags = e.specialties.map(t => `<span class="tag">${esc(t)}</span>`).join("");
      const bookLabel = on ? "Book Appointment" : "View Availability";
      return `<article class="barber-card reveal">
        <div class="barber-photo">
          ${badge}
          <img src="${e.portrait}" alt="Portrait of ${esc(e.name)}, ${esc(e.title)}" loading="lazy" width="1122" height="1402">
        </div>
        <div class="barber-body">
          <h3 class="barber-name">${esc(e.name)}</h3>
          <p class="barber-title">${esc(e.title)}</p>
          <p class="barber-bio">${esc(e.bio)}</p>
          <div class="barber-tags">${tags}</div>
          <p class="barber-exp">${I.scissors}<span><b>${esc(e.experience)}</b> experience</span></p>
          <div class="barber-actions">
            <button class="btn btn--outline btn--sm" data-profile="${e.id}">View Profile</button>
            <a class="btn btn--gold btn--sm" href="book.html?barber=${e.id}">${bookLabel}</a>
          </div>
        </div>
      </article>`;
    }).join("");
    $("#barbers").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">Meet The Team</p>
        <h2 class="section-title">Choose Your Barber</h2>
        <p class="section-sub">Six professionals, each with their own specialty. Pick your barber and reserve a time that works for you.</p>
      </div>
      <div class="barbers-grid">${cards}</div>
      <div class="notice notice--center" style="margin-top:2rem"><span class="ico">${I.shield}</span><span>${esc(CFG.notices.noOnlinePayment)}</span></div>
    </div>`;
  }

  function renderGallery() {
    const items = CFG.gallery.map((g, i) => `
      <button class="gallery-item reveal" data-lightbox="${i}" aria-label="View larger: ${esc(g.alt)}">
        <img src="${esc(g.src)}" alt="${esc(g.alt)}" class="f-${g.filter || 'tone'}" loading="lazy">
        <span class="g-plus" aria-hidden="true">${I.plus}</span>
      </button>`).join("");
    $("#gallery").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">The Shop</p>
        <h2 class="section-title">Gallery</h2>
        <p class="section-sub">A look inside the studio and the barbers behind the chair.</p>
      </div>
      <div class="gallery-grid">${items}</div>
    </div>`;
  }

  function renderAbout() {
    const a = CFG.about;
    const paras = a.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
    const stats = a.stats.map(s => `<div class="stat"><div class="num">${esc(s.value)}</div><div class="lbl">${esc(s.label)}</div></div>`).join("");
    $("#about").innerHTML = `<div class="container">
      <div class="about-grid">
        <div class="about-visual reveal"><img src="${CFG.media.logo}" alt="${esc(CFG.business.name)} logo" width="380" height="380" loading="lazy"></div>
        <div class="about-copy reveal">
          <p class="eyebrow">About Us</p>
          <h2>${esc(a.heading)}</h2>
          ${paras}
          <div class="stats">${stats}</div>
        </div>
      </div>
    </div>`;
  }

  function renderReviews() {
    const cards = CFG.reviews.map(r => {
      const stars = Array.from({ length: 5 }, () => I.star).join("");
      return `<article class="review-card reveal">
        <div class="stars" role="img" aria-label="${r.stars} out of 5 stars">${stars}</div>
        <p class="review-text">“${esc(r.text)}”</p>
        <div class="review-meta"><span class="review-name">${esc(r.name)}</span><span class="review-svc">${esc(r.service)}</span></div>
      </article>`;
    }).join("");
    $("#reviews").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">Kind Words</p>
        <h2 class="section-title">What Clients Say</h2>
        <p class="section-sub">A few words from the chair.</p>
      </div>
      <div class="reviews-grid">${cards}</div>
      <p class="demo-tag">${I.info} Demonstration reviews — sample content for this preview site.</p>
    </div>`;
  }

  function renderHoursLocation() {
    const b = CFG.business;
    const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0 .. Sun=6
    const rows = b.hours.map((h, i) => {
      const closed = !h.close;
      const time = closed ? `<span class="closed">Closed</span>` : `${esc(h.open)} – ${esc(h.close)}`;
      return `<tr class="${i === todayIdx ? 'today' : ''}"><td class="day">${esc(h.day)}${i === todayIdx ? ' <span class="sr-only">(today)</span>' : ''}</td><td class="time">${time}</td></tr>`;
    }).join("");
    $("#hours").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">Visit Us</p>
        <h2 class="section-title">Hours & Location</h2>
      </div>
      <div class="hl-grid">
        <div class="hl-card reveal">
          <h3><span class="ico">${I.clock}</span>Business Hours</h3>
          <table class="hours-table"><tbody>${rows}</tbody></table>
        </div>
        <div class="hl-card reveal">
          <h3><span class="ico">${I.pin}</span>Find The Shop</h3>
          <ul class="contact-lines">
            <li><span class="ico">${I.pin}</span><span><span class="lbl">Address</span><span class="val">${esc(b.address)}, ${esc(b.cityState)}</span></span></li>
            <li><span class="ico">${I.phone}</span><span><span class="lbl">Phone</span>${isSet(b.phone) ? `<a href="tel:${esc(b.phone)}">${esc(b.phone)}</a>` : `<span class="val">${esc(b.phone)}</span>`}</span></li>
            <li><span class="ico">${I.mail}</span><span><span class="lbl">Email</span>${isSet(b.email) ? `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : `<span class="val">${esc(b.email)}</span>`}</span></li>
          </ul>
          <div class="map-embed" role="img" aria-label="Map placeholder — add your map embed here">
            <div><span class="pin">${I.pin}</span><div class="m-label">Map Embed Placeholder</div></div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderContact() {
    const b = CFG.business;
    const policy = CFG.bookingPolicy.map(p => `<li><span class="ico">${I.check}</span><span>${esc(p)}</span></li>`).join("");
    const barberOpts = CFG.employees.map(e => `<option value="${esc(e.name)}">${esc(e.name)} — ${esc(e.title)}</option>`).join("");
    $("#contact").innerHTML = `<div class="container">
      <div class="contact-grid">
        <div class="contact-intro reveal">
          <p class="eyebrow">Get In Touch</p>
          <h2>Contact The Shop</h2>
          <p>Questions about a service, a group booking, or your appointment? Send us a message and we'll get back to you.</p>
          <p class="eyebrow" style="margin-top:1.5rem">Booking Policy</p>
          <ul class="policy-list">${policy}</ul>
        </div>
        <form class="form reveal" id="contact-form" novalidate>
          <div class="field">
            <label for="cf-name">Name <span class="req" aria-hidden="true">*</span></label>
            <input id="cf-name" name="name" type="text" autocomplete="name" required aria-required="true">
            <span class="err" data-err-for="cf-name" role="alert"></span>
          </div>
          <div class="field">
            <label for="cf-email">Email <span class="req" aria-hidden="true">*</span></label>
            <input id="cf-email" name="email" type="email" autocomplete="email" required aria-required="true">
            <span class="err" data-err-for="cf-email" role="alert"></span>
          </div>
          <div class="field">
            <label for="cf-phone">Phone</label>
            <input id="cf-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel">
            <span class="err" data-err-for="cf-phone" role="alert"></span>
          </div>
          <div class="field">
            <label for="cf-barber">Preferred Barber</label>
            <select id="cf-barber" name="barber">
              <option value="">No preference</option>
              ${barberOpts}
            </select>
          </div>
          <div class="field">
            <label for="cf-message">Message <span class="req" aria-hidden="true">*</span></label>
            <textarea id="cf-message" name="message" required aria-required="true"></textarea>
            <span class="err" data-err-for="cf-message" role="alert"></span>
          </div>
          <button type="submit" class="btn btn--gold btn--full">Send Message</button>
          <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>`;
  }

  function renderFaq() {
    const items = CFG.faq.map((f, i) => `
      <div class="faq-item">
        <h3 style="margin:0">
          <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
            <span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
          <div class="faq-a-inner">${esc(f.a)}</div>
        </div>
      </div>`).join("");
    $("#faq").innerHTML = `<div class="container">
      <div class="section-head">
        <p class="eyebrow">Good To Know</p>
        <h2 class="section-title">Frequently Asked Questions</h2>
      </div>
      <div class="faq-list">${items}</div>
    </div>`;
  }

  function renderFooter() {
    const b = CFG.business;
    const navLinks = NAV.map(([label, id]) => `<li><button data-scroll="${id}">${label}</button></li>`).join("");
    const popular = CFG.services.slice(0, 5).map(s => `<li><button data-scroll="pricing">${esc(s.name)}</button></li>`).join("");
    const soc = [];
    if (CFG.social.instagram) soc.push(`<a href="${href(CFG.social.instagram)}" aria-label="Instagram"${isSet(CFG.social.instagram) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${I.instagram}</a>`);
    if (CFG.social.facebook)  soc.push(`<a href="${href(CFG.social.facebook)}" aria-label="Facebook"${isSet(CFG.social.facebook) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${I.facebook}</a>`);
    if (CFG.social.tiktok)    soc.push(`<a href="${href(CFG.social.tiktok)}" aria-label="TikTok"${isSet(CFG.social.tiktok) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${I.tiktok}</a>`);
    $("#footer").innerHTML = `<div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${renderBrand()}
          <p class="footer-desc">${esc(b.description)}</p>
          <div class="socials">${soc.join("")}</div>
        </div>
        <div><h4>Explore</h4><ul>${navLinks}</ul></div>
        <div><h4>Popular Services</h4><ul>${popular}</ul></div>
        <div>
          <h4>Visit</h4>
          <ul class="fcontact">
            <li><span class="ico">${I.pin}</span><span>${esc(b.address)}<br>${esc(b.cityState)}</span></li>
            <li><span class="ico">${I.phone}</span><span>${esc(b.phone)}</span></li>
            <li><span class="ico">${I.mail}</span><span>${esc(b.email)}</span></li>
            <li><span class="ico">${I.clock}</span><span>${esc(b.hoursSummary)}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© <span id="year"></span> ${esc(b.name)}. All rights reserved.</p>
        <div class="footer-legal">
          <button data-scroll="faq">Privacy Policy</button>
          <button data-scroll="faq">Terms</button>
        </div>
      </div>
    </div>`;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ===================================================================== */
  /* MODALS  (accessible: focus trap, Esc, restore focus, scroll lock)     */
  /* ===================================================================== */
  const overlay = $("#modal-overlay");
  const modalHost = $("#modal-host");
  let lastFocused = null;

  function openModal(html) {
    // Only capture the trigger on first open, so chained modals (e.g. "Book
    // Employee 1" from the unavailable modal) still restore focus to the card.
    if (!overlay.classList.contains("open")) lastFocused = document.activeElement;
    modalHost.innerHTML = html;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const focusable = getFocusable();
    (focusable[0] || modalHost).focus();
    document.addEventListener("keydown", onModalKeydown);
  }
  function closeModal() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalHost.innerHTML = "";
    document.removeEventListener("keydown", onModalKeydown);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function getFocusable() {
    return $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', modalHost)
      .filter(el => el.offsetParent !== null || el === document.activeElement);
  }
  function onModalKeydown(e) {
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key === "Tab") {
      const f = getFocusable();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

  /* ---- Profile modal ---------------------------------------------------- */
  function priceOf(name) {
    const s = CFG.services.find(x => x.name === name);
    return s ? money(s.price) : "";
  }
  function openProfile(id) {
    const e = CFG.employees.find(x => x.id === id);
    if (!e) return;
    const tags = e.specialties.map(t => `<span class="tag">${esc(t)}</span>`).join("");
    const svcs = e.services.map(n => `<li><span class="s-name">${esc(n)}</span><span class="s-price">${priceOf(n)}</span></li>`).join("");
    const on = e.bookingEnabled;
    const status = on
      ? `<span class="status-line status-line--on"><span class="dot"></span>Online booking available</span>`
      : `<span class="status-line status-line--off"><span class="dot"></span>Booking in-shop — online not set up yet</span>`;
    const bookBtn = on
      ? `<a class="btn btn--gold" href="book.html?barber=${e.id}">${I.calendar}&nbsp;Book Appointment</a>`
      : `<a class="btn btn--gold" href="book.html?barber=${e.id}">View Availability</a>`;
    openModal(`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="pf-name" tabindex="-1">
      <button class="modal-close" data-close aria-label="Close profile">✕</button>
      <div class="profile">
        <div class="profile__photo"><img src="${e.portrait}" alt="Portrait of ${esc(e.name)}"></div>
        <div class="profile__body">
          <h2 class="profile__name" id="pf-name">${esc(e.name)}</h2>
          <p class="profile__title">${esc(e.title)} · ${esc(e.experience)} experience</p>
          ${status}
          <div class="profile__section"><h4>About</h4><p class="profile__bio">${esc(e.bio)}</p></div>
          <div class="profile__section"><h4>Specialties</h4><div class="barber-tags">${tags}</div></div>
          <div class="profile__section"><h4>Services & Sample Pricing</h4><ul class="profile__services">${svcs}</ul></div>
          <div class="profile__actions">
            ${bookBtn}
            <button class="btn btn--outline" data-close>Close</button>
          </div>
        </div>
      </div>
    </div>`);
  }

  /* ---- Booking ---------------------------------------------------------
     Booking now lives on a dedicated per-barber page (book.html?barber=<id>),
     where each barber's Square scheduler is embedded directly on the page.
     The "Book" buttons in the barber cards and the profile modal are plain
     links to that page — see renderBarbers() and openProfile(). No popup. */

  /* ===================================================================== */
  /* INTERACTIONS                                                          */
  /* ===================================================================== */
  function smoothScrollTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function closeMobileNav() {
    const nav = $("#primary-nav"), ham = $("#hamburger");
    nav.classList.remove("open");
    ham.setAttribute("aria-expanded", "false");
    ham.setAttribute("aria-label", "Open menu");
  }

  // Global click delegation
  document.addEventListener("click", (e) => {
    const scrollBtn = e.target.closest("[data-scroll]");
    if (scrollBtn) { smoothScrollTo(scrollBtn.getAttribute("data-scroll")); closeMobileNav(); return; }
    const scrollClose = e.target.closest("[data-scroll-close]");
    if (scrollClose) { const t = scrollClose.getAttribute("data-scroll-close"); closeModal(); setTimeout(() => smoothScrollTo(t), 60); return; }
    const prof = e.target.closest("[data-profile]");
    if (prof) { openProfile(Number(prof.getAttribute("data-profile"))); return; }
    if (e.target.closest("[data-close]")) { closeModal(); return; }
    if (e.target.closest("#hamburger")) { toggleHamburger(); return; }
    const brandLink = e.target.closest('.brand');
    if (brandLink) { e.preventDefault(); smoothScrollTo("home"); closeMobileNav(); return; }
    const faqBtn = e.target.closest(".faq-q");
    if (faqBtn) { toggleFaq(faqBtn); return; }
  });

  // Hamburger (delegated on document — the button is rendered by init() later,
  // so a direct listener here would target a not-yet-existent element).
  function toggleHamburger() {
    const nav = $("#primary-nav"), ham = $("#hamburger");
    if (!nav || !ham) return;
    const open = nav.classList.toggle("open");
    ham.setAttribute("aria-expanded", String(open));
    ham.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  // FAQ accordion
  function toggleFaq(btn) {
    const item = btn.closest(".faq-item");
    const panel = $("#" + btn.getAttribute("aria-controls"));
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
  }

  // Contact form validation (front-end only; DEMO — not connected to a service)
  function initForm() {
    const form = $("#contact-form");
    if (!form) return;
    const status = $("#form-status");
    const showErr = (input, msg) => {
      const err = $(`[data-err-for="${input.id}"]`);
      if (err) err.textContent = msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    };
    const validators = {
      "cf-name":    (v) => v.trim() ? "" : "Please enter your name.",
      "cf-email":   (v) => !v.trim() ? "Please enter your email." : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email."),
      "cf-message": (v) => v.trim() ? "" : "Please enter a message."
    };
    Object.keys(validators).forEach(id => {
      const el = $("#" + id);
      el.addEventListener("blur", () => showErr(el, validators[id](el.value)));
      el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") showErr(el, validators[id](el.value)); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true, firstBad = null;
      Object.keys(validators).forEach(id => {
        const el = $("#" + id); const msg = validators[id](el.value);
        showErr(el, msg); if (msg && ok) { ok = false; firstBad = el; }
      });
      if (!ok) { status.classList.remove("show"); if (firstBad) firstBad.focus(); return; }

      /* -------------------------------------------------------------------
         DEMONSTRATION ONLY — this form is not wired to any messaging service.
         To connect it to a real backend, replace this block with ONE of:

         • Formspree :  set <form action="https://formspree.io/f/XXXX" method="POST">
                        and submit via fetch(form.action, { method:'POST', body:new FormData(form) })
         • Web3Forms :  POST to https://api.web3forms.com/submit with your access_key
         • EmailJS   :  emailjs.sendForm('service_id','template_id', form, 'public_key')
         • Serverless:  fetch('/api/contact', { method:'POST', body: JSON.stringify(data) })
         • Custom API:  POST the FormData to your own endpoint.

         Do NOT collect payment or financial information here — this site takes
         no online payments of any kind.
      ------------------------------------------------------------------- */
      status.textContent = "Thank you. This demonstration form has not been connected to a live messaging service.";
      status.classList.add("show");
      form.reset();
    });
  }

  // Scroll spy + header shade + reveal-on-scroll
  function initScrollFx() {
    const header = $("#header");
    const sections = NAV.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const links = $$(".nav__link[data-scroll]");
    const byId = {};
    links.forEach(l => byId[l.getAttribute("data-scroll")] = l);

    const spy = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove("active"));
          const active = byId[en.target.id];
          if (active) active.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(s => spy.observe(s));

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });

    const reveals = $$(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { reveals.forEach(r => r.classList.add("in")); return; }
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    reveals.forEach(r => ro.observe(r));
  }

  /* ===================================================================== */
  /* BOOT                                                                  */
  /* ===================================================================== */
  function init() {
    renderHeader();
    renderHero();
    renderServices();
    renderPricing();
    renderBarbers();
    renderGallery();
    renderAbout();
    renderReviews();
    renderHoursLocation();
    renderContact();
    renderFaq();
    renderFooter();
    initForm();
    initScrollFx();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Simple gallery lightbox reusing the modal system
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-lightbox]");
    if (!g) return;
    const item = CFG.gallery[Number(g.getAttribute("data-lightbox"))];
    if (!item) return;
    openModal(`<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(item.alt)}" tabindex="-1" style="max-width:900px;background:var(--black)">
      <button class="modal-close" data-close aria-label="Close image">✕</button>
      <img src="${esc(item.src)}" alt="${esc(item.alt)}" style="width:100%;border-radius:8px;filter:grayscale(.2) saturate(.9)">
    </div>`);
  });
})();
