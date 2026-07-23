/* =============================================================================
   CENTRAL CONFIGURATION FILE  —  EDIT EVERYTHING HERE
   -----------------------------------------------------------------------------
   This is the single source of truth for the whole website. The site owner can
   update the business, services, pricing, barbers/employees, gallery, reviews,
   FAQ and contact details in this one file. Nothing below needs code changes in
   the other files — app.js reads from this object and renders every section.

   Placeholders such as [BARBER SHOP NAME] and [PHONE NUMBER] are intentional.
   Replace the bracketed text (and the empty booking URLs) with real values when
   the shop is ready to go live.
   ========================================================================== */

const SITE_CONFIG = {

  /* ----------------------------------------------------------------------- */
  /* 1. IMAGE MAP  — replace any file in /assets/media to swap the visual.    */
  /*    Keep the same file name, or update the path here.                     */
  /* ----------------------------------------------------------------------- */
  media: {
    logo:               "assets/media/logo.png",             // full wordmark logo
    logoMark:           "assets/media/emblem.png",           // simplified round mark (header/footer/favicon)
    heroPhoto:          "assets/media/interior.png",         // wide shop photograph for the hero
    interiorPhoto:      "assets/media/interior.png",         // shop interior (gallery)
    serviceIconSheet:   "assets/media/services.png",         // sprite sheet: 4 cols x 2 rows of service icons
    bookingUnavailable: "assets/media/booking-unavailable.png", // illustration for inactive-barber modal
    barbers: [
      "assets/media/barber-1.png",
      "assets/media/barber-2.png",
      "assets/media/barber-3.png",
      "assets/media/barber-4.png",
      "assets/media/barber-5.png",
      "assets/media/barber-6.png"
    ]
  },

  /* ----------------------------------------------------------------------- */
  /* 2. BUSINESS DETAILS                                                      */
  /* ----------------------------------------------------------------------- */
  business: {
    name:        "[BARBER SHOP NAME]",
    tagline:     "Precision Cuts. Effortless Style.",
    description: "A modern barber studio blending traditional craft with contemporary style — sharp cuts, clean fades, and classic hot-towel grooming in a relaxed, welcoming space.",
    phone:       "[PHONE NUMBER]",
    email:       "[EMAIL ADDRESS]",
    address:     "[SHOP ADDRESS]",
    cityState:   "[CITY, STATE]",
    // Business hours drive the hours table AND the short summaries in the hero/footer.
    hours: [
      { day: "Monday",    open: "9:00 AM", close: "6:00 PM" },
      { day: "Tuesday",   open: "9:00 AM", close: "6:00 PM" },
      { day: "Wednesday", open: "9:00 AM", close: "6:00 PM" },
      { day: "Thursday",  open: "9:00 AM", close: "7:00 PM" },
      { day: "Friday",    open: "9:00 AM", close: "7:00 PM" },
      { day: "Saturday",  open: "8:00 AM", close: "5:00 PM" },
      { day: "Sunday",    open: "Closed",  close: ""        }
    ],
    hoursSummary:    "Mon–Fri 9–6 · Sat 8–5 · Sun Closed",
    locationSummary: "[CITY, STATE]"
  },

  /* ----------------------------------------------------------------------- */
  /* 3. SOCIAL LINKS  (leave as placeholder to hide nothing — links resolve   */
  /*    to "#" until you add a real URL).                                     */
  /* ----------------------------------------------------------------------- */
  social: {
    instagram: "[INSTAGRAM LINK]",
    facebook:  "[FACEBOOK LINK]",
    tiktok:    "[TIKTOK LINK]"
  },

  /* ----------------------------------------------------------------------- */
  /* 4. SERVICES  (drives BOTH the Services cards and the Pricing menu).      */
  /*    icon = index (0-7) into the supplied service-icon sprite sheet.       */
  /*    Sheet order: 0 Classic, 1 Skin Fade, 2 Kids, 3 Senior,                */
  /*                 4 Beard Trim, 5 Lineup & Edge-up, 6 Hot Towel, 7 Premium */
  /*    All prices are SAMPLE / informational only — no online payment.       */
  /* ----------------------------------------------------------------------- */
  services: [
    { name: "Classic Haircut",          price: 30, duration: "30 min", icon: 0,
      desc: "A timeless scissor-and-clipper cut tailored to your style, finished clean." },
    { name: "Skin Fade",                price: 35, duration: "45 min", icon: 1,
      desc: "A crisp, seamless fade blended down to the skin for a sharp modern look." },
    { name: "Kids Haircut",             price: 25, duration: "30 min", icon: 2,
      desc: "A patient, friendly cut for younger clients (12 and under)." },
    { name: "Senior Haircut",           price: 25, duration: "30 min", icon: 3,
      desc: "A comfortable, dignified cut with a discounted rate for our senior guests." },
    { name: "Beard Trim",               price: 18, duration: "20 min", icon: 4,
      desc: "Shape, line and detail your beard with precision and a clean finish." },
    { name: "Haircut & Beard Combo",    price: 45, duration: "45 min", icon: 4,
      desc: "A full haircut paired with a sculpted beard trim — the complete refresh." },
    { name: "Hot Towel Shave",          price: 35, duration: "45 min", icon: 6,
      desc: "A traditional straight-razor shave with warm towels and a soothing finish." },
    { name: "Lineup & Edge-Up",         price: 15, duration: "15 min", icon: 5,
      desc: "Sharpen your hairline and edges for a fresh, defined finish between cuts." },
    { name: "Head Shave",               price: 30, duration: "30 min", icon: 6,
      desc: "A smooth, close head shave with hot towels and a clean, polished result." },
    { name: "Premium Grooming Package", price: 60, duration: "60 min", icon: 7,
      desc: "Haircut, beard sculpt and hot-towel finish — the full signature experience." }
  ],
  // Shown under the pricing list and near booking areas.
  pricingNotice: "Prices shown are sample starting prices and may vary by barber or service. Payment is collected in person at the shop.",

  /* ----------------------------------------------------------------------- */
  /* 5. EMPLOYEES / BARBERS  — all six stored in ONE array.                   */
  /*                                                                          */
  /*    bookingEnabled: true  -> uses Square Appointments (Employee 1).       */
  /*    bookingEnabled: false -> shows the "booking not set up yet" modal.    */
  /*                                                                          */
  /*    TO ACTIVATE a barber later:                                           */
  /*      1) set bookingEnabled: true                                         */
  /*      2) paste that barber's public Square Appointments URL in bookingUrl */
  /*         (or paste official embed markup into bookingEmbedCode).          */
  /*                                                                          */
  /*    Do NOT store Square passwords, API secrets, tokens, or any payment /  */
  /*    banking information here. Only a PUBLIC booking URL or official embed. */
  /* ----------------------------------------------------------------------- */
  employees: [
    {
      id: 1,
      name: "Employee 1",
      title: "Master Barber",
      portrait: "assets/media/barber-1.png",
      bio: "Our lead barber and shop founder. Known for razor-sharp classic cuts and flawless fades, with an eye for detail that keeps clients coming back.",
      specialties: ["Classic Cuts", "Skin Fades", "Precision Lineups"],
      experience: "12 years",
      services: ["Classic Haircut", "Skin Fade", "Lineup & Edge-Up", "Haircut & Beard Combo"],
      bookingEnabled: true,
      // Paste the public Square Appointments booking URL for Employee 1 here:
      bookingUrl: "https://app.squareup.com/appointments/buyer/widget/exgpgjcx93y9ri/LCDD17ESB3M18",
      // OR paste official Square embed markup here (leave "" if using a URL):
      bookingEmbedCode: "<!-- Start Square Appointments Embed Code --><script src='https://app.squareup.com/appointments/buyer/widget/exgpgjcx93y9ri/LCDD17ESB3M18.js'></script><!-- End Square Appointments Embed Code -->"
    },
    {
      id: 2,
      name: "Employee 2",
      title: "Senior Barber",
      portrait: "assets/media/barber-2.png",
      bio: "A versatile stylist who thrives on texture and modern shapes. Equally at home with a tight crop or a fully textured, editorial finish.",
      specialties: ["Textured Hair", "Modern Styles", "Skin Fades"],
      experience: "9 years",
      services: ["Classic Haircut", "Skin Fade", "Lineup & Edge-Up"],
      bookingEnabled: false,
      bookingUrl: "[EMPLOYEE 2 SQUARE BOOKING LINK]",
      bookingEmbedCode: ""
    },
    {
      id: 3,
      name: "Employee 3",
      title: "Master Barber",
      portrait: "assets/media/barber-3.png",
      bio: "A traditionalist at heart. Specialises in old-school straight-razor work and hot-towel shaves, delivered with calm, unhurried precision.",
      specialties: ["Traditional Cuts", "Hot Towel Shaves", "Beard Grooming"],
      experience: "18 years",
      services: ["Classic Haircut", "Hot Towel Shave", "Beard Trim", "Head Shave"],
      bookingEnabled: false,
      bookingUrl: "[EMPLOYEE 3 SQUARE BOOKING LINK]",
      bookingEmbedCode: ""
    },
    {
      id: 4,
      name: "Employee 4",
      title: "Barber & Beard Specialist",
      portrait: "assets/media/barber-4.png",
      bio: "The go-to for beards. Sculpts, shapes and details facial hair to complement every face — paired with clean, confident fades.",
      specialties: ["Beard Grooming", "Skin Fades", "Precision Lineups"],
      experience: "7 years",
      services: ["Skin Fade", "Beard Trim", "Haircut & Beard Combo", "Lineup & Edge-Up"],
      bookingEnabled: false,
      bookingUrl: "[EMPLOYEE 4 SQUARE BOOKING LINK]",
      bookingEmbedCode: ""
    },
    {
      id: 5,
      name: "Employee 5",
      title: "Style Barber",
      portrait: "assets/media/barber-5.png",
      bio: "A creative cutter with a modern sensibility. Loves sharp undercuts, slick styling and contemporary looks with a polished edge.",
      specialties: ["Modern Styles", "Textured Hair", "Classic Cuts"],
      experience: "8 years",
      services: ["Classic Haircut", "Skin Fade", "Lineup & Edge-Up"],
      bookingEnabled: false,
      bookingUrl: "[EMPLOYEE 5 SQUARE BOOKING LINK]",
      bookingEmbedCode: ""
    },
    {
      id: 6,
      name: "Employee 6",
      title: "Junior Barber",
      portrait: "assets/media/barber-6.png",
      bio: "Our rising talent, full of energy and fresh ideas. Great with kids and curly, textured hair, and always up for a modern challenge.",
      specialties: ["Kids Cuts", "Textured Hair", "Modern Styles"],
      experience: "3 years",
      services: ["Classic Haircut", "Kids Haircut", "Lineup & Edge-Up"],
      bookingEnabled: false,
      bookingUrl: "[EMPLOYEE 6 SQUARE BOOKING LINK]",
      bookingEmbedCode: ""
    }
  ],

  /* ----------------------------------------------------------------------- */
  /* 6. GALLERY  — pull from supplied photography. `filter` classes control   */
  /*    the on-theme treatment (grayscale / gold-tone / dark overlay).        */
  /* ----------------------------------------------------------------------- */
  gallery: [
    { src: "assets/media/interior.png", alt: "Interior of the barber studio with classic barber chairs", filter: "tone" },
    { src: "assets/media/barber-1.png", alt: "Master barber ready at his station", filter: "tone" },
    { src: "assets/media/barber-3.png", alt: "Experienced barber specialising in hot-towel shaves", filter: "tone" },
    { src: "assets/media/barber-4.png", alt: "Beard specialist barber at the shop", filter: "tone" },
    { src: "assets/media/barber-6.png", alt: "Barber skilled in textured and curly hair", filter: "tone" },
    { src: "assets/media/barber-5.png", alt: "Style barber with a modern approach", filter: "tone" }
  ],

  /* ----------------------------------------------------------------------- */
  /* 7. ABOUT  — copy + editable statistics.                                  */
  /* ----------------------------------------------------------------------- */
  about: {
    heading: "Craft, Comfort & Confidence",
    paragraphs: [
      "We believe a great haircut is equal parts skill and hospitality. Our barbers pair traditional techniques — straight-razor lines, hot-towel finishes, clean scissor work — with the modern styles our clients ask for today.",
      "Step inside a comfortable, welcoming space built for men who care about the details. From your first consultation to the final brush-down, every visit is about precision, respect for your time, and a look you'll feel good wearing."
    ],
    stats: [
      { value: "10+",    label: "Years of Experience" },
      { value: "5,000+", label: "Happy Clients" },
      { value: "6",      label: "Professional Barbers" },
      { value: "10",     label: "Grooming Services" }
    ]
  },

  /* ----------------------------------------------------------------------- */
  /* 8. REVIEWS  — DEMO DATA ONLY.                                            */
  /*    NOTE: These are clearly-marked demonstration reviews. They are        */
  /*    intentionally NOT emitted as structured (schema.org) review data so   */
  /*    no fabricated ratings appear in search engines.                       */
  /* ----------------------------------------------------------------------- */
  reviews: [
    { name: "Marcus T.", stars: 5, service: "Skin Fade",
      text: "Cleanest fade I've had in years. Sharp, precise, and the atmosphere is top-notch." },
    { name: "David R.",  stars: 5, service: "Hot Towel Shave",
      text: "The hot towel shave is worth every minute. Felt like a proper old-school barbershop." },
    { name: "James P.",  stars: 5, service: "Haircut & Beard Combo",
      text: "Booked online in seconds. My barber nailed the cut and the beard shape perfectly." },
    { name: "Andre L.",  stars: 5, service: "Classic Haircut",
      text: "Consistent every single visit. These guys take real pride in their craft." },
    { name: "Chris M.",  stars: 5, service: "Premium Grooming Package",
      text: "The premium package is the full treatment. Walked out feeling brand new." },
    { name: "Tyler B.",  stars: 5, service: "Kids Haircut",
      text: "Fantastic with my son — patient, friendly and a great cut. We'll be back." }
  ],

  /* ----------------------------------------------------------------------- */
  /* 9. FAQ  — accessible accordion content.                                  */
  /* ----------------------------------------------------------------------- */
  faq: [
    { q: "Do I need an appointment?",
      a: "Appointments are recommended so we can guarantee your preferred time and barber. You can reserve online with an available barber, or contact the shop to schedule." },
    { q: "Can I request a specific barber?",
      a: "Absolutely. Browse our barbers, view their specialties, and book with the one who best fits your style." },
    { q: "Do you accept walk-ins?",
      a: "We welcome walk-ins when a barber is available, though booking ahead is the best way to avoid a wait." },
    { q: "How early should I arrive?",
      a: "Please arrive five to ten minutes before your appointment so you can settle in and we can start on time." },
    { q: "What happens if I am late?",
      a: "We'll always do our best to accommodate you. Significant late arrivals may require a shortened service or rescheduling out of respect for other guests." },
    { q: "Can I cancel or reschedule?",
      a: "Yes. For online bookings you can reschedule or cancel through the confirmation from our scheduling provider. Otherwise, contact the shop as soon as possible." },
    { q: "How do I pay?",
      a: "Payment is made in person at the shop. Available payment methods may vary." },
    { q: "Can I book more than one person?",
      a: "You can book individual appointments for each person. For groups, contact the shop and we'll help coordinate the timing." },
    { q: "Why can I only book Employee 1 online?",
      a: "This demonstration currently has one Square Appointments staff profile connected. Additional employees can be activated later." }
  ],

  /* ----------------------------------------------------------------------- */
  /* 10. BOOKING POLICY  — editable demo language.                            */
  /*     NOTE: This is sample demonstration language, not legal advice.       */
  /* ----------------------------------------------------------------------- */
  bookingPolicy: [
    "Appointments are subject to barber availability.",
    "Please arrive five to ten minutes early for your appointment.",
    "Late arrivals may require a shortened service or rescheduling.",
    "Contact the shop as soon as possible to cancel or reschedule.",
    "Payment is collected in person at the shop.",
    "No payment is processed through this website."
  ],

  /* ----------------------------------------------------------------------- */
  /* 11. NOTICES  — reusable strings shown around booking.                    */
  /* ----------------------------------------------------------------------- */
  notices: {
    noOnlinePayment:   "No online payment is required. Pay in person at your appointment.",
    squareManaged:     "Live availability and scheduling are managed securely by Square.",
    bookingUnavailable:"Online booking for this employee has not been set up yet. Please choose Employee 1 or contact the shop for assistance."
  }
};

// Expose globally for the plain-script setup used by this build.
window.SITE_CONFIG = SITE_CONFIG;
