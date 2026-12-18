# P1-PG-WHY report: Why It Matters page (citations)

Branch `p1/p1-pg-why`, based on `origin/swarm/p1` @ 373bedb.

## Delivered (Owns only)
- `src/content/pages/why.ts`: the full `WhyContent`.
  - `claims`: 3 `ClaimEntry` items. IDs, `sourceIds` and statuses are exactly as in the §3.5 table:
    - `appalachia-rates-mortality` is `needs-review`.
    - The other two are `blocked`. **Nothing is `verified`.**
  - Claim text is the owner's sentence, verbatim via `owner()`.
  - `replacementSuggestion` for the two blocked claims is copied from plan §3. It is never rendered, and no statistic was written or reworded.
  - All other copy is verbatim via `owner()`. The SEO description stays `pending(…, 'DN-24')`.
  - Next steps: "Get Involved" → `href('involved')` and "Donate" → `donateHref()`.
  - `whyCitations = buildCitationIndex(claims)` is built when the module loads (see V-STRICT below).
- `src/pages/why-it-matters.astro`: sections in §2.4 order:
  - h1 and lead.
  - One opening `<p>` holding the 3 `Claim`s, separated by plain spaces. The whole `<p>` is skipped when production would leave it empty.
  - The Columbus paragraph.
  - `#everyday-life` (lead and `ul`), `#hit-hardest` (mist, `ul`), `#good-news`, then the navy CalloutBanner.
  - Next steps: Get Involved (primary), and Donate (`variant="secondary"`, not gold; `external={donateIsExternal()}`).
  - `#sources` with SourceList (headingId `sources-heading`).
  - JSON-LD: `WebPage`, with `citation` listing verified, linked source URLs only. The field is omitted while none exist.

## Decision made within §2.4 / X-CITE (please confirm)
- SourceList only numbers sources cited by a claim that may render with links. With every claim unverified, the list is empty.
  - **Previews:** `#sources` shows its h2 plus an OWNER-01 ContentSlot ("Source list").
  - **Production:** the whole `#sources` section is hidden while empty, the same way it drops unverified sentences and their sources. It reappears automatically once a claim is verified.

## Acceptance
- [x] R-WHY-1…6. Headings run h1 → h2 ×4. Title is "The Need in Ohio | Steady Strides".
- [x] `npm run build` shows **3** "Unsourced claim" badges (`<mark data-claim>` for each of the 3 IDs). The PreviewNotice also lists them.
- [x] `V-STRICT` (`SS_STRICT=1 npm run build`) exits non-zero and names all 3:
  - `Unverified claim appalachia-rates-mortality: needs-review`
  - `Unverified claim nine-of-ten-appalachia: blocked`
  - `Unverified claim ohio-mortality-rank-18pct: blocked`
- [x] `V-PROD` passes. `dist/why-it-matters/index.html` has 0 hits for "roughly 18%", "considerably more likely to die", "Nine of the ten Ohio counties", "Unsourced claim", `<mark` and `content-slot`. "These gaps…" still renders (the AGENT-02 side effect is as designed).
- [x] Copy test and `npm test -- citations` (7/7) pass. The claim texts match the brief.
- [x] Local test with one claim set to `verified` (reverted, never committed):
  - Footnotes `#cite-…-1..3` link to `#source-<id>`, and each source item links back to its `#cite-…`.
  - JSON-LD `citation` lists the 3 URLs.
  - Production keeps the verified sentence plus `#sources` and still drops the blocked ones.

## V-PAGE
- V-CORE: build ✔, check 0/0/0 ✔, lint (eslint + html-validate) ✔, test 43/43 ✔, prettier clean.
- V-DIST: `verify:dist` ✔ and `verify:flags` ✔. `verify:links` ✔.
- V-A11Y: 9/9 pass axe. V-PROD ✔.
- Keyboard pass at 375px and 1280px: skip link → header → Get Involved → Donate → footer. Slots are not focusable.

## Concern for the Integrator / P3-QA
- **V-STRICT stops at the first failing page.** Before this change it died at `/404` on the global `Open launch flags: …` guard (`launch.ts`, BaseLayout) and never reached the Why page. So the claim IDs could not appear.
  - **Fix in Owns:** `why.ts` now builds the citation index when it loads. Under STRICT, the aggregated claim error is thrown before any page renders.
  - **Side effect:** while the claims are unresolved, V-STRICT reports the claim error instead of the launch-flag list. Once the claims are resolved, the flag list shows again.
  - For a single combined report, a later lane (owner of `launch.ts`/BaseLayout) could gather both lists into one error.
