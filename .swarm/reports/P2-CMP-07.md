# P2-CMP-07 report: Citation visual pass

Branch `p2/p2-cmp-07`, based on `origin/swarm/p2` @ 07b3202.

## Delivered (Owns only; `citations.ts`, `sources.ts` and the strict logic untouched)
- **`Citation.astro`**
  - `sup` at `--step--1` (16px floor), brackets kept, link underlined.
  - **F-4:** line metrics are handled inside the component (`line-height: 1` + `vertical-align: super`), never with a global `sup` reset.
  - **Hit area:** each footnote link is an inline-block at least 24 × 24px (`min-inline-size: 1.5rem`, `0.25rem` block padding). A matching negative block margin cancels the padding, so **the line gap does not change**.
- **`SourceList.astro`**
  - `ol` at `--step--1`, numbers kept and bold, items `--space-s` apart, long URLs wrap.
  - **`:target`:** the jumped-to source gets a mist band and a 4px navy rule. The rule's room and the inset are reserved up front, so nothing shifts.
  - **"Back to text":** links have a ≥ 24px target and sit `--space-xs` apart.
- **`Claim.astro`: unchanged.** Visual spec §3 says the preview-only `mark.unsourced` badge "stays as is" (it is the loud dev signal).
- **`fixtures/Citation.astro`**: the citation now sits **inside a wrapping paragraph**, so the gallery exercises the line gap and axe contrast in running text. The standalone copy was replaced so the anchor ids stay unique.

## Acceptance
- [x] **Footnote targets are ≥ 24px:** sup links measure **24 × 24** at 375 and 1280; "Back to text" measures 83 × 26.
- [x] **`:target` makes the jumped-to source visible:**
  - clicking [1] targets `#source-cdc-appalachia`
  - mist background + 4px navy rule
  - the item is in view and has focus
- [x] **`npm test -- citations`:** 7/7 ✔.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔. V-A11Y 9/9 ✔.
- V-GAL: gallery axe WCAG2AA **0 issues at 375 and 1280** ✔.
- V-OWN: see the PR.
- **Line gap:** the wrapping paragraph measures exactly 7.000 lines at 375 and 2.000 at 1280 (28.8px each), so the footnote adds no extra leading.

## Notes / observations
1. **Overlap trap, the F-4 cousin.** My first try grew the hit area with horizontal padding plus negative margins. That made the link box overlap the `[`, `,` and `]` text, and axe failed `color-contrast` on the `sup` ("background could not be determined because it is overlapped"). The fix is a non-overlapping inline-block at least 24px wide. Rule of thumb: **footnote hit areas must not cover their sibling text.**
2. The trade-off is airier footnote brackets ("[ 1 , 2 ]"), because each digit sits centred in a 24px box. This is the cost of the 2.5.8 target without overlap.
3. **base.css strips list styles from any classed `ol` or `ul`.** SourceList sets `list-style: decimal` again because it has a class; page passes that class an `ol` need the same.
4. No unsourced claim example renders a `sup` (they're all badge-only), so the in-text check lives in the Citation fixture.
