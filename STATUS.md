# Upstate SC Web Studio — Project Status & Handoff (`STATUS.md`)

Last Updated: 2026-12-27
Stage: Phase 1 — Core Trades Engine Built & Mobile-Verified at 375px

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── GEMINI.md
├── STATUS.md
├── templates/
│   ├── trades/
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── site-config.js
│   ├── retail-dining/   (.gitkeep — pending)
│   └── professional/    (.gitkeep — pending)
├── previews/            (.gitkeep — 60-min spec demos for outreach)
└── clients/             (.gitkeep — production builds for active retainers)
```

## 2. What Was Just Built / Changed
- **Repository hygiene & scaffolding:** Added `.gitignore` (`.DS_Store`, `Thumbs.db`, `.env`, `.env.*`, `node_modules/`, `private/`) and ensured `templates/trades/`, `templates/retail-dining/`, `templates/professional/`, `previews/`, and `clients/` exist and are tracked cleanly in Git.
- **Flagship Master Contractor Template (`templates/trades/`):** Built a zero-build, zero-dependency static contractor site (`index.html`, `styles.css`, `site-config.js`) ready to drop directly onto GitHub Pages or Cloudflare Pages from any folder or subpath, pre-populated with realistic Greenwood County demo data (**Lakelands Grading & Land Clearing**).
- **All 5 Required Conversion Blocks Verified (Desktop `1440x900` & Mobile `375x812`):**
  1. Sticky mobile Click-to-Call (`tel:`) & Text-for-Quote (`sms:`) bar pinned at bottom on `< 768px` (`48px` tap targets, `33.85px` footer clearance).
  2. High-contrast hero naming the exact service + Upstate SC towns served alongside an above-the-fold Instant Quote intake form (Formspree/Resend-ready with honeypot spam guard and safe preview demo mode).
  3. Local Trust Strip (Google rating summary, SC Licensed & `$2M` Insured badge, 14+ years local ownership, same-day callback guarantee).
  4. Responsive 4-card Before/After Project Photo Grid (WebP-ready frames with automatic `<img>` swap) + 6 Core Services grid with one-tap "Quote This Service" form pre-fill.
  5. Custom inline SVG Greenwood County / Lakelands Service-Area Map + town coverage pills, 3 real-style local homeowner reviews, footer contact details, and dynamically injected `schema.org/LocalBusiness` JSON-LD in `<head>`.
- **How `templates/trades/site-config.js` Works (<15-Minute Clone Pattern):**
  - Copy `templates/trades/` into `previews/<business-slug>/` (or `clients/<business-slug>/`).
  - Edit only `window.SITE_CONFIG` inside `site-config.js`: business identity, `phoneDisplay`/`phoneE164`/`smsPrefill`, `primaryCity`, `serviceTowns`, `brandColors` (synced to CSS custom properties), `trust` metrics, `hero` copy, `form.endpoint`, `projects` (4 Before/After cards), `services` (6 core services), and `reviews` (3 quotes).
  - On load, `index.html` automatically binds all copy, `tel:`/`sms:` links, brand CSS variables, dropdown options, form behavior, and the `LocalBusiness` JSON-LD `<script>` in `<head>` with zero build step.

## 3. Known Visual or Code Gaps
- **Demo Photography Placeholders:** The 4 Before/After project cards in `templates/trades/site-config.js` currently leave `beforeImage` and `afterImage` blank so they display styled WebP-ready comparison panels; real `.webp` project photos should be added under `./assets/` when cloning for a live prospect or client.
- **Placeholder Form Endpoint & Demo Phone:** `form.endpoint` defaults to `https://formspree.io/f/YOUR_FORM_ID` (runs in safe preview demo mode with accessible confirmation + call/text fallback) and `phoneE164` uses fictional `+18645550192` — swap both before deploying to `clients/`.
- **Service-Area SVG Map Labels:** The inline SVG Lakelands hub map in `templates/trades/index.html` is tuned for Greenwood County + neighbor towns (`Hodges`, `Ninety Six`, `Abbeville`, `Laurens`, `Ware Shoals`, `Coronaca`, `Troy`); Greenville Metro clones will want the SVG town labels updated to match their target corridor.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded but not built yet.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Build `templates/retail-dining/` & `templates/professional/`:** Reuse the zero-build `site-config.js` architecture and 5-block conversion flow adapted for Uptown Greenwood / Main Street dining & retail (hours, signature menu/catalog highlights, directions/call/order bar) and local professional services.
2. **Connect Repository to Cloudflare Pages or GitHub Pages:** Push the repo (now protected by `.gitignore`) and configure instant static preview deploys so every `previews/<business-slug>/` folder gets a live shareable mobile URL in seconds.
3. **Spin Up First Greenwood Spec Preview (`previews/<business-slug>/`):** Pick a real Greenwood County contractor with 15+ Google reviews and a missing/broken mobile site, clone `templates/trades/`, swap `site-config.js` (plus real project photos if available), and send the live preview link.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Complete and mobile-test `templates/trades/` at 375px viewport width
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
- [ ] Build simple studio showcase page featuring the 2 live Greenwood client case studies and mobile speed scores
- [ ] Audit 30 high-ticket trades in Simpsonville, Mauldin, Fountain Inn, Greer, Travelers Rest, and Greenville
- [ ] Send 5 personalized 60-second screen-capture video previews per day comparing the prospect's new live demo against their top local competitor
- [ ] Close first full-rate Greenville Metro client ($950 setup + $125/mo Growth Lead Engine or $225/mo Zero-Down)

## 6. Active Preview & Client Pipeline
| Business Slug | Town / Market | Niche | Folder Path | Live Preview URL | Offer Pitched | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _ready for Pages_ | _Founding ($450 + $99/mo)_ | _Master Template Verified_ |
