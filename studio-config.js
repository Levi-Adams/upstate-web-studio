/**
 * UPSTATE WEB STUDIO — AGENCY STOREFRONT CONFIG (5-SECOND LOCAL CLARITY)
 * ======================================================================
 * Edit ONLY this file to rename the studio, update contact numbers/email,
 * swap Formspree endpoints, adjust pricing, or update the featured live sample.
 * Zero build step required — works directly on GitHub Pages & Cloudflare Pages.
 */

window.STUDIO_CONFIG = {
  /* -------------------------------------------------------------------------
   * 1. STUDIO IDENTITY & CONTACT
   * ------------------------------------------------------------------------- */
  studioName: "Upstate Web Studio",
  tagline: "Plainspoken, fast-loading local websites built from Greenwood to Greenville, SC.",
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
  hours: "Mon–Sat, 8:00 AM – 6:00 PM",

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Cool Blue-Ridge Paper + Reserved Brick-Copper CTA)
   *    Primary accent is reserved STRICTLY for primary CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F5F7F8",        // Cool Blue-Ridge paper background
    surfaceAlt: "#EAEFF2",     // Soft harbor mist alternating section surface
    ink: "#121A22",            // Deep slate primary text (17.1:1)
    inkMuted: "#414E5B",       // Slate-tinted secondary text (7.8:1 on surface)
    structuralDark: "#121C26", // Deep slate footer & mobile sticky bar
    accent: "#A63A14",         // Deep brick-copper CTA (6.35:1 with white text)
    accentHover: "#882E0E",    // Darker brick hover state (8.3:1 with white text)
    border: "#CFD8DF"          // Calm hairline divider tone
  },

  /* -------------------------------------------------------------------------
   * 3. 5-SECOND EDITORIAL HERO
   * ------------------------------------------------------------------------- */
  hero: {
    headline: "Get More Calls & Booked Jobs—Live Custom Preview in 48 Hours",
    subheadline:
      "We build fast, plainspoken websites for Upstate SC contractors and Main Street shops—and text you a working preview with your real name, towns, and reviews before you spend a dollar.",
    primaryCtaLabel: "Request Free 48-Hour Preview",
    secondaryCtaLabel: "Open Live Contractor Demo",
    secondaryCtaHref: "./templates/trades/",
    trustLine: "Built in Upstate SC · You keep your .com domain · Zero DIY headaches"
  },

  /* -------------------------------------------------------------------------
   * 4. LIVE CONTRACTOR SAMPLE SHOWCASE
   * ------------------------------------------------------------------------- */
  featuredDemo: {
    headline: "See a Live Upstate Contractor Sample",
    title: "Lakelands Grading & Land Clearing (Greenwood County Sample)",
    url: "./templates/trades/",
    ctaLabel: "Open Live Contractor Demo",
    summary:
      "Built for a homeowner standing in their yard on a phone: clear 5-second headline, thumb-reach Call and Text buttons, local towns served, neighbor reviews, and an effortless 3-field estimate form.",
    points: [
      "Loads in under a second on rural cellular coverage",
      "Thumb-reach Click-to-Call & Text-for-Quote mobile bar",
      "Valid Google LocalBusiness schema & zero WordPress maintenance"
    ]
  },

  /* -------------------------------------------------------------------------
   * 5. HOW IT WORKS (3 STEPS)
   * ------------------------------------------------------------------------- */
  processSection: {
    headline: "How It Works",
    subcopy: "No long questionnaires, no logins to remember, and no drag-and-drop builders to fight."
  },
  howItWorks: [
    {
      step: "1.",
      stageNum: "01",
      title: "48-Hour Live Preview",
      takeaway: "See your real business live on your phone before spending a dime.",
      description:
        "Tell us your business name, town, and trade. Within 48 hours we text you a live link tailored to your services and local towns so you can try it on your own phone."
    },
    {
      step: "2.",
      stageNum: "02",
      title: "Custom Launch",
      takeaway: "Launch on your .com with estimate leads wired straight to your phone.",
      description:
        "Approve the preview and we add your real job photos, wire estimate requests straight to your phone and email, and connect your .com domain."
    },
    {
      step: "3.",
      stageNum: "03",
      title: "Hands-Off Monthly Care",
      takeaway: "Text us job photos anytime—hosting and updates are handled for you.",
      description:
        "Hosting, security, new project photos, and copy updates are handled for you. Text us a photo from the job site and we put it live."
    }
  ],

  /* -------------------------------------------------------------------------
   * 6. STRAIGHTFORWARD 3-TIER PRICING + FOUNDING GREENWOOD NOTE
   * ------------------------------------------------------------------------- */
  pricingSection: {
    headline: "Straightforward Local Pricing",
    subcopy:
      "Start with a free 48-hour live preview before choosing a plan. You always keep full ownership of your .com domain."
  },
  pricingTiers: [
    {
      id: "local-presence",
      name: "Local Presence",
      recommended: false,
      priceLine: "$650 setup + $99/mo",
      altOption: "",
      summary:
        "Everything a local crew or Main Street shop needs to look trustworthy on Google Maps and turn visits into phone calls.",
      features: [
        "Custom mobile-first website with sticky Call & Text bar",
        "Effortless 3-field estimate form & Google LocalBusiness schema",
        "Fast hosting, SSL security & text-in monthly updates"
      ],
      ctaLabel: "Start with Free Preview",
      planNote: "Local Presence ($650 + $99/mo)"
    },
    {
      id: "growth-lead-engine",
      name: "Growth Lead Engine",
      recommended: true,
      label: "Most Popular",
      priceLine: "$950 setup + $125/mo",
      altOption: "Or $0 down + $225/mo (12-month plan)",
      summary:
        "Built for growing Upstate trades targeting multiple neighboring towns, with a zero-down option to protect cash flow.",
      features: [
        "Everything in Local Presence, tailored for multi-town coverage",
        "Recent Work photo gallery & neighbor review showcase",
        "Priority photo/copy updates & zero-down monthly option"
      ],
      ctaLabel: "Request Growth Preview",
      planNote: "Growth Lead Engine ($950 + $125/mo or $0 down)"
    },
    {
      id: "ai-receptionist-pro",
      name: "AI Receptionist Pro",
      recommended: false,
      priceLine: "$1,450 setup + $249/mo",
      altOption: "",
      summary:
        "For busy crews on noisy equipment—automatically text back missed callers so leads stop dialing the next listing.",
      features: [
        "Everything in Growth Lead Engine with lead tracking",
        "Instant missed-call text-back while you are on a job site",
        "Automated estimate intake & follow-up reminders"
      ],
      ctaLabel: "Start with Free Preview",
      planNote: "AI Receptionist Pro ($1,450 + $249/mo)"
    }
  ],
  foundingOffer: {
    lead: "Founding Greenwood County Case-Study Spots:",
    detail:
      "2 spots open at $450 setup + $99/mo for local Greenwood businesses in exchange for an honest testimonial and portfolio showcase rights.",
    ctaLabel: "Ask about a Founding spot",
    planNote: "Founding Greenwood Spot ($450 + $99/mo)"
  },

  /* -------------------------------------------------------------------------
   * 7. SUPER SIMPLE 3-FIELD PREVIEW REQUEST FORM
   * ------------------------------------------------------------------------- */
  form: {
    headline: "Request Your Free 48-Hour Preview",
    subcopy:
      "Leave your business name, phone number, and town. We will build a working mobile preview and text you the link within 48 hours.",
    // Swap with your real Formspree or Resend webhook URL when going live
    endpoint: "https://formspree.io/f/YOUR_STUDIO_FORM_ID",
    method: "POST",
    subjectPrefix: "Free 48-Hour Preview Request",
    submitLabel: "Send My Free Preview Request",
    privacyNote: "No credit card, no spam, and zero obligation."
  }
};
