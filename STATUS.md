# Greenwood Site Co. — Project Status & Handoff (`STATUS.md`)

Last Updated: 2026-12-27
Stage: Phase 1 — Production Storefront Live (`Greenwood Site Co.` · `(864) 485-9479` · Formspree Wired)

## 1. Current File Tree
```text
upstate-web-studio/
├── .gitignore
├── GEMINI.md
├── STATUS.md
├── favicon.svg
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
- **Production Phone & Live Formspree Lead Capture (`studio-config.js`, `index.html`, `.agents/skills/spec-site/SKILL.md`):** Replaced all remaining root storefront contact and form placeholders with live production endpoints (`phoneDisplay: "(864) 485-9479"`, `phoneE164: "+18644859479"`, `form.endpoint: "https://formspree.io/f/xoewygwl"`), switched `#preview-form` to live JSON `POST` (`Accept: application/json`) with accessible `tel:+18644859479` / `hello@greenwoodsiteco.com` error recovery (keeping `templates/trades/` isolated in safe demo mode), and updated `/spec-site` SMS & walk-in outreach scripts with `Levi · Greenwood Site Co.` and `(864) 485-9479`.
- **Official Studio Brand Rollout (`Greenwood Site Co.` · *Emerald & Ivory*):** Replaced placeholder studio branding across `studio-config.js`, `index.html`, `studio-styles.css`, `studio-motion.js`, `favicon.svg`, `templates/trades/*`, `.agents/skills/spec-site/SKILL.md`, and `GEMINI.md`, and deleted the temporary `brand-lab.html` evaluation utility:
  - **Identity, Domain & Founder Handles (`studio-config.js`, `index.html`):** Configured `studioName: "Greenwood Site Co."`, `siteUrl: "https://greenwoodsiteco.com/"`, `email: "hello@greenwoodsiteco.com"`, `founderName: "Levi Adams"`, and `founderEmail: "levi@greenwoodsiteco.com"`, wired into the header, footer contact block, and `ProfessionalService` JSON-LD schema.
  - **Architectural `G`-Arch Vector Mark (`favicon.svg`, `index.html`, `studio-styles.css`):** Added standalone squircle `favicon.svg` (`#0D2018` + `#F7F6F1` `G`-arch) plus inline `24×24` header and `22×22` footer `currentColor` `<svg viewBox="0 0 32 32">` lockups with zero layout shift.
  - **Emerald & Ivory Editorial Palette (`studio-config.js`, `studio-styles.css`):** Applied `#F7F6F1` surface, `#EFECE3` alternating surface, `#FFFFFF` cards, `#111A15` primary ink (`16.41:1` AAA), `#3B4840` muted ink (`8.87:1` AAA), `#0D2018` deep forest-emerald Dark Demo Stage / footer / mobile sticky bar, `#166534` reserved primary CTA (`7.13:1` AAA with `#FFFFFF` ink, `#115029` hover), and `#D6D3C7` warm hairlines—eliminating all legacy cool-blue RGBA/hex values.
- **Trades Template & `/spec-site` Preview Factory Alignment (`templates/trades/site-config.js`, `.agents/skills/spec-site/SKILL.md`):** Updated preview URLs and SMS outreach scripts to `https://greenwoodsiteco.com/previews/<business-slug>/` (`Levi with Greenwood Site Co.`) while preserving *Lakelands Grading & Land Clearing*'s distinct Piedmont Limestone + Red-Clay contractor palette.

## 3. Known Visual or Code Gaps
- **Root Storefront Production Status (`studio-config.js`, `index.html`):** Zero contact or form placeholders remain on the root **Greenwood Site Co.** storefront—brand identity, SVG mark, `(864) 485-9479` (`+18644859479`) Call/SMS links, `hello@greenwoodsiteco.com` / `levi@greenwoodsiteco.com` emails, and `https://formspree.io/f/xoewygwl` live JSON `POST` submission are fully wired.
- **Trades Template Demo Placeholders (`templates/trades/site-config.js`):** Intentionally kept in safe preview demo mode (`phoneDisplay: "(864) 555-0192"`, `form.endpoint: "https://formspree.io/f/YOUR_FORM_ID"`, and 3 Recent Work editorial photo placeholders) so contractor prospects can test-submit sample forms freely until cloned into `previews/<slug>/` or `clients/<slug>/`.
- **Remaining Niche Templates:** `templates/retail-dining/` and `templates/professional/` are scaffolded (`.gitkeep`) and ready to be built using the 4-step 5-Second Local Clarity + fluid motion pipeline.

## 4. Top 3 Next Priorities (Antigravity Queue)
1. **Publish Repository & Connect `greenwoodsiteco.com` DNS + Email Routing:** Push to GitHub and connect Cloudflare Pages or GitHub Pages to `https://greenwoodsiteco.com/` alongside `levi@greenwoodsiteco.com` and `hello@greenwoodsiteco.com` email routing.
2. **Generate First 2–3 Greenwood County Spec Previews via `/spec-site`:** Pick local Greenwood, Hodges, or Ninety Six contractors with 15+ Google reviews and a missing/broken mobile site, run `/spec-site` to clone `templates/trades/`, and text/walk in using the `(864) 485-9479` outreach scripts to pitch the 2 Founding Case-Study spots (`$450 + $99/mo`).
3. **Build `templates/retail-dining/` & `templates/professional/`:** Apply the 4-step pipeline (`frontend-design` -> `impeccable` -> `web-design-guidelines` -> `apple-design` + `gsap-scrolltrigger`) to create zero-build starter templates for Uptown Greenwood Main Street retail/dining and local professional services.

## 5. Phase 1 Greenwood-to-Greenville Roadmap (30-Day Checklist)

### Days 1–7: Build Core Production Engine
- [x] Create `~/Developer/upstate-web-studio` local Git repository
- [x] Write `GEMINI.md` workspace rules and `STATUS.md` handoff tracker
- [x] Create `.gitignore` (`.DS_Store`, `.env*`, `node_modules/`, `private/`)
- [x] Install `frontend-design`, `impeccable`, `web-design-guidelines`, `apple-design`, and `gsap-scrolltrigger` skills
- [x] Complete, distill, animate, and mobile-test `templates/trades/` at 375px viewport width
- [x] Build, distill, and animate root agency storefront (`index.html`, `studio-styles.css`, `studio-config.js`, `studio-motion.js`) and `/spec-site` preview-factory skill
- [x] Roll out official **Greenwood Site Co.** (*Emerald & Ivory*) brand identity, `(864) 485-9479` direct line, and live Formspree endpoint (`https://formspree.io/f/xoewygwl`)
- [ ] Complete `templates/retail-dining/` and `templates/professional/`
- [ ] Connect GitHub repository to Cloudflare Pages or GitHub Pages on `greenwoodsiteco.com` for instant preview URLs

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
| _example-grading_ | _Greenwood, SC_ | _Land Clearing_ | _`templates/trades/` (master demo)_ | _https://greenwoodsiteco.com/templates/trades/_ | _Founding ($450 + $99/mo)_ | _5-Second Clarity + Fluid Motion Verified_ |
