# Upstate SC Web Studio — Project Status & Handoff (`STATUS.md`)

Last Updated: 2026-12-27
Stage: Phase 1 — "5-Second Local Clarity" Design-System Upgrade & Skill Pipeline Verified

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── GEMINI.md
├── STATUS.md
├── index.html
├── studio-styles.css
├── studio-config.js
├── .agent/
│   └── skills/
│       └── impeccable/
│           ├── SKILL.md
│           ├── reference/       (distill.md, clarify.md, polish.md, craft-floor.md, ...)
│           └── scripts/
├── .agents/
│   └── skills/
│       ├── frontend-design/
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
│   │   └── site-config.js
│   ├── retail-dining/           (.gitkeep — pending)
│   └── professional/            (.gitkeep — pending)
├── previews/                    (.gitkeep — 60-min spec demos for outreach)
└── clients/                     (.gitkeep — production builds for active retainers)
```

## 2. What Was Just Built / Changed
- **Installed Top 3 Open-Source Web Design Skills & Wired Pipeline:** Installed `frontend-design` (`.agents/skills/frontend-design/`), `impeccable` (`.agent/skills/impeccable/`), and `web-design-guidelines` (`.agents/skills/web-design-guidelines/`), and permanently codified the Mandatory 3-Step Design Skill Pipeline + **5-Second Local Clarity** rules into `GEMINI.md` and `.agents/skills/spec-site/SKILL.md`.
- **Redesigned Flagship Contractor Template (`templates/trades/`):** Rebuilt `index.html`, `styles.css`, and `site-config.js` around a calm, grounded Piedmont Limestone aesthetic (`Bitter` + `Source Sans 3`, `#F5F3EC` / `#EBE7DC` surfaces, `#9E4208` accent reserved strictly for primary CTAs). Cut visual density in half: single-focus 5-Second Hero (1 headline, 1 plain sentence, 2 buttons, 1 subtle trust line—zero inline form clutter), calm single-line trust bar, open 6-service grid without per-card button spam, airy 3-card Recent Work gallery with 1-line town + job captions, plainspoken `"Towns We Serve"` list + 3 neighbor quotes (replacing the radar SVG diagram), dedicated 3-field bottom `"Get a Free On-Site Estimate"` form, sticky mobile Call/Text bar, and valid `LocalBusiness` JSON-LD.
- **Redesigned Root Agency Storefront (`index.html`, `studio-styles.css`, `studio-config.js`):** Rebuilt the Upstate Web Studio homepage around a calm Blue-Ridge Editorial aesthetic (`Fraunces` + `Source Sans 3`, `#F5F7F8` / `#EAEFF2` cool paper surfaces, `#A63A14` primary CTA accent). Stripped out SaaS stat grids, eyebrow capsules, fake-phone CSS widgets, and nested card chrome in favor of a 5-Second Editorial Hero, clean one-click Live Contractor Sample section (`./templates/trades/`), open 3-step How It Works flow, easy-to-compare 3-tier pricing (`Local Presence`, `Growth Lead Engine` `$950 + $125/mo` or `$0 down + $225/mo`, `AI Receptionist Pro`) + calm Founding Greenwood County line (`2 spots at $450 + $99/mo`), and a 3-field bottom preview request form.
- **Verified Live Across Desktop (`1440x900`) & Mobile (`375x812`):** Browser QA confirmed `0` console errors, `0px` horizontal overflow, `100%` of interactive controls `>= 44px` (`23/23` on `/`, `18/18` on `/templates/trades/`), `96px` desktop / `64px` mobile vertical section breathing room, `37px+` mobile footer clearance above sticky bars, and `100%` WCAG AA+ contrast compliance (`6.49:1` minimum across primary CTAs; `6.62:1–17.55:1` across body/muted text).

## 3. Known Visual or Code Gaps
- **Studio Contact & Form Endpoint Placeholders (`studio-config.js`):** Root storefront still uses demo phone `(864) 555-0140`, email `hello@upstatewebstudio.example`, and Formspree placeholder `https://formspree.io/f/YOUR_STUDIO_FORM_ID` (safe demo mode). Swap with live contact details and Formspree/Resend endpoint before public outreach.
- **Trades Template Demo Placeholders (`templates/trades/site-config.js`):** The 3 Recent Work items leave `image: ""` (rendering calm editorial photo placeholders until `.webp` job photos are added under `./assets/`), and `phoneE164` / `form.endpoint` use demo placeholders until cloned for a real prospect or client.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded (`.gitkeep`) and ready to be built using the new 5-Second Local Clarity design system.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Push to GitHub & Enable GitHub Pages (or Cloudflare Pages):** Publish the repository so `/` serves the calm editorial Upstate Web Studio storefront, `./templates/trades/` serves the live contractor sample, and every `/spec-site` build gets an instant shareable mobile URL at `https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/`.
2. **Generate First 2–3 Greenwood County Spec Previews via `/spec-site`:** Pick local Greenwood, Hodges, or Ninety Six contractors with 15+ Google reviews and a weak/missing mobile site, run `/spec-site` to spin up clean 5-Second Local Clarity previews in `previews/<business-slug>/`, and pitch the 2 Founding Case-Study spots (`$450 + $99/mo`).
3. **Build `templates/retail-dining/` & `templates/professional/`:** Apply the `frontend-design` -> `impeccable` (`distill` + `clarify` + `polish`) -> `web-design-guidelines` pipeline to build calm, high-converting starter templates for Uptown Greenwood Main Street retail/dining and local professional services.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Install `frontend-design`, `impeccable`, and `web-design-guidelines` skills and wire 5-Second Local Clarity rules
- [x] Complete, distill, and mobile-test `templates/trades/` at 375px viewport width
- [x] Build and distill root agency storefront (`index.html`, `studio-styles.css`, `studio-config.js`) and `/spec-site` preview-factory skill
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
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _https://levi-adams.github.io/upstate-web-studio/templates/trades/_ | _Founding ($450 + $99/mo)_ | _5-Second Clarity Verified_ |
