# P2-CMP-06 report: Forms visual pass and confirmation motion

Branch `p2/p2-cmp-06`, based on `origin/swarm/p2` @ 4b4e595.

## Delivered (Owns only; no validation, field, or copy changes)
- **`FormField.astro`**
  - Label above it, bold, `--space-2xs` gap.
  - "(optional)" and hints in `--text-soft` (hints at `--step--1`).
  - **Inputs:** 48px, **18px text** (also stops iOS zoom), 1px `--border` (8.26:1), `--radius-s`, white fill, `--space-xs` padding.
  - **Focus:** the global ring.
  - **Invalid:** a 2px `--error` border (padding compensates, so the field doesn't grow), plus an icon + words below.
- **`Form.astro`**
  - Fields in a `.stack` (24).
  - Submit left-aligned, full width below 30em. The privacy note is `--text-soft` `--step--1`.
  - **Error summary and failure:** a 2px `--error` left rule, `--space-m` padding, heading `--step-1` in `--error` with the alert icon.
  - **Success block:** a check icon in `--success` beside the heading.
  - **Motion (design §4.2 item 5):** the success block fades in over **150ms** and the check **draws once over 300ms**. The base state is fully drawn; both are under `prefers-reduced-motion: no-preference`, so reduced motion is instant.
- **`EmailSignup.astro`**
  - `stacked`: the field, then the button. **`inline` at md: label above, input and button on one row** (input `minmax(16rem, 1fr)`, button beside it). The failure message and privacy note go under the row.
  - Body text max 40ch.
  - Inline now follows `layout="inline"` alone (it used to need copy too).
- **`fixtures/Form.astro`**: **all 5 states** on copies of the contact form (default, invalid, sending, failure, success), plus the other three schemas at rest.
  - A fixture-only script forces each state with the same attributes and config copy that `form-enhance.ts` uses. There's no network.
- **`form-enhance.ts`: unchanged.** The existing `hidden`, `aria-invalid`, and `aria-busy` toggles were enough to style every state.

## Acceptance
- [x] **All 5 states visible in the fixture:**
  - invalid: 4 fields `aria-invalid` + summary shown
  - sending: `aria-busy` + "Sending…"
  - failure: block shown
  - success: form hidden, success shown with the check
- [x] **axe 0:** gallery axe WCAG2AA found 0 issues at 375 and 1280, with all states forced. V-A11Y 9/9.
- [x] **Reduced motion means instant state changes.** In a real Home signup submit (POST mocked to 200):
  - With motion: `form-fade-in` 150ms + `check-draw` 300ms.
  - Under `reduce`: **0 animations**.
  - Either way, focus moves to the success heading.
- [x] **Form JS ≤ 4 KB gzip:** Form chunk 1,039 B + form-enhance 1,328 B = **2.37 KB**. Unchanged.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- `npm test -- forms`: 16/16 ✔.
- V-DIST ✔. V-A11Y 9/9 ✔. V-GAL ✔.
- V-OWN: see the PR.
- Motion inventory: animation/transition/keyframes appear only in the PathSegment, Header, Button, HealthAction, and Form owners (§4.2 items 1–6).

## Notes
1. **Scoping trap:** EmailSignup has to style Form's elements with the whole selector inside `:global(...)`. Writing `:is(:global(.netlify-form), …)` let Astro attach EmailSignup's scope attribute to `.netlify-form`, so the inline layout silently didn't apply.
2. Inline fields measured on Home at 1280: input and button share a row (both top = 3799px, 49/50px tall).
