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
| P1-INT-01 | ☐ |
| P1-QA-02 | ☐ |
| P2-DS-01 | ☐ |
| P2-IMG-01 | ☐ |
| P2-PTH-01 | ☐ |
| P2-CMP-01 | ☐ |
| P2-CMP-02 | ☐ |
| P2-CMP-03 | ☐ |
| P2-CMP-04 | ☐ |
| P2-CMP-05 | ☐ |
| P2-CMP-06 | ☐ |
| P2-CMP-07 | ☐ |
| P2-PG-HOME | ☐ |
| P2-PG-ABOUT | ☐ |
| P2-PG-APPR | ☐ |
| P2-PG-WHY | ☐ |
| P2-PG-INV | ☐ |
| P2-PG-CON | ☐ |
| P2-PG-LEGAL | ☐ |
| P2-INT-01 | ☐ |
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
