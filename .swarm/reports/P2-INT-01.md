# P2-INT-01 · Integrate Phase 2

All 17 Phase 2 Wave 0/1 PRs (#28–#44) were already squash-merged into `swarm/p2` by the Integrator, in the design §6.7 order: IMG-01, DS-01, PTH-01, then CMP-01…07, then PG-HOME, ABOUT, APPR, WHY, INV, CON and LEGAL. This branch is cut from `swarm/p2` @ `448d338`. It changes only `.swarm/board.md` and this report: no code and no merges.

## Suite (local, `swarm/p2` @ 448d338)

Node 24, `SS_REQUIRE_ALL_CHECKS=1`, Pa11y and Lighthouse on the installed Chrome via `CHROME_PATH`.

| Gate    | Command                                                                                        | Result                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| V-CORE  | `npm run build`                                                                                | Exit 0. All 9 pages built.                                                                  |
| V-CORE  | `npm run check`                                                                                | Exit 0. 121 files: 0 errors, 0 warnings, 0 hints.                                           |
| V-CORE  | `npm run lint`                                                                                 | Exit 0 (eslint + HTML lint).                                                                |
| V-CORE  | `npm test`                                                                                     | Exit 0. 43/43 tests in 6 files.                                                             |
| V-DIST  | `npm run verify:dist`, `verify:flags`                                                          | Exit 0. 9 HTML pages + CSS; flags all false and absent.                                     |
| V-A11Y  | `npm run verify:a11y`                                                                          | Exit 0. 9/9 URLs, 0 axe errors.                                                             |
| V-LINKS | `npm run verify:links`                                                                         | Exit 0. 17 links, all 200 (includes `/contact/?interest=programs`).                         |
| V-LH    | `npm run verify:lh`                                                                            | Exit 0. All 9 pages pass the assertions. Per-page medians: 100/100/100, CLS 0, LCP ~0.75 s. |
| V-PROD  | `CONTEXT=production npm run build` + `CONTEXT=production npm run verify:dist` + `verify:flags` | Exit 0. 0 content slots, preview notices or unsourced badges in the HTML.                   |
| V-OWN   | `npm run verify:ownership -- --base origin/swarm/p2`                                           | Owns 2/2 paths.                                                                             |

- **Lighthouse outlier:** one of 5 `/about/` runs scored perf 83 with CLS 0.341. The same outlier appeared once during P2-PG-CON. The median passes, so the gate is green, but it has now recurred: filed as P2-PG-ABOUT-F1.
- **Production `verify:dist` needs the same `CONTEXT`.** Running it without `CONTEXT=production` after a production build reports "Expected robots noindex" on Privacy and Why It Matters, because preview expects noindex where drafts or unsourced claims exist. With a matching `CONTEXT` it passes. Worth noting for CI or anyone running V-PROD by hand.

## G2 checklist status (design §0.5)

- [x] G1 checks still pass, plus `verify:lh` (≥ 95 ×4; budgets asserted by lhci).
- [ ] Every page matches its recipe with 0 open "must" items. **Pending P2-QA-01 and P2-REV-01.**
- [x] Path draws on Home only, static elsewhere and with reduced motion, CLS 0 (P2-PTH-01, PG-HOME, PG-LEGAL).
- [ ] Motion inventory grep: P2-QA-01.
- [~] Mobile CTA bar is below 48em and hidden on Get Involved, Contact and Thanks (verified in the PG-INV/CON passes). The 48–64em gap is filed as P2-CMP-01-F1.
- [ ] Screenshot matrix: P2-QA-01.
- [ ] **Owner preview link and sign-off: blocked on DN-23.** No Netlify project is linked: the GitHub deployments API returns 0, and PR #44 shows only the `verify` check. Once the dispatcher links the project, the `swarm/p2` deploy preview URL goes to the owner and sign-off is recorded in `.swarm/decisions/G2.md`.

## F1 items filed (`.swarm/board.md` → "Phase 2 follow-ups")

| ID             | Owner lane            | Severity           | Summary                                                                                                                                 |
| -------------- | --------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| P2-PG-ABOUT-F1 | About page            | should             | Harden the `.section.about-head` override to `[data-tone]` (order-fragile at (0,2,0)), and investigate the intermittent About CLS 0.34. |
| P2-CMP-01-F1   | Header / MobileCTABar | **DN**             | No gold Donate visible at rest between 48 and 64em. Spec-owner call: menu breakpoint at 48em, or the header Donate beside Menu.         |
| P2-DS-01-F1    | BaseLayout / DS       | should             | Add `viewport-fit=cover`, so the CTA bar's safe-area padding works on notched iPhones.                                                  |
| P2-DS-01-F2    | visual-spec           | could              | Get Involved §2.5 row conflicts with design §2.5 P2 (shipped: copy left, form right at ≥ 64em). Docs fix.                               |
| P2-PG-LEGAL-F1 | Thanks / 404          | **DN**             | The spec says a text-link `.cluster`; the pages ship secondary Buttons. Decide in REV-01.                                               |
| P2-CMP-05-F1   | TeamMember            | watch              | The photo-beside layout may be tight in About's 3-column grid at 1024 once real photos arrive (OWNER-07).                               |
| P2-CMP-04-F1   | Img (gallery)         | could              | The gallery-only Img fixture shifts the layout (CLS 0.17). Live pages are unaffected.                                                   |
| P2-INT-01-DN23 | Dispatcher            | **blocker for G2** | Netlify deploy preview not linked (DN-23).                                                                                              |

**Already resolved in later P2 tasks** (not re-filed): CTA-bar "Get Involved" wrapping at 320 (fixed by CMP-03); HealthAction "test(CDC)" missing space (fixed by CMP-05); HighlightTile icon at `l` (CMP-05). FocusAreaItem's `m` icon matches visual spec §4.

**Carried from P1, still open:** P1-QA-01-F1, P1-FRM-01-F1, P1-PRM-02-F1 and P1-SEO-01-F1 (the board's Wave 1 table).

## Notes for the next wave

- Page overrides of Section padding must use `.section.<class>[data-tone]` (0,3,0). A plain `.section.<class>` ties, and the winner depends on bundle order.
- In scoped styles, put the whole selector inside `:global(...)`. In `:is(:global(x), y)` Astro attaches the scope attribute.
- Scroll-driven CSS must use longhands. The minifier folds `animation` + `animation-timeline` into a shorthand that Chrome rejects.
- On this Windows host Chrome defaults to `prefers-reduced-motion: reduce`. Motion checks must emulate `no-preference`.
