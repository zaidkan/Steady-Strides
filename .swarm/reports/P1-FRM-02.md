# P1-FRM-02 report: EmailSignup and email provider adapter

Branch `p1/p1-frm-02`, based on `origin/swarm/p1` @ f1e50b8. Drafted by LXNK4386, then reviewed and finished by the Claude seat. No changes were needed to the draft.

## Delivered (Owns only)
- `src/lib/email-adapter.ts`: `emailAdapter(integrations.email)` returns `{ action, method, fieldName, netlify }`.
  - netlify → `/thanks/?form=newsletter`, `email`, `netlify: true`.
  - mailchimp → `actionUrl`, `EMAIL`. buttondown → `actionUrl`, `email`.
  - An external provider without an absolute https `actionUrl` throws at build, so a config mistake fails the build.
- `src/components/EmailSignup.astro`: frozen Props.
  - netlify → the shared `Form` with `forms.newsletter`, so all 5 states, honeypot and `form-name`.
  - mailchimp/buttondown → a native `<form>` with the same FormField, the "Join the list" Button, and the privacy note. Buttondown also gets `embed=1`.
  - Layouts: inline (2 columns at ≥ 48em, when there is copy) or stacked. Ids come from `idPrefix`.
- `src/dev/fixtures/EmailSignup.astro`: inline and stacked instances on one page. Their copy is verbatim from brief line 126 ("Stay connected." / "Get updates on programs and events.").
- `.swarm/decisions/P1-FRM-02.md`: records the approved decision on external-provider states.

## Acceptance
- [x] Default config: `<form name="newsletter" action="/thanks/?form=newsletter" data-netlify="true" netlify-honeypot="bot-field">` with `name="email"` (SS_GALLERY build).
- [x] Switching only `integrations.ts` to `provider: 'mailchimp'` with a test `actionUrl` changes the action to that URL and the field to `name="EMAIL"`, with no Netlify attributes. Buttondown was checked the same way: its action, `email`, and `embed=1`. The file was reverted after each run.
- [x] Two instances on one page have no duplicate ids. html-validate finds no duplicate-id error under netlify or mailchimp. Signup ids: `signup-inline-example-*` and `signup-stacked-example-*`.

V-CORE: build ✔, check 0/0 ✔, lint ✔, test 31/31 ✔. Prettier is clean.

## Concerns / observations
| ID | Severity | File | Lane | Evidence | Suggested fix |
|---|---|---|---|---|---|
| FRM02-1 | should | `netlify.toml` | INFRA / P3-CFG-01 (L-CFG) | CSP `form-action 'self'` blocks a native POST to Mailchimp or Buttondown | When DN-16 picks a provider, add its origin to `form-action` (P3-CFG-01 already owns the CSP origins) |
| FRM02-2 | could | `src/dev/fixtures/ExternalLink.astro`, SEO fixture | PRIMITIVES / SEO | `npx html-validate "dist/**/*.html"` on an SS_GALLERY build: 2× `tel-non-breaking` (ExternalLink fixture) and `<title>` inside `<template>` (SEO fixture). Both predate this PR; the regular `npm run lint` (no gallery) passes | Use `&nbsp;` in the tel fixture text, and render the SEO fixture as escaped code |
| FRM02-3 | info | `src/components/Form.astro` | FORMS | The success heading is fixed at `<h3>`, whatever the signup's `headingLevel` | P2-CMP-06 can make it follow the heading level |
- `verify:dist` still fails on `/get-involved/#donate` (PG-INV, pre-existing).
