# P3-AUD-03 — Rural mobile performance audit

## Verdict

Local V-LH passed on all nine built routes and all 27 runs. The seven indexable routes scored 100 in each Lighthouse category. The two intentional `noindex` routes scored 69 in SEO and are exempt from that assertion. The 150 KB mobile hero-image limit is pending a real hero asset. The configured public URL returned Netlify 404, so deployed G3 measurements and edge headers remain unverified.

## Build and methods

- Audited clean `origin/swarm/p3` at `1c49d5418532c16356174bf23e5f8ab148edf758` with cached, lockfile-matched packages and Node 24.24.0. Ran `CONTEXT=production npm run build` and `CONTEXT=production SS_REQUIRE_ALL_CHECKS=1 npm run verify:lh -- --collect.numberOfRuns=3` with Chrome 159 and Lighthouse 13.9.0. LHCI returned 0 after processing nine URLs and 27 runs.
- V-LH uses the built-in mobile simulation at 412 × 823 CSS px, DPR 1.75, 150 ms RTT, 1,638.4 kbps down and 4× CPU. Each table value is a median across three cold navigations. The LCP range is the minimum and maximum of those runs. Route `/404.html` is the built fixture served as HTTP 200 by the local server.
- Independently tested cold navigation with Playwright Chromium 160.0.8195.19 and CDP network and CPU throttling. Mobile viewport 360 × 800 CSS px, DPR 2, 4× CPU. Applied profiles were 1,600/750 kbps and 150 ms latency (slow 4G), and 400/400 kbps and 400 ms latency (slow 3G). Ran three isolated browser contexts per route and profile. The local server applied the rules from `netlify.toml` and gzipped HTML, CSS and JS. LCP came from PerformanceObserver, and CLS used the maximum layout-shift session window. Waited for network idle, fonts ready and a final 250 ms observation window. These are local Chrome emulations, with no handset, cellular packet loss, TLS or CDN latency.
- Sizes use decimal KB. Lighthouse network transfer includes response overhead. Inline CSS is included in the HTML in the first table and counted separately when checking the CSS budget. Non-page downloads, such as social preview images, are listed separately.

## Lighthouse mobile — three runs per route

Design §3.7 budgets are total ≤ 1,000 KB with a photo-free target < 400 KB, fonts ≤ 120 KB, JS ≤ 15 KB gzip, CSS ≤ 30 KB gzip, slow-4G LCP ≤ 2.5 s, CLS 0.00 and applicable scores ≥ 95. The image column contains the fetched header logo. The hero-photo budget stays open until the photo lands.

| Route | Perf/A11y/BP/SEO | LCP ms (range) | CLS median/max | HTML KB | Fonts KB | Image KB | External CSS KB | JS KB | Total KB | LCP element at 412px |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `/` | 100/100/100/100 | 755 (754–755) | 0/0 | 9.45 | 58.63 | 4.64 | 2.82 | 4.20 | 79.73 | Hero h1 |
| `/about/` | 100/100/100/100 | 753 (753–755) | 0/0 | 5.42 | 58.63 | 4.64 | 2.82 | 1.21 | Vision paragraph |
| `/approach/` | 100/100/100/100 | 755 (754–758) | 0/0 | 8.57 | 58.63 | 4.64 | 2.82 | 4.20 | Lead paragraph |
| `/why-it-matters/` | 100/100/100/100 | 753 (753–754) | 0/0 | 5.83 | 58.63 | 4.64 | 2.82 | 1.21 | Introductory section paragraph |
| `/get-involved/` | 100/100/100/100 | 754 (754–754) | 0/0 | 7.83 | 58.63 | 4.64 | 2.82 | 4.20 | Lead paragraph |
| `/contact/` | 100/100/100/100 | 757 (754–771) | 0/0 | 6.73 | 58.63 | 4.64 | 2.82 | 4.20 | Lead paragraph |
| `/privacy/` | 100/100/100/100 | 753 (753–755) | 0/0 | 5.00 | 58.63 | 4.64 | 2.82 | 1.21 | Forms details list item |
| `/thanks/` | 100/100/100/69¹ | 754 (754–755) | 0/0 | 5.24 | 58.63 | 4.64 | 2.82 | 1.84 | Footer mission paragraph |
| `/404.html` | 100/100/100/69¹ | 756 (753–757) | 0/0 | 5.11 | 58.63 | 4.64 | 2.82 | 1.21 | Footer mission paragraph |

¹ `src/pages/thanks.astro` and `src/pages/404.astro` explicitly set `noindex`. `lighthouserc.cjs` applies the SEO threshold to the seven indexable routes. The Lighthouse layout-shift audit reported no entries across all 27 runs.

## Applied throttling — three runs per route and profile

| Route | Slow 4G LCP ms (range) | Slow 3G LCP ms (range) | CLS 4G/3G | Transfer KB | CSS gzip KB incl. inline | LCP at 360px |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `/` | 608 (600–620) | 1404 (1404–1404) | 0/0 | 78.84 | 6.29 | Lead paragraph |
| `/about/` | 576 (564–580) | 1316 (1304–1324) | 0/0 | 72.05 | 4.85 | Vision paragraph |
| `/approach/` | 584 (576–592) | 1372 (1368–1372) | 0/0 | 77.99 | 5.64 | Lead paragraph |
| `/why-it-matters/` | 576 (556–580) | 1336 (1304–1348) | 0/0 | 72.47 | 4.89 | Geography paragraph |
| `/get-involved/` | 588 (584–672) | 1372 (1368–1384) | 0/0 | 77.31 | 5.41 | Lead paragraph |
| `/contact/` | 568 (528–572) | 1380 (1348–1396) | 0/0 | 76.24 | 5.14 | Lead paragraph |
| `/privacy/` | 568 (568–572) | 1320 (1312–1324) | 0/0 | 71.65 | 4.46 | Forms details list item |
| `/thanks/` | 560 (552–572) | 1328 (1324–1328) | 0/0 | 72.38 | 4.87 | Footer mission paragraph |
| `/404.html` | 556 (508–560) | 1288 (1284–1296) | 0/0 | 71.74 | 4.87 | Footer mission paragraph |

