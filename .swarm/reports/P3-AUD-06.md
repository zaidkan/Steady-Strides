# P3-AUD-06 — Launch-readiness inventory

**G3 status: open.** The production-mode build passes locally, but the configured Netlify URL returns 404. The owner still needs to approve launch copy and the Privacy page, confirm the account and form inbox, choose analytics, and sign off on remaining flags. The accessibility and Phase 3 copy findings also need closure before sign-off.

Audited `c46cb5cac2ad1d8ce3d765594b0a527ba1805398` on `origin/swarm/p3` with Node 24.24.0 and cached, lockfile-matched dependencies. This is a read-only inventory. Account, deployment and human checks require the Dispatcher or owner.

## Evidence and strict build

| Check | Result |
| --- | --- |
| `npm run build:strict` (V-STRICT) | Exit 1 during prerender. The shared citation module fails before the Astro build-completion hook can print the open-flag list. The `/404` label is where the shared module first failed. The claims belong to Why It Matters. |
| Register versus runtime definitions | All 37 IDs and statuses matched `docs/flags-register.md` and `src/content/flags.ts`. There are 28 open, two parked and seven resolved. The decision log contained zero recorded DN resolutions. |
| `CONTEXT=production npm run build`, then `verify:dist` and `verify:flags` with the same `CONTEXT` | Passed for nine HTML pages. No preview note, empty content slot or unsourced-claim marker. Seven indexable URLs in `sitemap-0.xml`. Thanks and 404 carry `noindex`. Four distinct form names and six form instances are present in static HTML. |
| `npm run verify:links` on production-mode `dist` | Exit 0, 17 links scanned. `linkinator.config.json` skips CDC, JOM and the current Netlify hostname. The final live recheck and manual allow-list review remain open. |
| Public HTTPS GET to `https://steady-strides.netlify.app/` | `HTTP/1.1 404 Not Found` from Netlify. The GitHub deployments API returned an empty list for this repository. Both checks are public evidence. Netlify account settings and any alternate hostname remain unverified. |

V-STRICT reported the following errors:

```text
Unverified claim appalachia-rates-mortality: needs-review
Unverified claim ohio-mortality-rank-18pct: blocked
Unverified claim nine-of-ten-appalachia: blocked
```

The independent open-flag list below uses the same `isOpen()` predicate as `src/lib/launch.ts`:

```text
AGENT-01, AGENT-02, AGENT-03, AGENT-04, AGENT-08, AGENT-12, AGENT-13,
AGENT-14, AGENT-15, AGENT-17, OWNER-01, OWNER-02, OWNER-03, OWNER-04,
OWNER-06, OWNER-07, OWNER-08, OWNER-09, OWNER-10, OWNER-11, OWNER-12,
OWNER-13, OWNER-14, OWNER-15, OWNER-16, OWNER-17, OWNER-18, OWNER-19
```

G3 accepts a nonzero V-STRICT result when the owner resolves or explicitly signs off on every remaining open flag. Capture the command output **and** the independent list in the G3 evidence while the citation error masks the list. Production builds leave the three unverified claims out. Sources or owner-approved replacements are needed before those claims can ship.

## Owner flags and decisions

“Required” identifies a G3 prerequisite. “Fallback” identifies an item that can remain open with the owner’s written approval of the stated launch behavior. Parked items can be recorded as deferred. The responsible owner for decisions in this table is the Steady Strides owner, with the Dispatcher joining for hosting, accounts and notifications.

