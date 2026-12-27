---
name: spec-site
description: >-
  Generate a rapid 48-hour live spec preview website inside `previews/<business-slug>/`
  whenever the user invokes `/spec-site` or provides a local Upstate SC business's name,
  town, niche, phone, services, or Google Maps notes for sales outreach. Clones the
  matching `templates/<niche>/` folder, tailors `site-config.js` with plainspoken local
  copy and WCAG AA+ colors, logs the prospect and live GitHub Pages preview URL in
  `STATUS.md` Section 6, and outputs a ready-to-send walk-in/SMS outreach script.
  Do NOT use this skill to edit master starter templates in `templates/`, update the
  root agency storefront (`index.html`, `studio-config.js`), or deploy production
  client builds into `clients/`.
---

# Spec Site Preview Factory (`/spec-site`)

Use this runbook to turn a local Upstate SC Google Maps listing or prospect note into a live, mobile-first spec preview in under 15 minutes with zero build tooling.

## 1. Gather Inputs & Normalize Slug

Extract the following details from the user's prompt (if any non-critical field is omitted, fill a realistic, clearly local placeholder for the prospect's town and trade):

- **Business Name** (exact name as listed on Google Maps)
- **Slug**: lowercase kebab-case identifier (e.g., `palmetto-grading-greenwood` or `smith-roofing`)
- **Primary Town & County** (e.g., `Greenwood, SC`, `Hodges, SC`, `Simpsonville, SC`, `Greer, SC`)
- **Niche / Template**:
  - `trades` (grading, land clearing, roofing, HVAC, plumbing, electrical, concrete, landscaping, tree service, pressure washing, fencing)
  - `retail-dining` (Main Street shops, cafes, restaurants)
  - `professional` (CPA, legal, insurance, dental, real estate)
  - *Fallback rule:* If `templates/retail-dining/` or `templates/professional/` does not yet contain `index.html`, clone `templates/trades/` and note in your final message that the trades layout was adapted until the niche template is built.
- **Phone Number** (use the business's real public Google Maps phone for a genuine spec preview, or a clearly marked placeholder if none was supplied)
- **Core Services** (6 concrete services the business actually performs)
- **Google Maps Notes** (star rating, review count, years in business, recurring customer praise themes)

## 2. Clone the Matching Template

Copy the entire matching `templates/<niche>/` directory into `previews/<business-slug>/` without modifying anything inside `templates/`:

```bash
cp -R templates/trades previews/<business-slug>
```

Keep all asset references relative (`./styles.css`, `./site-config.js`) so the folder deploys cleanly to `https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/` or Cloudflare Pages with zero build step.

## 3. Customize `previews/<business-slug>/site-config.js`

Edit **only** `previews/<business-slug>/site-config.js` (and drop any real client `.webp` photos into `previews/<business-slug>/assets/` if supplied):

1. **Business Identity & Contact**:
   - Set `businessName`, `shortName`, `tradeCategory`, `tagline`, `description`, `siteUrl` (`https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/`), `phoneDisplay`, `phoneE164`, `smsPrefill`, `email`, `address`, and `hours`.
2. **Primary City & Neighbor Towns (Drives Dynamic SVG Hub Map)**:
   - Set `primaryCity` (e.g., `"Greenwood, SC"` or `"Simpsonville, SC"`).
   - Set `serviceTowns` to **5 to 8 real neighboring Upstate SC towns** (including the primary city first). The inline SVG map in `index.html` binds automatically to `primaryCity` and `serviceTowns` without touching HTML.
   - Reference Upstate corridors:
     - *Greenwood / Lakelands*: `Greenwood`, `Hodges`, `Ninety Six`, `Abbeville`, `Laurens`, `Ware Shoals`, `Coronaca`, `Troy`
     - *Greenville Metro*: `Greenville`, `Simpsonville`, `Mauldin`, `Greer`, `Taylors`, `Fountain Inn`, `Travelers Rest`
3. **Brand Colors (WCAG AA+ Enforced)**:
   - Pick a trade-appropriate palette in `brandColors` ensuring normal text contrast `>= 4.5:1` and large text `>= 3.0:1` (keep white-on-accent buttons at `>= 4.8:1` and body copy on light surfaces at `>= 7:1`).
4. **Plainspoken Local Copy (Strict `GEMINI.md` Guardrails)**:
   - Write honest, neighborly Upstate SC copy—never corporate fluff or "AI-powered" filler.
   - Tailor `hero.headline` to name the exact trade + primary town, `trust` badges (actual Google rating/review count if supplied), `services` (6 services), `projects` (4 realistic local Before/After scopes using WebP-ready placeholders unless real photos were provided), and `reviews` (3 quotes grounded in real Google Maps review themes).
5. **Safe Preview Form Endpoint**:
   - Keep `form.endpoint` as `"https://formspree.io/f/YOUR_FORM_ID"` while in `previews/` so the owner can test submitting the form live on their phone in safe demo mode without sending errors.

## 4. Validate the Spec Preview

Before logging the preview:
1. Run a quick syntax check on `previews/<business-slug>/site-config.js` (`node --check previews/<business-slug>/site-config.js`).
2. Confirm all 5 conversion blocks from `GEMINI.md` remain intact and `primaryCity` + `serviceTowns` count is between 4 and 8 towns so the dynamic SVG hub map renders without crowding.
3. When a local preview server or browser check is requested, verify at `375px` mobile width (`0px` horizontal overflow, `>= 44px` tap targets, valid `LocalBusiness` JSON-LD).

## 5. Log Prospect in `STATUS.md` Section 6

Append a new row to the **Active Preview & Client Pipeline** table in `STATUS.md` Section 6:

```markdown
| `<business-slug>` | <Town>, SC | <Niche> | `previews/<business-slug>/` | `https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/` | <Offer> | Preview Ready |
```

Default `<Offer>` to `Founding ($450 + $99/mo)` for Greenwood County prospects (while Founding spots remain) or `Growth ($950 + $125/mo)` / `Zero-Down ($225/mo)` for Greenville Metro prospects.

## 6. Output Ready-to-Send Outreach Scripts

Finish your response with two short, plainspoken, zero-pressure outreach scripts tailored to the owner:

1. **SMS / Text Script (under 45 words)**:
   > Hi [Owner/Team] — I'm Levi, local here in [Greenwood / the Upstate]. Saw [Business Name]'s great Google reviews and mocked up a fast mobile site preview for you with click-to-call and a quote form: https://levi-adams.github.io/upstate-web-studio/previews/<business-slug>/ — No strings attached, just wanted to show what it could look like.

2. **20-Second Walk-In / Call Script**:
   - Introduce yourself as local (Greenwood / Upstate SC).
   - Compliment their real Google rating / reputation.
   - Pull up the live preview link on your phone showing their business name, local towns, and sticky Call/Text bar.
   - Ask one simple question: *"If I swapped in a few of your real job photos and pointed this at your phone, would that help you pick up an extra couple of calls a month?"*
