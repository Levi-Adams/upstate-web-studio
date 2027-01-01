/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Prospect: TVT Salvage & 24/7 Towing (TVT SALVAGE LLC) — Abbeville, SC
 * Edit ONLY this file; template HTML, CSS, and motion remain intact.
 */

window.SITE_CONFIG = {
  /* -------------------------------------------------------------------------
   * 0. PRIVACY, INDEXING & PRIVATE PREVIEW BANNER
   * ------------------------------------------------------------------------- */
  emitSchema: false,
  noticeBanner: {
    enabled: true,
    label: "Private Website Preview",
    text: "Unlisted spec concept prepared for TVT Salvage & 24/7 Towing (TVT SALVAGE LLC) by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20TVT%20Salvage%20%26%2024%2F7%20Towing"
      },
      { label: "(864) 508-7427", href: "tel:+18645087427" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "TVT Salvage & 24/7 Towing",
  shortName: "TVT Salvage & Towing",
  tradeCategory: "24/7 Emergency Towing, Recovery & Salvage",
  tagline:
    "Dependable 24/7 emergency towing, winch-out recovery, roadside help, and salvage vehicle removal from TVT Salvage & 24/7 Towing (TVT SALVAGE LLC) across Abbeville County.",
  description:
    "TVT Salvage & 24/7 Towing (TVT SALVAGE LLC) provides 24/7 emergency vehicle towing, mud and off-road winch-out recovery, roadside breakdown help, long-distance transport, fleet recovery, and salvage removal in Abbeville, Calhoun Falls, Greenwood, Due West, and Antreville, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/tvt-salvage/",
  priceRange: "$$",

  phoneDisplay: "(864) 447-7439",
  phoneE164: "+18644477439",
  smsPrefill:
    "Hi TVT Salvage & Towing, I need towing, recovery, or roadside help in Abbeville County.",
  email: "dispatch@tvttowing.example",

  address: {
    streetAddress: "219 Old Calhoun Falls Rd",
    city: "Abbeville",
    state: "SC",
    postalCode: "29620",
    country: "US",
    county: "Abbeville County"
  },

  hours: {
    display: "Open 24 Hours · 7 Days a Week",
    schemaDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    opens: "00:00",
    closes: "23:59"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Warm Road-Gravel Ivory + Carbon Iron + Signal Rust)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F6F5F2",        // Clean off-white ground
    surfaceAlt: "#ECE9E2",     // Warm stone alternating section surface
    ink: "#18181B",            // Deep carbon primary text
    inkMuted: "#4A4A52",       // Muted slate-iron secondary text
    structuralDark: "#1C1D22", // Deep asphalt footer & mobile sticky bar
    accent: "#9A3412",         // High-visibility signal rust CTA
    accentHover: "#7C2D12",    // Deepened rust hover state
    border: "#D4CFC5"          // Calm hairline divider
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "24/7 Emergency Towing, Winch-Out Recovery & Salvage in Abbeville, SC",
    subheadline:
      "Day or night, we handle breakdowns, mud winch-outs, roadside flat tires, fleet recovery, and unwanted vehicle removal across Abbeville County and the Lakelands.",
    primaryCtaLabel: "Call (864) 447-7439",
    secondaryCtaLabel: "Request a Tow or Quote",
    trustLine: "4.9★ on Google (194 reviews) · 24/7 Emergency Towing & Recovery"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "4.9",
    reviewCount: 194,
    items: [
      "4.9★ Rated on Google (194 Reviews)",
      "Open 24 Hours, 7 Days a Week",
      "Emergency Towing, Winch-Outs & Roadside Help",
      "Local Dispatch in Abbeville County"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Do",
    subcopy:
      "Fast, straightforward towing, recovery, and salvage hauling across rural highways, side roads, and local job sites."
  },
  services: [
    {
      title: "24/7 Emergency Vehicle Towing",
      summary:
        "Round-the-clock towing for broken-down cars, SUVs, and pickups anywhere around Abbeville County and nearby highways."
    },
    {
      title: "Mud & Off-Road Winch-Out Recovery",
      summary:
        "Careful winch-out pulls for vehicles stuck in wet ditches, red-clay driveways, pastures, or soft road shoulders without adding body damage."
    },
    {
      title: "Roadside Flat Tire & Breakdown Help",
      summary:
        "Prompt roadside assistance for blown tires, dead batteries, and sudden mechanical trouble so you are not stranded on the shoulder."
    },
    {
      title: "Long-Distance & Dealership Transport",
      summary:
        "Scheduled point-to-point hauling for non-running vehicles, repair-shop transfers, and regional dealership moves."
    },
    {
      title: "Fleet & Work-Truck Recovery",
      summary:
        "Reliable recovery and tow support for commercial vans, service pickups, and contractor trucks to keep your crew moving."
    },
    {
      title: "Unwanted & Salvage Vehicle Removal",
      summary:
        "Hassle-free haul-off for wrecked, junk, or non-running vehicles taking up space in your yard, shop, or driveway."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Calls Around Abbeville County",
    subcopy: "A look at typical towing, winch-out recovery, and salvage haul-off calls handled by our local drivers."
  },
  projects: [
    {
      town: "Abbeville, SC",
      caption:
        "Late-night highway breakdown towed safely to a local repair shop off Old Calhoun Falls Road.",
      image: "",
      alt: "24/7 emergency vehicle towing call near Abbeville, South Carolina",
      placeholderTitle: "Late-Night Highway Breakdown Tow"
    },
    {
      town: "Calhoun Falls, SC",
      caption:
        "Four-wheel-drive pickup winched cleanly out of a rain-soaked clay ditch without bumper or frame damage.",
      image: "",
      alt: "Mud and off-road winch-out recovery near Calhoun Falls, South Carolina",
      placeholderTitle: "Red-Clay Ditch Winch-Out Recovery"
    },
    {
      town: "Greenwood, SC",
      caption:
        "Non-running farm truck and salvage sedan cleared from a rural property in a single scheduled pickup.",
      image: "",
      alt: "Unwanted and salvage vehicle removal near Greenwood, South Carolina",
      placeholderTitle: "Salvage & Unwanted Vehicle Removal"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Abbeville, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Dispatched from 219 Old Calhoun Falls Rd in Abbeville, we respond day and night across Abbeville County and neighboring Greenwood County towns."
  },
  serviceTowns: [
    "Abbeville",
    "Calhoun Falls",
    "Greenwood",
    "Due West",
    "Antreville"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Local Drivers Say"
  },
  reviews: [
    {
      author: "Derrick B.",
      town: "Abbeville",
      service: "24/7 Emergency Towing",
      rating: 5,
      datePublished: "2026-10-08",
      quote:
        "My alternator quit past midnight on Highway 72 and TVT answered on the first ring. The driver showed up fast, loaded my truck carefully, and got us home at a fair price."
    },
    {
      author: "Heather M.",
      town: "Calhoun Falls",
      service: "Mud Winch-Out Recovery",
      rating: 5,
      datePublished: "2026-11-02",
      quote:
        "Slid off our wet gravel driveway into deep red clay after a heavy rain. They took their time rigging the winch properly and pulled my SUV right back onto solid ground with zero scratches."
    },
    {
      author: "Ray S.",
      town: "Due West",
      service: "Salvage Vehicle Removal",
      rating: 5,
      datePublished: "2026-11-19",
      quote:
        "Had two old non-running cars sitting behind the shop for years. TVT showed up when they promised, cleared both out cleanly, and made the whole process easy."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Request a Tow or Free Quote",
    subcopy:
      "For immediate 24/7 emergency dispatch, call us directly. For scheduled transport, winch-outs, or salvage removal, leave a quick note below.",
    // Safe preview demo mode — swap with live endpoint only when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Tow or Quote Request",
    submitLabel: "Send Request",
    privacyNote: "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
