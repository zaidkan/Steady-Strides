# P3-FIX-PAGES: Page compositions and future pages

- **Branch:** `p3/p3-fix-pages`, from `origin/swarm/p3` at `94b7c22` (after FIX-SHELL, FIX-FORMS and FIX-UI).
- **Scope:** composition only, one commit per finding. Owns `src/pages/*.astro` and `src/future/**`.
- **Inputs:** `P3-AUD-01` to `P3-AUD-06` and `P2-REV-01`, filtered to PAGE-* and FIX-PAGES routes.

## Closed

| Finding | File | Change | Evidence |
|---|---|---|---|
| REV-09 (P2-REV-01, should) | `src/pages/index.astro` | **Preview, no photo:** the hero's right column now shows only the OWNER-08 slot (3/2, the box the photo will use), and the hero path moves to the section's bottom edge. That is the with-photo layout from visual-spec §2.1 row 1. **Production, no photo:** unchanged, with the path alone in the right column. **With a photo:** unchanged. | **Preview** at 1280: slot in the right column, path below it (736,588, 448×336). At 375: slot, then path (192×144). **Production** at 1280: path in the right column (768,200, 416×312) and no slot. No horizontal scroll in any case. |
| REV-15 (P2-REV-01, could) | `src/pages/why-it-matters.astro` | `#everyday-life` gets `class="everyday"`, with `:global(.section.everyday[data-tone]) { padding-block-start: var(--space-xl); }`, the same `[data-tone]` pattern as `.sources`. | Gap from the header section's last line to the "Health is shaped by everyday life" h2 at 1440: **179 → 138px** (89.6 + 48), in both builds. It stays 96px at 375, where the pad already equals `--space-xl`. |

## Already closed by other lanes (verified, no page change)

| Finding | Closed by | Evidence |
|---|---|---|
| AUD-02-02 caller wiring (Approach, Get Involved newsletter) | P3-FIX-FORMS (#62) | Per `P3-FIX-FORMS.md`, the forms take the submit label "Join the list" as their accessible name without new props, and Home keeps "Stay connected" through its heading. Each page has one newsletter form, so the names are unique on every page. Passing the section heading ID would need a new EmailSignup prop, which is FORMS-owned, so it is not done here. |
| REV-06 (About `[data-tone]` specificity) | P2 (`about.astro:179` already uses `:global(.section.about-head[data-tone])`) | — |
| REV-07 (intermittent About CLS) | #54, "Stabilize About layout during stylesheet and font loading" | V-LH this run: `/about/` CLS 0.000 and performance 100. |
| REV-02 (44px standalone links) | #50, #53 | — |

## Blocked on decisions (logged, not changed)

| Finding | Blocked on | Note |
|---|---|---|
| AV-39 (P3-AUD-01): Contact "Other ways to reach us" shows only the location in production | DECISION NEEDED (copy) · OWNER-02 / OWNER-03 | Either add a dispatcher-approved line pointing to the form, or close it when the email lands. Inventing contact copy is not allowed. |
| COPY-07, G3-04 (P3-AUD-04/06): Privacy analytics and provider wording in `privacy.astro` | DN-17 / DN-19 (owner) · P3-CNT-06B, P3-CFG-01 | No page-composition defect. The wording and provider follow the owner's answers. |
| PERF-03 (P3-AUD-03): Home hero mobile image ≤ 150 KB | OWNER-08 / DN-07 photos · P3-CNT-05 | Recheck when photos land. |
| AUD-05-02/03/04: Why It Matters claim wording and sources | DN-02 · P3-CNT-04 | Content only. |
| REV-12 (Thanks/404 button-vs-link wording) | docs (visual-spec §2.7) | Spec wording only, nothing in the pages. |

## Observation

REV-09 makes the with-photo hero visible in preview. The full-size hero path (28rem at md, per visual-spec §5) at the section's bottom edge adds about 360px to the hero at 1280 (preview hero 943px, production 583px). This is the layout the spec defines, now visible for the owner's review. If it reads too heavy once a real photo lands, visual-spec §5 row 1 should set a bottom-edge size, for example ≤ 12rem right-aligned. That is a DS / P3-FIX-UI change, not a page change.

## Verification

| Check | Result |
|---|---|
| V-CORE | build Complete · check 0 errors, 0 warnings · lint clean · test 43/43 |
| V-DIST | `verify:dist` checked 9 pages (preview, and production with `CONTEXT=production`) |
| V-FLAGS | `Flags OK: resources=false, news=false, events=false, reports=false` (both builds) |
| V-A11Y | 9/9 URLs passed |
| V-PROD | `CONTEXT=production npm run build` Complete, then `verify:dist` and `verify:flags` passed |
| V-LH | exit 0; all 9 URLs score 100 on performance, accessibility and best practices, CLS 0.000 |
| V-PAGE manual | Home and Why It Matters at 375 and 1280, Tab through each: 23, 27, 16 and 20 focusables; all visible and on screen |
| V-OWN | `npm run verify:ownership -- --base origin/swarm/p3` (result in the PR body) |
