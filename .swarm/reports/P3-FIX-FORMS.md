# P3-FIX-FORMS — Forms audit follow-up

Built and tested from `4a6a273` with Node 24.24.0 and the matching dependency cache. Reviewed the forms and deployment evidence in [P3-AUD-01](P3-AUD-01.md), [P3-AUD-02](P3-AUD-02.md), [P3-AUD-03](P3-AUD-03.md), [P3-AUD-04](P3-AUD-04.md), [P3-AUD-05](P3-AUD-05.md) and [P3-AUD-06](P3-AUD-06.md).

| Finding | Status | Evidence |
| --- | --- | --- |
| AUD-02-02 | Closed | `Form.astro` uses the existing submit label as an accessible form name when a heading ID is absent. `EmailSignup.astro` uses the same fallback for the external-provider form. Approach and Get Involved now expose a “Join the list” form landmark even with JavaScript disabled. Home retains “Stay connected” through its heading. Field label and focus checks passed. This uses the existing component props and page calls. |
| P1-FRM-01-F1 / QA-02-05 | Closed | On the baseline the Contact button moved about 34 CSS px during mouse down and the first click sent zero requests. `form-enhance.ts` now defers blur rendering during an active submit press. Submit revalidates immediately, and ordinary blur still revalidates. After correction a single click or tap sends exactly one request. |
| COPY-06 / DN-19 | Decision requested, routed to P3-CNT-06A/B | Both the shared Netlify form and external signup read the reply-only note from `src/content/forms.ts`. That note conflicts with the newsletter confirmation and the Privacy draft's broader uses. P3-CNT-06A owns the shared wording and P3-CNT-06B owns the Privacy draft. |
| AV-31 / G3 form checks / DN-23 | Hosted verification pending | The configured Netlify origin still returned HTTP 404. Browser tests used synthetic data on loopback only. The Integrator and Dispatcher need a reachable preview with form detection enabled to verify Netlify receipt, notification delivery and the post-merge eight-submission matrix. |

**Decision needed (DN-19 / COPY-06).** Can the owner confirm the purposes for contact, volunteer, partner and newsletter data and approve a neutral Privacy link (“See how we use your data”) or exact form-specific notes? P3-CNT-06A should update the shared string after approval. P3-CNT-06B should align the Privacy draft and deletion contact. Verify every Netlify form and the chosen newsletter provider after the change.

## Verification

| Check | Result |
| --- | --- |
| V-CORE with `CONTEXT=production` | Build and lint passed. Astro checked 123 files with zero errors. All 43 tests passed. |
| `npm test -- forms` | All 16 tests passed. |
| V-A11Y | 9 of 9 routes passed with zero errors. |
| Local form matrix | All four named forms × JS on/off passed in Chromium, Firefox and WebKit at 1280 px. Chromium and WebKit also passed at 375 px with touch input. JS on covered linked errors, blur revalidation, single-click/tap recovery, one correct POST and success focus. JS off covered native required validation, one correct POST and the `/thanks/?form=<name>` confirmation. |
| Network failures | Simulated HTTP 503 and browser offline. The form focused its error, kept the message, re-enabled the button and accepted retry in all three engines. |
| External newsletter rendering | Disposable Buttondown and Mailchimp builds exposed named forms on all three routes with JavaScript off. The HTTPS action, provider email field casing and Buttondown hidden field passed. Provider rendering was checked without an external submission. |
