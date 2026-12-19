# P3-FIX-SHELL — Shell, SEO and styles audit fixes

Based on `4a6a273` on `swarm/p3`, which contains the requested audit set through `a6cdea9` and the launch-readiness report.

## Findings

| Finding | Resolution |
| --- | --- |
| AUD-02-01 | With JavaScript disabled below `64em`, the expanded header participates in normal scrolling and anchor navigation uses a single spacing token for its top offset. The fallback selector is more specific than the scoped sticky rule, which the build can load later. The enhanced mobile menu and compact desktop header retain their existing behavior. |
| AV-38 | The footer contact group renders when there is email or social content, or when the preview renders the corresponding owner slots. Production omits the empty element and its unused tablet grid row while OWNER-02 and OWNER-04 remain open. |
| AUD-05-05 | Both `og:image:alt` and `twitter:image:alt` describe the shared social image using the organization name and the existing tagline visible in the PNG. Every current page uses that image. A future page-specific image needs a matching description and a contract change for per-image alt metadata. |
| PERF-02 | Preload the Atkinson body face only, as design §3.7 specifies. League Spartan is discovered through CSS with its existing metric-matched fallback. The comparison below found CLS `0` for both strategies and sufficient headroom under the 2.5s slow-4G LCP budget. |

AV-32, AUD-05-01, and PERF-01 still depend on DN-23 for a public deployment. The Facebook and LinkedIn share inspectors and public Lighthouse check remain part of the launch lane. Copy and brand decisions from the audits stay with their assigned owner lanes. The earlier dual-preload description in `docs/visual-spec.md` records the Phase 2 implementation. Its update belongs to the docs owner.

## Font preload comparison

Compared the production build's unchanged dual-preload HTML with a local HTTP variant that removed only the display preload. Chrome used a cold browser context on every run, 4× CPU throttling, 150 ms latency at 1,600/750 kbps for slow 4G, and 400 ms latency at 400/400 kbps for slow 3G. Two navigations per strategy and row, 24 in total. The body-only variant still fetched both fonts. Its display font request came from CSS. All 24 navigations had raw CLS `0` with no layout-shift entries.

| Route | CSS width | Profile | Dual-preload LCP (ms) | Body-only LCP (ms) |
| --- | ---: | --- | ---: | ---: |
| `/` | 360 | Slow 4G | 584–632 | 548–580 |
| `/` | 360 | Slow 3G | 1376 | 1340–1344 |
| `/` | 412 | Slow 4G | 592–624 | 576–616 |
| `/` | 412 | Slow 3G | 1376 | 1300–1344 |
| `/about/` | 412 | Slow 4G | 592–612 | 572–576 |
| `/about/` | 412 | Slow 3G | 1312–1328 | 1228–1264 |

## Verification

| Check | Result |
| --- | --- |
| V-CORE | Build produced 9 pages. Astro checked 122 files with zero diagnostics. ESLint and HTML validation passed. Vitest passed 43 tests across six files. |
| V-DIST and V-A11Y | Preview dist and flag checks passed. Pa11y reported zero errors on all 9 preview routes. |
| Static preview keyboard and metadata | All nine pages at 375×800 and 316×232 with JavaScript disabled passed the skip-link check and 215 visible focus stops per size. With JavaScript enabled, 167 stops at 375px and 209 at 1280px remained visible. The mobile menu opened by keyboard and Escape returned focus to its toggle on all nine routes. Each page emitted both share-image descriptions, both owner slots in the footer, and exactly one font preload. |
| Native 400% zoom in preview | Chromium's native page zoom gave a 316×232 CSS viewport with JavaScript disabled. Home, Contact and Get Involved each placed the H1 at y=64 after the skip link. All 92 sequential focus stops across the three pages were visible. |
| V-LH in preview | All 9 raw reports recorded CLS `0`, with performance, accessibility and best practices all scoring 100. LCP ranged from 753 to 756 ms. |
| V-PROD and production V-A11Y | `CONTEXT=production npm run build`, `verify:dist` and `verify:flags` passed. The nine built pages contained no ContentSlot, PreviewNotice or unsourced claim markup. Pa11y reported zero errors on all 9 production routes. |
| Static production keyboard and metadata | All nine pages emitted the two image alt tags and the single body preload. No `.footer-connect` elements rendered, and the tablet template had two rows. At 375×800 and 316×232 there were 206 visible focus stops per size with JS disabled. Native 400% zoom exposed all 89 stops on Home, Contact and Get Involved, with the H1 at y=64 after the skip link. |
| V-LH in production | All 9 raw reports recorded CLS `0`. Performance, accessibility and best practices scored 100 throughout. SEO scored 100 on the seven indexable routes. LCP ranged from 753 to 755 ms. |
| `npm run dev` keyboard pass | Covered all nine pages at 375px and 1280px. Verified 167 and 209 visible focus stops respectively. The local browser harness hid Astro's dev-only toolbar after it covered a desktop footer link. |
