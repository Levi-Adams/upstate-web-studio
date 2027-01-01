# Greenwood Site Co. — Project Status & Handoff (`STATUS.md`)

Last Updated: 2027-01-01
Stage: Phase 1 — Live on `greenwoodsiteco.com` + 5-Act Interactive Draftsman Scroll Showcase + 6/10 Lakelands Spec Previews Ready (`beales-pressure-washing`, `coastal-softwash`, `timberlake-automotive`, `motons-car-care`, `tvt-salvage`, `blue-heaven-small-engine`)

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── CNAME
├── GEMINI.md
├── STATUS.md
├── robots.txt
├── favicon.svg
├── index.html
├── studio-styles.css
├── studio-config.js
├── studio-motion.js
├── js/
│   └── stickman-story.js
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
├── demos/
│   ├── piedmont-brick-wash/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   └── lakefront-softwash/
│       ├── index.html
│       ├── styles.css
│       ├── site-config.js
│       └── trades-motion.js
├── previews/
│   ├── .gitkeep
│   ├── beales-pressure-washing/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   ├── blue-heaven-small-engine/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   ├── coastal-softwash/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   ├── motons-car-care/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   ├── timberlake-automotive/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── site-config.js
│   │   └── trades-motion.js
│   └── tvt-salvage/
│       ├── index.html
│       ├── styles.css
│       ├── site-config.js
│       └── trades-motion.js
└── clients/                        (.gitkeep — production builds for active retainers)
```

## 2. What Was Just Built / Changed
- **Shared `templates/trades/styles.css` Polish & Propagation (`templates/trades/styles.css`, `demos/*/styles.css`, `previews/*/styles.css`):** Replaced hardcoded frosted header and mobile sticky bar RGBA backdrops with palette-aware `color-mix(in srgb, var(--color-surface) 78%, transparent)` and `color-mix(in srgb, var(--color-structural-dark) 92%, transparent)` (preserving solid `prefers-reduced-transparency` / `prefers-contrast` fallbacks), made `::selection`, `.work-photo`, and form placeholders palette-adaptive, and refined 375px sticky-header brand typography/flex wrapping (`white-space: normal; text-wrap: balance; text-overflow: clip;`) so 30+ character names like *Blue Heaven Small Engine Repair* and *Beale's Pressure Washing LLC* render cleanly with zero ellipsis clipping. Propagated byte-identically to both `demos/*` and all 6 `previews/*`.
- **4 New Lakelands Private Spec Previews — Batch Expanded to 6/10 (`previews/timberlake-automotive/`, `previews/motons-car-care/`, `previews/tvt-salvage/`, `previews/blue-heaven-small-engine/`):** Cloned the polished `templates/trades/` master into 4 isolated private previews with distinct WCAG AAA palettes, 4-layer privacy protections (`robots.txt`, static `noindex, nofollow`, `emitSchema: false` / `0` JSON-LD tags, and visible **Private Website Preview** banner citing `hello@greenwoodsiteco.com` & `(864) 508-7427`), safe demo-mode forms (`YOUR_FORM_ID`), and `.example` emails. Verified live at `375×812` mobile and `1280×800` desktop (`0` console errors, `0px` horizontal overflow, unclipped 375px headers, `48px` sticky Call/SMS tap targets, visible `:focus-visible` outlines, and `0` unconsented business references on `index.html` / `studio-config.js`):
  - **Timberlake Automotive (`previews/timberlake-automotive/`):** `1413 Hwy 72 W, Greenwood, SC 29649`, `(864) 971-3076`, `5.0★ (151 reviews)`, Mon–Fri `8:00 AM – 5:30 PM`, *Shop Limestone & Heritage Cobalt* (`#F6F7F8` / `#1D4E89`).
  - **Moton's Car Care (`previews/motons-car-care/`):** `921 Bypass 25 NE, Greenwood, SC 29649`, `(864) 227-1028`, `4.7★ (63 reviews)`, Mon–Sat `8:00 AM – 5:00 PM`, *Warm Alabaster & Burnished Saddlery Bronze* (`#F8F6F1` / `#7C4700`).
  - **TVT Salvage & 24/7 Towing (`previews/tvt-salvage/`):** `219 Old Calhoun Falls Rd, Abbeville, SC 29620` (`TVT SALVAGE LLC`), `(864) 447-7439`, `4.9★ (194 reviews)`, Open 24 Hours, *Warm Slate Parchment & Deep Forged Rust* (`#F6F5F2` / `#9A3412`).
  - **Blue Heaven Small Engine Repair (`previews/blue-heaven-small-engine/`):** `5379 SC-252, Ware Shoals, SC 29692`, `(864) 247-8211`, `5.0★ (16 reviews)`, Mon–Sat `9:00 AM – 6:00 PM`, *Field Parchment & Blue-Ridge Indigo* (`#F5F6F9` / `#283E78`).
- **Google Voice Business Phone Cutover (`studio-config.js`, `index.html`, `GEMINI.md`, `STATUS.md`, `.agents/skills/spec-site/SKILL.md`, `previews/beales-pressure-washing/*`, `previews/coastal-softwash/*`):** Cut over Greenwood Site Co.'s active phone/SMS line from the old pending number to the active Google Voice line **`(864) 508-7427` (`+18645087427`)** across all config, static HTML, JSON-LD, Private Website Preview removal banners, workspace docs, and `/spec-site` outreach scripts while keeping fictional `555` numbers in `templates/` and `demos/` and all 4-layer preview protections untouched.
- **Portfolio / Private-Preview Separation, Fictional Concept Demos & Consent Hardening (`robots.txt`, `demos/*`, `previews/*`, `templates/trades/*`, `index.html`, `studio-config.js`, `GEMINI.md`, `.agents/skills/spec-site/SKILL.md`):**
  - **2 Fictional Clickable Concept Demos (`demos/piedmont-brick-wash/`, `demos/lakefront-softwash/`):** Cloned `templates/trades/` into two non-indexed public concept demos preserving the exact Sun-Washed Chalk Mortar & Historic Kiln-Brick (`#F8F6F2` / `#82292F`) and Oyster Mist & Mineral Harbor-Teal (`#F1F5F6` / `#175867`) palettes with 100% fictional names, addresses, `555` phones (`(864) 555-0148`, `(864) 555-0173`), `.example` emails, sample neighbor quotes, safe demo-mode forms, static `noindex, nofollow`, `emitSchema: false`, and a calm **Sample Concept Demo** top banner.
  - **Clean Root Storefront (`index.html`, `studio-config.js`):** Removed all references and links to unconsented real businesses (`Beale's Pressure Washing LLC`, `Coastal Softwash`, `./previews/*`). Updated `#proof`, header nav (`Sample Demos`), and footer links to showcase the 3 clearly labeled **Sample Concept Demos** (`./templates/trades/`, `./demos/piedmont-brick-wash/`, `./demos/lakefront-softwash/`) while keeping all Act IV draftsman zipline hooks and live production endpoints (`(864) 508-7427`, `hello@greenwoodsiteco.com`, `levi@greenwoodsiteco.com`, `https://formspree.io/f/xoewygwl`) intact.
  - **4-Layer Hardening on `/previews/*` (`robots.txt`, `previews/beales-pressure-washing/`, `previews/coastal-softwash/`, `templates/trades/`):** Added root `robots.txt` (`Disallow: /previews/`, `/demos/`, `/templates/`, `Allow: /$`), static `<meta name="robots" content="noindex, nofollow">`, strict `emitSchema: false` `LocalBusiness` JSON-LD suppression across all non-production builds, and a high-contrast **Private Website Preview** banner with direct owner removal links (`hello@greenwoodsiteco.com` · `(864) 508-7427`).
  - **Permanent Governance (`GEMINI.md`, `.agents/skills/spec-site/SKILL.md`):** Locked portfolio separation, zero unconsented storefront listings, 4-layer preview hardening, and `clients/` production graduation rules permanently into workspace rules and the `/spec-site` skill.
- **Pacing, Sticky Scroll Runways & Scaled-Up Draftsman Showcase (`index.html`, `js/stickman-story.js`, `studio-styles.css`, `studio-motion.js`):** Upgraded the 5-act scroll-driven draftsman story for calm, weighty trackpad/wheel viewing and unmistakable visual presence while keeping zero-build static HTML/CSS/JS, Emerald & Ivory brand tokens, and all live endpoints (`(864) 508-7427`, `hello@greenwoodsiteco.com`, `levi@greenwoodsiteco.com`, `https://formspree.io/f/xoewygwl`, and all 3 `livePreviews`):
  - **1.55× Scaled Articulated Rig & Props:** Enlarged `#stickman-actor svg` to **`148×198`** on Desktop (`>= 1024px`), **`118×158`** on Mobile (`< 1024px`), and **`96×136`** for `?motion=reduce` `.static-draftsman-slot` poses (`viewBox="-52 -122 104 139"`), with boosted `3.0` stroke weight, articulated knee/elbow joint markers, bolder emerald visor cap, enlarged Act II drafting stylus, upgraded Act IV double-sheave pulley trolley riding directly on the emerald zipline wire, and scaled `116×164` (`96×136` mobile) Greenwood `G`-arch flag.
  - **Extended Sticky Scroll Runways + Zero-Drift Viewport Sync:** Added `html.js-motion:not(.is-story-reduced)` CSS `position: sticky` runways (`210vh–235vh` Desktop / `155vh–170vh` Mobile) on `#problem`, `#craft`, `#speed`, and `#proof` paired with a `position: fixed` viewport-space stage (`#story-track-svg`, `#stickman-actor`, `#story-callout`) sampling live batched `getBoundingClientRect()` prop anchors every frame for `0.0px` drift during pinned dwell.
  - **3-Phase Choreography & Weighty Cinema Scrubbing:** Structured each interactive act into **Arrive (~20%) -> Dwell & Perform (~58%) -> Depart (~22%)**, driven by GSAP `ScrollTrigger` `fromTo(0 -> maxScroll)` with damped **`scrub: 1.65` (Desktop) / `1.2` (Mobile)** and ~50% calmer stride cadence (`gaitPhase` capped against high-frequency leg flutter).
  - **Verified in Live Browser:** Passed Desktop (`1440×900` + `1120×900` post-scroll resize), Mobile (`390×844`), realistic `350px` wheel-increment sticky dwell checks across Acts I–IV, header anchor jumps (`#craft`, `#proof`, `#pricing`, `#preview`), `#stickman-hitbox` wave Easter egg, Formspree empty-submit inline validation, and `?motion=reduce` compact fallback (`5604px` vs `11022px` animated) with **`0` console errors** and **`0px` horizontal overflow**.
- **5-Act Interactive Draftsman Scroll Showcase (`index.html`, `js/stickman-story.js`, `studio-styles.css`, `studio-config.js`, `studio-motion.js`):** Initial architecture introducing the zero-build GSAP Core (`3.12.7`) + `ScrollTrigger` + `MotionPathPlugin` 5-act draftsman story across `#problem`, `#craft`, `#speed`, `#proof`/`#pricing`, and `#preview`.
- **First 2 Greenwood County `/spec-site` Previews (`previews/beales-pressure-washing/site-config.js`, `previews/coastal-softwash/site-config.js`):** Cloned `templates/trades/` (keeping `index.html`, `styles.css`, and `trades-motion.js` byte-identical) and configured two distinct, WCAG AAA/AA+ verified spec sites tested at `375px` mobile and `1280px` desktop (`0px` horizontal overflow, `0` console errors, `48px` sticky mobile Call/SMS tap targets, visible `3px` `:focus-visible` outlines, valid `LocalBusiness` JSON-LD, and safe demo-mode form submission):
  - **Beale's Pressure Washing LLC (`previews/beales-pressure-washing/site-config.js`):** Configured for `501 Center St, Greenwood, SC 29649`, `(864) 993-9862` (`+18649939862`), `5.0★ (143 reviews)`, `Open 24 Hours` (7-day schema), 6 exterior wash & interior/exterior window services, `["Greenwood", "Abbeville", "Hodges", "Ninety Six", "Ware Shoals"]`, and a Sun-Washed Chalk Mortar & Historic Kiln-Brick palette (`#F8F6F2` / `#EFECE5` surfaces, `#1C1917` ink `16.20:1`, `#57504A` muted ink `7.34:1`, `#211D1A` cast-iron dark `16.73:1`, `#82292F` / `#661E23` CTA `9.10:1` / `11.83:1`).
  - **Coastal Softwash (`previews/coastal-softwash/site-config.js`):** Configured for `419 Rivers Run, Greenwood, SC 29649`, `(864) 554-6317` (`+18645546317`), `5.0★ (45 reviews)`, `Mon–Fri 8:00 AM – 7:00 PM · Sat 9:00 AM – 6:00 PM · Sun Closed`, 6 soft wash, Lake Greenwood exterior, roof/gutter, & pool/firepit services, `["Greenwood", "Lake Greenwood", "Ninety Six", "Hodges", "Waterloo"]`, and a Coastal-Neutral Oyster Mist & Mineral Harbor-Teal palette (`#F1F5F6` / `#E3ECEE` surfaces, `#122026` ink `15.18:1`, `#3E525B` muted ink `7.47:1`, `#13262F` harbor-slate dark `15.60:1`, `#175867` / `#10434F` CTA `7.99:1` / `10.84:1`).
- **Live Domain & HTTPS Verification (`CNAME`, `https://greenwoodsiteco.com/`):** Verified live HTTP 200 production deployment on `https://greenwoodsiteco.com/` serving the **Greenwood Site Co.** storefront, `(864) 508-7427` direct line, and live Formspree intake.
- **Production Phone & Live Formspree Lead Capture (`studio-config.js`, `index.html`, `.agents/skills/spec-site/SKILL.md`):** Replaced all remaining root storefront contact and form placeholders with live production endpoints (`phoneDisplay: "(864) 508-7427"`, `phoneE164: "+18645087427"`, `form.endpoint: "https://formspree.io/f/xoewygwl"`), switched `#preview-form` to live JSON `POST` (`Accept: application/json`) with accessible `tel:+18645087427` / `hello@greenwoodsiteco.com` error recovery (keeping `templates/trades/` isolated in safe demo mode), and updated `/spec-site` SMS & walk-in outreach scripts with `Levi · Greenwood Site Co.` and `(864) 508-7427`.
- **Official Studio Brand Rollout (`Greenwood Site Co.` · *Emerald & Ivory*):** Replaced placeholder studio branding across `studio-config.js`, `index.html`, `studio-styles.css`, `studio-motion.js`, `favicon.svg`, `templates/trades/*`, `.agents/skills/spec-site/SKILL.md`, and `GEMINI.md`, and deleted the temporary `brand-lab.html` evaluation utility:
  - **Identity, Domain & Founder Handles (`studio-config.js`, `index.html`):** Configured `studioName: "Greenwood Site Co."`, `siteUrl: "https://greenwoodsiteco.com/"`, `email: "hello@greenwoodsiteco.com"`, `founderName: "Levi Adams"`, and `founderEmail: "levi@greenwoodsiteco.com"`, wired into the header, footer contact block, and `ProfessionalService` JSON-LD schema.
  - **Architectural `G`-Arch Vector Mark (`favicon.svg`, `index.html`, `studio-styles.css`):** Added standalone squircle `favicon.svg` (`#0D2018` + `#F7F6F1` `G`-arch) plus inline `24×24` header and `22×22` footer `currentColor` `<svg viewBox="0 0 32 32">` lockups with zero layout shift.
  - **Emerald & Ivory Editorial Palette (`studio-config.js`, `studio-styles.css`):** Applied `#F7F6F1` surface, `#EFECE3` alternating surface, `#FFFFFF` cards, `#111A15` primary ink (`16.41:1` AAA), `#3B4840` muted ink (`8.87:1` AAA), `#0D2018` deep forest-emerald Dark Demo Stage / footer / mobile sticky bar, `#166534` reserved primary CTA (`7.13:1` AAA with `#FFFFFF` ink, `#115029` hover), and `#D6D3C7` warm hairlines—eliminating all legacy cool-blue RGBA/hex values.
- **Trades Template & `/spec-site` Preview Factory Alignment (`templates/trades/site-config.js`, `.agents/skills/spec-site/SKILL.md`):** Updated preview URLs and SMS outreach scripts to `https://greenwoodsiteco.com/previews/<business-slug>/` (`Levi with Greenwood Site Co.`) while preserving *Lakelands Grading & Land Clearing*'s distinct Piedmont Limestone + Red-Clay contractor palette.

## 3. Known Visual or Code Gaps
- **Spec Previews in Safe Demo Mode (`previews/beales-pressure-washing/`, `previews/coastal-softwash/`, `previews/timberlake-automotive/`, `previews/motons-car-care/`, `previews/tvt-salvage/`, `previews/blue-heaven-small-engine/`):** All 6 outreach previews intentionally retain safe demo form endpoints (`https://formspree.io/f/YOUR_FORM_ID` — `0` external network POSTs during owner test-submits), `.example` placeholder emails, and 3 calm editorial Recent Work photo placeholders (`image: ""`) until client sign-off and real `.webp` job photos are supplied.
- **Root Storefront Production Status (`studio-config.js`, `index.html`):** Zero contact or form placeholders remain on the root **Greenwood Site Co.** storefront—brand identity, SVG mark, `(864) 508-7427` (`+18645087427`) Call/SMS links, `hello@greenwoodsiteco.com` / `levi@greenwoodsiteco.com` emails, and `https://formspree.io/f/xoewygwl` live JSON `POST` submission are fully wired on `https://greenwoodsiteco.com/`.
- **Trades Master Template Demo Defaults (`templates/trades/site-config.js`):** Intentionally kept in safe preview demo mode (`phoneDisplay: "(864) 555-0192"`, `form.endpoint: "https://formspree.io/f/YOUR_FORM_ID"`, and 3 Recent Work editorial photo placeholders) for clean `/spec-site` cloning.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded (`.gitkeep`) and ready to be built using the 4-step 5-Second Local Clarity + fluid motion pipeline.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Deploy All 6 `previews/*` to GitHub Pages on `greenwoodsiteco.com` & Launch Outreach:** Push all 6 ready Lakelands previews (`beales-pressure-washing`, `coastal-softwash`, `timberlake-automotive`, `motons-car-care`, `tvt-salvage`, `blue-heaven-small-engine`) to GitHub Pages so every preview URL resolves on `https://greenwoodsiteco.com/previews/<slug>/`, then send SMS / walk-in outreach from `(864) 508-7427` pitching the 2 Founding Case-Study spots (`$450 + $99/mo`).
2. **Generate Remaining 4 Lakelands Spec Previews via `/spec-site` (6/10 -> 10/10):** Audit and build the final 4 custom local previews across Greenwood, Hodges, Ninety Six, Abbeville, and Ware Shoals (15+ Google reviews, missing or broken mobile site) to complete the 10-preview Lakelands outreach batch.
3. **Build `templates/retail-dining/` & `templates/professional/`:** Apply the 4-step pipeline (`frontend-design` -> `impeccable` -> `web-design-guidelines` -> `apple-design` + `gsap-scrolltrigger`) to create zero-build starter templates for Uptown Greenwood Main Street retail/dining and local professional services.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Install `frontend-design`, `impeccable`, `web-design-guidelines`, `apple-design`, and `gsap-scrolltrigger` skills
- [x] Complete, distill, animate, and mobile-test `templates/trades/` at 375px viewport width
- [x] Build, distill, and animate root agency storefront (`index.html`, `studio-styles.css`, `studio-config.js`, `studio-motion.js`) and `/spec-site` preview-factory skill
- [x] Roll out official **Greenwood Site Co.** (*Emerald & Ivory*) brand identity, `(864) 508-7427` direct line, and live Formspree endpoint (`https://formspree.io/f/xoewygwl`)
- [ ] Complete `templates/retail-dining/` and `templates/professional/`
- [x] Connect GitHub repository to Cloudflare Pages or GitHub Pages on `greenwoodsiteco.com` for instant preview URLs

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
_Lakelands Outreach Batch Progress: **6/10** private previews ready (`previews/*`)._

| Business Slug | Town / Market | Niche | Folder Path | Live Preview URL | Offer Pitched | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _https://greenwoodsiteco.com/templates/trades/_ | _Founding ($450 + $99/mo)_ | _5-Second Clarity + Fluid Motion Verified_ |
| `beales-pressure-washing` | Greenwood, SC | Pressure Washing & Window Cleaning | `previews/beales-pressure-washing/` | `https://greenwoodsiteco.com/previews/beales-pressure-washing/` | Founding ($450 + $99/mo) | Preview Ready |
| `coastal-softwash` | Greenwood, SC | Soft Washing & Pressure Washing | `previews/coastal-softwash/` | `https://greenwoodsiteco.com/previews/coastal-softwash/` | Founding ($450 + $99/mo) | Preview Ready |
| `timberlake-automotive` | Greenwood, SC | Auto & Light-Truck Repair | `previews/timberlake-automotive/` | `https://greenwoodsiteco.com/previews/timberlake-automotive/` | Founding ($450 + $99/mo) | Preview Ready |
| `motons-car-care` | Greenwood, SC | Hand Car Wash & Auto Detailing | `previews/motons-car-care/` | `https://greenwoodsiteco.com/previews/motons-car-care/` | Founding ($450 + $99/mo) | Preview Ready |
| `tvt-salvage` | Abbeville, SC | 24/7 Towing, Recovery & Salvage | `previews/tvt-salvage/` | `https://greenwoodsiteco.com/previews/tvt-salvage/` | Founding ($450 + $99/mo) | Preview Ready |
| `blue-heaven-small-engine` | Ware Shoals, SC | Lawn Mower & Small Engine Repair | `previews/blue-heaven-small-engine/` | `https://greenwoodsiteco.com/previews/blue-heaven-small-engine/` | Founding ($450 + $99/mo) | Preview Ready |
