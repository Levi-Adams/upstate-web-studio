/**
 * GREENWOOD SITE CO. — AGENCY STOREFRONT CONFIG (5-SECOND LOCAL CLARITY)
 * ======================================================================
 * Edit ONLY this file to update contact numbers/email, swap Formspree
 * endpoints, adjust pricing, or update the featured live contractor sample.
 * Zero build step required — works directly on Cloudflare Pages & GitHub Pages.
 */

window.STUDIO_CONFIG = {
  /* -------------------------------------------------------------------------
   * 1. STUDIO IDENTITY, LOGO MARK & CONTACT
   * ------------------------------------------------------------------------- */
  studioName: "Greenwood Site Co.",
  founderName: "Levi Adams",
  founderEmail: "levi@greenwoodsiteco.com",
  email: "hello@greenwoodsiteco.com",
  themeName: "Emerald & Ivory",
  tagline: "Plainspoken, fast-loading local websites built from Greenwood to Greenville, SC.",
  description:
    "Mobile-first websites and free 48-hour live previews for local contractors, trades, and Main Street businesses from Greenwood County to Greenville Metro, SC.",
  corridor: "Greenwood County to Greenville Metro, SC",
  siteUrl: "https://greenwoodsiteco.com/",
  previewBaseUrl: "https://greenwoodsiteco.com",
  githubPagesBaseUrl: "https://greenwoodsiteco.com",

  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M6 27V15a10 10 0 0 1 18.66-5l-3.64 2.1A5.8 5.8 0 0 0 10.2 15v7.8h11.6v-3.6H16v-3.7h10V27H6Z" fill="currentColor"/></svg>',

  // Official Greenwood Site Co. direct phone & SMS line
  phoneDisplay: "(864) 508-7427",
  phoneE164: "+18645087427",
  smsPrefill:
    "Hi Levi, I'd like a free 48-hour live website preview for my Upstate SC business.",
  hours: "Mon–Sat, 8:00 AM – 6:00 PM",

  /* -------------------------------------------------------------------------
   * 2. BRAND PALETTE (Emerald & Ivory — WCAG AAA Body + Reserved Emerald CTA)
   *    Primary accent is reserved STRICTLY for primary CTAs.
   * ------------------------------------------------------------------------- */
  brandColors: {
    surface: "#F7F6F1",        // Warm ivory paper background
    surfaceAlt: "#EFECE3",     // Soft linen-stone alternating section surface
    card: "#FFFFFF",           // Crisp white card surface
    ink: "#111A15",            // Deep pine-charcoal primary text (16.41:1 AAA)
    inkMuted: "#3B4840",       // Emerald-slate secondary text (8.87:1 AAA)
    structuralDark: "#0D2018", // Deep forest-emerald dark stage, footer & mobile bar
    accent: "#166534",         // Emerald primary CTA (7.13:1 AAA with white text)
    accentHover: "#115029",    // Deeper emerald hover state (9.25:1 AAA)
    accentInk: "#FFFFFF",      // Crisp white primary CTA button ink
    interactive: "#166534",    // Interactive text-link hover accent
    border: "#D6D3C7"          // Calm warm hairline divider tone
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
   * 4B. SAMPLE CONCEPT DEMOS & 5-ACT STORY COPY
   *     Public storefront cards link ONLY to fictional concept demos (or
   *     explicitly consented clients/ case studies) — never unlisted previews/.
   * ------------------------------------------------------------------------- */
  livePreviews: [
    {
      id: "lakelands-grading",
      title: "Lakelands Grading & Land Clearing",
      town: "Sample Concept Demo · Greenwood County",
      url: "./templates/trades/",
      summary:
        "Grading, land clearing & forestry mulching with a thumb-reach Call/SMS bar and 3-field estimate form.",
      ctaLabel: "Open Concept Demo",
      careBadge: "Fast Hosting",
      swatch: ["#F5F3EC", "#16291F", "#9E4208"]
    },
    {
      id: "piedmont-brick-wash",
      title: "Piedmont Brick & Wash Co.",
      town: "Sample Concept Demo · Brick & Mortar Palette",
      url: "./demos/piedmont-brick-wash/",
      summary:
        "Exterior house washing, brick patios, concrete driveways & window cleaning in warm chalk-mortar tones.",
      ctaLabel: "Open Concept Demo",
      careBadge: "SSL & Backups",
      swatch: ["#F8F6F2", "#211D1A", "#82292F"]
    },
    {
      id: "lakefront-softwash",
      title: "Lakefront Softwash & Exterior",
      town: "Sample Concept Demo · Harbor-Teal Palette",
      url: "./demos/lakefront-softwash/",
      summary:
        "Low-pressure roof soft washing, screened porches, pool surrounds & stone patios in oyster-mist tones.",
      ctaLabel: "Open Concept Demo",
      careBadge: "Local SEO",
      swatch: ["#F1F5F6", "#13262F", "#175867"]
    }
  ],

  storyActs: {
    hero: "Scroll along—watch us draft a sub-second site.",
    act1: "Old, slow sites send local calls straight to competitors.",
    act2: "Hand-drafted code—zero bloated drag-and-drop builders.",
    act3: "Built thumb-first for homeowners standing in the yard.",
    act4: "Sample concept demos, fast hosting, and same-week edits.",
    act5: "Drop your shop name—preview hits your phone in 48 hours.",
    easterEgg: "Hand-coded in Greenwood, SC—no templates, no fluff.",
    careBadges: ["Fast Hosting", "SSL & Backups", "Same-Week Edits", "Local SEO"]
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
    // Live Greenwood Site Co. Formspree production endpoint
    endpoint: "https://formspree.io/f/xoewygwl",
    method: "POST",
    subjectPrefix: "Free 48-Hour Preview Request",
    submitLabel: "Send My Free Preview Request",
    privacyNote: "No credit card, no spam, and zero obligation."
  }
};
