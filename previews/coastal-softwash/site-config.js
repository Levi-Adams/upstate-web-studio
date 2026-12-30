/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Business: Coastal Softwash (Greenwood & Lake Greenwood, SC)
 * Zero build step required — works directly on GitHub Pages or Cloudflare Pages.
 */

window.SITE_CONFIG = {
  /* -------------------------------------------------------------------------
   * 0. PRIVACY, INDEXING & PRIVATE PREVIEW BANNER
   * ------------------------------------------------------------------------- */
  emitSchema: false,
  noticeBanner: {
    enabled: true,
    label: "Private Website Preview",
    text: "Unlisted spec concept prepared for Coastal Softwash by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20Coastal%20Softwash"
      },
      { label: "(864) 508-7427", href: "tel:+18645087427" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Coastal Softwash",
  shortName: "Coastal Softwash",
  tradeCategory: "Soft Washing, Roof Cleaning & Pressure Washing",
  tagline:
    "Safe low-pressure soft washing, roof cleaning, and exterior pressure washing across Greenwood and Lake Greenwood.",
  description:
    "Local soft washing and pressure washing for Lake Greenwood home exteriors, roofs, gutters, screened porches, pool surrounds, driveways, sidewalks, chimneys, and stone firepits across Greenwood, Ninety Six, Hodges, and Waterloo, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/coastal-softwash/",
  priceRange: "$$",

  phoneDisplay: "(864) 554-6317",
  phoneE164: "+18645546317",
  smsPrefill:
    "Hi Coastal Softwash, I'd like a free estimate for a soft wash or pressure washing job in the Greenwood / Lake Greenwood area.",
  email: "estimates@coastalsoftwash.example",

  address: {
    streetAddress: "419 Rivers Run",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Fri 8:00 AM – 7:00 PM · Sat 9:00 AM – 6:00 PM · Sun Closed",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:00"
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
    headline: "Soft Washing, Roof Cleaning & Pressure Washing in Greenwood, SC",
    subheadline:
      "We safely remove black roof streaks, lake mildew, and red-clay grime from Lake Greenwood home exteriors, screened porches, pool surrounds, and driveways.",
    primaryCtaLabel: "Call (864) 554-6317",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "5.0★ on Google (45 reviews) · Safe Low-Pressure Soft Wash · Licensed & Insured"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "5.0",
    reviewCount: 45,
    items: [
      "5.0★ Rated on Google (45 Local Reviews)",
      "Safe Low-Pressure Roof & Siding Soft Wash",
      "Based Near Lake Greenwood in Greenwood, SC",
      "Licensed, Insured & Free Written Estimates"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Clean",
    subcopy:
      "Tailored low-pressure soft washing for delicate siding and shingles, paired with commercial surface cleaning for concrete and stone."
  },
  services: [
    {
      title: "Lake Greenwood Home Exteriors & Soft Washing",
      summary:
        "Low-pressure soft washing lifts green algae, heavy pine pollen, and lake-air mildew from vinyl, painted Hardie board, brick, and stucco without forcing water behind siding."
    },
    {
      title: "Roof & Gutter Cleaning",
      summary:
        "Gentle shingle-safe soft wash treatments eliminate dark algae streaks and moss at the root while flushing roof valleys, clearing gutters, and brightening exterior gutter faces."
    },
    {
      title: "Screened Porches & Lakefront Living Spaces",
      summary:
        "Careful rinsing and mildew removal for screened porches, beadboard ceilings, screen mesh, and lakeside breezeways so outdoor seating stays clean and bright."
    },
    {
      title: "Pool Surrounds & Outdoor Patios",
      summary:
        "Even surface washing for concrete, paver, and natural stone pool surrounds that clears slick algae buildup, shaded mildew, and summer foot-traffic grime."
    },
    {
      title: "Driveways & Sidewalks",
      summary:
        "Commercial rotary surface pressure washing lifts tire marks, leaf tannin stains, and Piedmont red-clay runoff from concrete driveways and front sidewalks with zero wand striping."
    },
    {
      title: "Chimneys & Stone Firepits",
      summary:
        "Controlled masonry cleaning restores soot-darkened brick chimneys, backyard firepits, and stacked-stone hearths without scarring brick faces or mortar joints."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Work Around Greenwood & Lake Greenwood",
    subcopy: "Examples of typical residential soft washing and exterior surface cleaning across Greenwood County."
  },
  projects: [
    {
      town: "Lake Greenwood, SC",
      caption: "Full two-story home exterior and wrap-around screened porch soft washed free of pollen and lake mildew.",
      image: "",
      alt: "Soft washed lakefront home exterior and screened porch on Lake Greenwood, South Carolina",
      placeholderTitle: "Home Exterior & Screened Porch Soft Wash"
    },
    {
      town: "Greenwood, SC",
      caption: "Backyard pool surround, stone firepit patio, and front concrete sidewalk cleaned evenly ahead of summer.",
      image: "",
      alt: "Cleaned concrete pool surround and stone firepit in Greenwood, South Carolina",
      placeholderTitle: "Pool Surround & Stone Firepit Wash"
    },
    {
      town: "Ninety Six, SC",
      caption: "Shingle roof black-streak soft wash, gutter cleaning, and 180-foot concrete driveway surface wash.",
      image: "",
      alt: "Soft washed architectural shingle roof and clean concrete driveway in Ninety Six, South Carolina",
      placeholderTitle: "Roof Black-Streak Soft Wash & Driveway"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Based off Rivers Run in Greenwood, we bring dedicated soft wash and pressure washing equipment to homes around Lake Greenwood and neighboring communities."
  },
  serviceTowns: [
    "Greenwood",
    "Lake Greenwood",
    "Ninety Six",
    "Hodges",
    "Waterloo"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "Greg H.",
      town: "Lake Greenwood",
      service: "Home Exterior & Screened Porch",
      rating: 5,
      datePublished: "2026-09-19",
      quote:
        "Being right on the lake, our screened porch and siding get coated in yellow pollen and green mildew every spring and summer. Coastal Softwash got every screen frame, porch ceiling, and wall spotless without blasting our paint or window seals."
    },
    {
      author: "Melissa W.",
      town: "Ninety Six",
      service: "Roof & Gutter Soft Wash",
      rating: 5,
      datePublished: "2026-10-14",
      quote:
        "We had heavy black streaks running down the front slope of our roof and overflowing gutters. Their low-pressure roof wash cleared every streak in one afternoon and our shingles and white gutters look years newer."
    },
    {
      author: "Brian T.",
      town: "Greenwood",
      service: "Pool Surround & Driveway",
      rating: 5,
      datePublished: "2026-11-07",
      quote:
        "Cleaned our slick pool deck, stone firepit, front sidewalk, and concrete driveway all in one visit. No zebra stripes on the concrete, careful around our plants, and charged the exact estimate we agreed on."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free Soft Wash or Pressure Washing Estimate",
    subcopy:
      "Leave your name, phone number, and what you need cleaned—we will call or text you back the same day.",
    // Swap with live Formspree or Resend webhook URL when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Softwash Estimate Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