The reported transfer and CSS sizes were identical across profiles. All 54 cold navigations recorded CLS 0 with no layout-shift entries. The largest observed LCP was 672 ms on slow 4G and 1,404 ms on slow 3G. Home's text LCP moved from the heading at 412 px to the lead paragraph at 360 px. Design §3.7 gates slow 4G at 2.5 s. The slow-3G results describe additional headroom on the photo-free build.

## Asset inventory and gzip checks

| Asset | Bytes on disk | Gzip bytes | Source |
| --- | ---: | ---: | --- |
| Atkinson Hyperlegible Next Latin WOFF2 | 33,996 | — | `src/styles/fonts.css`, `src/layouts/BaseLayout.astro` |
| League Spartan Latin WOFF2 | 24,020 | — | `src/styles/fonts.css`, `src/layouts/BaseLayout.astro` |
| Built BaseLayout stylesheet | 10,946 | 2,380 | `src/layouts/BaseLayout.astro`, scoped component styles |
| Header JS | 855 | 450 | `src/components/Header.astro` |
| Form setup JS | 1,949 | 978 | `src/components/Form.astro` |
| Form enhancement JS | 2,640 | 1,299 | `src/scripts/form-enhance.ts` |
| Thanks JS | 280 | 202 | `src/pages/thanks.astro` |
| Header logo WebP | 4,336 | — | `src/components/Header.astro`, `src/assets/brand/` |
| Emitted full logo and mark PNGs | 143,481 + 66,959 | — | `src/assets/brand/` |
| Public OG PNG | 48,909 | — | `public/og-default.png` |
| Public favicon ICO, 32 px PNG, touch PNG | 3,848 + 1,211 + 11,861 | — | `public/favicon.ico`, `public/favicon-32.png`, `public/apple-touch-icon.png` |

The PNG originals and OG image were absent from the measured page loads. The two Latin fonts total 58,016 bytes on disk, about 74–81% of the Lighthouse page transfer. The largest per-page JS payload was 2,727 bytes gzip on Home, Approach, Get Involved and Contact. The 652-byte Thanks payload includes the header and Thanks script. Other routes load 450 bytes. Executable JS is external. Inline JSON-LD is part of the document. For CSS, the gzip estimate compresses each page's combined inline style blocks, then adds the 2,380-byte external stylesheet. The estimate ranges from 4,456 to 6,293 bytes per page.

## Caching and CSP

- `netlify.toml:8–19` sets CSP, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff` and `Permissions-Policy: camera=(), microphone=(), geolocation=()`. The mirrored local server returned all four on HTML, `robots.txt`, the public 32 px favicon and seven requested hashed asset URLs.
- The configured CSP was `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'`. Both throttled profiles recorded zero CSP violations or failed requests on navigation.
- The hashed font, CSS, WebP and JS responses carried `Cache-Control: public, max-age=31536000, immutable`. The repo specifies no override for HTML, `robots.txt` or public favicons. During the warm Home → About test, Resource Timing reported zero transfer bytes for both fonts, shared CSS, header WebP and header JS.
- `curl.exe -sS -D - -o NUL --max-time 15 https://steady-strides.netlify.app/` returned `HTTP/1.1 404 Not Found`, `Server: Netlify`, and `Cache-Control: private, max-age=0`. This is the configured origin in `astro.config.ts` and `src/lib/env.ts`. That response measures the host's error page. Live page, asset headers and G3 scores remain open.

## Findings by owner

| ID | Severity | File and owning lane | Evidence | Concrete fix or closeout |
| --- | --- | --- | --- | --- |
| PERF-01 | Must | `astro.config.ts:7`, `src/lib/env.ts:3–4`, `netlify.toml:1–19` · INFRA / CORE · P3-LCH-01 | Configured public origin serves Netlify 404. Deployed G3 metrics remain unverified. | Verify the actual Netlify project and production `SITE_URL`, then publish the production build. Repeat mobile Lighthouse against the reachable origin and slow-4G Home. Capture deployed headers for Home, a real missing route and a hashed CSS/font URL. |
| PERF-02 | Should | `src/layouts/BaseLayout.astro:28–30,47–55`, `src/styles/fonts.css` · CORE · P3-FIX-SHELL | Every page preloads both variable Latin fonts (58,016 payload bytes). Design §3.7 specifies only body regular preload. The current visual spec documents both, and CLS was 0 in all measured profiles. | Compare body-only preload against the current setup on 360 and 412 px with cold slow-3G/4G runs. Keep the body-only preload if CLS remains 0 and slow-4G LCP stays within 2.5 s. Otherwise record the measured exception and align the spec before changing preload priority. |
| PERF-03 | Should | `src/assets/photos/index.ts:9–15`, `src/pages/index.astro:39–48`, `src/components/Img.astro` · GLOBAL-CONTENT / PRIMITIVES · P3-CNT-05, P3-FIX-UI if needed | `homeHero` and all other photo keys are null. Logo-only transfer passes the photo-free target. There is no mobile hero candidate to check against 150 KB. | When approved photos land, inspect every generated mobile candidate, compress the largest to ≤ 150 KB and rerun total-transfer, Home LCP and CLS checks on the production build. Keep dimensions and the existing eager/high-priority hero behavior. |
