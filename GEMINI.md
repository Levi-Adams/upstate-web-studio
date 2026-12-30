# Greenwood Site Co. — Workspace Rules

## Business Context
**Greenwood Site Co.** (`https://greenwoodsiteco.com/` · `levi@greenwoodsiteco.com` & `hello@greenwoodsiteco.com`, styled in our signature *Emerald & Ivory* editorial palette) builds high-converting, mobile-first websites and 48-hour live spec previews for local service and Main Street businesses across Greenwood County (Lakelands) and Greenville Metro, South Carolina.

## Directory Structure
- `templates/` — Reusable master starter templates by niche (`trades/`, `retail-dining/`, `professional/`), kept non-indexed (`noindex, nofollow`, `emitSchema: false`).
- `demos/<concept-slug>/` — Public, clickable fictional **Sample Concept Demos** linked from the root storefront (`index.html`), using fictional names, `555` phone numbers, `.example` emails, static `noindex, nofollow`, and `emitSchema: false`.
- `previews/<business-slug>/` — **Unlisted, private 1-on-1 spec outreach previews** built from Google Maps listings. Never linked from `index.html`, `studio-config.js`, or any public navigation; disallowed in `robots.txt`; static `noindex, nofollow`; `LocalBusiness` JSON-LD suppressed (`emitSchema: false`); and required to display the Private Website Preview banner with direct removal contact.
- `clients/<business-slug>/` — Approved, consented production client sites ready for Cloudflare Pages or GitHub Pages deployment (the ONLY directory allowed to remove `noindex` and set `emitSchema: true` for real businesses).
- `.agents/skills/` & `.agent/skills/` — Installed workspace design, motion & production skills (`frontend-design`, `impeccable`, `web-design-guidelines`, `apple-design`, `gsap-scrolltrigger`, `gsap-core`, `spec-site`).

## Consent, Privacy & Portfolio Separation Rules (Mandatory)
1. **Zero Unconsented Real Businesses on the Public Storefront:** Never link, list, name, or imply endorsement from any real unconsented business in `index.html`, `studio-config.js`, or any public storefront asset. Public showcase cards on `index.html` must link ONLY to clearly labeled fictional **Sample Concept Demos** (`templates/` or `demos/`) OR explicitly consented live clients (`clients/` with written portfolio permission).
2. **Mandatory 4-Layer Hardening on All `/previews/*` Pages:** Every outreach preview in `previews/<business-slug>/` MUST enforce all four protections:
   - Disallowed via root `robots.txt` (`Disallow: /previews/`).
   - Static `<meta name="robots" content="noindex, nofollow">` in `<head>`.
   - `LocalBusiness` JSON-LD suppressed (`emitSchema: false`, zero `<script type="application/ld+json">` tags emitted).
   - Visible **Private Website Preview** banner at the top of the page (static HTML fallback + `site-config.js` `noticeBanner`) stating it is an unlisted spec concept prepared by Greenwood Site Co., not an official business website or endorsement, with direct removal contact (`hello@greenwoodsiteco.com` · `(864) 508-7427`), plus safe demo-mode form handling (`YOUR_FORM_ID`).
3. **No Fictional `LocalBusiness` Schema:** `templates/*` and `demos/*` must also be disallowed in `robots.txt`, include static `<meta name="robots" content="noindex, nofollow">`, and keep `emitSchema: false` so search engines never index placeholder `555` sites as real local businesses.
4. **Production Graduation (`clients/`):** Only after explicit owner approval and retainer sign-off may a build move to `clients/<business-slug>/`, remove the preview banner and `noindex` tag, set `emitSchema: true`, wire a live form endpoint, and—only with explicit portfolio permission—be featured as a real client case study on `index.html`.

## Mandatory Design Skill Pipeline
Every page design, template build, or visual update MUST follow this 4-step pipeline:
1. **Before Designing (`frontend-design`):** Read `.agents/skills/frontend-design/SKILL.md` to establish an intentional, subject-grounded visual direction (palette, typography, layout rhythm) that never reads as a generic SaaS template.
2. **Ruthless Simplification (`impeccable`):** Apply `.agent/skills/impeccable/SKILL.md` (`reference/distill.md`, `reference/clarify.md`, `reference/polish.md`, and `reference/craft-floor.md`) to strip visual clutter, card nesting, redundant buttons, and filler copy.
3. **Final Quality Audit (`web-design-guidelines`):** Check all markup, forms, focus states, and typography against `.agents/skills/web-design-guidelines/references/command.md` before finishing.
4. **Fluid Scroll & Tactile Motion — Subtraction First (`apple-design` + `gsap-scrolltrigger`):** Read `.agents/skills/apple-design/SKILL.md` and `.agents/skills/gsap-scrolltrigger/SKILL.md` (plus `.agents/skills/gsap-core/SKILL.md`) to layer calm, physical motion without re-introducing clutter:
   - Motion MUST amplify calm editorial hierarchy—never add decorative widgets, fake phone wireframes, or nested cards.
   - Animate ONLY GPU-composited properties (`transform`, `opacity`) plus coordinated section surface transitions via lightweight deferred GSAP + ScrollTrigger CDN scripts with zero build step.
   - Always include a progressive-enhancement guard (`document.documentElement.classList.add('js-motion')` gated on GSAP load and `prefers-reduced-motion: no-preference`) so 100% of elements remain visible if scripts haven't loaded or `prefers-reduced-motion: reduce` is active.
   - Use critically damped Apple-style easing (`cubic-bezier(0.22, 1, 0.36, 1)` / GSAP `power3.out`, zero elastic bounce), instant `:active` / `pointerdown` tactile button feedback (`transform: scale(0.97)`), and translucent frosted sticky headers on scroll (`backdrop-filter: blur(18px)` with `prefers-reduced-transparency` solid fallback).
   - Wrap all scroll pinning and scrubbing in `gsap.matchMedia()` so desktop (`>= 900px`) gets editorial scroll choreography while mobile thumb scrolling stays effortless and never scroll-traps a visitor trying to tap Call or Estimate.

