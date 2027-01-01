/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Prospect: Moton's Car Care — Greenwood, SC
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
    text: "Unlisted spec concept prepared for Moton's Car Care by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20Moton%27s%20Car%20Care"
      },
      { label: "(864) 508-7427", href: "tel:+18645087427" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Moton's Car Care",
  shortName: "Moton's Car Care",
  tradeCategory: "Hand Car Wash & Full Auto Detailing",
  tagline:
    "Careful hand washing, interior extraction, and full auto detailing on Bypass 25 NE in Greenwood, SC.",
  description:
    "Hand car washing, full interior and exterior auto detailing, deep carpet and upholstery extraction, wax protection, and SUV or work-truck packages on Bypass 25 NE serving Greenwood, Hodges, Ninety Six, Coronaca, and Lake Greenwood, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/motons-car-care/",
  priceRange: "$$",

  phoneDisplay: "(864) 227-1028",
  phoneE164: "+18642271028",
  smsPrefill:
    "Hi Moton's Car Care, I'd like to ask about pricing and availability for a hand wash or full auto detail in Greenwood.",
  email: "appointments@motonscarcare.example",

  address: {
    streetAddress: "921 Bypass 25 NE",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Sat 8:00 AM – 5:00 PM · Sun Closed",
    schemaDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    opens: "08:00",
    closes: "17:00"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Warm Chamois Ivory + Deep Espresso + Burnished Amber CTA)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F8F6F1",        // Warm chamois-ivory background
    surfaceAlt: "#EFEBE1",     // Soft linen alternating section surface
    ink: "#1A1714",            // Deep espresso-charcoal primary text
    inkMuted: "#524B43",       // Warm umber-slate secondary text
    structuralDark: "#221D18", // Deep oil-rubbed bronze footer & mobile sticky bar
    accent: "#7C4700",         // Burnished amber-bronze primary CTA
    accentHover: "#5C3400",    // Deepened amber hover state
    border: "#D6CEC0"          // Calm hairline divider tone
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Hand Car Wash & Full Auto Detailing in Greenwood, SC",
    subheadline:
      "We hand wash daily drivers, work trucks, and family SUVs and handle full interior and exterior detailing right on Bypass 25 NE—with careful attention to every seat, vent, and paint panel.",
    primaryCtaLabel: "Call (864) 227-1028",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "4.7★ on Google (63 reviews) · Hand Wash & Full Auto Detailing"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "4.7",
    reviewCount: 63,
    items: [
      "4.7★ Rated on Google (63 Reviews)",
      "Hand Wash & Full Interior / Exterior Detailing",
      "Open Mon–Sat, 8:00 AM – 5:00 PM",
      "Located on Bypass 25 NE in Greenwood, SC"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Do",
    subcopy:
      "Thorough hand washing and interior-to-exterior detailing built for Upstate red clay, spring pollen, and everyday miles."
  },
  services: [
    {
      title: "Full Interior & Exterior Auto Detailing",
      summary:
        "Complete top-to-bottom cleaning that pairs a careful hand wash and wax with thorough vacuuming, steam-cleaned panels, dressed trim, and streak-free glass."
    },
    {
      title: "Hand Car & Work-Truck Washing",
      summary:
        "Scratch-safe hand washing, wheel and wheel-well cleaning, and chamois drying that lifts road grime, bugs, and red-clay splatter without automated brushes."
    },
    {
      title: "Deep Carpet & Upholstery Extraction",
      summary:
        "Hot-water extraction and stain treatment pull ground-in dirt, coffee spills, and pet hair out of cloth seats, floor mats, and trunk carpets."
    },
    {
      title: "Paint Decontamination & Wax Protection",
      summary:
        "Gentle bug, tar, and tree-sap removal followed by hand-applied wax protection to restore depth and shield clear coat from Carolina sun and pollen."
    },
    {
      title: "SUV & Full-Size Pickup Packages",
      summary:
        "Dedicated wash and detail packages sized for third-row family SUVs, crew-cab pickups, bed rails, and heavy-use weekend tow rigs."
    },
    {
      title: "Fleet & Daily-Driver Wash Care",
      summary:
        "Dependable recurring hand washes and cab cleanouts that keep local business vans, service trucks, and commuter cars looking sharp every week."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Work Around Greenwood",
    subcopy: "Typical hand washes, interior extractions, and full detailing jobs completed at our Bypass 25 NE shop."
  },
  projects: [
    {
      town: "Greenwood, SC",
      caption:
        "Full interior and exterior detail on a three-row family SUV—carpet extraction, leather conditioning, and hand-applied wax.",
      image: "",
      alt: "Detailed family SUV interior and exterior in Greenwood, South Carolina",
      placeholderTitle: "Three-Row SUV Full Detail"
    },
    {
      town: "Lake Greenwood, SC",
      caption:
        "Crew-cab pickup hand-washed free of red-clay road film with wheel wells, door jambs, and cloth seats extracted clean.",
      image: "",
      alt: "Hand-washed crew-cab pickup truck near Lake Greenwood, South Carolina",
      placeholderTitle: "Crew-Cab Pickup Hand Wash & Extraction"
    },
    {
      town: "Ninety Six, SC",
      caption:
        "Daily-driver sedan prepped for trade-in with paint decontamination, tree-sap removal, and spotless glass inside and out.",
      image: "",
      alt: "Detailed daily-driver sedan with clean paint and glass in Ninety Six, South Carolina",
      placeholderTitle: "Daily-Driver Paint Decon & Wax"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Located right at 921 Bypass 25 NE in Greenwood, we welcome drivers from across Greenwood County and Lake Greenwood for drop-off details and careful hand washes."
  },
  serviceTowns: [
    "Greenwood",
    "Hodges",
    "Ninety Six",
    "Coronaca",
    "Lake Greenwood"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "Derrick B.",
      town: "Greenwood",
      service: "Full Interior & Exterior Detail",
      rating: 5,
      datePublished: "2026-09-22",
      quote:
        "Dropped off my crew-cab truck after months of red clay and jobsite dust. Every cupholder, floor mat, and wheel well came back spotless—easily the best hand detail in Greenwood."
    },
    {
      author: "Tanya W.",
      town: "Ninety Six",
      service: "Carpet & Upholstery Extraction",
      rating: 5,
      datePublished: "2026-10-15",
      quote:
        "With two kids and ball season, the back seats in our SUV were rough. Moton's pulled stains out of the carpet I thought were permanent and left the whole cabin smelling fresh."
    },
    {
      author: "Greg L.",
      town: "Lake Greenwood",
      service: "Hand Wash & Wax Protection",
      rating: 5,
      datePublished: "2026-11-08",
      quote:
        "I stopped taking my car through automatic tunnels years ago. They wash everything by hand, take their time on the trim and wheels, and the wax finish still beads water weeks later."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Get a Free Estimate",
    subcopy:
      "Leave your name, phone number, and your vehicle type or what it needs, and we will call or text you back during shop hours.",
    // Safe preview demo mode — swap with live endpoint only when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Detailing Estimate Request",
    submitLabel: "Send Estimate Request",
    privacyNote: "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
