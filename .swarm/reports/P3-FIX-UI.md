# P3-FIX-UI: Primitives, blocks, citations UI, path

- **Branch:** `p3/p3-fix-ui`, from `origin/swarm/p3` at `addea36`.
  - The local branch is `p3/p3-fix-ui-claude`, because the `p3/p3-fix-ui` name is checked out in the `ajamal7` worktree that holds the draft. It is pushed to `p3/p3-fix-ui`.
- **One commit per finding.**
- **Inputs:**
  - `P3-AUD-01` through `P3-AUD-06`
  - `P2-REV-01`
  - `P2-INT-01`
  - board F1 rows routed to PRIMITIVES, BLOCKS, CITATIONS or PATH
  - the `ajamal7` drafts for TeamMember and the ExternalLink fixture

## Closed findings

| Finding | Source | File | Change | Evidence |
|---|---|---|---|---|
| REV-10 / P2-CMP-05-F1 | P2-REV-01, P2-INT-01 | `src/components/TeamMember.astro` | Adopted the `ajamal7` draft. `.team-member` becomes an inline-size container, and the photo-beside grid (`10rem minmax(0,1fr)`) applies only when the **card** is ≥ 30em (`@container team-member (min-width: 30em)`), not the viewport. | Gallery `#TeamMember`: the 343px card stacks (`cols 343px`). The 793px card goes beside (`160px 609px`). About's ≈22rem grid cards therefore stack once photos land. |
| P1-PRM-02-F1 (QA-02-08) | board, P1-QA-02 | `src/dev/fixtures/ExternalLink.astro` | Adopted the `ajamal7` draft: the `tel:` label uses non-breaking spaces. | `SS_GALLERY=1 npm run build && npm run lint`: 0 `tel-non-breaking` errors (it was 2). |
| REV-05 / P2-DS-01-F1 (alignment part) | P2-REV-01 | `src/components/Section.astro` | `.section-prose` no longer narrows and centres the container. The container keeps the wide width and left edge. Each direct child is capped at `--prose-max`, a registered `<length>` (`@property`) set to `var(--measure)` on the container. `68ch` resolves once, in the body font (792px), so headings keep the old width instead of 68 of their own `ch`. | All 9 pages at 375, 1024, 1280 and 1440: one text left edge per page (16, 32, 96 and 176px; the extra x-values are right-hand grid columns). Max prose child width is 793px. No horizontal scroll. The Home connectors now read as one path. |
| G3-07 (reporting part) | P3-AUD-06 | `src/lib/citations.ts` | A strict citation failure now appends `Open launch flags: …` (from `missingAtLaunch`) to the same error. It still throws for every unverified claim; nothing is loosened. | `npm run build:strict` still exits 1, and the error now lists the 3 claims **and** the 28 open flags (AGENT-01 … OWNER-19), matching P3-AUD-06's 28. `npm test -- citations`: 7/7, since the messages are matched by substring. |
| COPY-08 (ContentSlot part) | P3-AUD-04 | `src/components/ContentSlot.astro` | Preview kind labels: "Photo needed / Text needed / Card needed" → "Add a photo / Add text / Add a card". | FK 8.79 → 1.31 / 0 / 0. Preview only; production renders no slots. |
| REV-14 / P2-CMP-04-F1 | P2-REV-01, board | `src/dev/fixtures/Img.astro` | **No change needed.** The fixture is already `loading="eager"` with `aspect="1/1"`. | Gallery CLS on a throttled network (150ms, 200KB/s) is 0.000 at 375 and 1280px, with 0 layout-shift entries. |

## Not changed (routed elsewhere or waiting on content)

- **PERF-03 (P3-AUD-03):** Img is "P3-FIX-UI if needed". Every photo key is null; recheck the 150KB mobile hero when P3-CNT-05 adds photos.
- **AUD-05-02/03/04:** claim wording and source records are content (`why.ts`, `sources.ts`), owned by P3-CNT-04 and owner DN-02.
- **The rest of COPY-08:** Gallery fixture text in fixtures I don't own is left to those owners.

## Observations

- **Gallery lint (`SS_GALLERY=1` build):** 5 errors remain, all in fixtures outside this lane. They are not caused by this change, since none of these files were touched:
  - 4 × `unique-landmark`: the 2 EmailSignup fixture forms are both labelled "Join the list" (FORMS, after AUD-02-02), and 2 Header fixture navs are both labelled "Main" (SHELL).
  - 1 × `element-permitted-parent`: the SEO fixture `<template><title>` (SHELL).
  - The normal-build `npm run lint` is clean.
- **REV-05 is a sitewide visual change.** Prose sections now share the wide container's left edge, as REV-05 recommended. If the owner prefers centred prose columns, revert the Section style and record that in visual-spec §2 instead.

## Verification

| Check | Result |
|---|---|
| V-CORE | `npm run build` Complete · `npm run check` 0 errors, 0 warnings, 0 hints · `npm run lint` clean · `npm test` 43/43 |
| `npm test -- citations` | 7/7 |
| V-DIST | `verify:dist` checked 9 pages · `verify:flags` OK |
| V-GAL | `SS_GALLERY=1 npm run build` · `#TeamMember`, `#ExternalLink` and `#Img` checked as above |
| V-A11Y | `verify:a11y`: 9/9 URLs, 0 errors |
| V-STRICT (informational) | exits 1 as expected; the error now includes the open flags |
| V-OWN | `GITHUB_HEAD_REF=p3/p3-fix-ui npm run verify:ownership -- --base origin/swarm/p3` → `P3-FIX-UI owns all 5 changed paths` (6 with this report) |
