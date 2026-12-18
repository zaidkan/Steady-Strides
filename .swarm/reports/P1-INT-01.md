# P1-INT-01 · Wave 1 integration

All 19 Wave 1 tasks were already merged at `038c76d`. The branch includes the dispatcher's ownership update at `dfa70aa`. CI now sets `SS_REQUIRE_ALL_CHECKS=1`. Astro emits executable JavaScript as same-origin files for Netlify's `script-src 'self'` policy.

## Verification

Local runs used Node 24.24.0 with `SS_REQUIRE_ALL_CHECKS=1`. The Pa11y run used the installed Chrome via `CHROME_PATH`.

The first GitHub Actions run passed through `verify:flags`, then Puppeteer's bundled Chrome failed to start under Ubuntu's AppArmor namespace restrictions. The workflow supplies the runner's installed Chrome to Pa11y through `CHROME_PATH` so it can use the system sandbox. GitHub reports that `swarm/p1` has no branch protection or active rules requiring the CI result.

| Gate | Command or check | Result |
| --- | --- | --- |
| V-CORE | `npm run build` | Exit 0. All nine live routes built. |
| V-CORE | `npm run check` | Exit 0. 121 files, zero errors, warnings or hints. |
| V-CORE | `npm run lint` | Exit 0 on the default build. |
| V-CORE | `npm test` | Exit 0. 43 tests in six files, including owner copy, flags register and citations. Phase 1 readability warnings were advisory. |
| V-DIST | `npm run verify:dist` and `npm run verify:flags` | Exit 0. Nine HTML files and built CSS passed. Future routes were absent from the default output, links and sitemap. |
| V-A11Y | `npm run verify:a11y` | Exit 0. Pa11y/axe found zero errors on all nine pages. |
| V-LINKS | `npm run verify:links` | Exit 0. Scanned 16 links. A separate HTTP crawl starting at Home, Thanks and 404 scanned 19 URLs, all HTTP 200. The two allow-listed CDC destinations returned HTTP 200 in a browser. |
| V-PROD | `CONTEXT=production npm run build`, then `npm run verify:dist` and `npm run verify:flags` | Exit 0. Nine pages, zero content slots, preview notices or unsourced badges. |
| Gallery | `SS_GALLERY=1 npm run build` | Exit 0. Ten pages, all 27 fixtures present. A supplemental gallery HTML lint run found the three fixture errors below. |
| Strict citations | `npm run build:strict` and `SS_STRICT=1 SS_GALLERY=1 npm run build` | Both exited 1 as expected. Each reported `appalachia-rates-mortality`, `ohio-mortality-rank-18pct` and `nine-of-ten-appalachia` together. |
| Launch flags | Isolated builds with one flag changed per run | Resources, News, Events and Reports each appeared in their route, footer and sitemap. Invalid enabled donations and IRS configurations failed on the empty URL and EIN respectively. With citation inputs omitted in the isolated copy, the strict launch guard rejected `OWNER-02`. |

The default preview showed the content slots, preview notice and all three unsourced claim badges. Upcoming used the approved owner fallback. The Footer used the text wordmark specified by DN-01 until the reversed logo is supplied. No motion declarations were found beyond the reduced-motion overrides. All nine routes had one H1, unique titles, descriptions within the limit, canonical and OG tags, and parseable JSON-LD. P1-SEO-01 recorded representative Schema.org validation.

Chrome with the Netlify CSP confirmed the Header's single gold Donate link with navy text, mobile menu Escape and focus return, and personalized Thanks copy. Every live page had a skip link and used external files for executable scripts. The six frozen anchors were visible below the sticky Header at 375px and 1280px. The full keyboard walkthrough is part of P1-QA-02.

## Forms and DN-23

The local HTTP test accepted all four JavaScript submissions and verified inline success and validation-summary focus. A forced offline submit retained values and displayed the error. With JavaScript disabled, the local server returned a 303 for each native POST and the generic Thanks page retained `?form=`.

| Form | Local JS on | Local JS off | Live Netlify JS on/off |
| --- | --- | --- | --- |
| `contact` | Pass | Pass | Pending / Pending |
| `volunteer` | Pass | Pass | Pending / Pending |
| `partner` | Pass | Pass | Pending / Pending |
| `newsletter` | Pass | Pass | Pending / Pending |

DN-23 defers all eight live submissions until a Netlify project is linked. The live check must confirm receipt in Netlify Forms, inline success and the native `/thanks/?form=…` redirect. G1 sign-off remains pending.

## Wave 1 follow-ups

- **P1-QA-01-F1**. Enable `events` with the empty data set and run `npm run verify:dist`. AV-16 flags the approved “coming soon” owner copy on `/events/`.
- **P1-FRM-01-F1**. On Contact, submit an empty form, fill all fields and leave the last textarea focused. Click Send with the pointer. The summary disappears on blur and moves Send before the click can reach it. A second click submits.
- **P1-PRM-02-F1**. Run `SS_GALLERY=1 npm run build` followed by `npm run lint`. The ExternalLink fixture produces two `tel-non-breaking` errors.
- **P1-SEO-01-F1**. The same gallery lint run reports `element-permitted-parent` because the SEO fixture renders `<title>` under a body template. The [open decision](../decisions/P1-SEO-01.md) requests ownership for that fixture.

The combined strict gallery check resolves the outstanding P1-CIT-01 integration verification. The [board](../board.md#wave-1-follow-ups) tracks the four follow-ups.
