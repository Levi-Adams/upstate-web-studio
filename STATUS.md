# Upstate SC Web Studio — Project Status & Handoff (`STATUS.md`)

Last Updated: 2026-12-27
Stage: Phase 1 — "5-Second Local Clarity" + Apple-Caliber Scroll Choreography Verified

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── GEMINI.md
├── STATUS.md
├── index.html
├── studio-styles.css
├── studio-config.js
├── studio-motion.js
├── .agent/
│   └── skills/
│       └── impeccable/
│           ├── SKILL.md
│           ├── reference/          (distill.md, clarify.md, polish.md, craft-floor.md, ...)
│           └── scripts/
├── .agents/
│   └── skills/
│       ├── apple-design/
│       │   └── SKILL.md
│       ├── frontend-design/
│       │   └── SKILL.md
│       ├── gsap-core/
│       │   └── SKILL.md
│       ├── gsap-scrolltrigger/
│       │   └── SKILL.md
│       ├── spec-site/
│       │   └── SKILL.md
│       └── web-design-guidelines/
│           ├── SKILL.md
│           └── references/command.md
├── templates/
│   ├── trades/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   ├── retail-dining/              (.gitkeep — pending)
│   └── professional/               (.gitkeep — pending)
├── previews/                       (.gitkeep — 60-min spec demos for outreach)
└── clients/                        (.gitkeep — production builds for active retainers)
```

## 2. What Was Just Built / Changed
- **Installed Motion & Scroll-Choreography Skills + 4-Step Design Pipeline:** Installed `apple-design` (`.agents/skills/apple-design/`), `gsap-scrolltrigger` (`.agents/skills/gsap-scrolltrigger/`), and `gsap-core` (`.agents/skills/gsap-core/`), and codified Step 4 (**Fluid Scroll & Tactile Motion — Subtraction First**) into `GEMINI.md` and `.agents/skills/spec-site/SKILL.md`.
- **Root Storefront Apple-Caliber Scroll Choreography (`index.html`, `studio-styles.css`, `studio-motion.js`):** Preserved 100% of Session 3's zero-clutter Blue-Ridge Editorial layout (`Fraunces` + `Source Sans 3` on `#F5F7F8`, `#A63A14` CTA) while adding:
  - Translucent frosted sticky top bar (`backdrop-filter: blur(18px) saturate(180%)` with `prefers-reduced-transparency` solid fallback).
  - Scroll-scrubbed hero depth, coordinated `#demo` dark-slate editorial surface morph (`#121C26` bg, `11.6:1–17.3:1` WCAG AAA contrast, releasing back to `#F5F7F8` paper ahead of `#pricing`), and instant `:active` `scale(0.97)` press physics.
  - Desktop (`>= 900px`) pinned `Fraunces` typographic stage (`01 -> 02 -> 03` + 1-line takeaway, locked at `y = 108px` with zero nested cards or fake phone wireframes) via `gsap.matchMedia()`, degrading gracefully to non-trapping scroll reveals on mobile.
- **Flagship Trades Template Tactile & Scroll Polish (`templates/trades/index.html`, `styles.css`, `trades-motion.js`):** Preserved 100% of the uncluttered Piedmont Limestone layout (`Bitter` + `Source Sans 3` on `#F5F3EC`, `#9E4208` CTA) while adding a frosted sticky top bar, gentle hero scroll parallax, `ScrollTrigger.batch()` staggered reveals on the 6 services and 3 neighbor quotes, subtle `scale(1.05) -> scale(1)` aperture settling inside the 3 Recent Work frames, and tactile button press physics.
- **Full Desktop, Mobile & Reduced-Motion Browser Verification:** Verified `/` and `/templates/trades/` across `1440x900` desktop, `375x812` mobile, and reduced-motion (`prefers-reduced-motion: reduce` / `?motion=reduce`): `0` console errors, `0px` horizontal overflow, `0` elements stuck at `opacity: 0`, `100%` of interactive controls `>= 44px`, and `100%` WCAG AA+/AAA contrast.

