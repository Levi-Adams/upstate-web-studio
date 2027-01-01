/**
 * GREENWOOD SITE CO. — SPEC PREVIEW CONFIG (5-SECOND LOCAL CLARITY)
 * =================================================================
 * Prospect: Timberlake Automotive — Greenwood, SC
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
    text: "Unlisted spec concept prepared for Timberlake Automotive by Greenwood Site Co. Not an official website or client endorsement. Owner? Request changes or immediate removal:",
    links: [
      {
        label: "hello@greenwoodsiteco.com",
        href: "mailto:hello@greenwoodsiteco.com?subject=Preview%20Request%20%E2%80%94%20Timberlake%20Automotive"
      },
      { label: "(864) 508-7427", href: "tel:+18645087427" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 1. BUSINESS IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  businessName: "Timberlake Automotive",
  shortName: "Timberlake Automotive",
  tradeCategory: "Auto & Light-Truck Repair, Diagnostics, Brakes & Tires",
  tagline:
    "Honest auto repair, diagnostics, brakes, alignments, and tire service in Greenwood, SC.",
  description:
    "Complete auto and light-truck repair, computer diagnostics, wheel alignments, flat tire repair, brakes, suspension, and oil changes at 1413 Hwy 72 W in Greenwood, SC.",
  siteUrl: "https://greenwoodsiteco.com/previews/timberlake-automotive/",
  priceRange: "$$",

  phoneDisplay: "(864) 971-3076",
  phoneE164: "+18649713076",
  smsPrefill:
    "Hi Timberlake Automotive, I'd like to schedule service or get an estimate for my vehicle in Greenwood.",
  email: "service@timberlakeautomotive.example",

  address: {
    streetAddress: "1413 Hwy 72 W",
    city: "Greenwood",
    state: "SC",
    postalCode: "29649",
    country: "US",
    county: "Greenwood County"
  },

  hours: {
    display: "Mon–Fri 8:00 AM – 5:30 PM · Sat–Sun Closed",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:30"
  },

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Clean Shop Steel + Deep Slate + Classic Shop Blue CTA)
   *    Primary accent is reserved STRICTLY for primary Call / Submit CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F6F7F8",
    surfaceAlt: "#ECEFF2",
    ink: "#131820",
    inkMuted: "#465160",
    structuralDark: "#151E2B",
    accent: "#1D4E89",
    accentHover: "#153B68",
    border: "#CDD4DC"
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND HERO (Single Focus: 1 Headline, 1 Sentence, 2 Buttons, 1 Trust Line)
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Honest Auto & Light-Truck Repair in Greenwood, SC",
    subheadline:
      "From check-engine diagnostics and brake jobs to alignments, flat tire repairs, and routine oil changes, we keep Greenwood County drivers safely on the road with straightforward estimates.",
    primaryCtaLabel: "Call (864) 971-3076",
    secondaryCtaLabel: "Get a Free Estimate",
    trustLine: "5.0★ on Google (151 reviews) · Honest Local Auto & Truck Care"
  },

  /* -------------------------------------------------------------------------
   * 4. CALM SINGLE-LINE TRUST BAR
   * ------------------------------------------------------------------------- */
  trust: {
    ratingValue: "5.0",
    reviewCount: 151,
    items: [
      "5.0★ Rated on Google (151 Reviews)",
      "Conveniently Located on Hwy 72 W in Greenwood",
      "Full Auto, Light-Truck, Brake & Tire Service",
      "Open Mon–Fri, 8:00 AM – 5:30 PM"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. CORE SERVICES (6 Clean Items — Zero Per-Card Button Clutter)
   * ------------------------------------------------------------------------- */
  servicesSection: {
    headline: "What We Service",
    subcopy:
      "Practical mechanical care for daily commuters, family SUVs, and local work trucks—explained clearly before any wrench turns."
  },
  services: [
    {
      title: "Complete Auto & Light-Truck Repair",
      summary:
        "Thorough mechanical repairs for domestic and import cars, SUVs, and light-duty pickups with clear, honest quotes upfront."
    },
    {
      title: "Computer Diagnostics & Check-Engine Service",
      summary:
        "Accurate scan-tool testing and hands-on troubleshooting to pinpoint check-engine lights, sensors, and drivability issues the first time."
    },
    {
      title: "Wheel Alignment & Tire Rotation",
      summary:
        "Precision alignments and regular tire rotations that keep your steering straight, your ride smooth, and your tread wearing evenly."
    },
    {
      title: "Flat Tire Repair & Mounting",
      summary:
        "Dependable puncture repairs, valve-stem replacements, and new tire mounting and balancing to get you safely back on the road."
    },
    {
      title: "Brake & Suspension Service",
      summary:
        "Brake pads, rotors, calipers, shocks, struts, and steering components inspected and serviced for confident stopping and handling."
    },
    {
      title: "Oil Changes & Preventive Maintenance",
      summary:
        "Routine oil and filter changes, fluid checks, belts, hoses, and batteries to help your vehicle stay reliable mile after mile."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. RECENT WORK GALLERY (3 Airy Cards with 1-Line Town + Job Captions)
   *    Drop `.webp` photos into `./assets/` and set `image` when ready.
   * ------------------------------------------------------------------------- */
  projectsSection: {
    headline: "Recent Shop Work Around Greenwood",
    subcopy:
      "Examples of everyday diagnostic, brake, alignment, and maintenance jobs handled in our bays."
  },
  projects: [
    {
      town: "Greenwood, SC",
      caption:
        "Front and rear brake pad and rotor replacement with a full brake-fluid check on a daily commuter SUV.",
      image: "",
      alt: "Brake pad and rotor service in Greenwood, South Carolina",
      placeholderTitle: "Complete Brake & Rotor Service"
    },
    {
      town: "Abbeville, SC",
      caption:
        "Check-engine diagnostic scan, ignition coil replacement, and road test on a half-ton work truck.",
      image: "",
      alt: "Computer diagnostics and engine repair for an Abbeville, SC pickup truck",
      placeholderTitle: "Check-Engine Diagnostics & Repair"
    },
    {
      town: "Ninety Six, SC",
      caption:
        "Four-wheel alignment, tire rotation, and flat puncture repair to eliminate highway pull and uneven tread wear.",
      image: "",
      alt: "Wheel alignment and tire service for a Ninety Six, SC driver",
      placeholderTitle: "Wheel Alignment & Tire Service"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. PLAIN-TEXT SERVICE AREA ("TOWNS WE SERVE")
   * ------------------------------------------------------------------------- */
  primaryCity: "Greenwood, SC",
  serviceArea: {
    headline: "Towns We Serve",
    subcopy:
      "Located at 1413 Hwy 72 W in Greenwood, our shop serves drivers from across Greenwood County and neighboring Lakelands towns Monday through Friday."
  },
  serviceTowns: [
    "Greenwood",
    "Abbeville",
    "Hodges",
    "Ninety Six",
    "Bradley"
  ],

  /* -------------------------------------------------------------------------
   * 8. CUSTOMER REVIEWS (3 Real-Style Neighbor Quotes)
   * ------------------------------------------------------------------------- */
  reviewsSection: {
    headline: "What Neighbors Say"
  },
  reviews: [
    {
      author: "David M.",
      town: "Greenwood",
      service: "Check-Engine Diagnostics",
      rating: 5,
      datePublished: "2026-09-18",
      quote:
        "My check-engine light came on right before a trip out of town. They tracked down the actual sensor issue instead of guessing at parts, showed me what failed, and had my truck running right the same afternoon."
    },
    {
      author: "Brenda S.",
      town: "Abbeville",
      service: "Brakes & Alignment",
      rating: 5,
      datePublished: "2026-10-22",
      quote:
        "It is hard to find an auto shop where you feel zero pressure. Timberlake walked me through what my brakes needed now and what could wait, gave a fair price, and my car drives straight as an arrow."
    },
    {
      author: "Keith L.",
      town: "Hodges",
      service: "Flat Tire & Oil Change",
      rating: 5,
      datePublished: "2026-11-15",
      quote:
        "Picked up a nail on Highway 72 and stopped in for a flat repair and overdue oil change. Friendly folks, clean shop, and they got me back on the road without trying to upsell anything I did not need."
    }
  ],

  /* -------------------------------------------------------------------------
   * 9. DEDICATED 3-FIELD BOTTOM QUOTE FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Request an Estimate or Appointment",
    subcopy:
      "Leave your name, phone number, and a quick note about your vehicle, and we will call or text you back during shop hours.",
    // Safe preview demo mode — swap with live endpoint only when moving to `clients/`
    endpoint: "https://formspree.io/f/YOUR_FORM_ID",
    method: "POST",
    subjectPrefix: "New Service Request",
    submitLabel: "Send Service Request",
    privacyNote:
      "Preview mode only — no messages are sent externally until approved and launched by the business owner."
  }
};
