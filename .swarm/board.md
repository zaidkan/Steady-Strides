# Swarm board

| Task | Status |
| --- | --- |
| P1-FND-01 | ☑ merged |
| P1-FND-02 | ☑ merged |
| P1-FND-03 | ☑ merged |
| P1-FND-04 | ☑ merged |
| P1-FND-05 | ☑ merged |
| P1-SHL-01 | ☑ merged |
| P1-SHL-02 | ☑ merged |
| P1-PRM-01 | ☑ merged |
| P1-PRM-02 | ☑ merged |
| P1-BLK-01 | ☑ merged |
| P1-BLK-02 | ☑ merged |
| P1-FRM-01 | ☑ merged |
| P1-FRM-02 | ☑ merged |
| P1-CIT-01 | ☑ merged |
| P1-SEO-01 | ☑ merged |
| P1-FLG-01 | ☑ merged |
| P1-QA-01 | ☑ merged |
| P1-PG-HOME | ☑ merged |
| P1-PG-ABOUT | ☑ merged |
| P1-PG-APPR | ☑ merged |
| P1-PG-WHY | ☑ merged |
| P1-PG-INV | ☑ merged |
| P1-PG-CON | ☑ merged |
| P1-PG-LEGAL | ☑ merged |
| P1-INT-01 | ☑ merged |
| P1-QA-02 | ☑ merged |
| P2-DS-01 | ☑ merged |
| P2-IMG-01 | ☑ merged |
| P2-PTH-01 | ☑ merged |
| P2-CMP-01 | ☑ merged |
| P2-CMP-02 | ☑ merged |
| P2-CMP-03 | ☑ merged |
| P2-CMP-04 | ☑ merged |
| P2-CMP-05 | ☑ merged |
| P2-CMP-06 | ☑ merged |
| P2-CMP-07 | ☑ merged |
| P2-PG-HOME | ☑ merged |
| P2-PG-ABOUT | ☑ merged |
| P2-PG-APPR | ☑ merged |
| P2-PG-WHY | ☑ merged |
| P2-PG-INV | ☑ merged |
| P2-PG-CON | ☑ merged |
| P2-PG-LEGAL | ☑ merged |
| P2-INT-01 | ◐ PR open |
| P2-QA-01 | ☐ |
| P2-REV-01 | ☐ |
| P3-AUD-01 | ☐ |
| P3-AUD-02 | ☐ |
| P3-AUD-03 | ☐ |
| P3-AUD-04 | ☐ |
| P3-AUD-05 | ☐ |
| P3-AUD-06 | ☐ |
| P3-FIX-SHELL | ☐ |
| P3-FIX-UI | ☐ |
| P3-FIX-FORMS | ☐ |
| P3-FIX-PAGES | ☐ |
| P3-CNT-01 | ☐ |
| P3-CNT-02 | ☐ |
| P3-CNT-03 | ☐ |
| P3-CNT-04 | ☐ |
| P3-CNT-05 | ☐ |
| P3-CNT-06A | ☐ |
| P3-CNT-06B | ☐ |
| P3-CNT-07 | ☐ |
| P3-CFG-01 | ☐ |
| P3-RE-01 | ☐ |
| P3-HUM-01 | ☐ |
| P3-LCH-01 | ☐ |

## Wave 1 follow-ups

| Task | Status | Finding |
| --- | --- | --- |
| P1-QA-01-F1 | ☐ open | With `events: true`, `verify:dist` flags the owner-provided empty-events copy as AV-16. Extend the exact-copy exception to `/events/`. |
| P1-FRM-01-F1 | ☐ open | After clearing validation errors, the first Send click can be lost when blur removes the summary and moves the button. Keep the recovery click effective. |
| P1-PRM-02-F1 | ☐ open | Fix two `tel-non-breaking` errors in the ExternalLink gallery fixture. |
| P1-SEO-01-F1 | ☐ open | Fix the SEO gallery fixture, which renders `<title>` under a body template. Fixture ownership needs a dispatcher decision. |

See the [Wave 1 integration report](reports/P1-INT-01.md) for reproductions and gate evidence.

## Phase 2 follow-ups

| Task           | Status    | Finding                                                                                                                                                                                                                                                                                                                                       |
| -------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P2-PG-ABOUT-F1 | ☐ open    | `:global(.section.about-head)` ties Section's scoped padding rule at (0,2,0), so it depends on bundle order. Harden it to `.section.about-head[data-tone]` (the form APPR, WHY, INV, CON and LEGAL use). Also investigate the intermittent About CLS: 1 of 5 Lighthouse runs scored perf 83 with CLS 0.341 (also seen once during P2-PG-CON). |
| P2-CMP-01-F1   | ☐ DN      | From 48 to 64em (tablet), the nav collapses into Menu but MobileCTABar only shows below 48em, so no gold Donate is in view at rest. Spec-owner call: move the menu breakpoint to 48em, or show the header Donate beside Menu at md (X-NAV-8).                                                                                                 |
| P2-DS-01-F1    | ☐ open    | Add `viewport-fit=cover` to the BaseLayout viewport meta. Without it, `env(safe-area-inset-bottom)` is 0 and the CTA bar won't clear the iPhone home indicator.                                                                                                                                                                               |
| P2-DS-01-F2    | ☐ open    | Visual-spec §2.5 (Get Involved): the row says "form left, photo right at md". The shipped layout follows design §2.5 P2: copy (and photo) left, form right at ≥ 64em. Update the spec row to match.                                                                                                                                           |
| P2-PG-LEGAL-F1 | ☐ DN      | Visual-spec §2.7 says Thanks/404 use a "link `.cluster`". The pages ship secondary Buttons in a `.cluster`. Decide between text links and buttons (P2-REV-01).                                                                                                                                                                                |
| P2-CMP-05-F1   | ☐ watch   | TeamMember puts its 10rem photo beside the text from 30em, including inside About's 3-column grid (~22rem cards at 1024). Recheck with real photos (OWNER-07); if tight, stack the photo when the card is in a grid.                                                                                                                          |
| P2-CMP-04-F1   | ☐ open    | In the dev gallery (not live pages), the lazy Img fixture `#Img .credited-example` reserves no box and shifts the page (gallery CLS 0.17).                                                                                                                                                                                                    |
| P2-INT-01-DN23 | ☐ blocked | No Netlify deploy preview exists: the repo has 0 deployments and PRs only report the GitHub `verify` check. The "preview link posted for owner" acceptance item and G2 owner sign-off wait on DN-23 (link the Netlify project).                                                                                                               |

See the [Phase 2 integration report](reports/P2-INT-01.md) for the suite results and evidence.