| Flag and decision | G3 treatment | Current behavior and decision or input needed | Target lane |
| --- | --- | --- | --- |
| OWNER-01 · DN-02 | Fallback | Three unverified sentences are omitted live. Supply evidence or approve replacements to publish them, or approve omission and review the remaining transition. | L-CNT-B / CITATIONS · P3-CNT-04 |
| OWNER-02 · DN-04 | Required for a verified notification destination | Public email and the email error fallback are hidden. Confirm the owner’s notification inbox and which address, if any, to publish. | L-CNT-A · P3-CNT-02, INFRA · P3-LCH-01 |
| OWNER-03 · no standalone DN | Fallback | Optional phone and mailing address are hidden. Contact shows Columbus, Ohio. Approve the fallback or send exact details. | L-CNT-A · P3-CNT-02 |
| OWNER-04 · DN-09 | Fallback | Social links are hidden. Supply links or approve omission. | L-CNT-A · P3-CNT-02 |
| OWNER-05 · DN-05 | Parked | A custom domain can wait. Approve a working Netlify production URL now or supply the custom domain for DNS and HTTPS work. | INFRA · P3-LCH-01 |
| OWNER-06 · DN-06 | Fallback | Founder story is hidden. Supply exact story and optional founder photo or approve omission. | L-CNT-B · P3-CNT-03 |
| OWNER-07 · DN-06 | Fallback | Team section is hidden. Supply names, titles, bios, headshots or approve omission. | L-CNT-B / GLOBAL-CONTENT · P3-CNT-03/05 |
| OWNER-08 · DN-07 | Fallback | Photo-free path-art layout. Supply or approve photos with consent, alt text and credits. Slots cover Home hero/join, About story, Team, Approach hero and Get Involved volunteer/partner. Recheck media budgets if used. | GLOBAL-CONTENT · P3-CNT-05 |
| OWNER-09 · DN-10, DN-25 | Fallback | Donate links to the interim message and signup. Confirm platform and URL before enabling, or approve that flow or hiding the CTA. | CORE / L-CNT-A · P3-CFG-01, P3-CNT-06A |
| OWNER-10 · DN-10 | Fallback | IRS wording and EIN are off. Confirm status and supply EIN before enabling either in the site copy. The flag requires `site.ein` in `NN-NNNNNNN` format. | CORE / L-CNT-A · P3-CFG-01, P3-CNT-02 |
| OWNER-11 · DN-01 | Fallback | Cropped PNG and provisional favicon/share card. Supply full, mark and reversed SVGs or approve current assets. | GLOBAL-CONTENT / SEO · P3-CNT-01 |
| OWNER-12 · no standalone DN | Fallback | Approach shows the owner’s “coming soon” line and signup. Send confirmed event details or approve the current state. | L-CNT-B · P3-CNT-06B / future event launch |
| OWNER-13 · DN-20, DN-24 | Required | Decide the Home risk-check copy, Approach content, interim Donate copy and Why It Matters description, including exact replacements or omission. | L-CNT-A/B · P3-CNT-06A/B |
| OWNER-14 · DN-19 | Required | Approve Privacy text, actual data uses, launch provider description, revision date and who handles deletion requests. Resolve the shared reply-only note in COPY-06. | L-CNT-A/B / FORMS · P3-CNT-06A/B, P3-FIX-FORMS |
| OWNER-15 · DN-08 | Fallback | Suggested volunteer and partner fields remain. Role cards are hidden. Confirm fields and roles or approve current forms after the live smoke test. | L-CNT-A · P3-CNT-07 |
| OWNER-16 · DN-16 | Fallback with a working signup | Netlify stores newsletter signups by default. Approve that workflow or choose Mailchimp/Buttondown and prove the new delivery path. | CORE · P3-CFG-01 |
| OWNER-17 · DN-18 | Fallback | No FAQ about program costs or insurance. Confirm answers for later or approve omission. | L-CNT-A/B · P3-CNT-06A/B |
| OWNER-18 · DN-23 | Required | Confirm project and team ownership, production URL, repository and form detection. Prove notifications reach the owner’s inbox. | INFRA · P3-LCH-01 |
| OWNER-19 · DN-17 | Required | Analytics provider is null. Choose Cloudflare Web Analytics or Plausible and confirm the authorized account/site value. | CORE / INFRA · P3-CFG-01, P3-LCH-01 |
| OWNER-20 · DN-11 | Parked | English launch. Record any future Spanish-language decision separately. | Owner / Dispatcher · future content |

### Agent flags

