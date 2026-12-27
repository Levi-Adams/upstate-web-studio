# Upstate SC Web Studio — Project Status & Handoff (`STATUS.md`)

Last Updated: 2026-12-27
Stage: Phase 1 — Agency Storefront, Dynamic SVG Map & `/spec-site` Preview Factory Verified

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── GEMINI.md
├── STATUS.md
├── index.html
├── studio-styles.css
├── studio-config.js
├── .agents/
│   └── skills/
│       └── spec-site/
│           └── SKILL.md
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
- **Root Agency Storefront (`index.html`, `studio-styles.css`, `studio-config.js`):** Built a zero-build public agency homepage at the workspace root ready for direct GitHub Pages or Cloudflare Pages hosting. All studio branding (`studioName`, tagline, phone/SMS, email, corridor, Formspree endpoint with safe demo fallback, featured `./templates/trades/` demo link, 3-step process, Founding Greenwood County 2-spot offer, and 3 pricing tiers) is centralized in `studio-config.js`. Verified on `1440x900` desktop and `375x812` mobile (`0` console errors, `0px` horizontal overflow, `26/26` interactive controls `>= 44px`, `14/14` WCAG AA+ contrast pairs with `13/14` AAA, and working relative navigation to `./templates/trades/`).
- **Dynamic Hub-and-Spoke SVG Service-Area Map (`templates/trades/index.html`):** Resolved the hardcoded Greenwood County SVG map gap. `#service-area-map` now binds its center hub pill dynamically to `SITE_CONFIG.primaryCity` and generates outer spoke pins and clamped pill labels from `SITE_CONFIG.serviceTowns` (handling 4–8 towns cleanly with zero text clipping). Verified live with Greenville Metro towns (`Greenville`, `Simpsonville`, `Mauldin`, `Greer`, `Taylors`, `Fountain Inn`, `Travelers Rest` — `0` clipped, `0` overlaps at `1440x900` and `375x812`) and restored to the Greenwood County default demo config (`Greenwood`, `Hodges`, `Ninety Six`, `Abbeville`, `Laurens`, `Ware Shoals`, `Coronaca`, `Troy` — `0` clipped, `0` overlaps).
- **Reusable `/spec-site` Workspace Skill (`.agents/skills/spec-site/SKILL.md`):** Created a repeatable Antigravity workspace skill triggered via `/spec-site` (with valid YAML frontmatter and negative triggers). Supply a local business's name, town, niche, phone, services, or Google Maps notes to automatically:
  1. Clone the matching `templates/<niche>/` folder into `previews/<business-slug>/`.
  2. Tailor `previews/<business-slug>/site-config.js` with plainspoken Upstate SC copy, neighbor towns for the dynamic SVG map, WCAG AA+ colors, services, and reviews.
  3. Log the prospect row and live GitHub Pages URL (`https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/`) in `STATUS.md` Section 6 and output ready-to-send SMS and 20-second walk-in outreach scripts.
- **Master Contractor Template (`templates/trades/`):** Zero-build static contractor template (`index.html`, `styles.css`, `site-config.js`) implementing all 5 conversion blocks from `GEMINI.md` plus dynamic `LocalBusiness` JSON-LD schema.

## 3. Known Visual or Code Gaps
- **Studio Contact & Form Endpoint Placeholders (`studio-config.js`):** Root storefront currently uses fictional demo phone `(864) 555-0140`, email `hello@upstatewebstudio.example`, and Formspree placeholder `https://formspree.io/f/YOUR_STUDIO_FORM_ID` (safe demo mode). Replace with your live business contact info and Formspree/Resend endpoint before public outreach.
- **Trades Template Demo Placeholders (`templates/trades/site-config.js`):** The 4 Before/After cards leave `beforeImage`/`afterImage` blank (rendering styled WebP-ready comparison panels), and `form.endpoint` / `phoneE164` use demo placeholders until cloned and customized for a prospect or client.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded (`.gitkeep`) but not built yet; `/spec-site` falls back to `templates/trades/` if invoked for those niches until built.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Push to GitHub & Enable GitHub Pages (or Cloudflare Pages):** Publish the repository so `/` serves the live Upstate Web Studio storefront, `./templates/trades/` serves the interactive contractor demo, and every new `/spec-site` folder gets an instant live URL at `https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/`.
2. **Generate First 2–3 Real Greenwood County Spec Previews via `/spec-site`:** Audit local Greenwood/Hodges/Ninety Six contractors on Google Maps (15+ reviews, missing or broken mobile site) and run `/spec-site` to spin up tailored previews in `previews/<business-slug>/` and text owners their live links for the 2 Founding Case-Study spots (`$450 + $99/mo`).
3. **Build `templates/retail-dining/` & `templates/professional/`:** Extend the zero-build `site-config.js` + dynamic SVG map engine for Uptown Greenwood Main Street dining/retail (hours, menu/catalog highlights, directions/order bar) and local professional services.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Complete and mobile-test `templates/trades/` at 375px viewport width (including dynamic hub-and-spoke SVG map)
- [x] Build root agency storefront (`index.html`, `studio-styles.css`, `studio-config.js`) and `/spec-site` preview-factory skill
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
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _https://levi-adams.github.io/upstate-web-studio/templates/trades/_ | _Founding ($450 + $99/mo)_ | _Master Template Verified_ |
