# P1-PG-APPR report: Our Approach page

Branch `p1/p1-pg-appr`, based on `origin/swarm/p1` @ af6f975.

## Delivered (Owns only)
- `src/content/pages/approach.ts`: the full `ApproachContent`, with provenance per the §2.3 table.
  - Owner copy is verbatim via `owner()`: h1, intro, six focus areas (title and body), "Upcoming programs and events", the empty-state line, and "Contact".
  - `ui()`: the hidden "Focus areas" h2, both HealthAction labels, and the event and slot labels.
  - `pending(…, 'DN-20')`: "Tools you can use today", the DPP description, and both inline disclaimers.
  - URLs come only from `integrations.ts` and `href()`.
  - `events: []` by default (OWNER-12).
- `src/pages/approach.astro`: sections in §2.3 order:
  - Header: h1, lead, then the `approachHero` Img or OWNER-08 ContentSlot (3/2).
  - `#focus-areas`: visually hidden h2, then FocusAreaList ×6 as an unnumbered `ul` (no `<ol>`).
  - `#upcoming` (mist): the owner fallback plus EmailSignup with no heading (h3 omitted per §2.3), or a plain event `ul`. Dates use `Intl.DateTimeFormat('en-US', {weekday, month, day})` in UTC. Items with no `signupUrl` get no button. The `/events/` link appears only when `isEnabled('events')`.
  - `#check-your-risk`: HealthAction ×2 (risk test, DPP locator), each with its inline disclaimer.
  - `#health-information`: `HealthDisclaimer variant="full"`.
  - The primary "Contact" button goes to `/contact/?interest=programs`.
  - SEO: "Our Approach | Steady Strides". The description is the intro. No page JSON-LD.

## Acceptance
- [x] R-APPR-1…6.
- [x] With events empty, the owner fallback line and signup show.
- [x] Both HealthActions have inline disclaimers (2× `.inline-disclaimer`, each linked by `aria-describedby`).
- [x] The full disclaimer appears in the body and the footer: 2 occurrences, in both preview and production builds.
  - Note: the task's literal `grep -c` gives **1**, because the built HTML sits on one line and `grep -c` counts lines. `grep -o … | wc -l` gives **2**.
- [x] Fake events tested locally (reverted, never committed): "Saturday, March 6, Test Hall, Testville", plus what to bring and an external sign-up link. The second item has no button. The signup form is not rendered while events exist.

## V-PAGE
- V-CORE: build ✔, check 0/0/0 ✔, lint (eslint + html-validate) ✔, test 43/43 ✔ (incl. copy), prettier clean.
- V-DIST: `verify:dist` ✔ and `verify:flags` ✔. `verify:links` ✔.
- V-A11Y: 9/9 pass axe.
- V-PROD: ✔, with 0 slot or preview markup.
- Keyboard pass at 375px and 1280px: skip link → header → email → Join the list → Privacy → risk test → DPP locator → Contact → footer. Slots are not focusable.

## Notes
- `upcoming.signup` (a required `ApproachContent` field) holds the owner strings "Stay connected" / "Get updates on programs and events." but isn't rendered, because §2.3 omits the h3 here.