| Flag | Decision or closeout | Owner and lane |
| --- | --- | --- |
| AGENT-01, AGENT-02 | DN-02 / OWNER-01. Verify or omit the statistics and close out the paragraph transition. | Owner, L-CNT-B · P3-CNT-04 |
| AGENT-03 | DN-12. Approve punctuation in the partner sentence or keep the brief verbatim. | Owner, L-CNT-A · P3-CNT-06A |
| AGENT-04 | DN-13 / AV-18. Approve heading-case wording, or waive the mixed case in writing. | Owner, L-CNT-A/B · P3-CNT-06A/B |
| AGENT-08 | DN-01 / OWNER-11. Approve the temporary brand assets or supply replacements. | Owner, GLOBAL-CONTENT / SEO · P3-CNT-01 |
| AGENT-12 | DN-15 and G3 link check. Check final submitted destinations by hand. | Dispatcher, QA / CORE · P3-AUD-05, P3-RE-01 |
| AGENT-13, AGENT-14 | DN-20/DN-24 and DN-19. Close the live draft and Privacy approvals. | Owner, L-CNT-A/B · P3-CNT-06A/B |
| AGENT-15 | DN-25. Decide whether the interim Donate CTA stays visible. | Owner, L-CNT-A / SHELL · P3-CNT-06A, P3-FIX-SHELL if needed |
| AGENT-17 | OWNER-12. Accept the existing event fallback or provide dates and links. | Owner, L-CNT-B |
| AGENT-05, AGENT-06, AGENT-07, AGENT-09, AGENT-10, AGENT-11, AGENT-16 | Resolved in code/register. Build year (DN-14 default), contrast, Home subheadline, NGO schema, focus-area list, health disclaimer placement and form warning. Retain regression coverage. | Existing lane owners |

Other §7 decisions: DN-03 keeps the configured Home hero CTAs unless the owner or Dispatcher changes them. DN-14 is implemented as build year and marked resolved in the flag register. DN-15 currently uses CDC. DN-21 and DN-22 are optional evidence and citation decisions under P3-CNT-04. DN-12, DN-13, DN-19, DN-20 and DN-24 have owner questions in [P3-AUD-04](P3-AUD-04.md). The code fallback and a recorded decision are separate evidence.

## Deployment, variables and integrations

