/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Prospect: Beale's Pressure Washing LLC — Greenwood, SC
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
    text: "Unlisted spec concept prepared for Beale's Pressure Washing LLC by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20Beale%27s%20Pressure%20Washing"
      },
      { label: "(864) 485-9479", href: "tel:+18644859479" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Beale's Pressure Washing LLC",
  shortName: "Beale's Pressure Washing",
  tradeCategory: "Pressure Washing, House Washing & Window Cleaning",
  tagline:
    "Dependable exterior pressure washing, soft washing, and window cleaning across Greenwood County.",
  description:
    "House and vinyl siding washing, concrete driveways, brick patios and walkways, gutter cleaning, porches, and interior and exterior window cleaning serving Greenwood, Abbeville, Hodges, Ninety Six, and Ware Shoals, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/beales-pressure-washing/",
  priceRange: "$$",

  phoneDisplay: "(864) 993-9862",
  phoneE164: "+18649939862",
  smsPrefill:
    "Hi Beale's Pressure Washing, I'd like a free estimate for pressure washing or window cleaning in Greenwood County.",
  email: "estimates@bealespressurewashing.example",

  address: {
    streetAddress: "501 Center St",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Open 24 Hours",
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
    headline: "Pressure Washing, House Washing & Window Cleaning in Greenwood, SC",
    subheadline:
      "We clean vinyl siding, concrete driveways, brick patios, gutters, porches, and interior and exterior windows across Greenwood County with careful prep and straightforward pricing.",
    primaryCtaLabel: "Call (864) 993-9862",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "5.0★ on Google (143 reviews) · Open 24 Hours · Licensed & Insured in Greenwood, SC"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "5.0",
    reviewCount: 143,
    items: [
      "5.0★ Rated on Google (143 Reviews)",
      "Open 24 Hours for Home & Commercial Scheduling",
      "Low-Pressure Siding Wash & Streak-Free Windows",
      "Local to Center Street in Greenwood, SC"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Clean",
    subcopy:
      "Safe, thorough exterior washing and window cleaning built for Upstate humidity, red-clay runoff, and shaded masonry."
  },
  services: [
    {
      title: "House & Vinyl Siding Washing",
      summary:
        "Low-pressure soft washing lifts green algae, mildew, and pollen from vinyl siding, painted lap siding, soffits, and exterior trim without forcing water behind panels."
    },
    {
      title: "Concrete Driveways & Sidewalks",
      summary:
        "Commercial surface cleaners lift dark organic staining, tire marks, and red-clay residue evenly from concrete driveways, garage aprons, and front entry walks."
    },
    {
      title: "Brick Patios, Walkways & Walls",
      summary:
        "Controlled masonry washing restores the natural color of moss-covered brick patios, garden walkways, steps, and retaining walls while protecting mortar joints."
    },
    {
      title: "Porches, Columns & Exterior Trim",
      summary:
        "Gentle rinsing and mildew removal brightens front porches, screened entries, railings, columns, and painted fascia trim around your home."
    },
    {
      title: "Gutter Cleaning & Brightening",
      summary:
        "Complete debris cleanouts for clogged gutters and downspouts paired with exterior gutter-face brightening to wash away dark oxidation stripes."
    },
    {
      title: "Interior & Exterior Window Cleaning",
      summary:
        "Detail-oriented interior and exterior glass, sill, and screen cleaning that leaves residential and storefront windows clear and streak-free."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Work Around Greenwood County",
    subcopy: "Typical residential exterior washing and window cleaning jobs completed across the Lakelands."
  },
  projects: [
    {
      town: "Greenwood, SC",
      caption:
        "Years of shade moss and dark mildew lifted cleanly from a brick patio, garden walkway, and retaining wall.",
      image: "",
      alt: "Washed brick patio and garden walkway in Greenwood, South Carolina",
      placeholderTitle: "Brick Patio, Steps & Walkway Wash"
    },
    {
      town: "Ninety Six, SC",
      caption:
        "Two-story vinyl siding, soffit trim, gutters, and wrap-around front porch soft-washed bright in one morning.",
      image: "",
      alt: "Soft-washed vinyl siding and front porch in Ninety Six, South Carolina",
      placeholderTitle: "Vinyl Siding, Trim & Front Porch Wash"
    },
    {
      town: "Abbeville, SC",
      caption:
        "Full concrete driveway surface-cleaned alongside streak-free interior and exterior window cleaning throughout the home.",
      image: "",
      alt: "Surface-cleaned concrete driveway and spotless windows in Abbeville, South Carolina",
      placeholderTitle: "Concrete Driveway & Full Window Cleaning"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Based at 501 Center St in Greenwood, we travel across Greenwood County and neighboring Lakelands towns for residential and commercial jobs with free estimates."
  },
  serviceTowns: [
    "Greenwood",
    "Abbeville",
    "Hodges",
    "Ninety Six",
    "Ware Shoals"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "Angela H.",
      town: "Greenwood",
      service: "House Siding & Porch Wash",
      rating: 5,
      datePublished: "2026-10-12",
      quote:
        "The shaded side of our vinyl siding and front porch trim had turned green over the summer. Beale's washed the whole house, porch, and gutters in one afternoon and everything looks freshly painted."
    },
    {
      author: "Marcus T.",
      town: "Hodges",
      service: "Driveway & Brick Walkway",
      rating: 5,
      datePublished: "2026-11-04",
      quote:
        "Our concrete driveway and brick front walkway had years of dark stains and red-clay runoff. Everything came out bright and even with zero streaks, and they rinsed every flowerbed edge clean before leaving."
    },
    {
      author: "Karen W.",
      town: "Ninety Six",
      service: "Interior & Exterior Windows",
      rating: 5,
      datePublished: "2026-11-29",
      quote:
        "Having Beale's clean all of our interior and exterior windows right after washing the siding made a huge difference. Careful inside our house, polite, and every window pane and sill was spotless."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free Estimate",
    subcopy:
      "Leave your name, phone number, and what you need washed, and we will call or text you back promptly.",
    // Safe preview demo mode — swap with live endpoint only when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Estimate Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
