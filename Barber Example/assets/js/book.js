/* =============================================================================
   book.js — dedicated per-barber booking page
   Shared template: reads ?barber=<id> from the URL and renders THAT barber's
   profile + their Square Appointments scheduler embedded directly on the page.
   No popup, and the whole booking flow stays on your site (nothing redirects
   off to Square). Reads window.SITE_CONFIG — same single source of truth.
   ========================================================================== */
(function () {
  "use strict";
  const CFG = window.SITE_CONFIG;
  const root = document.getElementById("book-root");

  /* ---- tiny helpers (self-contained; mirrors app.js) -------------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + n;
  const isSet = (v) => v && !/^\[.*\]$/.test(v);      // false for [PLACEHOLDER]
  const priceOf = (name) => {
    const s = CFG.services.find(x => x.name === name);
    return s ? money(s.price) : "";
  };

  const I = {
    shield:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    scissors:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',
    ext:     '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>',
    back:    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
  };

  /* ---- read the barber id from the URL (?barber=1) ---------------------- */
  function currentBarber() {
    const id = Number(new URLSearchParams(location.search).get("barber"));
    return CFG.employees.find(e => e.id === id) || null;
  }

  /* ---- Scripts added via innerHTML never execute. Re-create each embed
         <script> as a live element so the browser fetches & mounts the
         Square scheduler. (Same reason as the old popup version.)          */
  function activateEmbedScripts(scope) {
    scope.querySelectorAll("script").forEach(old => {
      const s = document.createElement("script");
      for (const a of old.attributes) s.setAttribute(a.name, a.value);
      if (old.textContent) s.textContent = old.textContent;
      old.replaceWith(s);
    });
  }

  /* ---- the booking block: embed, link fallback, or in-shop notice ------- */
  function bookingBlock(e) {
    if (!e.bookingEnabled) {
      return `<div class="book-status book-status--off">
        <span class="status-line status-line--off"><span class="dot"></span>Online booking not set up yet</span>
        <p class="lead">${esc(CFG.notices.bookingUnavailable)}</p>
        <div class="book-cta-row">
          <a class="btn btn--gold" href="book.html?barber=1">Book Employee 1</a>
          <a class="btn btn--outline" href="index.html#contact">Contact the Shop</a>
        </div>
      </div>`;
    }
    const hasEmbed = isSet(e.bookingEmbedCode) && e.bookingEmbedCode.trim() !== "";
    const hasUrl = isSet(e.bookingUrl);
    let action;
    if (hasEmbed) {
      action = `<div class="embed-wrap" id="embed-wrap">${e.bookingEmbedCode}</div>`;
    } else if (hasUrl) {
      action = `<a class="btn btn--gold" href="${esc(e.bookingUrl)}" target="_blank" rel="noopener noreferrer">View Live Availability ${I.ext}</a>`;
    } else {
      action = `<button class="btn btn--gold" disabled>View Live Availability</button>
        <p class="lead" style="margin-top:1rem;font-size:.85rem">Add ${esc(e.name)}'s public Square booking link in <code>config.js</code> to enable live scheduling.</p>`;
    }
    return `<div class="book-status">
      <span class="status-line status-line--on"><span class="dot"></span>Online booking available</span>
      <p class="lead">Choose an open time below. ${esc(CFG.notices.squareManaged)}</p>
      ${action}
      <div class="square-note">${I.shield}<span>${esc(CFG.notices.noOnlinePayment)}</span></div>
    </div>`;
  }

  /* ---- shown when the URL has no / an unknown barber ------------------- */
  function renderNotFound() {
    const links = CFG.employees.map(e =>
      `<a class="btn btn--outline btn--sm" href="book.html?barber=${e.id}">${esc(e.name)}</a>`).join("");
    root.innerHTML = `<div class="book-notfound">
      <p class="eyebrow">Book an Appointment</p>
      <h1 class="section-title">Choose your barber</h1>
      <p class="section-sub">Pick a barber to see their live availability and reserve a time.</p>
      <div class="book-cta-row book-cta-row--wrap">${links}</div>
      <p style="margin-top:2rem"><a href="index.html#barbers">${I.back} Back to all barbers</a></p>
    </div>`;
  }

  function render() {
    const e = currentBarber();
    if (!e) { renderNotFound(); return; }

    document.title = `Book with ${e.name} — ${CFG.business.name}`;

    const tags = e.specialties.map(t => `<span class="tag">${esc(t)}</span>`).join("");
    const svcs = e.services.map(n =>
      `<li><span class="s-name">${esc(n)}</span><span class="s-price">${priceOf(n)}</span></li>`).join("");

    root.innerHTML = `
      <p class="book-back"><a href="index.html#barbers">${I.back} All barbers</a></p>
      <div class="book-page">
        <aside class="book-profile">
          <div class="barber-photo">
            <img src="${esc(e.portrait)}" alt="Portrait of ${esc(e.name)}, ${esc(e.title)}" width="1122" height="1402">
          </div>
          <h1 class="barber-name">${esc(e.name)}</h1>
          <p class="barber-title">${esc(e.title)}</p>
          <p class="barber-bio">${esc(e.bio)}</p>
          <div class="barber-tags">${tags}</div>
          <p class="barber-exp">${I.scissors}<span><b>${esc(e.experience)}</b> experience</span></p>
          <ul class="book-svcs">${svcs}</ul>
        </aside>
        <section class="book-main" aria-label="Booking">
          <h2 class="section-title book-h2">Book with ${esc(e.name)}</h2>
          ${bookingBlock(e)}
        </section>
      </div>`;

    // Mount the Square embed (if present) by re-activating its <script>.
    const wrap = document.getElementById("embed-wrap");
    if (wrap) activateEmbedScripts(wrap);
  }

  render();
})();