| Setting | Repo state | Launch action and evidence |
| --- | --- | --- |
| Netlify project and build | `netlify.toml` runs `npm run build`, publishes `dist` and sets `NODE_VERSION=24`. GitHub CI has repo checks. Neither proves Netlify deployment. | DN-23. Dispatcher and Integrator confirm the project, owner team access, linked repository and deploy/production branch workflow. Use an authorized release candidate to collect preview evidence. |
| `SITE_URL` (build) | `astro.config.ts` and `src/lib/env.ts` default to the unavailable `https://steady-strides.netlify.app`. This value feeds canonical URLs, OG URLs, JSON-LD, robots and sitemap. | Set the chosen HTTPS origin in the production build context, rebuild, and check public canonical/OG URLs, robots and sitemap. A hostname change requires a rebuild for this static output. [Netlify environment variables](https://docs.netlify.com/build/environment-variables/overview/) |
| `CONTEXT` (build and verification) | Only `CONTEXT=production` makes public pages indexable and hides preview placeholders. Non-production builds are `noindex`; Thanks and 404 are always `noindex`. | Confirm the actual release deploy uses Netlify’s production context. Set the same value for local V-PROD and `verify:dist`. Confirm a preview remains `noindex` and production allows crawling. |
| QA-only variables | `SS_STRICT=1` is injected by `build:strict`. `SS_PHASE=3` enables strict copy/readability tests. `SS_GALLERY=1` can expose the gallery in a build. `SS_REQUIRE_ALL_CHECKS=1` guards verification scripts. `CHROME_PATH`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, `SS_SCREENSHOT_REVISION`, `GITHUB_HEAD_REF` are tooling/CI inputs. | Keep strict mode and gallery out of the production deploy environment. Set QA flags on their own checks. The repo declares no production provider secrets as environment variables. |
| Domain, DNS and HTTPS | DN-05 custom domain is parked; current Netlify hostname responds over HTTPS with 404. No custom DNS or redirect configuration is in `netlify.toml`. | Pick a reachable primary hostname. If using a custom domain, Dispatcher confirms registrar/DNS access, applies Netlify’s assigned DNS records, checks certificate for primary and aliases, and verifies HTTP to HTTPS and apex/www to primary redirects. Record final URL. [Netlify external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/), [Netlify HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/) |
| Form detection | Built names `contact`, `volunteer`, `partner`, `newsletter` include `data-netlify`, hidden `form-name` and `bot-field`. Newsletter is on Home, Approach and Get Involved. | DN-23. Enable detection in Netlify Forms and redeploy. Confirm all four names appear when using Netlify newsletter. Test four named forms both JS on and off using synthetic data. Expect inline success/focus with JS and `/thanks/?form=<name>` with native POST. Verify dashboard storage, validation, offline/server-error path and owner inbox delivery. Confirm the right newsletter schema on all three instances. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/), [Netlify form notifications](https://docs.netlify.com/manage/forms/notifications/) |
| Notifications | Recipient lives in Netlify settings. Repo contact email is currently null. | DN-04/DN-23. Dispatcher configures Forms → Submission notifications on the release project for all applicable forms, sends a production smoke test after approval, and records destination confirmation without including submitted data. |
| Newsletter | `src/config/integrations.ts` uses `netlify`, blank `actionUrl`. The adapter supports Mailchimp and Buttondown with an absolute HTTPS action. | DN-16. Accept Netlify retention/export or set the verified provider action and test the actual subscription. If switching providers, check form field casing, success/error flow, delivery and the exact external CSP `form-action` origin. Review Privacy. |
| Analytics | `provider: null`, empty `token`. Repo has no analytics runtime snippet; setting a provider alone only activates the draft note in `src/pages/privacy.astro`. | DN-17/DN-19. Pick provider, implement the approved snippet through P3-CFG-01/LCH-01 with appropriate ownership, and allow only the necessary provider origins. Prove one page view appears in the correct account and Privacy matches the actual setup. |
| Donation and future routes | `resources`, `news`, `events`, `reports`, `donations`, `irsApproved` all false. Donation platform null and URL blank. | Keep future pages off for launch. DN-10/DN-25 determine Donate behavior and IRS wording. Test valid links and IRS-specific JSON-LD only if authorized/enabled. |
| CDC links and CSP | Configured CDC risk test and DPP registry. CSP currently limits scripts and form actions to self; hashed assets are immutable for one year. | Verify the two CDC tools in a real browser on mobile. Public documents reached the risk-test page and the DPP JavaScript shell, so complete the interaction check in P3-AUD-05/RE-01. On the launch host, capture headers on Home, a real 404 and hashed assets. After any integration change, inspect console/security-policy violations and actual network requests. [CDC risk test](https://www.cdc.gov/prediabetes/risktest/index.html), [CDC DPP registry](https://dprp.cdc.gov/Registry) |
| Search Console and sitemap | Local production `robots.txt` allows crawling and advertises `/sitemap-index.xml`; both use the build-time origin. No account proof was available in the audit. | Dispatcher verifies the property for the chosen origin and submits the live sitemap index. Check indexable URLs and excludes (Thanks, 404 and disabled routes), then record property and sitemap submission evidence. [Search Console ownership](https://support.google.com/webmasters/answer/9008080?hl=en), [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en) |

## Blocking work and handoffs

| ID | Severity | Owner, decision and lane | Evidence and closure |
| --- | --- | --- | --- |
| G3-01 | Must | Dispatcher + owner · DN-23, DN-04, DN-05 if custom · INFRA / P3-LCH-01 | `netlify.toml`, `astro.config.ts`, `src/lib/env.ts`. Default host 404 and no account evidence. Confirm reachable origin, production context, HTTPS and notifications. Then collect deployed headers, Lighthouse and form evidence. |
| G3-02 | Must | Owner + Dispatcher · DN-19, DN-20, DN-24 · L-CNT-A/B and FORMS / P3-CNT-06A/B, P3-FIX-FORMS | [COPY-01/02/03/06](P3-AUD-04.md#findings-and-routing). 41 runtime pending entries and 35 distinct authored readability warnings. Resolve wording, future-draft decisions and shared reply-only note. Retest `SS_PHASE=3 npm test` at P3-RE-01. |
| G3-03 | Must | Integrator, SHELL / CORE · P3-FIX-SHELL · G3 accessibility gate, no separate DN | [AUD-02-01](P3-AUD-02.md#findings). No-JS expanded header obscures real focus and skip destination. Fix and rerun the targeted no-JS, small viewport and zoom checks. Review the should-level unnamed newsletter form landmarks with FORMS / FIX-PAGES. |
| G3-04 | Must | Owner + Integrator · DN-17 and DN-19 · CORE/INFRA / P3-CFG-01, P3-LCH-01 | `src/config/integrations.ts`, `src/pages/privacy.astro`, `netlify.toml`. No analytics runtime path or dashboard evidence. Implement selected provider and confirm Privacy, CSP and a recorded visit. |
| G3-05 | Must | Dispatcher + Integrator · DN-15 for CDC, DN-23 for launch host · P3-AUD-05, P3-RE-01, P3-LCH-01 | `linkinator.config.json` skipped hosts and deployed SEO account evidence remain open. Local link check passed. Collect terminal, browser and Search Console evidence on the actual host. |
| G3-06 | Must | Owner + Dispatcher · G3 gate and all open DNs · P3-HUM-01, P3-LCH-01 | Record dated owner sign-off, both actual screen reader runs, weak-signal phone Home check and per-flag approvals. Use the embedded [P3-AUD-02 script](P3-AUD-02.md#p3-hum-01-screen-reader-script). The design names a standalone script path; the merged report embeds it. P3-HUM-01 owns `.swarm/decisions/G3.md` and P3-LCH-01 owns `.swarm/reports/G3.md`. Link the decision from the launch report. |
| G3-07 | Should | Integrator · DN-02 for claim handling · INFRA/QA-TOOLS and CITATIONS | `src/lib/citations.ts`, `src/lib/launch.ts`, `docs/flags-register.md`. V-STRICT stops before the launch flag summary. Attach the raw failure and independently enumerated flags to G3 evidence. Make the reporting path expose both if the lane changes it. |
| G3-08 | Should | Dispatcher + Integrator · DN-05 / DN-23 · INFRA / P3-LCH-01 | The flags register suggests a new domain needs no rebuild. Build-time `SITE_URL` generates canonical/OG URLs and sitemap. Rebuild and verify both metadata and redirects when the primary hostname changes. |

Audit cross-check: [P3-AUD-01](P3-AUD-01.md#findings) leaves AV-18 (heading-case decision) and AV-31/32 (form and share-preview evidence) open. [P3-AUD-02](P3-AUD-02.md#findings) requires the no-JS focus fix and routes the newsletter landmark improvement. [P3-AUD-03](P3-AUD-03.md#findings-by-owner) passes local budgets, with deployed checks blocked by the 404, a dual-preload discrepancy to review, and a conditional 150 KB hero-image check when photos land. [P3-AUD-04](P3-AUD-04.md#findings-and-routing) tracks phase-three copy gates and approvals. P3-AUD-05, P3-RE-01, P3-HUM-01 and P3-LCH-01 evidence was absent from the audit revision.

## G3 checklist

- [ ] Owner resolves every open flag or initials each accepted fallback. Attach real V-STRICT output and the enumerated flag list. Record decisions in the owner log and G3 evidence.
- [ ] P3-RE-01 reruns V-CORE, V-DIST, V-A11Y, V-LINKS, V-LH and `SS_PHASE=3 npm test`. Close every must finding. Record remaining should waivers and every §5 avoid-list pass or written waiver, including AV-18/31/32.
- [ ] Dispatcher obtains authorized Netlify owner access and confirms the production build, hostname, TLS, form detection, recipient and approved integration settings. Preview form and share-card evidence is recorded.
- [ ] P3-HUM-01 executes NVDA + Firefox and VoiceOver + Safari on actual devices, checks Home on a real phone with weak signal, and records the owner’s review of all nine pages plus signed date.
- [ ] Run Lighthouse mobile on the production URL (≥95 in all four applicable categories) and confirm slow-4G Home LCP ≤2.5 s. Capture deployed headers and rerun image budgets if any photos land. Local performance results are baseline evidence.
- [ ] Verify zero broken links, check skipped hosts by hand, and inspect deployed `robots.txt`, canonical URLs, sitemap and share previews. Verify Search Console and record the sitemap submission.
- [ ] Confirm a synthetic production form reaches the owner’s inbox, the chosen newsletter destination works, and analytics records traffic. Retain no personal test data in G3 evidence.
- [ ] Integrator and Dispatcher confirm the release order and final owner approval, merge `swarm/p3` to `main` and verify the production deploy. Design §0.5 puts the merge after sign-off; P3-LCH-01 lists production URL checks during release. Agree on the candidate and live smoke-test sequence and record the actual deployed revision.
