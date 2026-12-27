---
name: spec-site
description: >-
  Generate a rapid 48-hour live spec preview website inside `previews/<business-slug>/`
  whenever the user invokes `/spec-site` or provides a local Upstate SC business's name,
  town, niche, phone, services, or Google Maps notes for sales outreach. Clones the
  matching `templates/<niche>/` folder, tailors `site-config.js` following our 5-Second
  Local Clarity and Apple-caliber fluid motion standards, logs the prospect and live
  GitHub Pages preview URL in `STATUS.md` Section 6, and outputs a ready-to-send
  walk-in/SMS outreach script. Do NOT use this skill to edit master starter templates
  in `templates/`, update the root agency storefront (`index.html`, `studio-config.js`),
  or deploy production client builds into `clients/`.
---

# Spec Site Preview Factory (`/spec-site`)

Use this runbook to turn a local Upstate SC Google Maps listing or prospect note into a calm, high-clarity mobile spec preview in under 15 minutes with zero build tooling.

## 0. Mandatory 4-Step Design & Motion Pipeline

Before customizing copy, palette, or motion adjustments for any preview:
1. **Visual Direction (`frontend-design`):** Read `.agents/skills/frontend-design/SKILL.md` so palette and typographic choices feel grounded in the prospect's real trade and town—never a generic SaaS template.
2. **Ruthless Subtraction (`impeccable`):** Apply `.agent/skills/impeccable/SKILL.md` (`reference/distill.md`, `reference/clarify.md`, and `reference/polish.md`): enforce the **5-Second Hero Rule**, zero nested cards, zero eyebrow pill badges, generous vertical whitespace (`88px–112px` desktop / `56px–72px` mobile), and primary accent color reserved strictly for primary CTAs.
3. **Accessibility & Markup Floor (`web-design-guidelines`):** Verify compliance with `.agents/skills/web-design-guidelines/references/command.md` (`>= 44px` tap targets, WCAG AA+ contrast, persistent form labels, `0px` overflow at `375px`).
4. **Fluid Scroll & Tactile Motion — Subtraction First (`apple-design` + `gsap-scrolltrigger`):** Keep the template's progressive-enhancement motion layer (`trades-motion.js` / `gsap.matchMedia()`) intact: GPU-only `transform`/`opacity` animations, critically damped easing (`cubic-bezier(0.22, 1, 0.36, 1)` / `power3.out`, zero bounce), tactile `scale(0.97)` button press feedback, frosted translucent sticky top bar (`backdrop-filter: blur(18px)` with `prefers-reduced-transparency` fallback), and `100%` visibility when `prefers-reduced-motion: reduce` is enabled or CDN scripts are offline. Never add scroll-trapping pins on mobile viewports.

## 1. Gather Inputs & Normalize Slug

Extract the following details from the user's prompt (filling realistic local placeholders only when omitted):

- **Business Name** (exact name as listed on Google Maps)
- **Slug**: lowercase kebab-case identifier (e.g., `palmetto-grading-greenwood` or `smith-roofing`)
- **Primary Town & County** (e.g., `Greenwood, SC`, `Hodges, SC`, `Simpsonville, SC`, `Greer, SC`)
- **Niche / Template**:
  - `trades` (grading, land clearing, roofing, HVAC, plumbing, electrical, concrete, landscaping, tree service, pressure washing, fencing)
  - `retail-dining` (Main Street shops, cafes, restaurants)
  - `professional` (CPA, legal, insurance, dental, real estate)
  - *Fallback rule:* If `templates/retail-dining/` or `templates/professional/` does not yet contain `index.html`, clone `templates/trades/` and note in your final message that the trades layout was adapted.
- **Phone Number** (real public Google Maps phone for outreach previews, or a clearly marked placeholder if none was supplied)
- **Core Services** (6 concrete services the business performs)
- **Google Maps Notes** (star rating, review count, years in business, recurring customer praise themes)

## 2. Clone the Matching Template

Copy the entire matching `templates/<niche>/` directory (including `index.html`, `styles.css`, `site-config.js`, and `trades-motion.js`) into `previews/<business-slug>/` without modifying anything inside `templates/`:

```bash
cp -R templates/trades previews/<business-slug>
```

Keep all asset references relative (`./styles.css`, `./site-config.js`, `./trades-motion.js`) so the folder deploys directly to `https://greenwoodsiteco.com/previews/<business-slug>/` or Cloudflare Pages with zero build step.

## 3. Customize `previews/<business-slug>/site-config.js`

Edit **only** `previews/<business-slug>/site-config.js` (and drop any real client `.webp` photos into `previews/<business-slug>/assets/` if supplied):

