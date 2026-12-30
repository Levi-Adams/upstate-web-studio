/**
 * GREENWOOD SITE CO. — SAMPLE CONCEPT DEMO CONFIG (5-SECOND LOCAL CLARITY)
 * ========================================================================
 * Fictional Concept: Piedmont Brick & Wash Co. — Greenwood, SC
 * Palette: Sun-Washed Chalk Mortar & Historic Kiln-Brick (WCAG AAA/AA+)
 * Zero build step required — non-indexed sample demo (`emitSchema: false`).
 */

window.SITE_CONFIG = {
  /* -------------------------------------------------------------------------
   * 0. PRIVACY, INDEXING & NOTICE BANNER
   * ------------------------------------------------------------------------- */
  emitSchema: false,
  noticeBanner: {
    enabled: true,
    label: "Sample Concept Demo",
    text: "Fictional Upstate SC exterior washing concept built by Greenwood Site Co. Phone numbers, address, and reviews are sample placeholders.",
    links: [{ label: "Back to Greenwood Site Co.", href: "../../" }]
  },

  /* -------------------------------------------------------------------------
   * 1. FICTIONAL BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Piedmont Brick & Wash Co.",
  shortName: "Piedmont Brick & Wash",
  tradeCategory: "Exterior House Washing, Masonry Cleaning & Windows",
  tagline:
    "Careful residential house washing, brick masonry cleaning, and window washing across Greenwood County.",
  description:
    "Sample concept demo for a Greenwood County exterior washing and window cleaning service: vinyl siding soft wash, brick patios, concrete driveways, porches, gutters, and streak-free windows.",
  siteUrl: "https://greenwoodsiteco.com/demos/piedmont-brick-wash/",
  priceRange: "$$",

  phoneDisplay: "(864) 555-0148",
  phoneE164: "+18645550148",
  smsPrefill:
    "Hi Piedmont Brick & Wash Co., I'd like a free sample estimate for house washing or masonry cleaning in Greenwood County.",
  email: "estimates@piedmontbrickwash.example",

  address: {
    streetAddress: "418 Mill Creek Rd",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Sat, 7:30 AM – 6:30 PM",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:30",
    closes: "18:30"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Sun-Washed Chalk Mortar + Deep Iron + Historic Kiln Brick)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F8F6F2",        // Sun-washed chalk mortar off-white
    surfaceAlt: "#EFECE5",     // Clean dry sandstone alternating section surface
    ink: "#1C1917",            // Deep charcoal-iron primary text (16.20:1 on surface)
    inkMuted: "#57504A",       // Weathered mortar-stone secondary text (7.34:1 on surface)
    structuralDark: "#211D1A", // Deep cast-iron footer & mobile sticky bar (16.73:1 with white)
    accent: "#82292F",         // Historic kiln-washed brick CTA (9.10:1 with white)
    accentHover: "#661E23",    // Deepened kiln-brick hover state (11.83:1 with white)
    border: "#D8D2C6"          // Calm mortar-joint hairline divider
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "House Washing, Brick Patios & Window Cleaning in Greenwood, SC",
    subheadline:
      "We wash vinyl siding, brick walkways, concrete driveways, porches, gutters, and residential windows across Greenwood County with careful plant prep and clear written quotes.",
    primaryCtaLabel: "Call (864) 555-0148",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "Sample Concept Demo · Low-Pressure Siding & Masonry Care · Serving Greenwood County"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "4.9",
    reviewCount: 64,
    items: [
      "Low-Pressure Vinyl & Painted Siding Wash",
      "Mortar-Safe Brick Patio & Walkway Cleaning",
      "Streak-Free Interior & Exterior Glass",
      "Free Written Estimates Across Greenwood County"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Clean",
    subcopy:
      "Tailored exterior washing and glass cleaning built for Upstate humidity, red-clay splashback, and shaded historic brick."
  },
  services: [
    {
      title: "House & Siding Soft Washing",
      summary:
        "Gentle low-pressure treatments clear green algae, pollen film, and mildew from vinyl siding, painted clapboard, soffits, and window trim without forcing water behind seams."
    },
    {
      title: "Brick Patios, Steps & Walkways",
      summary:
        "Controlled masonry rinsing lifts dark shade moss and weathered grime from brick patios, front steps, garden paths, and retaining walls while keeping mortar joints intact."
    },
    {
      title: "Concrete Driveways & Aprons",
      summary:
        "Commercial rotary surface cleaning brightens darkened concrete driveways, garage pads, and entry sidewalks evenly with zero wand streaking."
    },
    {
      title: "Front Porches & Painted Trim",
      summary:
        "Thorough hand-rinsed cleaning removes cobwebs, mildew, and yellow pine pollen from porch ceilings, columns, railings, and painted fascia boards."
    },
    {
      title: "Gutter Cleanouts & Face Brightening",
      summary:
        "Full leaf and debris clearing for clogged gutters and downspouts paired with exterior gutter-face washing to lift dark tiger-striping."
    },
    {
      title: "Interior & Exterior Window Washing",
      summary:
        "Pure-water exterior rinsing and careful interior glass, sill, and screen detailing for spotless residential and Main Street storefront windows."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Sample Exterior Wash Projects",
    subcopy: "Example residential exterior washing and window cleaning jobs across Greenwood County."
  },
  projects: [
    {
      town: "Greenwood, SC",
      caption:
        "Shaded herringbone brick patio, garden steps, and low retaining wall rinsed bright without disturbing old mortar.",
      image: "",
      alt: "Clean brick patio and walkway in Greenwood, South Carolina",
      placeholderTitle: "Historic Brick Patio & Steps Wash"
    },
    {
      town: "Abbeville, SC",
      caption:
        "Two-story painted clapboard siding, wrap-around front porch, and exterior gutters soft-washed in one morning.",
      image: "",
      alt: "Soft-washed siding and front porch in Abbeville, South Carolina",
      placeholderTitle: "Clapboard Siding & Front Porch Wash"
    },
    {
      town: "Hodges, SC",
      caption:
        "220-foot concrete driveway surface wash paired with interior and exterior window detailing throughout the home.",
      image: "",
      alt: "Clean concrete driveway and windows in Hodges, South Carolina",
      placeholderTitle: "Driveway Surface Wash & Window Detailing"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Serving residential neighborhoods and rural homes across Greenwood County and neighboring Lakelands towns with straightforward written quotes."
  },
  serviceTowns: [
    "Greenwood",
    "Abbeville",
    "Hodges",
    "Ninety Six",
    "Ware Shoals"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Fictional Sample Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "Sample Neighbor Quotes"
  },
  reviews: [
    {
      author: "Hannah B.",
      town: "Greenwood",
      service: "House & Porch Soft Wash",
      rating: 5,
      datePublished: "2026-09-22",
      quote:
        "Our north-facing vinyl siding and porch columns had turned dark green after a wet summer. They pre-wet all the shrubs, washed the whole exterior carefully, and left every walkway rinsed spotless."
    },
    {
      author: "Raymond D.",
      town: "Abbeville",
      service: "Brick Patio & Driveway",
      rating: 5,
      datePublished: "2026-10-18",
      quote:
        "Years of moss on our brick back patio and red-clay stains down the driveway cleared up completely in one visit. Even finish with zero streaks and exact written pricing."
    },
    {
      author: "Claire P.",
      town: "Hodges",
      service: "Exterior & Interior Windows",
      rating: 5,
      datePublished: "2026-11-11",
      quote:
        "Adding full window cleaning right after our house wash made every room feel brighter. Courteous crew, shoe covers indoors, and every sill and screen came back clean."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM (SAFE DEMO MODE)
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free Estimate",
    subcopy:
      "Leave your name, phone number, and what you need washed—try submitting this sample form to see the instant confirmation flow.",
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "Sample Concept Demo Estimate Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Sample concept demo — submissions stay local in your browser and are never sent externally."
  }
};
