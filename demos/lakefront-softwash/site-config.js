/**
 * GREENWOOD SITE CO. — SAMPLE CONCEPT DEMO CONFIG (5-SECOND LOCAL CLARITY)
 * ========================================================================
 * Fictional Concept: Lakefront Softwash & Exterior — Lake Greenwood, SC
 * Palette: Coastal-Neutral Oyster Mist & Mineral Harbor-Teal (WCAG AAA/AA+)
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
    text: "Fictional Lake Greenwood soft washing concept built by Greenwood Site Co. Phone numbers, address, and reviews are sample placeholders.",
    links: [{ label: "Back to Greenwood Site Co.", href: "../../" }]
  },

  /* -------------------------------------------------------------------------
   * 1. FICTIONAL BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Lakefront Softwash & Exterior",
  shortName: "Lakefront Softwash",
  tradeCategory: "Low-Pressure Soft Washing, Roof Cleaning & Lakefront Exteriors",
  tagline:
    "Gentle low-pressure soft washing, shingle roof cleaning, and exterior surface washing around Lake Greenwood.",
  description:
    "Sample concept demo for a Lake Greenwood soft washing and exterior cleaning service: home exteriors, shingle roofs, screened porches, pool surrounds, driveways, and stone patios.",
  siteUrl: "https://greenwoodsiteco.com/demos/lakefront-softwash/",
  priceRange: "$$",

  phoneDisplay: "(864) 555-0173",
  phoneE164: "+18645550173",
  smsPrefill:
    "Hi Lakefront Softwash & Exterior, I'd like a free sample estimate for soft washing around Lake Greenwood.",
  email: "estimates@lakefrontsoftwash.example",

  address: {
    streetAddress: "214 Cove Landing Rd",
    city: "Ninety Six",
    state: "SC",
    postalCode: "29666",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Fri 8:00 AM – 6:30 PM · Sat 9:00 AM – 4:00 PM · Sun Closed",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:30"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Coastal-Neutral Oyster Mist & Harbor Slate + Mineral Teal CTA)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F1F5F6",        // Cool mineral oyster-mist primary background
    surfaceAlt: "#E3ECEE",     // Weathered sea-salt / cool slate alternating surface
    ink: "#122026",            // Deep basalt-slate primary text (>13.9:1 on surface & surfaceAlt)
    inkMuted: "#3E525B",       // Weathered mineral-slate secondary text (>6.5:1 on surface & surfaceAlt)
    structuralDark: "#13262F", // Deep harbor-slate footer & mobile sticky bar (>15.2:1 with white)
    accent: "#175867",         // Grounded deep mineral harbor-teal CTA (>7.7:1 with white text)
    accentHover: "#10434F",    // Deeper harbor-slate hover state (>10.6:1 with white text)
    border: "#C7D5D9"          // Calm mineral-slate hairline divider
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Soft Washing, Roof Cleaning & Lakefront Exteriors in Ninety Six, SC",
    subheadline:
      "We gently clear black roof streaks, lake-air mildew, and spring pollen from Lake Greenwood home exteriors, screened porches, pool surrounds, and concrete drives.",
    primaryCtaLabel: "Call (864) 555-0173",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "Sample Concept Demo · Shingle-Safe Low-Pressure Soft Wash · Serving Lake Greenwood"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "5.0",
    reviewCount: 52,
    items: [
      "Shingle-Safe Low-Pressure Roof Soft Wash",
      "Lakefront Siding, Hardie Board & Trim Care",
      "Screened Porches & Pool Deck Cleaning",
      "Free Written Estimates Around Lake Greenwood"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Clean",
    subcopy:
      "Low-pressure soft washing tailored for delicate roofs and lakeside siding, paired with rotary surface cleaning for stone and concrete."
  },
  services: [
    {
      title: "Lakefront Home Exteriors & Siding",
      summary:
        "Low-pressure soft wash solutions lift green algae, heavy spring pollen, and lake humidity mildew from vinyl, Hardie plank, brick, and painted trim safely."
    },
    {
      title: "Roof Soft Washing & Gutter Brightening",
      summary:
        "Manufacturer-safe low-pressure treatments eliminate dark roof streaks and moss at the root while flushing valleys, clearing gutters, and brightening white aluminum faces."
    },
    {
      title: "Screened Porches & Lakeside Decks",
      summary:
        "Careful low-pressure rinsing clears cobwebs, pollen buildup, and mildew from porch ceilings, screen frames, railings, and covered lakeside seating areas."
    },
    {
      title: "Pool Surrounds & Paver Patios",
      summary:
        "Uniform surface cleaning removes slick shaded algae and summer grime from concrete pool decks, paver terraces, and outdoor dining pads."
    },
    {
      title: "Driveways & Entry Sidewalks",
      summary:
        "Commercial rotary surface cleaners lift tire marks, oak-leaf tannin stains, and Piedmont red-clay runoff from concrete drives without leaving wand stripes."
    },
    {
      title: "Stone Firepits & Exterior Chimneys",
      summary:
        "Controlled masonry washing brightens soot-darkened chimneys, stacked-stone firepits, and lakefront retaining walls while protecting mortar joints."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Sample Lake Greenwood Projects",
    subcopy: "Example residential soft washing and exterior cleaning jobs around Lake Greenwood and Ninety Six."
  },
  projects: [
    {
      town: "Lake Greenwood, SC",
      caption:
        "Two-story Hardie-board lake home and wrap-around screened porch soft-washed clean of spring pollen and mildew.",
      image: "",
      alt: "Soft-washed lakefront home and screened porch on Lake Greenwood",
      placeholderTitle: "Lakefront Siding & Screened Porch Wash"
    },
    {
      town: "Ninety Six, SC",
      caption:
        "Architectural shingle roof black-streak treatment, gutter cleanout, and 160-foot concrete driveway surface wash.",
      image: "",
      alt: "Clean shingle roof and concrete driveway in Ninety Six, South Carolina",
      placeholderTitle: "Roof Streak Soft Wash & Driveway"
    },
    {
      town: "Waterloo, SC",
      caption:
        "Backyard pool deck, stacked-stone firepit terrace, and lakeside walkway rinsed evenly ahead of summer.",
      image: "",
      alt: "Cleaned pool deck and stone firepit patio in Waterloo, South Carolina",
      placeholderTitle: "Pool Deck & Stone Firepit Terrace"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Ninety Six, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Bringing dedicated low-pressure soft wash and commercial surface cleaning equipment to waterfront and inland homes around Lake Greenwood."
  },
  serviceTowns: [
    "Lake Greenwood",
    "Ninety Six",
    "Greenwood",
    "Cross Hill",
    "Waterloo"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Fictional Sample Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "Sample Neighbor Quotes"
  },
  reviews: [
    {
      author: "Kevin S.",
      town: "Lake Greenwood",
      service: "Exterior & Screened Porch",
      rating: 5,
      datePublished: "2026-09-28",
      quote:
        "Our lakeside porch screens and beadboard ceiling collect thick pollen every spring. Everything came out clean and bright without disturbing our paint or landscaping."
    },
    {
      author: "Diane M.",
      town: "Ninety Six",
      service: "Roof & Gutter Soft Wash",
      rating: 5,
      datePublished: "2026-10-21",
      quote:
        "The dark streaks on our front roof slope disappeared in one afternoon with zero high-pressure blasting on the shingles. Gutters look brand new too."
    },
    {
      author: "Paul R.",
      town: "Waterloo",
      service: "Pool Deck & Stone Patio",
      rating: 5,
      datePublished: "2026-11-15",
      quote:
        "Washed our slick concrete pool surround, firepit stonework, and front walk all in one visit. Clean, uniform finish and the invoice matched the written quote to the penny."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM (SAFE DEMO MODE)
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free Soft Wash Estimate",
    subcopy:
      "Leave your name, phone number, and what you need cleaned—try submitting this sample form to see the instant confirmation flow.",
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "Sample Concept Demo Softwash Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Sample concept demo — submissions stay local in your browser and are never sent externally."
  }
};
