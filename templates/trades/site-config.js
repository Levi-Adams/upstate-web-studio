/**
 * GREENWOOD SITE CO. — MASTER TRADES SITE CONFIG (5-SECOND LOCAL CLARITY)
 * =======================================================================
 * Edit ONLY this file to spin up a new local contractor preview in <15 minutes.
 * Zero build step required — works directly on GitHub Pages or Cloudflare Pages.
 */

window.SITE_CONFIG = {
  /* -------------------------------------------------------------------------
   * 0. PRIVACY, INDEXING & NOTICE BANNER
   *    Keep `emitSchema: false` on templates/, demos/, and previews/.
   *    Enable `emitSchema: true` ONLY on approved production builds in clients/.
   * ------------------------------------------------------------------------- */
  emitSchema: false,
  noticeBanner: {
    enabled: true,
    label: "Sample Concept Demo",
    text: "Fictional Upstate SC contractor concept built by Greenwood Site Co. Contact details and reviews are sample placeholders.",
    links: [{ label: "Back to Greenwood Site Co.", href: "../../" }]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Lakelands Grading & Land Clearing",
  shortName: "Lakelands Grading",
  tradeCategory: "Grading, Land Clearing & Forestry Mulching",
  tagline: "Honest dirt work, land clearing, and forestry mulching across Greenwood County.",
  description:
    "Local land clearing, forestry mulching, house pads, and gravel driveway grading serving Greenwood, Hodges, Ninety Six, Abbeville, and Laurens, SC. Licensed, insured, and free on-site estimates.",
  siteUrl: "https://greenwoodsiteco.com/templates/trades/",
  priceRange: "$$",

  phoneDisplay: "(864) 555-0192",
  phoneE164: "+18645550192",
  smsPrefill:
    "Hi, I'd like a free estimate for a grading or land clearing job in Greenwood County.",
  email: "estimates@lakelandsgrading.example",

  address: {
    streetAddress: "1420 Montague Ave Ext",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Sat, 7:00 AM – 6:00 PM",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "18:00"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Warm Piedmont Limestone + Reserved Red-Clay CTA)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F5F3EC",        // Warm sunlit limestone background
    surfaceAlt: "#EBE7DC",     // Quarry sand alternating section surface
    ink: "#151C17",            // Deep forest-iron primary text (16.5:1)
    inkMuted: "#46524A",       // Pine-tinted secondary text (7.6:1 on surface)
    structuralDark: "#16291F", // Deep pine footer & mobile sticky bar surface
    accent: "#9E4208",         // Burnt red-clay CTA (6.38:1 with white text)
    accentHover: "#7F3405",    // Deeper clay hover state (8.4:1 with white text)
    border: "#D5D0C3"          // Calm hairline divider tone
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Land Clearing, Grading & Forestry Mulching in Greenwood, SC",
    subheadline:
      "We clear overgrown acreage, crown red-clay driveways, and laser-grade house pads across Greenwood County—with written pricing and zero burn piles left behind.",
    primaryCtaLabel: "Call (864) 555-0192",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "4.9★ on Google (47 local reviews) · SC Licensed & $2M Insured · Local since 2012"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "4.9",
    reviewCount: 47,
    items: [
      "Family-owned in Greenwood since 2012",
      "SC Licensed & $2M Liability Insured",
      "Free On-Site Walkarounds",
      "Same-Day Callbacks, Mon–Sat"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Do",
    subcopy: "Practical equipment work tailored to Upstate red clay, heavy summer brush, and rural lots."
  },
  services: [
    {
      title: "Forestry Mulching",
      summary:
        "Grind thick briars, privet, and saplings directly into a protective mulch layer with no burn piles or haul-off fees."
    },
    {
      title: "House Pads & Site Grading",
      summary:
        "Laser-leveled, compacted building pads for homes, metal shops, and pole barns graded so rainwater drains away cleanly."
    },
    {
      title: "Gravel Driveways & Culverts",
      summary:
        "New stone driveways, washout regrading, crusher-run resurfacing, and heavy-duty HDPE culvert pipe installations."
    },
    {
      title: "Lot & Acreage Clearing",
      summary:
        "Selective clearing that keeps your mature oaks and hardwoods while opening up building sites, pasture lines, and lake views."
    },
    {
      title: "Yard Drainage & Swales",
      summary:
        "Solve standing water and crawlspace runoff with graded drainage swales, French drains, and rip-rap ditch stabilization."
    },
    {
      title: "Barn Demo & Storm Cleanup",
      summary:
        "Safe teardown and clean haul-off for old sheds, barns, concrete pads, and storm-downed timber."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Work Around Greenwood",
    subcopy: "A look at typical residential and acreage jobs completed by our local crew."
  },
  projects: [
    {
      town: "Hodges, SC",
      caption: "3.5-acre overgrown pasture mulched walkable in two days with zero burn piles.",
      image: "",
      alt: "Cleared 3.5-acre pasture in Hodges, South Carolina",
      placeholderTitle: "3.5-Acre Pasture Mulching"
    },
    {
      town: "Ninety Six, SC",
      caption: "Laser-leveled 2,400 sq ft home pad, 18-inch culvert pipe, and 400-ft crowned gravel drive.",
      image: "",
      alt: "Compacted house pad and gravel driveway in Ninety Six, South Carolina",
      placeholderTitle: "Home Pad & 400-Ft Gravel Drive"
    },
    {
      town: "Lake Greenwood, SC",
      caption: "Selective shoreline brush clearing that opened the water view while keeping mature oaks.",
      image: "",
      alt: "Selectively cleared wooded shoreline lot on Lake Greenwood",
      placeholderTitle: "Shoreline Lot Clearing"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "We haul our own skid steers, forestry mulchers, and dump trailers within roughly 35 miles of Greenwood—so you never pay out-of-town mobilization fees."
  },
  serviceTowns: [
    "Greenwood",
    "Hodges",
    "Ninety Six",
    "Abbeville",
    "Laurens",
    "Ware Shoals",
    "Coronaca",
    "Troy"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "Travis M.",
      town: "Hodges",
      service: "Forestry Mulching",
      rating: 5,
      datePublished: "2026-09-14",
      quote:
        "Called on Tuesday morning, they walked our four acres off Highway 25 that afternoon, and had the whole back pasture opened up by Friday. Fair price and zero mess left behind."
    },
    {
      author: "Sandra K.",
      town: "Ninety Six",
      service: "Driveway & Culvert",
      rating: 5,
      datePublished: "2026-10-03",
      quote:
        "Every big rain used to wash ruts down our drive. They swapped our crushed culvert, crowned the gravel properly, and it has held solid through three heavy downpours."
    },
    {
      author: "Dale R.",
      town: "Greenwood",
      service: "Shop Pad Grading",
      rating: 5,
      datePublished: "2026-11-18",
      quote:
        "Our concrete crew commented on how dead-level the 30x40 shop pad was before pouring. Showed up when they said they would and charged the exact written quote."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free On-Site Estimate",
    subcopy:
      "Leave your name and number below and we will call or text you back the same day.",
    // Swap with live Formspree or Resend webhook URL when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Estimate Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Goes straight to our Greenwood crew—never a call center or spam list."
  }
};
