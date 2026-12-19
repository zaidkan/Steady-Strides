# UX-CRO-POLISH — UX/CRO/Impeccable polish pass

Branch `feat/ux-cro-polish` from `origin/main` @ `1c428c2`. All 9 pages reviewed in production and preview builds at 375 / 768 / 1280 (screenshots + Puppeteer measurements). Owner copy (`owner()`) untouched; only `ui()` strings added. No new claims, stats, people or contact details.

## Changes

| # | File | Change | Skill |
|---|---|---|---|
| 1 | `src/components/Section.astro` | Same-tone neighbours: `:where(.section[data-tone='paper']) + .section[data-tone='paper'] { padding-block-start: var(--space-xl) }`. Kills the doubled white gap; `:where` keeps every page-level `.section.x[data-tone]` override stronger. | impeccable layout/polish |
| 2 | `src/content/pages/contact.ts`, `src/pages/contact.astro`, `src/content/types.ts` | Contact form gets a routing line: "Want to volunteer or partner with us? [Use the Get Involved forms]" → `/get-involved/`. Select options unchanged. | cro, conversion-psychology, doctrina #3/#18 |
| 3 | `src/content/pages/approach.ts`, `src/pages/approach.astro`, `src/content/types.ts` | Lone owner CTA "Contact" at the end of Approach gets a context lead: "Want a program in your community?" (16px from the button, grouped). | cro (CTA = action + outcome), conversion-psychology |
| 4 | `src/pages/get-involved.astro` | Jump-nav `row-gap: var(--space-2xs)`: wrapped row at 375 reads as one group; targets stay 44px with an 8px gap. | ui-ux-pro-max (touch spacing), impeccable layout |
| 5 | `src/dev/fixtures/FormField.astro` | Pre-existing on main (1c428c2): imported a non-existent `FormFieldDef` → `npm run check` had 1 error. Now `FieldSchema`. Dev-gallery only. | verification |

Measured section gaps (content bottom → next content top, 1280):

| Page pair | Before | After |
|---|---|---|
| Approach intro → focus areas | 166 | 131 |
| Get Involved intro → Volunteer | 166 | 131 |
| About head → Mission | 103 | 68 |
| Home hero → Who We Are (path segment between) | 83 | 48 |
| Why It Matters intro → everyday life (REV-15) | 131 | 131 |

375: unchanged (section pad already equals `--space-xl`).

## Per-skill findings

### conversion-psychology
- Awareness flow on Home is sound: promise (h1) → who we are → navy callout → "Check your risk" (problem-unaware → aware, low friction: free, ~1 min, CDC) → Join us. No change.
- **Caught:** Contact intro ("want to bring Steady Strides to your community?") plus Volunteering/Partnership options duplicate the dedicated Get Involved forms. A visitor can't tell which door to use. **Fixed** with routing line (#2).
- **Caught:** CTAs that are verb-only ("Contact") lack outcome. Labels are owner copy, so context was added in `ui()` (#3) instead. Owner suggestion below.
- Social proof / authority: none on site (no verified testimonials, partners, numbers). Owner-blocked; not invented.
- No false urgency, scarcity or pre-checked consent. Donate states "coming soon" honestly.

### cro
- 5-second test (Home, 375×667 first screen): promise + primary CTA + secondary visible ✓. Proof point missing → owner-blocked (no verified stat/testimonial).
- CTA hierarchy: one navy primary + one outline secondary per decision point; gold fill only on Donate, ≤ 1 per viewport on every page × 3 widths × 2 builds (measured).
- **Caught:** Approach ends on disclaimer then a bare button. **Fixed** (#3).
- Friction: forms are short; optionals marked "(optional)". Partner form has 5 required fields — see test ideas.
- **Test ideas (not shipped):** (a) Partner form: make "City or county" optional; (b) Home "Join us": inline Volunteer/Partner as outline buttons vs text links; (c) Thanks page: primary next step matched to the form sent (e.g. newsletter → "Check your risk").

### doctrina-diseno (10-point checklist)
1. Understood in seconds — ✓ (h1 + lead on every page).
2. Defaults conservative — ✓ no pre-checked boxes; select defaults to "Choose one", not a value.
3. Says what it didn't do — ✓ "This isn't a diagnosis", health disclaimer, "Online giving is coming soon"; Contact details card shows only what exists.
4. AI judgement first — n/a.
5. Ending — Thanks page is a generic "Thanks. We got your form." + per-form message. A stronger peak-end needs owner copy → recommendation only.
6. Record of review — n/a.
7. Dark patterns — none found.
8. Copy names a concrete loss — mostly owner copy; not rewritten.
9. Simultaneous decisions — **caught** on Contact: visitor had to choose between 4 forms with no guidance. **Fixed** (#2), no options removed (principle 3).
10. Errors as recoverable — ✓ "Your form didn't send. Check your internet connection and try again." + email fallback; invalid email shows an example.

### ui-ux-pro-max
- Ran local `search.py` (no network; read first): `form error recovery`, `success confirmation state`, `touch target spacing`, `orphan heading line balance` (ux). `nonprofit donation landing` (landing) and `section spacing typography` (astro stack) → **0 database matches**; fell back to the built-in priority table.
- Priority 1–6 check: a11y 9/9 both builds; touch targets 44px; **caught** jump-nav row gap at 375 → #4 (8px rule kept); CLS 0.000; no horizontal scroll at 375/768/1280; body ≥ 16px.
- Forms: visible labels, hint above textarea, errors near field ✓.

### impeccable (/audit, /critique, /polish, layout)
- "Context loading did not run; I'll read the existing project context directly." The launcher execs/downloads a platform binary; not run. Read `craft-floor.md`, `polish.md`, `layout.md`, then used the project system directly (`tokens.css`, component comments citing the visual spec).
- **Caught (layout rhythm):** two paper sections stacked two full pads → a 166px dead white band at 1280 on Approach and Get Involved. Classified as a missing system rule (not a local defect) and fixed once in `Section.astro` (#1).
- **Caught (grouping):** Approach lead/button now one unit (#3).
- Anti-pattern sweep: no gradient text, emoji icons, glass, section numbers, kicker labels, nested cards, hard offset shadows. **Flagged, not changed:** Approach focus areas use a gold left rule — matches the committed visual spec (not a rounded box); polish preserves.
- Measure: every `main p` ≤ 75ch on all pages/widths, except Privacy "Last updated" (one small-type line, 76.5 of its own ch) — false positive.

## Verification (this branch)

| Check | Result |
|---|---|
| `npm test -- --run` | 43/43 |
| `npm run check` | 0 errors / 0 warnings / 0 hints (was 1 error on main) |
| `npm run lint` | clean |
| `npm run build` / `CONTEXT=production npm run build` / `SS_GALLERY=1 npm run build` | Complete |
| `verify:dist` (preview + production) | 9 pages OK |
| `verify:flags` | OK |
| `verify:links` | 16/16 |
| `verify:a11y` (preview + production) | 9/9 + 9/9 |
| `verify:lh` | 100/100/100 all 9 URLs, **CLS 0.000**, LCP ≈ 755ms (SEO 0 = preview noindex, as before) |
| Gold fills per viewport | ≤ 1, 9 pages × 3 widths × 2 builds |
| Horizontal overflow | none |

## Owner suggestions (DECISION NEEDED, not applied)
- Approach CTA `owner('Contact')` → consider "Ask about a program" (verb + outcome).
- Thanks page: owner-written closing line per form for a stronger ending.
- Any verified proof point (partner names, session count) for the Home first screen.
