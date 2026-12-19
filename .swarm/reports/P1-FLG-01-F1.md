# P1-FLG-01-F1 report: Collapse PreviewNotice flag list into details (P2-REV-01 REV-03, must)

Branch `p2/p1-flg-01-f1`, based on `origin/swarm/p2` @ d79fc22. Only `src/components/PreviewNotice.astro` changed. Props (`{}`), content strings and the production gate are unchanged. `src/dev/fixtures/PreviewNotice.astro` needed no change: it renders `<PreviewNotice />`, and the gallery picks up the new disclosure.

## Change
- **Disclosure:** the notice body is now a native `<details>` (collapsed by default, no JS).
- **Summary** (no new copy: the existing `previewNotice.heading` / `.claims` labels plus counts): **Preview build · Missing owner content:** 28 · **Unsourced claims:** 3. Each part renders only when its list is non-empty.
- **Expanded:** the two full lists, exactly as before.
- **Summary styling:** keeps the native ▶/▼ marker (`display: list-item`), with `min-block-size: var(--tap-min)` and `padding-block: calc((var(--tap-min) - 1lh) / 2)`, which gives a 44px target. Focus uses the global focus ring.
- **Notice padding:** moved to the summary, so the notice is exactly one summary line tall at ≥ 48em.

## Evidence (preview build, Chrome)

| Width | Notice height before (P2-QA-01) | After | Summary | h1 on first screen (900px) |
|---|---|---|---|---|
| 320 | 914px | **72px** | 70px (2 lines) | yes: Home h1 bottom 302 |
| 375 | 786px | **72px** | 70px | yes |
| 768 | n/a | **46px** | 44px | yes |
| 1280 | n/a | **46px** | 44px | yes |

- **Routes:** checked on Home, About, Why It Matters, Contact and 404. No horizontal scroll.
- **Keyboard at 320:** Tab goes skip link → **summary** (focus ring visible). Enter opens it (983px, the full list) and Enter closes it.
- **Production (V-PROD):** `CONTEXT=production` build has 0 HTML files containing `preview-notice`, `<details` or `<summary`. `CONTEXT=production npm run verify:dist` ✔.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-GAL: `SS_GALLERY=1` build ✔; `#PreviewNotice` renders the disclosure.
- V-PROD ✔.
- V-OWN: see the observation below.

## Observations
- **V-OWN cannot resolve this branch name.** `scripts/check-ownership.mjs` requires the branch phase to match the task phase (`/^p(\d)\/(p\1-…)/`), so `p2/p1-flg-01-f1` fails with "Cannot identify a task from branch". Run as `GITHUB_HEAD_REF=p1/p1-flg-01-f1` (the design §6.7 naming, `p<N>/<task-id>-f1`), it passes: P1-FLG-01 owns both changed paths. **The PR's CI `verify` job will probably fail on this step.** Options: re-push as `p1/p1-flg-01-f1`, or have the script's owner accept cross-phase F1 branches.
- **Summary wording:** reuses existing `ui` strings plus counts, so no new copy needs approval. If the dispatcher wants different wording (for example "open items"), that's a `src/content/future/preview-notice.ts` change, which is P1-FLG-01's own content file but frozen in P2.
