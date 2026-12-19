# P3-AUD-05 — Links, SEO, structured data, and conversion paths

Audited `8902982` on `swarm/p3` with the configured default origin `https://steady-strides.netlify.app`. The branch advanced to `c46cb5c` with the copy audit report and identical site source. Both local builds passed V-LINKS and V-DIST. Every shortest path in design §3.1 met its click budget. The public hosting and social-preview checks remain blocked on DN-23, and three statistic claims remain open under DN-02.

## Findings

| ID | Severity | Owning lane and file | Evidence | Concrete fix |
| --- | --- | --- | --- | --- |
| AUD-05-01 | must | **INFRA → P3-LCH-01 + Dispatcher**, [`netlify.toml`](../../netlify.toml), [`src/lib/env.ts`](../../src/lib/env.ts), [`astro.config.ts`](../../astro.config.ts) | Chrome received Netlify `404 Site not found` for `/` and `/og-default.png` on the configured hostname. `gh api repos/zaidkan/Steady-Strides/deployments --paginate` returned `[]`. Facebook Sharing Debugger and LinkedIn Post Inspector require a publicly retrievable deploy preview. | Resolve DN-23, link the Netlify project, and supply the working public preview URL. Set the agreed canonical `SITE_URL` in the build environment. Verify public home, robots, sitemap and image responses, then run the two share inspectors and record each title, description and image. |
| AUD-05-02 | should | **CITATIONS / PAGE-WHY → CNT-B + owner DN-02**, [`src/content/pages/why.ts`](../../src/content/pages/why.ts#L13), [`src/content/sources.ts`](../../src/content/sources.ts) | `appalachia-rates-mortality` combines prevalence with a mortality comparison against suburban residents. CDC covers distressed Appalachian counties, JOM compares Appalachian and non-Appalachian Ohio prevalence, and Ohio University summarizes Southeast Ohio mortality against state and national rates. The reviewed sources leave the stated suburban mortality comparison unsupported. | Through DN-02, supply evidence using the same population, geography and mortality comparator, or approve a narrower replacement. Keep the original claim gated until the owner signs off. |
| AUD-05-03 | should | **CITATIONS / PAGE-WHY → CNT-B + owner DN-02**, [`src/content/pages/why.ts`](../../src/content/pages/why.ts#L22), [`src/content/sources.ts`](../../src/content/sources.ts) | `ohio-mortality-rank-18pct` asserts a national ranking and roughly 18% decade increase. KFF's displayed age-adjusted series covers 2021–2024 and shows 23.7 versus 21.7 deaths per 100,000 for Ohio versus the US in 2024. The AHR indicator is self-reported diagnosed prevalence. | Ask the owner to approve the already documented KFF-based above-national-average replacement or provide a consistent mortality series and ranking for the original wording. Keep the original claim gated. |
| AUD-05-04 | should | **CITATIONS / PAGE-WHY → CNT-B + owner DN-02**, [`src/content/sources.ts`](../../src/content/sources.ts), [`src/content/pages/why.ts`](../../src/content/pages/why.ts#L33) | `ohio-alliance-vinton` has `url: null`. Ohio University's article reports that Vinton had Ohio's highest rate for 2018–2022 and gives a regional result. It supplies no county table establishing the nine-of-ten ranking. | Obtain the Alliance report and underlying county ranking via DN-02, or ask the owner to approve the documented narrower Southeast Ohio/Vinton replacement linked to the verified publisher page. Keep the original claim gated. |
| AUD-05-05 | could | **SEO → P3-FIX-SHELL**, [`src/components/SEO.astro`](../../src/components/SEO.astro#L29), [`src/lib/seo.ts`](../../src/lib/seo.ts#L13) | All nine pages emit `og:image` and `twitter:image` in both builds. All 18 page/build combinations lack `og:image:alt` and `twitter:image:alt`. Open Graph recommends an image description. [Open Graph protocol](https://ogp.me/#structured) | Add a description alongside the default social image and allow an appropriate description for any page-specific image. Emit both alt tags and check the generated head and deployed share card. |
| AUD-05-06 | could | **DOCS / INFRA → design owner and Integrator**, [design §3.1](../../.kiro/specs/steady-strides-site/design.md#L568) | At 375px, opening the Main menu adds one click to alternatives that start with About or Our Approach. Starting from the footer matches the published counts. The shortest paths all meet the two-click rule. | Specify the footer route in the mobile plan paths, or annotate the extra click for the Main menu. Retain the direct Home and mobile-bar paths. |

## Verification

| Check | Preview | Production |
| --- | --- | --- |
| `npm run build` | 9 pages | 9 pages with `CONTEXT=production` |
| `npm run verify:links` | Exit 0, 17 link records | Exit 0, 17 link records |
| `npm run verify:dist` | Exit 0, 9 HTML pages and built CSS | Exit 0, 9 HTML pages and built CSS |
| Independent `dist` inventory against local Astro preview | All 13 unique fragments resolved to one target. All 15 local request URLs for links, form actions and schema assets returned 200. | Same counts and results. An intentionally unknown path and canonical `/404` returned 404. |
| Canonical and social metadata | One absolute canonical per page. `og:url` matches it. All 9 titles and descriptions matched across HTML, OG and Twitter. Descriptions used 27–159 characters. The share PNG returned 200 locally with `image/png`, 48,909 bytes and intrinsic size 1200×630. | Same. `/contact/?interest=programs` lands on the contact page, whose canonical excludes the query. |
| Robots | `User-agent: *` and `Disallow: /`. Every page emitted `noindex`. | `User-agent: *`, `Allow: /` and the absolute `sitemap-index.xml` URL. `/thanks/` and the custom 404 emitted `noindex`. The seven sitemap pages were indexable. |
| Sitemap | Index lists one sitemap, with seven canonical routes. `/thanks/`, `/404`, `/dev/` and the four disabled feature routes were absent. The preview robots file does not advertise the sitemap. | Same seven routes and exclusions. Robots advertises the sitemap index. |
| JSON-LD | One parseable `NGO` node on every page. Extra types were `WebSite` on Home, `AboutPage` on About, `ContactPage` on Contact and `WebPage` on Why It Matters. The organization ID and local logo asset resolved consistently. IRS fields were absent with `irsApproved=false`. | Same. Code Snippet validation of actual built scripts for Home, About and Contact returned HTTP 200 with 0 errors and 0 warnings on each. [Schema Markup Validator](https://validator.schema.org/) |
| Social inspectors | Public origin unavailable. See AUD-05-01. | Public origin unavailable. See AUD-05-01. |

A disposable two-page fixture verified that the same Linkinator configuration exits `1` for a missing fragment and a broken nested URL. An additional HTTP crawl of production, seeded with Home, Thanks and the custom 404, passed 20 link records.

## Conversion paths

Playwright ran the 17 sequences below at both widths in each build, for 68 walks. Counts start on Home and include opening the Main menu. Scrolling and form entry are outside the count. The Get Help goal maps to the existing risk test, program finder and Get in touch controls. Browser checks confirmed the two external tools open in new tabs, and their public pages were checked separately.

| Goal or design path | Destination or proof | 375px | 1280px |
| --- | --- | ---: | ---: |
| Get Help or Contact → hero **Get in touch** | `/contact/?interest=programs`, contact form present with Programs preselected | 1 | 1 |
| Contact → primary navigation | `/contact/`, contact form present | 2 | 1 |
| Contact via **Our Approach → Contact** | `/contact/?interest=programs`, Programs preselected | 3 | 2 |
| Program updates or email → Home **Stay connected** | Inline newsletter field on `/` | 0 | 0 |
| Program updates → **Our Approach** | `/approach/`, newsletter under `#upcoming` | 2 | 1 |
| Check risk → Home health action | CDC risk-test page in a new tab | 1 | 1 |
| Check risk → **Our Approach → risk test** | Same CDC action | 3 | 2 |
| Find a program → **Our Approach → Find a CDC-recognized program** | CDC registry in a new tab | 3 | 2 |
| Volunteer → Home **Volunteer** | `/get-involved/#volunteer`, Volunteer form visible | 1 | 1 |
| Volunteer → **Get Involved → Volunteer** | Mobile bar or desktop hero, then jump link to the same form | 2 | 2 |
| Partner → Home **Partner with us** | `/get-involved/#partner`, Partner form visible | 1 | 1 |
| Partner → **Get Involved → Partner with us** | Mobile bar or desktop hero, then jump link to the same form | 2 | 2 |
| Partner → **About → Partner with us** | Same Partner anchor and form | 3 | 2 |
| Donate → mobile bar or desktop header | `/get-involved/#donate`, coming-soon section with `donations=false` | 1 | 1 |
| Donate → **Join the email list** | `/get-involved/#stay-connected`, newsletter field visible | 2 | 2 |
| **About → Why It Matters → Donate** | Same Donate section | 4 | 3 |
| **About → Why It Matters → Get Involved** | `/get-involved/` | 4 | 3 |

The seven alternatives starting with Our Approach or About were also checked from the footer at both widths in production. At 375px they each saved one click compared with the Main menu. In particular, Home footer → Our Approach → CDC registry took two clicks at both widths. The footer paths matched the desktop counts shown above.

OWNER-09 keeps payments inactive. The tested Donate conversion is the built-in newsletter fallback. No payment or form submission was made for this audit.

## External links and DN-02

Opened all five populated `sources.ts` URLs in Chrome. They returned 200, including CDC and JOM, which V-LINKS skips. The built HTML had two other distinct external action links, both on CDC hosts. The Why It Matters preview displayed all three unverified claims with badges. Production withheld all three and published no unapproved citation links.

| Registry source or action | Browser evidence and claim disposition |
| --- | --- |
| `cdc-appalachia` | The CDC page discusses prevalence in distressed Appalachian counties and a national comparison. It does not measure Ohio suburban mortality. AUD-05-02. [CDC](https://www.cdc.gov/diabetes/health-equity/improving-health-appalachia.html) |
| `ohio-u-diabetes-belt` | The article cites higher Southeast Ohio mortality relative to state and national rates. It reports Vinton as highest in Ohio at 88.3 per 100,000 in 2018–2022, without providing all top-ten county classifications. AUD-05-02 and AUD-05-04. [Ohio University](https://news.ohio.edu/news/2024/03/revolutionizing-diabetes-care-ohio-universitys-impact-appalachian-diabetes-belt) |
| `jom-endocrinologist` | JOM compares Appalachian and non-Appalachian Ohio counties. Mean prevalence was 12.3% versus 11.2% in the reported study. The study result does not provide the suburban mortality comparison. The page supplies a March 20, 2026 publication date, so CNT-B can record `year: 2026` when updating the source under AUD-05-02. [Journal of Osteopathic Medicine](https://jom.osteopathic.org/abstract/disparities-in-endocrinologist-distribution-and-diabetes-outcomes-in-appalachian-and-non-appalachian-counties-of-ohio/) |
| `kff-diabetes-deaths` | Ohio exceeds the national age-adjusted death rate in the displayed 2021–2024 series. This supports the proposed narrower comparison, leaving the decade-change claim for the owner. AUD-05-03. [KFF State Health Facts](https://www.kff.org/state-health-policy-data/state-indicator/diabetes-deaths-and-death-rates-per-100000/) |
| `ahr-diabetes-oh` | The definition measures self-reported diagnosed diabetes among adults. Its rank is a prevalence rank. AUD-05-03. [America's Health Rankings](https://www.americashealthrankings.org/explore/measures/Diabetes/OH) |
| `ohio-alliance-vinton` | Registry URL is empty. The university summary identifies the Alliance report and supports the narrower Vinton statement. The county table remains needed for the original claim. AUD-05-04. [OHIO Alliance for Population Health](https://www.ohio.edu/chsp/advance/ohio-alliance-population-health-partnerships) |
| CDC risk test | 200. Activating the embedded test start button opened the first question. [Prediabetes Risk Test](https://www.cdc.gov/prediabetes/risktest/index.html) |
| CDC DPP registry | 200 after redirect to `/registry`. An Ohio search returned 24 rows, beginning with Adams County Regional Medical Center in Seaman, Ohio. [DPP registry](https://dprp.cdc.gov/registry) |