1. **5-Second Hero Clarity**:
   - `hero.headline`: Name the exact trade + primary town clearly in one breath.
   - `hero.subheadline`: One plain, honest sentence stating what they do and why neighbors trust them.
   - `hero.trustLine`: One subtle inline line (e.g., `"4.9★ on Google (38 reviews) · SC Licensed & Insured"`).
   - At most 2 hero actions (`Call Now` + `Get a Free Estimate` scrolling smoothly to `#quote`). Never add inline hero forms or stat grids.
2. **Primary City & Plainspoken "Towns We Serve"**:
   - Set `primaryCity` and `serviceTowns` (5 to 8 real neighboring Upstate SC towns rendered cleanly as readable text—no SVG radar/spoke diagrams):
     - *Greenwood / Lakelands*: `Greenwood`, `Hodges`, `Ninety Six`, `Abbeville`, `Laurens`, `Ware Shoals`, `Coronaca`, `Troy`
     - *Greenville Metro*: `Greenville`, `Simpsonville`, `Mauldin`, `Greer`, `Taylors`, `Fountain Inn`, `Travelers Rest`
3. **Color Restraint & WCAG AA+ Contrast**:
   - Use warm or cool tinted off-white surfaces in `brandColors` (`surface`, `surfaceAlt`), high-contrast ink (`>= 7:1` body text), and reserve `accent` (`>= 4.5:1` with white text) **strictly** for primary CTA buttons (`Call` and `Submit`).
4. **Services, Airy Recent Work & Neighbor Quotes**:
   - `services`: 6 scannable services with plain 1-sentence descriptions (no per-card button noise).
   - `projects`: 3 or 4 Recent Work items with 1-line `town` + job captions (using real `.webp` paths when available or calm editorial photo placeholders—never dual-box Before/After split cards).
   - `reviews`: 3 plainspoken local customer quotes grounded in real Google Maps themes.
5. **Effortless 3–4 Field Bottom Quote Form**:
   - Keep `form.endpoint` set to `"https://formspree.io/f/YOUR_FORM_ID"` while in `previews/` so owners can test the form safely on their phone without errors.

## 4. Validate the Spec Preview

Before logging the preview:
1. Verify `previews/<business-slug>/site-config.js` and `trades-motion.js` load cleanly with `0` console errors.
2. Check against `GEMINI.md` and `web-design-guidelines`: single-focus hero, zero nested cards, zero eyebrow pill badges, generous vertical spacing, `0` elements stuck at `opacity: 0` on scroll or under `prefers-reduced-motion: reduce`, `0px` horizontal overflow at `375px`, `>= 44px` tap targets, and valid `LocalBusiness` JSON-LD in `<head>`.

## 5. Log Prospect in `STATUS.md` Section 6

Append a new row to the **Active Preview & Client Pipeline** table in `STATUS.md` Section 6:

```markdown
| `<business-slug>` | <Town>, SC | <Niche> | `previews/<business-slug>/` | `https://greenwoodsiteco.com/previews/<business-slug>/` | <Offer> | Preview Ready |
```

Default `<Offer>` to `Founding ($450 + $99/mo)` for Greenwood County prospects (while Founding spots remain) or `Growth ($950 + $125/mo)` / `Zero-Down ($225/mo)` for Greenville Metro prospects.

## 6. Output Ready-to-Send Outreach Scripts

Finish your response with two short, plainspoken, zero-pressure outreach scripts tailored to the owner:

1. **SMS / Text Script (under 45 words)**:
   > Hi [Owner/Team] — I'm Levi with Greenwood Site Co. here in [Greenwood / the Upstate]. Saw [Business Name]'s great Google reviews and built a clean mobile site preview for you: https://greenwoodsiteco.com/previews/<business-slug>/ — Zero obligation, call or text me at (864) 485-9479 anytime. — Levi · Greenwood Site Co.

2. **20-Second Walk-In / Call Script**:
   - Introduce yourself as local (`Levi · Greenwood Site Co.`, `(864) 485-9479`, Greenwood / Upstate SC).
   - Compliment their real Google reputation.
   - Pull up the live preview link (`https://greenwoodsiteco.com/previews/<business-slug>/`) on your phone so they see their name, towns, and thumb-reach Call/Text bar in 5 seconds.
   - Leave your direct contact line (`Levi · Greenwood Site Co. · (864) 485-9479 · levi@greenwoodsiteco.com`) and ask one simple question: *"If I dropped in three of your real job photos and pointed this at your phone, would that help you pick up a couple extra calls a month?"*
