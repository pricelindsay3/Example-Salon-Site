# [BARBER SHOP NAME] — Demonstration Website

A polished, single-page barber-shop demo site. Black / charcoal / gray / white / muted-gold
theme. **No online payment of any kind** — Square Appointments is used for scheduling only,
and payment is collected in person at the shop.

Built as a **zero-dependency static site** (semantic HTML + organized CSS + a small vanilla-JS
render engine driven entirely by one config file). It runs in any browser with **no build step**.

> **Why not React/Vite?** This environment has no Node.js/npm installed, so a Vite project could
> not be installed, built, or run here. The site is intentionally framework-free so it runs
> immediately and has no dependencies to install. The architecture (central data file + reusable
> render "components") ports cleanly to React later if desired.

---

## Project structure

```
Barber Example/
├─ index.html                  # Page shell: SEO meta, Open Graph, favicon, JSON-LD, section anchors
├─ README.md                   # This file
├─ assets/
│  ├─ css/
│  │  └─ styles.css            # All styling (design tokens + components + responsive)
│  ├─ js/
│  │  ├─ config.js             # ⭐ CENTRAL CONFIG — edit everything here
│  │  └─ app.js                # Render engine + interactions (modals, accordion, form, nav)
│  └─ media/                   # All images (logo, emblem, portraits, photos, icon sheet)
└─ Media/                      # Original source images (not used by the site)
```

## Run locally

No install required. Either:

- **Double-click `index.html`** to open it in your browser, **or**
- Serve the folder (recommended, avoids any `file://` quirks). Examples:
  - VS Code: right-click `index.html` → *Open with Live Server*
  - Any static server pointed at this folder

## Production build

There is no build step — the contents of this folder **are** the production site.
To deploy, upload the whole folder as-is.

## Deploy

Drop the folder onto any static host:

- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the folder, or connect the repo (no build command; publish directory = project root).
- **GitHub Pages** — push the folder and enable Pages on the branch/root.
- **Any web host** — upload via FTP to the public web root.

---

## Editing the site — everything lives in `assets/js/config.js`

Open **`assets/js/config.js`**. It is the single source of truth. Sections inside it:

| What to change | Where in `config.js` |
|---|---|
| Business name, phone, email, address, hours | `business` |
| Social links | `social` |
| Services, prices, durations, descriptions | `services` |
| Barbers/employees (bios, specialties, booking) | `employees` |
| Gallery images | `gallery` |
| About copy + statistics | `about` |
| Reviews (demo) | `reviews` |
| FAQ | `faq` |
| Booking policy + notices | `bookingPolicy`, `notices` |
| Image file paths | `media` |

Replace bracketed placeholders like `[BARBER SHOP NAME]`, `[PHONE NUMBER]`, `[SHOP ADDRESS]`
with real values. Placeholder phone/email won't render as clickable links until you set real values.

> Also update the placeholders in **`index.html`** (`<title>`, meta description, Open Graph tags,
> and the JSON-LD structured data) when you go live.

### Enable Employee 1's online booking (Square Appointments)

1. Open `assets/js/config.js` → `employees` array → the object with `id: 1`.
2. Paste that barber's **public Square Appointments booking URL** into `bookingUrl`, e.g.
   ```js
   bookingUrl: "https://squareup.com/appointments/book/your-link",
   ```
   The "Book Appointment" button will then open Square's live availability in a new secure tab.
3. **Or**, if you have official Square **embed** markup, paste it into `bookingEmbedCode` instead —
   it renders inside a responsive, scrollable booking panel.

> Never put Square passwords, API secrets, tokens, or any banking/payment info in this file.
> Only a **public** booking URL or official embed code is needed.

### Activate Employees 2–6 later

For any barber, in the same `employees` array:

```js
bookingEnabled: true,                       // was false
bookingUrl: "https://squareup.com/appointments/book/their-link",
```

Until then, their booking button opens a professional "booking not set up yet" modal (using the
supplied illustration) offering **Book Employee 1**, **Contact the Shop**, and **Close** — no broken
links or fake calendars.

### Replace images

Swap any file in **`assets/media/`** (keep the same filename), **or** point to a new path in the
`media` block of `config.js`. Key files:

- `logo.png` — full wordmark logo (About section)
- `emblem.png` — round logo mark (header, footer, favicon)
- `interior.png` — hero background + gallery
- `services.png` — 4×2 service-icon sheet (see `CELL_FRAC` in `app.js` if you swap the grid)
- `booking-unavailable.png` — inactive-barber modal illustration
- `barber-1.png` … `barber-6.png` — employee portraits (portrait ratio, cropped to 4:5 in cards)

### Connect the contact form (currently a demo)

The contact form validates on the front end and shows *"This demonstration form has not been
connected to a live messaging service."* It does **not** send anything. To wire it to a real service,
see the commented block in **`assets/js/app.js`** (`initForm`) — it lists drop-in options for
**Formspree**, **Web3Forms**, **EmailJS**, a **serverless function**, or a **custom backend**.

---

## No online payment — by design

There is **no** checkout, cart, card field, deposit, saved card, payment processor (Stripe, PayPal,
Venmo, Cash App, Apple/Google Pay), invoice, gift card, product sale, prepayment, or subscription
anywhere in this project. All prices are informational. Square is used **only** for scheduling.
Payment is collected in person at the shop.

*Booking-policy and notice text in `config.js` is sample demonstration language, not legal advice.*
