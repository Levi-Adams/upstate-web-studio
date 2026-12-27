# Upstate SC Web Studio — Workspace Rules

## Business Context
We build high-converting, mobile-first websites and 48-hour live spec previews for local service and Main Street businesses across Greenwood County (Lakelands) and Greenville Metro, South Carolina.

## Directory Structure
- `templates/` — Reusable master starter templates by niche (`trades/`, `retail-dining/`, `professional/`).
- `previews/<business-slug>/` — Rapid 60-minute spec demos built from Google Maps listings for outreach.
- `clients/<business-slug>/` — Production client sites ready for Cloudflare Pages or GitHub Pages deployment.

## Architecture & Tech Stack Standards
- Default to ultra-fast static builds (clean semantic HTML5 + Tailwind CSS or Astro) with zero server maintenance and sub-second mobile load times.
- Never introduce heavy backend databases, WordPress dependencies, or paid client-side scripts unless explicitly requested.
- Every client or preview site MUST include these 5 conversion blocks in order:
  1. Sticky mobile Click-to-Call & SMS bar (`tel:` and `sms:` links prominently visible).
  2. Above-the-fold headline naming the exact service + Upstate SC towns served, paired with an Instant Quote intake form (Formspree/Resend-ready).
  3. Local Trust Strip (years in business, insured/licensed badges, star rating summary).
  4. Authentic Before/After or Project Photo Grid (responsive WebP-ready placeholders if real photos are pending).
  5. Service-area map callout, real customer review highlights, and valid `LocalBusiness` JSON-LD schema in `<head>`.

## Design & Copy Guardrails
- Write plainspoken, trustworthy local copy—never generic corporate buzzwords or "AI-powered" filler.
- Enforce WCAG AA+ contrast, large tap targets (minimum 44px height on mobile buttons), and responsive layouts tested at 375px mobile width first.
- Keep business-specific variables (name, phone, towns, primary accent color, services, reviews) centralized at the top of a config object or data block so a new local preview can be spun up in under 15 minutes.
## Project State & Gemini Handoff (`STATUS.md`)
At the end of every completed task or whenever asked to wrap up a session, update `STATUS.md` in the workspace root with:
1. **Current File Tree** (clean tree of `templates/`, `previews/`, and `clients/`, excluding `node_modules` and `.git`).
2. **What Was Just Built / Changed** (2–4 concise bullets with exact file paths and config structure).
3. **Known Visual or Code Gaps** (anything rough, unstyled, or still using placeholder logic).
4. **Top 3 Next Priorities** (concrete next engineering or template steps).
