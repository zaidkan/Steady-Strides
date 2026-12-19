# P2-PG-ABOUT-F1

Integration base `76dfb40` on `swarm/p2`.

## Layout and diagnosis

- `.section.about-head[data-tone]` has specificity `(0,3,0)` against Section's scoped `(0,2,0)`. Appending a late Section-equivalent rule left the About heading's computed bottom padding at `0px` throughout the browser checks.
- The integration report records CLS `0.341` in one of five runs. The exact outlier did not recur in ten About Lighthouse runs on the unchanged integration base. The report has no per-element trace for that run.
- A 450 ms delay to both font responses reproduced a notice rewrap at 540px. The notice shrank by 25.59px and moved the About page below it, for CLS `0.47162`. At 1280px the font swap moved the prose column 59.81px and changed the Purpose paragraph by one line, for CLS `0.01830`.
- On About, widths below `48em` give the preview summary room for two lines and constrain its text to `30rem`. The prose measure is `44em`, within 1.15px of the loaded font's original `68ch` at the default body size. The built stylesheet was present on About only across all nine static pages.
- After both adjustments, all 17 tested widths from 320px to 1440px kept the measured geometry stable during the 450 ms font delay. Raw CLS was `0.00019` at 540px and `0.00012` at 1280px, with a maximum of `0.000192` across the sweep. The Lighthouse mobile width of 412px recorded `0` in the same stress check.

## Verification

| Check | Result |
| --- | --- |
| `npm run build` | 9 pages built. |
| `npm run check` | 122 files, 0 errors, 0 warnings, 0 hints. |
| `npm run lint` | ESLint and HTML validation passed. |
| `npm test` | 43 tests passed across 6 files. |
| `npm run verify:dist` and `npm run verify:flags` | 9 HTML pages and built CSS checked. All 4 future route flags passed. |
| `npm run verify:a11y` | Pa11y passed 9 of 9 URLs with zero errors. |
| `npm run dev` with keyboard traversal | 15 page focus stops at 375px and 19 at 1280px. Each matched `:focus-visible`, and Enter toggled the preview summary at both widths. |
| `npm run verify:lh -- --collect.url=http://localhost/about/ --collect.numberOfRuns=10` | All 10 raw preview reports had CLS `0` and scores of 100 for performance, accessibility, and best practices. LCP ranged from 754 to 762 ms. |
| `CONTEXT=production npm run build`, then `verify:dist` and `verify:flags` in the same context | 9 pages built. Dist check confirmed no content slots, preview notices, or unsourced claim markup. All 4 future route flags passed. |
| `CONTEXT=production npm run verify:lh -- --collect.url=http://localhost/about/ --collect.numberOfRuns=5` | All 5 raw production reports had CLS `0` and scores of 100 for performance, accessibility, best practices, and SEO. LCP ranged from 754 to 757 ms. |