## 3. Known Visual or Code Gaps
- **Studio Contact & Form Endpoint Placeholders (`studio-config.js`):** Root storefront still uses demo phone `(864) 555-0140`, email `hello@upstatewebstudio.example`, and Formspree placeholder `https://formspree.io/f/YOUR_STUDIO_FORM_ID` (safe demo mode). Swap with live contact details and Formspree/Resend endpoint before public outreach.
- **Trades Template Demo Placeholders (`templates/trades/site-config.js`):** The 3 Recent Work items leave `image: ""` (rendering calm editorial photo placeholders with `scale(1.05) -> scale(1)` framing until `.webp` job photos are added under `./assets/`), and `phoneE164` / `form.endpoint` use demo placeholders until cloned for a real prospect or client.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded (`.gitkeep`) and ready to be built using the 4-step 5-Second Local Clarity + fluid motion pipeline.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Push to GitHub & Enable GitHub Pages (or Cloudflare Pages):** Publish the repository so `/` serves the live Upstate Web Studio storefront, `./templates/trades/` serves the live contractor sample, and every `/spec-site` folder gets an instant shareable URL at `https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/`.
2. **Generate First 2–3 Greenwood County Spec Previews via `/spec-site`:** Pick local Greenwood, Hodges, or Ninety Six contractors with 15+ Google reviews and a missing/broken mobile site, run `/spec-site` to clone `templates/trades/` (including `trades-motion.js`), and pitch the 2 Founding Case-Study spots (`$450 + $99/mo`).
3. **Build `templates/retail-dining/` & `templates/professional/`:** Apply the 4-step pipeline (`frontend-design` -> `impeccable` -> `web-design-guidelines` -> `apple-design` + `gsap-scrolltrigger`) to create zero-build starter templates for Uptown Greenwood Main Street retail/dining and local professional services.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Install `frontend-design`, `impeccable`, `web-design-guidelines`, `apple-design`, and `gsap-scrolltrigger` skills
- [x] Complete, distill, animate, and mobile-test `templates/trades/` at 375px viewport width
- [x] Build, distill, and animate root agency storefront (`index.html`, `studio-styles.css`, `studio-config.js`, `studio-motion.js`) and `/spec-site` preview-factory skill
- [ ] Complete `templates/retail-dining/` and `templates/professional/`
- [ ] Connect GitHub repository to Cloudflare Pages or GitHub Pages for instant preview URLs

### Days 8–14: Greenwood & Lakelands Beachhead (Proof & First Cash)
- [ ] Audit 25 local businesses on Google Maps across Greenwood, Hodges, Ninety Six, Ware Shoals, and Abbeville (15+ reviews, missing or broken mobile site)
- [ ] Generate 10 custom live homepage previews in `previews/<slug>/`
- [ ] Walk in or text/call all 10 owners with their live preview link (zero-obligation walkthrough)
- [ ] Close Founding Client #1 ($450 setup + $99/mo or $0 down / $199/mo)
- [ ] Close Founding Client #2 ($450 setup + $99/mo or $0 down / $199/mo)

### Days 15–21: South Carolina LLC & Billing Setup
- [ ] File SC Articles of Organization (Form F0006, $110 statutory fee via SC Secretary of State online portal; $0 annual report fee)
- [ ] Register free federal EIN on IRS.gov and open fee-free business checking
- [ ] Check local municipal business license requirements and SCDOR MyDORWAY thresholds
- [ ] Configure Stripe payment links & automated monthly recurring billing subscriptions
- [ ] Finalize 1-page client service agreement (client retains `.com` domain ownership; studio retains template IP until 12-month subscription term completes)

### Days 22–30: Push Up US-25 Into Greenville Metro
- [ ] Update studio storefront with the 2 live Greenwood client case studies and mobile speed scores
- [ ] Audit 30 high-ticket trades in Simpsonville, Mauldin, Fountain Inn, Greer, Travelers Rest, and Greenville
- [ ] Send 5 personalized 60-second screen-capture video previews per day comparing the prospect's new live demo against their top local competitor
- [ ] Close first full-rate Greenville Metro client ($950 setup + $125/mo Growth Lead Engine or $225/mo Zero-Down)

## 6. Active Preview & Client Pipeline
| Business Slug | Town / Market | Niche | Folder Path | Live Preview URL | Offer Pitched | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _https://levi-adams.github.io/upstate-web-studio/templates/trades/_ | _Founding ($450 + $99/mo)_ | _5-Second Clarity + Fluid Motion Verified_ |
