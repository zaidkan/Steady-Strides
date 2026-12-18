# P1-FLG-01 report: Future pages, flag tests, PreviewNotice

Branch `p1/p1-flg-01`, based on `origin/swarm/p1` @ ad9af81. No flag is turned on in any commit.

## Delivered (Owns only)
- `src/future/{resources,news,events,reports}.astro`: BaseLayout pages with the §2.10 empty states.
  - Resources: h1 plus the risk-test and DPP-locator HealthActions, with inline disclaimers. A `{title, url, kind}` list appears when there are items.
  - News: h1 plus "No posts yet." A `{title, date, summary, url}` list appears when there are posts.
  - Events: h1, the owner fallback line, and EmailSignup. A list of the shared `EventItem` appears when there are events (date as "Saturday, March 6").
  - Reports: h1 only. A `{year, title, pdfUrl}` list appears when there are reports.
- `src/content/future/*.ts`: every string we wrote is `pending()`. The HealthAction copy reuses the Approach §2.3 strings under DN-20. The events fallback is `owner()` (brief, Our Approach: "Programs are coming soon. Sign up below to be the first to hear."). Each page has its own SEO entry (R-FUT-1).
- `src/content/future/preview-notice.ts`: the two `ui()` labels for PreviewNotice (its Props are `{}`, and components carry no copy literals).
- `PreviewNotice.astro`:
  - `role="note"` bar: "Preview build · Missing owner content:", listing each open flag (ID and title, from `missingAtLaunch`).
  - "Unsourced claims:", listing every non-verified claim in `why.ts` (empty until PG-WHY adds claims).
  - Renders nothing when `IS_PRODUCTION`.
- `scripts/check-flags.mjs` (§1.3 layer 4):
  - Disabled pages must have no `dist/<flag>/index.html`, no `href="/<flag>…"` in any page, and no `<loc>` in the sitemap.
  - Enabled pages must be built and listed in the sitemap.
  - Exports `checkFlags(dir, state)` for the tests.
- `tests/flags.test.ts` (12 tests):
  - Mocks `features` and checks, for each flag off and on: `isEnabled`, `href` throwing, nav/footer derivation, and `sitemapFilter`.
  - Checks that live routes don't depend on the page flags.
  - Seeded bad fixtures for check-flags: a built page, a stray link, and a sitemap entry each fail. A clean build passes.

## Acceptance
- [x] Default flags: `npm run verify:flags` gives "Flags OK", and `ls dist/resources dist/news dist/events dist/reports` all fail.
- [x] Each flag set true locally (reverted, never committed):

  | flag | build | page | footer link | sitemap | verify:flags |
  |---|---|---|---|---|---|
  | resources | ok | ✓ | 1 | 1 | OK |
  | news | ok | ✓ | 1 | 1 | OK |
  | events | ok | ✓ | 1 | 1 | OK |
  | reports | ok | ✓ | 1 | 1 | OK |

  axe with all four on: **13/13 URLs pass** (`verify:a11y`, WCAG2AA).
- [x] `CONTEXT=production npm run build` gives no `preview-notice` or "Preview build" in `dist` (grep exit 1).

V-CORE: build ✔, check 0/0/0 ✔, lint ✔, test 43/43 ✔ (`npm test -- flags`: 14/14 across flags and flags-register). Prettier is clean.

## Concerns
| ID | Severity | File | Lane | Evidence | Suggested fix |
|---|---|---|---|---|---|
| FLG01-1 | should | `scripts/check-dist.mjs` | QA-TOOLS (P1-QA-01-F1) | With `events: true`, `verify:dist` reports `events/index.html: AV-16 placeholder text: coming soon`. That is the owner's fallback line, which §2.10 requires on `/events/`, but the AV-16 exception only covers `/approach/` and `/get-involved/` | Add `/events/` to the "Programs are coming soon…" exception |
| FLG01-2 | info | `src/content/future/preview-notice.ts` | FLAGS | PreviewNotice copy sits in an owned content module, not `site.ts` (GLOBAL-CONTENT, frozen) | Move it to `site.ts` in P3 if wanted |
| FLG01-3 | info | `src/components/PreviewNotice.astro` | FLAGS / P2 | The bar lists every open flag (≈25 today), which is long on mobile | P2 can make it a `<details>` disclosure |
