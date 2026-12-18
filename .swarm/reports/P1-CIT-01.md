# P1-CIT-01 report: Citation system and strict guard

Branch `p1/p1-cit-01`, based on `origin/swarm/p1` @ 05a220e. Drafted by BAGEL, then reviewed and finished by the Claude seat. No claim was added, reworded, or marked `verified`.

## Delivered (Owns only)
- `src/lib/citations.ts`: `buildCitationIndex`
  - Numbers sources in first-appearance order and removes duplicates.
  - Only verified claims with an https link are numbered.
  - Unknown claim or source IDs throw.
  - Under STRICT it throws **one aggregated** error, `Unverified claim <id>: <reason>`, for needs-review/blocked, no-sources, and source-link-missing claims.
  - `requireCited` is Claim's backstop. `indexedSourceIds` keeps Citation consistent with the index.
- `Claim.astro`:
  - verified → text + Citation.
  - Preview, not verified → `<mark class="unsourced">` with the "Unsourced claim · OWNER-01" badge.
  - Verified with a `url: null` source → "Source link missing" badge.
  - Production → nothing, unless the claim is verified and has at least one valid source.
  - STRICT → throws.
- `Citation.astro`: `<sup>[1, 2]</sup>` links with `aria-label="Source n: {publisher}"` and `id="cite-{claimId}-{n}"`.
- `SourceList.astro`: `<ol aria-labelledby>` with `<li id="source-{id}" tabindex="-1">`, ExternalLink, and "Back to text" back-links. Sources that aren't in the index are left out.
- `src/content/sources.ts`: source metadata, plus the `citationCopy` labels as `ui()` values (approved decision a).
- `tests/citations.test.ts` (7 tests): numbering is stable, unknown IDs fail, STRICT gives one aggregated error, the Claim backstop throws, the preview badges render, production hides claims and drops their sources, and any `why.ts` claims match the brief or are `approved()`.
- Fixtures for Claim, Citation and SourceList.

## Source metadata check (Respect: titles and years only from the live page)
On 2026-12-18 I opened each URL again in headless **system Chrome** (Puppeteer), which gets past the bot 403s on CDC and JOM:
| Source | HTTP | Page title / h1 | Date on page | Stored |
|---|---|---|---|---|
| cdc-appalachia | 200 | "Improving Health in Appalachia" | May 15, 2024 | title ✓, year 2024 ✓ |
| ohio-u-diabetes-belt | 200 | "Revolutionizing diabetes care: Ohio University's impact on the Appalachian Diabetes Belt" | 03/07/2024 | ✓, 2024 ✓ |
| jom-endocrinologist | 200 | "Disparities in endocrinologist distribution and diabetes outcomes in Appalachian and non-Appalachian counties of Ohio" | none found | ✓, year null |
| kff-diabetes-deaths | 200 | "Diabetes Deaths and Death Rates per 100,000 Population" | none (data table) | ✓, year null |
| ahr-diabetes-oh | 200 | "Explore Diabetes in Ohio \| AHR" | none for the measure | "Diabetes in Ohio" (a verbatim substring), year null |
| ohio-alliance-vinton | — | URL unknown | — | all null (DN-02, already open) |

The CDC URL is now `https://www.cdc.gov/...`. That is where the page is served; the bare `cdc.gov` redirects to it.

## Acceptance
- [x] Fixture claims show the "Unsourced claim · OWNER-01" badge (SS_GALLERY build, 3 `<mark class="unsourced">`).
- [~] `SS_STRICT=1 SS_GALLERY=1 npm run build` exits non-zero, but first on `Open launch flags` from Footer/`requireAtLaunch`, before it reaches the gallery. Approved decision b: strict is verified in isolation (unit tests show the aggregated `Unverified claim <id>` error and the Claim backstop). P1-INT-01 owns the combined check. Under fastsh the process exit code is `0xC0000409`, a native crash during teardown after the build error. Still non-zero.
- [x] `CONTEXT=production`: unverified and unlinked claims render as an empty string, and SourceList drops their sources (container test). Production builds never include `/dev/`, so the gallery can't show this.
- [x] Keyboard round trip, done in real Chrome: Tab to footnote 1 → Enter, which focuses `#source-cdc-appalachia` → Tab, Tab to "Back to text" → Enter, which focuses `#cite-appalachia-rates-mortality-1`.
- [x] `npm test -- citations`: 7/7.

V-CORE: build ✔, check 0/0/0 ✔, lint ✔, test 31/31 ✔. Prettier applied to every owned file. V-OWN: see the PR.

## Concerns / observations
- `verify:dist` (merged with QA-01) fails on `/get-involved/#donate` on every page. That predates this PR and belongs to PG-INV.
- The sitewide PreviewNotice listing of unsourced claims is left to P1-FLG-01 (decision a).
- In preview, Claim does not render footnotes for unverified claims, so their sources also don't appear in SourceList. This follows "no statistic renders without a source link" (§1.4: the flagged text gets a badge, not a citation). PG-WHY should expect an empty Sources list until DN-02 resolves.
