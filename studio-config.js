/**
 * UPSTATE WEB STUDIO — AGENCY STOREFRONT CONFIG
 * =============================================
 * Edit ONLY this file to rename the studio, update contact numbers/email,
 * swap Formspree endpoints, update pricing, or add featured live demos.
 * Zero build step required — works directly on GitHub Pages & Cloudflare Pages.
 */

window.STUDIO_CONFIG = {
  /* -------------------------------------------------------------------------
   * 1. STUDIO IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  studioName: "Upstate Web Studio",
  shortName: "Upstate Web Studio",
  tagline: "Fast Local Websites That Ring Your Phone — Built in 48 Hours",
  description:
    "Mobile-first websites and free 48-hour live previews for local contractors, trades, and Main Street businesses from Greenwood County to Greenville Metro, SC.",
  corridor: "Greenwood County to Greenville Metro, SC",
  siteUrl: "https://levi-adams.github.io/upstate-web-studio/",
  githubPagesBaseUrl: "https://levi-adams.github.io/upstate-web-studio",

  // Replace with your live business phone & email before public outreach
  phoneDisplay: "(864) 555-0140",
  phoneE164: "+18645550140",
  smsPrefill:
    "Hi, I'd like a free 48-hour live website preview for my Upstate SC business.",
  email: "hello@upstatewebstudio.example",
  hours: "Mon–Sat: 8:00 AM – 6:00 PM",
  baseLocation: "Greenwood & Greenville Corridor, SC",

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Engineered for WCAG AA+ Contrast)
   * ------------------------------------------------------------------------- */
  brandColors: {
    primary: "#1B3A52",        // Steel navy (secondary buttons & anchors)
    primaryDark: "#0F1F2E",    // Deep slate (header, hero & footer)
    accent: "#B44C12",         // Warm Upstate terracotta (5.27:1 with white text)
    accentHover: "#923B0C",    // Darker terracotta hover (7.19:1 with white text)
    goldHighlight: "#F4B942",  // High-contrast warm gold on dark surfaces
    surface: "#F8F7F4",        // Warm limestone off-white
    surfaceAlt: "#EFECE6",     // Subtle alternating section background
    ink: "#12181F",            // Primary dark charcoal copy
    inkMuted: "#424D57"        // Secondary copy (> 7.4:1 on light backgrounds)
  },

  /* -------------------------------------------------------------------------
   * 3. HERO COPY & OUTCOMES
   * ------------------------------------------------------------------------- */
  hero: {
    eyebrow: "Serving Greenwood County to Greenville Metro, SC",
    headline: "Get More Calls & Booked Jobs—Live Custom Preview in 48 Hours, Zero DIY Headaches",
    subheadline:
      "We build plainspoken, fast-loading websites for Upstate SC contractors and Main Street businesses. See your own business name, towns, and reviews live on your phone before you spend a dollar.",
    primaryCtaLabel: "Request Free 48-Hour Preview",
    secondaryCtaLabel: "Open Live Contractor Demo",
    secondaryCtaHref: "./templates/trades/",
    bullets: [
      "See a real working preview for your business in 48 hours—no deposit required",
      "Built for mobile callers first: sticky Call & Text bar + instant quote form",
      "You keep your .com domain; we handle hosting, updates, and edits for you"
    ],
    summaryCardTitle: "Built to Win Local Google Maps Clicks",
    summaryMetrics: [
      { value: "48 Hrs", label: "Custom live preview link sent right to your phone" },
      { value: "< 1 Sec", label: "Zero-bloat static mobile load on cellular data" },
      { value: "5 Blocks", label: "Call/SMS bar, quote form, trust strip, photos & map" }
    ]
  },

  /* -------------------------------------------------------------------------
   * 4. LIVE DEMO SHOWCASE (Relative Paths for GitHub Pages / Cloudflare Pages)
   * ------------------------------------------------------------------------- */
  demosSection: {
    eyebrow: "See What Your Customers Will Experience",
    headline: "Test-Drive a Live Upstate SC Contractor Site",
    subcopy:
      "Every preview is built on our proven 5-block local conversion layout—tested at 375px mobile width so homeowners can call, text photos, or request an estimate in seconds."
  },
  featuredDemo: {
    badge: "Live Interactive Demo — Trades & Home Services",
    title: "Lakelands Grading & Land Clearing",
    location: "Greenwood County, SC",
    url: "./templates/trades/",
    ctaLabel: "Open Live Contractor Demo",
    summary:
      "Realistic demo for a Greenwood County grading, land-clearing, and forestry mulching crew serving Hodges, Ninety Six, Abbeville, and Laurens.",
    highlights: [
      "Sticky mobile Click-to-Call & Text-for-Quote bar pinned at thumb reach",
      "Above-the-fold Instant Quote form with one-tap service pre-fill",
      "Before & After project cards + dynamic service-area hub map",
      "Valid LocalBusiness Google schema & sub-second static load speed"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. HOW IT WORKS (3 STEPS)
   * ------------------------------------------------------------------------- */
  processSection: {
    eyebrow: "Simple 3-Step Process",
    headline: "From First Text to Live Website Without Lifting a Finger",
    subcopy:
      "No long questionnaires, no confusing logins, and no DIY drag-and-drop editors to fight after a 10-hour workday."
  },
  howItWorks: [
    {
      step: "01",
      title: "48-Hour Live Preview",
      description:
        "Send us your business name, town, and services. Within 48 hours we text you a working preview link populated with your real towns, services, and reviews so you can test it on your own phone."
    },
    {
      step: "02",
      title: "Custom Launch",
      description:
        "Like what you see? We drop in your real job photos, wire the Instant Quote form directly to your phone and email, and connect your .com domain on ultra-fast, maintenance-free hosting."
    },
    {
      step: "03",
      title: "Hands-Off Monthly Care",
      description:
        "Hosting, SSL security, uptime, seasonal offers, new project photos, and text-in edits are all handled for you. Just text us a photo from the job site and we post it."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. TRANSPARENT PRICING & FOUNDING GREENWOOD OFFER
   * ------------------------------------------------------------------------- */
  pricingSection: {
    eyebrow: "Straightforward Local Pricing",
    headline: "Pick the Plan That Fits Your Shop—No Surprise Agency Retainers",
    subcopy:
      "You always keep full ownership of your .com domain. Start with a free 48-hour live preview before choosing a plan."
  },
  foundingOffer: {
    badge: "Founding Greenwood County Case-Study Offer • 2 Spots Available",
    price: "$450 Setup + $99/mo",
    summary:
      "Reserved for our first 2 Greenwood County businesses in exchange for a short honest testimonial and portfolio showcase rights. Full Local Presence build included.",
    ctaLabel: "Claim a Founding Greenwood Spot",
    planValue: "Founding Greenwood Case-Study ($450 + $99/mo)"
  },
  pricingTiers: [
    {
      id: "local-presence",
      name: "Local Presence",
      recommended: false,
      setupPrice: "$650 setup",
      monthlyPrice: "+ $99/mo",
      altOption: "",
      summary:
        "Everything a local shop or crew needs to look sharp on Google Maps and turn mobile searches into direct calls.",
      features: [
        "Custom mobile-first site built with all 5 local conversion blocks",
        "Sticky mobile Click-to-Call & SMS bar + Instant Quote form",
        "LocalBusiness Google schema & fast static hosting included",
        "Hands-off monthly care, SSL security & quick text-in updates"
      ],
      ctaLabel: "Preview for Local Presence",
      planValue: "Local Presence ($650 + $99/mo)"
    },
    {
      id: "growth-lead-engine",
      name: "Growth Lead Engine",
      recommended: true,
      badge: "Most Popular",
      setupPrice: "$950 setup",
      monthlyPrice: "+ $125/mo",
      altOption: "Or $0 down + $225/mo on a 12-month agreement",
      summary:
        "Built for busy Upstate trades ready to capture higher-ticket estimates across neighboring towns without paying big upfront cash.",
      features: [
        "Everything in Local Presence, expanded for multi-town Upstate coverage",
        "Before/After project photo showcase & customer review conversion strip",
        "Service-specific quote routing & priority monthly photo/copy swaps",
        "Zero-down monthly option available to preserve cash flow"
      ],
      ctaLabel: "Preview for Growth Lead Engine",
      planValue: "Growth Lead Engine ($950 + $125/mo or $0 down)"
    },
    {
      id: "ai-receptionist-pro",
      name: "AI Receptionist Pro",
      recommended: false,
      setupPrice: "$1,450 setup",
      monthlyPrice: "+ $249/mo",
      altOption: "",
      summary:
        "For crews that cannot answer every ring on a noisy job site—capture missed calls and qualify new estimates automatically.",
      features: [
        "Everything in Growth Lead Engine with full conversion tracking",
        "Instant missed-call text-back so leads stop calling the next listing",
        "Automated estimate intake & calendar follow-up while you work",
        "Dedicated priority support and ongoing conversion tuning"
      ],
      ctaLabel: "Preview for AI Receptionist Pro",
      planValue: "AI Receptionist Pro ($1,450 + $249/mo)"
    }
  ],

  /* -------------------------------------------------------------------------
   * 7. FREE 48-HOUR PREVIEW INTAKE FORM
   * ------------------------------------------------------------------------- */
  form: {
    eyebrow: "Zero Risk • Zero Obligation",
    title: "Request Your Free Live Preview",
    subtitle:
      "Tell us your business name, town, and trade. We will build a real mobile preview and text you the link within 48 hours.",
    // Swap with your real Formspree or Resend webhook URL when going live
    endpoint: "https://formspree.io/f/YOUR_STUDIO_FORM_ID",
    method: "POST",
    subjectPrefix: "Free 48-Hour Preview Request",
    submitLabel: "Request My Free 48-Hour Preview",
    privacyNote:
      "No spam, no credit card, and no obligation. Goes straight to Levi in Upstate SC.",
    industries: [
      "Grading, Land Clearing & Excavation",
      "Roofing, Gutters & Exteriors",
      "HVAC, Plumbing & Electrical",
      "Landscaping, Tree Service & Fencing",
      "Concrete, Paving & Pressure Washing",
      "Main Street Retail or Local Dining",
      "Local Professional Service",
      "Other Local Upstate Business"
    ]
  }
};