## Architecture & "5-Second Local Clarity" Conversion Flow
- Default to ultra-fast static builds (clean semantic HTML5 + CSS + single-file JS config + deferred motion layer) with zero build step, zero server maintenance, and sub-second mobile load times.
- Never introduce heavy backend databases, WordPress dependencies, or paid client-side scripts unless explicitly requested.
- Every client or preview site MUST follow this calm, high-clarity structure in order:
  1. **Sticky Mobile Click-to-Call & SMS Bar:** Prominent `tel:` and `sms:` links fixed at thumb reach on mobile (`< 768px`, `>= 44px` height) with generous bottom page clearance.
  2. **The 5-Second Hero Rule:** A visitor on a phone must grasp what the business does, where it works, and how to call in 5 seconds without scrolling. Keep the hero single-focus: **1 clear headline** naming the exact service + Upstate SC towns served, **1 plain sentence**, **1 subtle plain-text trust line** (e.g., `4.9★ on Google · Licensed & Insured`), and **at most 2 buttons** (`Call Now` + `Get a Free Estimate` scrolling smoothly to the quote section). **NEVER** put a multi-field intake form or stat dashboard grid inside the hero.
  3. **Calm Single-Line Trust Bar, Clean Services & Airy Recent Work Gallery:**
     - Calm single-line or hairline-divided local credentials bar (years in business, licensed/insured, star rating)—never nested stat cards.
     - Scannable core services list/grid without repetitive CTA buttons on every service item.
     - Clean, airy 3- or 4-photo **Recent Work** gallery with 1-line town + job captions (WebP-ready with calm editorial placeholders if real photos are pending—never cluttered dual-box Before/After split frames).
  4. **Human Proof Over Tech Gimmicks ("Towns We Serve" + Customer Quotes):**
     - Plain, readable `"Towns We Serve"` text section (never complex radar or hub-and-spoke SVG diagrams) paired with 3 real-style local customer quotes.
  5. **Dedicated 3–4 Field "Get a Fast Quote" Section + Footer & Schema:**
     - Effortless 3–4 field max quote form near the bottom (`Name`, `Phone`, `Town / Service` or short `Project Note` — Formspree/Resend-ready with safe preview demo fallback), clean footer contact details, and valid `LocalBusiness` JSON-LD schema in `<head>` (enabled strictly on approved `clients/` production builds via `emitSchema: true`; suppressed via `emitSchema: false` on `templates/`, `demos/`, and `previews/`).

## Design, Typography & Copy Guardrails
- **Ruthless Subtraction (`distill` rules):**
  - **Zero nested cards:** Never put bordered boxes inside bordered boxes. Use whitespace, alignment, and subtle `1px` hairlines instead of heavy card chrome.
  - **Ban eyebrow pill badges:** Never place capsule/pill badges or tracked-out ALL-CAPS eyebrows above every section heading.
  - **One clear job per section** with generous vertical breathing room (`88px–112px` desktop / `56px–72px` mobile).
- **Typography & Color Restraint:**
  - Pair **1 distinctive Google Font for headings** with **1 highly legible body Google Font** (never raw system `Arial` / `Inter` defaults).
  - Use warm or cool tinted off-white surfaces instead of sterile gray boxes, and **reserve the primary accent color strictly for primary CTAs**.
- **Plainspoken Local Copy & Accessibility:**
  - Write honest, neighborly copy—never corporate buzzwords or "AI-powered" filler.
  - Enforce WCAG AA+ contrast, large tap targets (`>= 44px` height on mobile controls), visible `:focus-visible` outlines, and responsive layouts tested at `375px` mobile width first.
  - Centralize all business-specific variables (name, phone, towns, colors, services, recent work, reviews, form endpoint) in a single `site-config.js` so a new local preview spins up in under 15 minutes.

## Project State & Gemini Handoff (`STATUS.md`)
At the end of every completed task or whenever asked to wrap up a session, update `STATUS.md` in the workspace root with:
1. **Current File Tree** (clean tree of `templates/`, `previews/`, `clients/`, and skills, excluding `node_modules` and `.git`).
2. **What Was Just Built / Changed** (2–4 concise bullets with exact file paths and config structure).
3. **Known Visual or Code Gaps** (anything rough, unstyled, or still using placeholder logic).
4. **Top 3 Next Priorities** (concrete next engineering or template steps).
