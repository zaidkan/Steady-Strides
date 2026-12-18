# P1-PG-HOME report: Home page

Branch `p1/p1-pg-home`, based on `origin/swarm/p1` @ 7bd14f9.

## Delivered (Owns only)
- `src/content/pages/home.ts`: the full `HomeContent`.
  - Owner copy is verbatim via `owner()`: hero h1 and sub, "Who We Are" and its body, 3 highlights, the callout, "Join us." and its body, "Get Involved", "Volunteer", "Partner with us", "Stay connected" and its body. SEO title and description too.
  - "Get in touch" is `ui()` and goes to `/contact/?interest=programs` (DN-03).
  - The risk block heading, body and inline disclaimer are `pending(…, 'DN-20')`. The action label "Take the 1-minute risk test" is `ui()` (§2.1 Prov: P · P · U · P).
  - All hrefs come from `href()` and `integrations.riskTest`.
  - `homeSlots` holds the `ui()` labels for the preview-only photo slots.
- `src/pages/index.astro`: sections in §2.1 order:
  - Hero: h1, sub, primary and secondary Buttons, then `Img` when `photos.homeHero` is set, otherwise the OWNER-08 ContentSlot (3/2).
  - `#who-we-are` with HighlightList ×3, nested under its h2.
  - CalloutBanner (navy).
  - `#check-your-risk` (mist) with HealthAction.
  - `#join-us`: Get Involved button, Volunteer and Partner links, the `homeJoin` slot (OWNER-08, 4/3), and EmailSignup (inline, h3 "Stay connected").
  - `seo.titleExact`. JSON-LD `websiteSchema()`, plus the global NGO. No PathSegment (P2).

## Acceptance
- [x] R-HOME-1…7 (R-HOME-8 is P2 motion).
- [x] Section order and anchors match §2.1: hero → `#who-we-are` → callout → `#check-your-risk` → `#join-us`.
- [x] `npm test -- copy` passes (inside 43/43).
- [x] Each Join-us link lands on its anchor. In real Chrome at 375px and 1280px, `/get-involved/#volunteer` and `#partner` put their h2 at 128px / 157px, below the 64px header. `/#join-us` behaves the same way.
- [x] One h1 (`grep -c '<h1' dist/index.html` gives 1). The title is exactly "Steady Strides | Diabetes Prevention & Education in Ohio".
- [x] The risk-test link has `target="_blank" rel="noopener"` and `aria-describedby="home-risk-test-disclaimer"`, and the disclaimer `<p>` is present. The newsletter form posts as `newsletter` (`action="/thanks/?form=newsletter"`).

## V-PAGE
- V-CORE: build ✔, check 0/0/0 ✔, lint (eslint + html-validate) ✔, test 43/43 ✔, prettier clean.
- V-DIST: `verify:dist` ✔ and `verify:flags` ✔. `verify:links` ✔ (15 links).
- V-A11Y: 9/9 pass axe.
- V-PROD: the `CONTEXT=production` build passes `verify:dist`, with 0 content-slot, preview-notice or unsourced markup on Home.
- Keyboard pass at 375px and 1280px: skip link first, then header, hero CTAs, risk test, Get Involved, Volunteer, Partner, email and "Join the list" (19 and 25 stops).

## Observations (other lanes)
- Header (SHELL): the above-the-fold logo `<img>` is `loading="lazy"`. `eager` would suit the LCP area. P2-CMP-01 can decide.
