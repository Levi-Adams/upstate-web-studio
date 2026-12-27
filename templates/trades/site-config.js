/**
 * UPSTATE SC WEB STUDIO — MASTER TRADES SITE CONFIG
 * =================================================
 * Edit ONLY this file to spin up a new local contractor preview in <15 minutes.
 * Works directly on GitHub Pages or Cloudflare Pages with zero build step.
 *
 * Tips for cloning:
 * 1. Copy the entire `templates/trades/` folder to `previews/<business-slug>/`
 *    or `clients/<business-slug>/`.
 * 2. Update the values inside `window.SITE_CONFIG` below.
 * 3. Drop real `.webp` photos into an `./assets/` subfolder and set `beforeImage`
 *    / `afterImage` (or `image`) on each project card. Leave blank to keep clean
 *    WebP-ready placeholders while pitching a spec preview.
 * 4. Replace `form.endpoint` with the live Formspree or Resend webhook URL when
 *    moving from preview to production.
 */

window.SITE_CONFIG = {
  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Lakelands Grading & Land Clearing",
  shortName: "Lakelands Grading",
  tradeCategory: "Grading, Land Clearing & Forestry Mulching",
  tagline: "Honest Dirt Work, Land Clearing & Forestry Mulching Across Greenwood County",
  description:
    "Local grading, forestry mulching, house pads, gravel driveways, and lot clearing serving Greenwood, Hodges, Ninety Six, Abbeville, and Laurens, SC. Licensed, insured, and free on-site estimates.",
  siteUrl: "https://example.com/lakelands-grading/",
  priceRange: "$$",

  phoneDisplay: "(864) 555-0192",
  phoneE164: "+18645550192",
  smsPrefill:
    "Hi, I'd like a free estimate for a grading or land clearing project in Greenwood County.",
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
    display: "Mon–Sat: 7:00 AM – 6:00 PM",
    emergencyNote: "Storm cleanup & urgent washouts available",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "18:00"
  },

  /* -------------------------------------------------------------------------
   * 2. SERVICE AREA TOWNS (Upstate SC / Lakelands)
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceAreaHeadline: "Serving Greenwood County & Surrounding Lakelands Towns",
  serviceAreaSubcopy:
    "Based right here in Greenwood, we haul our own skid steers, mulchers, and dump trailers within roughly 35 miles—so you are not paying out-of-town mobilization fees.",
  serviceRadiusBadge: "Up to 35-Mile Local Dispatch Radius",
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
   * 3. BRAND PALETTE (Engineered for WCAG AA+ Contrast)
   * ------------------------------------------------------------------------- */
  brandColors: {
    primary: "#1B3B2B",        // Deep Upstate pine green (buttons, accents)
    primaryDark: "#11261C",    // Charcoal-pine (hero & footer backgrounds)
    accent: "#A84A07",         // High-contrast rust/amber (white text >= 5.7:1)
    accentHover: "#8C3D05",    // Darker rust/amber hover state
    goldHighlight: "#F5B731",  // High-contrast star/eyebrow highlight on dark bg
    surface: "#F7F5F0",        // Warm limestone off-white page tint
    surfaceAlt: "#EFECE4",     // Subtle alternating section tone
    ink: "#141916",            // Primary dark charcoal copy
    inkMuted: "#454F49"        // Secondary copy (still > 7.8:1 on light surfaces)
  },

  /* -------------------------------------------------------------------------
   * 4. HERO & INSTANT QUOTE FORM
   * ------------------------------------------------------------------------- */
  hero: {
    eyebrow: "Serving Greenwood, Hodges, Ninety Six, Abbeville & Laurens",
    headline: "Land Clearing, Grading & Forestry Mulching in Greenwood, SC",
    subheadline:
      "We turn overgrown lots, rough red-clay driveways, and drainage headaches into clean, build-ready ground—with straightforward pricing and zero burn piles left behind.",
    primaryCtaLabel: "Call (864) 555-0192",
    secondaryCtaLabel: "Text Photos for Fast Quote",
    bullets: [
      "Free on-site walkarounds across Greenwood County",
      "Clean finish—no brush piles or hidden haul-off charges",
      "Same-week scheduling for most residential jobs"
    ]
  },

  form: {
    title: "Get Your Free On-Site Estimate",
    subtitle: "Tell us what you need cleared or graded. We call or text back the same day.",
    // Swap this placeholder with your Formspree (https://formspree.io/f/xxxxxxx)
    // or Resend/Cloudflare Worker webhook URL before moving to `clients/`.
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Quote Request",
    submitLabel: "Request My Free Estimate",
    privacyNote: "No spam, no call centers—goes straight to our Greenwood crew."
  },

  /* -------------------------------------------------------------------------
   * 5. LOCAL TRUST STRIP
   * ------------------------------------------------------------------------- */
  trust: {
    yearsInBusiness: 14,
    foundedYear: 2012,
    ratingValue: "4.9",
    reviewCount: 47,
    ratingSource: "Google Reviews",
    licenseTitle: "SC Licensed & Insured",
    licenseDetail: "$2M General Liability Coverage",
    ownershipTitle: "14+ Years Local Crew",
    ownershipDetail: "Family-Owned in Greenwood since 2012",
    responseTitle: "Same-Day Callbacks",
    responseDetail: "Free On-Site Walkarounds & Written Quotes"
  },

  /* -------------------------------------------------------------------------
   * 6. PROJECT / BEFORE-AND-AFTER GALLERY (4 Cards)
   *    Set `beforeImage` and `afterImage` to local `.webp` paths (e.g.
   *    "./assets/hodges-before.webp") when client photos are ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    eyebrow: "Recent Upstate Dirt Work",
    headline: "Before & After Results Across the Lakelands",
    subcopy:
      "Every yard and piece of acreage is different. Here is how our crew clears heavy brush, fixes red-clay washouts, and preps build-ready pads around Greenwood County."
  },
  projects: [
    {
      id: "hodges-pasture-mulching",
      title: "3.5-Acre Overgrown Pasture Reclaimed",
      town: "Hodges, SC",
      serviceTag: "Forestry Mulching",
      timeline: "Completed in 2 Days",
      beforeLabel: "Before",
      afterLabel: "After",
      beforeCaption: "Chest-high privet, briars & sweetgum saplings",
      afterCaption: "Walkable ground with nutrient-rich mulch blanket",
      beforeImage: "",
      afterImage: "",
      beforeAlt: "Overgrown 3.5-acre pasture in Hodges SC before forestry mulching",
      afterAlt: "Cleared 3.5-acre pasture in Hodges SC after forestry mulching",
      outcome:
        "Cleared 3.5 acres along US-25 without a single burn pile so the homeowner could fence and bush-hog right away."
    },
    {
      id: "ninety-six-house-pad",
      title: "Custom Home Pad & 400-Ft Gravel Drive",
      town: "Ninety Six, SC",
      serviceTag: "House Pad & Grading",
      timeline: "Completed in 3 Days",
      beforeLabel: "Before",
      afterLabel: "After",
      beforeCaption: "Sloped red-clay lot with low wet spot at entry",
      afterCaption: "Laser-leveled pad & crowned #57 stone drive",
      beforeImage: "",
      afterImage: "",
      beforeAlt: "Sloped wooded home lot in Ninety Six SC before grading",
      afterAlt: "Level house pad and gravel driveway in Ninety Six SC after grading",
      outcome:
        "Cut and compacted a level 2,400 sq ft home pad, installed an 18-inch driveway culvert, and crowned the stone entry for runoff."
    },
    {
      id: "lake-greenwood-lot",
      title: "Lake Greenwood Wooded Lot View Clearing",
      town: "Greenwood, SC",
      serviceTag: "Selective Lot Clearing",
      timeline: "Completed in 1 Day",
      beforeLabel: "Before",
      afterLabel: "After",
      beforeCaption: "Choked shoreline underbrush blocking lake view",
      afterCaption: "Open hardwood canopy with clean shoreline access",
      beforeImage: "",
      afterImage: "",
      beforeAlt: "Dense underbrush on Lake Greenwood lot before selective clearing",
      afterAlt: "Selectively cleared Lake Greenwood lot preserving mature oaks",
      outcome:
        "Preserved every mature oak and hickory while mulching tangled vines and deadfall to open up the water view."
    },
    {
      id: "abbeville-culvert-rebuild",
      title: "Washed-Out Driveway & Culvert Rebuild",
      town: "Abbeville, SC",
      serviceTag: "Drainage & Culverts",
      timeline: "Completed in 1 Day",
      beforeLabel: "Before",
      afterLabel: "After",
      beforeCaption: "Crushed tin pipe & 18-inch ruts after heavy rain",
      afterCaption: "HDPE culvert, rip-rap headwalls & graded swale",
      beforeImage: "",
      afterImage: "",
      beforeAlt: "Washed-out gravel driveway and damaged culvert in Abbeville SC",
      afterAlt: "Rebuilt driveway with new culvert pipe and rip-rap stone in Abbeville SC",
      outcome:
        "Replaced a collapsed metal pipe with heavy-duty double-wall HDPE, lined the ditch with rip-rap, and resurfaced the drive."
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. CORE SERVICES (6 Cards)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    eyebrow: "What We Do Best",
    headline: "Six Core Land & Grading Services",
    subcopy:
      "Built for Upstate SC red clay, heavy summer brush, and rural driveways. Tap any service to pre-fill your free quote."
  },
  services: [
    {
      id: "forestry-mulching",
      icon: "mulcher",
      title: "Forestry Mulching",
      summary:
        "Grind thick brush, briars, privet, and small trees right into protective ground mulch—no hauling fees, no smoldering burn piles, and minimal topsoil disturbance.",
      highlight: "Ideal for 0.5 to 25+ acre lots"
    },
    {
      id: "house-pad-grading",
      icon: "grading",
      title: "House Pads & Site Grading",
      summary:
        "Laser-leveled pads for new homes, metal shops, pole barns, and garages with proper compaction and positive slope away from your foundation.",
      highlight: "Ready for concrete or crawlspace crews"
    },
    {
      id: "gravel-driveways",
      icon: "driveway",
      title: "Gravel Driveways & Culverts",
      summary:
        "New driveway installations, pothole and washout regrading, fabric underlayment, #57/crusher-run spreading, and properly sized culvert pipes.",
      highlight: "Crowned for Upstate heavy rains"
    },
    {
      id: "lot-clearing",
      icon: "clearing",
      title: "Lot & Acreage Clearing",
      summary:
        "Full clearing or selective tree removal, stump grubbing, and root raking for residential building lots, fence lines, hunting trails, and horse pastures.",
      highlight: "Keep the hardwoods you want"
    },
    {
      id: "drainage-solutions",
      icon: "drainage",
      title: "Drainage & French Drains",
      summary:
        "Stop standing water and soggy yards with graded drainage swales, catch basins, downspout extensions, and gravel-wrapped French drains.",
      highlight: "Protects crawlspaces & yards"
    },
    {
      id: "demo-haul-off",
      icon: "demo",
      title: "Small Demo & Storm Cleanup",
      summary:
        "Safe teardown and haul-off for old barns, sheds, mobile homes, concrete slabs, and wind-damaged timber left behind after Upstate storms.",
      highlight: "Left raked and clean"
    }
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Local Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    eyebrow: "Verified Local Reputation",
    headline: "What Greenwood & Lakelands Homeowners Say",
    subcopy:
      "Most of our work comes from neighbors referring neighbors. Here is what local property owners say after we wrap up."
  },
  reviews: [
    {
      author: "Travis M.",
      town: "Hodges, SC",
      service: "Forestry Mulching",
      rating: 5,
      datePublished: "2026-09-14",
      quote:
        "Called on Tuesday morning, they walked our 4 acres off Highway 25 that afternoon, and had the whole back pasture opened up by Friday. Fair price and zero mess left behind."
    },
    {
      author: "Sandra K.",
      town: "Ninety Six, SC",
      service: "Gravel Driveway & Culvert",
      rating: 5,
      datePublished: "2026-10-03",
      quote:
        "Every big rain used to wash ruts right down our driveway. They swapped our crushed culvert, crowned the gravel properly, and it has held solid through three heavy downpours."
    },
    {
      author: "Dale R.",
      town: "Greenwood, SC",
      service: "Shop Pad Grading",
      rating: 5,
      datePublished: "2026-11-18",
      quote:
        "Our concrete guy actually commented on how dead-level the 30x40 shop pad was before pouring. Showed up when they said they would and charged the exact quote."
    }
  ]
};
