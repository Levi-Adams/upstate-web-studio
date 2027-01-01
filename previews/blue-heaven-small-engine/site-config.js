/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Prospect: Blue Heaven Small Engine Repair — Ware Shoals, SC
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
    text: "Unlisted spec concept prepared for Blue Heaven Small Engine Repair by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20Blue%20Heaven%20Small%20Engine%20Repair"
      },
      { label: "(864) 508-7427", href: "tel:+18645087427" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Blue Heaven Small Engine Repair",
  shortName: "Blue Heaven Small Engine",
  tradeCategory: "Small Engine & Lawn Mower Repair",
  tagline:
    "Dependable lawn mower, chainsaw, and small engine repair with local pickup and delivery around Ware Shoals.",
  description:
    "Riding and push lawn mower repair, seasonal tune-ups, carburetor diagnostics, blade sharpening, chainsaw and trimmer service, and local pickup and delivery serving Ware Shoals, Hodges, Honea Path, Donalds, and Greenwood, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/blue-heaven-small-engine/",
  priceRange: "$$",

  phoneDisplay: "(864) 247-8211",
  phoneE164: "+18642478211",
  smsPrefill:
    "Hi Blue Heaven Small Engine Repair, I need service or a repair estimate for my lawn equipment near Ware Shoals.",
  email: "shop@blueheavensmallengine.example",

  address: {
    streetAddress: "5379 SC-252",
    city: "Ware Shoals",
    state: "SC",
    postalCode: "29692",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Sat 9:00 AM – 6:00 PM · Sun Closed",
    schemaDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    opens: "09:00",
    closes: "18:00"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Cool Shop-Steel Off-White + Deep Navy Structural & CTA)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F5F6F9",        // Clean shop-steel off-white background
    surfaceAlt: "#E8ECF3",     // Soft slate alternating section surface
    ink: "#141923",            // Deep shop-iron primary text
    inkMuted: "#455065",       // Cool steel secondary text
    structuralDark: "#162032", // Deep navy footer & mobile sticky bar
    accent: "#283E78",         // Blue Heaven deep shop blue CTA
    accentHover: "#1D2E5B",    // Deepened navy hover state
    border: "#CBD2DF"          // Calm steel hairline divider
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Lawn Mower & Small Engine Repair in Ware Shoals, SC",
    subheadline:
      "We repair riding mowers, push mowers, chainsaws, and trimmers right on SC-252—with honest diagnostics, seasonal tune-ups, and local pickup and delivery.",
    primaryCtaLabel: "Call (864) 247-8211",
    secondaryCtaLabel: "Request a Repair Estimate",
    trustLine: "5.0★ on Google (16 reviews) · Local Pickup & Delivery Around Ware Shoals"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "5.0",
    reviewCount: 16,
    items: [
      "5.0★ Rated on Google (16 Reviews)",
      "Local Equipment Pickup & Delivery Available",
      "Open Mon–Sat, 9:00 AM – 6:00 PM",
      "Located on SC-252 in Ware Shoals, SC"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Repair",
    subcopy:
      "Straightforward shop service and seasonal upkeep for the mowers and yard tools you rely on every week."
  },
  services: [
    {
      title: "Riding & Push Lawn Mower Repair",
      summary:
        "Dependable troubleshooting and mechanical repair for riding, zero-turn, and walk-behind mowers so your equipment runs reliably all season."
    },
    {
      title: "Seasonal Tune-Ups & Oil/Filter Service",
      summary:
        "Complete spring and mid-season maintenance including oil changes, air and fuel filters, spark plugs, and drive belt checks."
    },
    {
      title: "Carburetor & Fuel System Diagnostics",
      summary:
        "Thorough carburetor cleaning, rebuilds, and fuel line replacements to fix hard starting, stalling, and old-gas issues."
    },
    {
      title: "Chainsaw, Trimmer & Handheld Equipment Repair",
      summary:
        "Honest shop repair for two-cycle and four-cycle chainsaws, string trimmers, leaf blowers, and handheld yard tools."
    },
    {
      title: "Blade Sharpening & Deck Leveling",
      summary:
        "Precision blade sharpening, balancing, spindle checks, and mower deck leveling for a clean, even cut across your yard."
    },
    {
      title: "Local Equipment Pickup & Delivery",
      summary:
        "Convenient pickup and return delivery around Ware Shoals and nearby towns when you don't have a trailer to haul your mower."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Shop Work Around Ware Shoals",
    subcopy: "Typical mower repairs, seasonal tune-ups, and handheld equipment jobs completed in our shop."
  },
  projects: [
    {
      town: "Ware Shoals, SC",
      caption:
        "Full spring tune-up, carburetor rebuild, and deck leveling on a 48-inch riding mower with local pickup and delivery.",
      image: "",
      alt: "Serviced riding lawn mower in Ware Shoals, South Carolina",
      placeholderTitle: "Riding Mower Tune-Up & Deck Leveling"
    },
    {
      town: "Hodges, SC",
      caption:
        "Fuel system flush, fresh fuel lines, and sharpened blades got a stalled zero-turn mower cutting cleanly again.",
      image: "",
      alt: "Zero-turn mower carburetor and blade service in Hodges, South Carolina",
      placeholderTitle: "Zero-Turn Fuel System & Blade Service"
    },
    {
      town: "Honea Path, SC",
      caption:
        "Two-cycle carburetor service and pull-cord repair on a farm chainsaw and heavy-duty string trimmer.",
      image: "",
      alt: "Serviced chainsaw and string trimmer in Honea Path, South Carolina",
      placeholderTitle: "Chainsaw & Trimmer Shop Service"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Ware Shoals, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Drop your equipment off at our shop at 5379 SC-252 in Ware Shoals, or ask about local pickup and delivery across neighboring towns."
  },
  serviceTowns: [
    "Ware Shoals",
    "Hodges",
    "Honea Path",
    "Donalds",
    "Greenwood"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "Randy B.",
      town: "Ware Shoals",
      service: "Riding Mower Repair & Pickup",
      rating: 5,
      datePublished: "2026-09-22",
      quote:
        "My riding mower quit in the middle of cutting the back yard and I had no way to haul it. They picked it up, cleaned out the carburetor, sharpened the blades, and brought it back running like new."
    },
    {
      author: "Donna C.",
      town: "Hodges",
      service: "Seasonal Tune-Up",
      rating: 5,
      datePublished: "2026-10-15",
      quote:
        "Dropped off our push mower and trimmer for a tune-up before fall. Fair price, straight answers on what was actually needed, and both started on the first pull when I got home."
    },
    {
      author: "Keith P.",
      town: "Honea Path",
      service: "Chainsaw & Deck Service",
      rating: 5,
      datePublished: "2026-11-08",
      quote:
        "Hard to find an honest small engine shop these days. Blue Heaven leveled my mower deck, fixed my chainsaw fuel line, and had everything ready right when they promised."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Request a Repair Estimate",
    subcopy:
      "Tell us your name, phone number, and what equipment needs work, and we will call or text you back.",
    // Safe preview demo mode — swap with live endpoint only when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Repair Request",
    submitLabel: "Send Repair Request",
    privacyNote: "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
