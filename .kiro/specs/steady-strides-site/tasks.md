# Tasks: Steady Strides website

Execution contract: `design.md`. Requirements: `requirements.md`. Rules: `.kiro/steering/*.md`.
**Agents never edit this file.** The Integrator (SOL-1) updates `Status` when a PR merges.

## How to use this file
1. The Dispatcher assigns a task ID to a seat, using the launch prompt in design.md §6.8.
2. The agent works only on the files listed under **Owns**. CI (`verify:ownership`) parses the `- **Owns:**` line of the task named in the branch, so keep that line format exact.
3. Tasks marked **Linked** share files. Give the whole chain to one seat and run it in the listed order.
4. Fix rounds are named `<TASK-ID>-F1`, `-F2`, …. They inherit the parent's Owns, Respect, and Verify, and go to the parent's seat if it's free.
5. Every agent may also write `.swarm/decisions/<TASK-ID>.md`, `.swarm/requests/<TASK-ID>.md`, and `.swarm/reports/<TASK-ID>*.md`.

## Shorthands
**Verification sets** (run from the worktree root):
| Set | Commands |
|---|---|
| `V-CORE` | `npm run build && npm run check && npm run lint && npm test` |
| `V-DIST` | `npm run verify:dist && npm run verify:flags` |
| `V-A11Y` | `npm run verify:a11y` |
| `V-OWN` | `npm run verify:ownership -- --base origin/swarm/p<N>` |
| `V-GAL` | `npm run dev`, then open `http://localhost:4321/dev/components/#<Component>` at 375px and 1280px and Tab through every state |
| `V-PAGE` | `V-CORE && V-DIST && V-A11Y && V-PROD`, then open the page in `npm run dev` at 375px and 1280px and Tab through it once |
| `V-LH` | `npm run verify:lh` |
| `V-LINKS` | `npm run verify:links` |
| `V-STRICT` | `SS_STRICT=1 npm run build`. A **report**: it fails while any flag is open and lists them. Production builds don't use it (design §9). |
| `V-PROD` | `CONTEXT=production npm run build`. Must **pass** with open flags, with no ContentSlot, PreviewNotice, or "Unsourced claim" markup in `dist`. |
Until P1-QA-01 merges, `scripts/run.mjs` skips verify scripts that don't exist yet and prints a warning. P1-INT-01 turns that off (`SS_REQUIRE_ALL_CHECKS=1` in CI).

**Respect bundles** (every task respects `RB-ALL`; others where listed):
| Bundle | Contents |
|---|---|
| `RB-ALL` | All steering files. design.md §1 contracts (names, Props, IDs, anchors, field names are frozen). Owner copy verbatim via `owner()`. No new dependencies. No unowned files. DN on any brand, copy, medical, or statistical ambiguity. |
| `RB-P1` | Phase 1 styling = tokens + a clean, single-column, readable layout. **No motion, no `transition`/`animation`.** No visual polish beyond legibility (that's P2). |
| `RB-P2` | Phase 2 changes **no copy, no content files, no section order, no Props**. Follow `docs/visual-spec.md`. Motion only from design.md §4.2. Gold rules from §1.1. Component internals stay inside the component. Pages handle only composition (placement, spacing, section tone). |
| `RB-AUDIT` | Read-only. Write only `.swarm/reports/<TASK-ID>.md`. Every finding has: ID, severity (must/should/could), file path, the owning lane from design.md §6.2, evidence (command output or screenshot path), and a suggested fix. |

**Status legend:** ☐ open · ◐ in progress (seat) · ☑ merged · ⛔ blocked (DN-xx)

## Dispatching & Dependency Notes (Anti-Waste Guide)
To avoid wasting tokens/turns on tasks whose dependencies are not yet merged:
1. **P1 Wave 0b (`P1-FND-02`, `P1-FND-03`, `P1-FND-04`):** These three cross-import each other (`FND-02` imports `types.ts`, `flags.ts`, `site.ts`; `FND-03` imports `BaseLayout`, `Gallery`, `routes.ts`, `site.ts`, `forms.ts`). Their individual PRs verify `verify:ownership` + isolated checks only; `Source.title` and `Source.url` are nullable (`string | null`) in `types.ts` until `CIT-01`. Full `V-CORE` + `SS_GALLERY=1` runs in **`P1-FND-05`** after all three merge.
2. **P1 Wave 1 — `P1-QA-01` first:** `V-DIST`, `V-A11Y`, and `tests/copy.test.ts` do not exist until `P1-QA-01` merges. Dispatch `P1-QA-01` in the first Wave 1 batch; other W1 PRs skip missing verify scripts until `P1-QA-01` lands (then `P1-INT-01` runs the full suite).
3. **P1 Wave 1 — Linked chains (do NOT run in parallel with their upstream):**
   - `P1-FRM-01` → merge → `P1-FRM-02` (same seat; `FRM-02` extends `validate.ts` from `FRM-01`).
   - `P1-CIT-01` → merge → `P1-PG-WHY` (same seat recommended; `PG-WHY` uses `CIT-01` data).
   - **Recommended W1 batching:** Batch 1 = `P1-QA-01`, `P1-SHL-01`, `P1-SHL-02`, `P1-PRM-01`, `P1-PRM-02`, `P1-BLK-01`, `P1-BLK-02`, `P1-FRM-01`, `P1-CIT-01`, `P1-SEO-01`, `P1-FLG-01`. Batch 2 (after components + QA merge) = `P1-FRM-02` + all `P1-PG-*` pages (so page agents can verify against real components and real `V-PAGE` checks).
4. **P2 Wave 0 → Wave 1:** Only `P2-DS-01` and `P2-IMG-01` can start at P2 kickoff. `P2-PTH-01` and all `P2-CMP-*` tasks **must wait** for `P2-DS-01` (`docs/visual-spec.md`) to merge. P2 page passes should wait for `P2-CMP-*` + `P2-PTH-01` to merge.
5. **P3 Audits → Fixes → Content:** `P3-AUD-01..06` are read-only and 100% parallel at P3 kickoff. `P3-FIX-*` wait for audit reports. `P3-CNT-*` only start when their specific `OWNER-xx`/`DN-xx` blocker is resolved by the owner.

---

# PHASE 1: Functionality (integration branch `swarm/p1`)

## P1 · Wave 0: Foundation (blocking; 3 seats max)

### P1-FND-01 · Scaffold, dependencies, tooling, CI
- **Phase/Wave:** P1 · W0a · **Lane:** INFRA · **Tier:** INTEGRATOR · **Seat:** SOL-1
- **Depends on:** none · **Linked:** L-FND (→ P1-FND-05, same seat). Its placeholder files hand over to FND-02 and FND-03 when this merges.
- **Objective:** Create a buildable Astro project with every Phase 1–3 dependency installed, all npm scripts declared, CI, and the ownership checker, so no later task ever edits `package.json`.
- **Owns:** `package.json`, `package-lock.json`, `.nvmrc`, `astro.config.ts`, `tsconfig.json`, `netlify.toml`, `eslint.config.js`, `.prettierrc.json`, `.html-validate.json`, `vitest.config.ts`, `.gitignore`, `.github/workflows/ci.yml`, `scripts/run.mjs`, `scripts/check-ownership.mjs`, `src/content/helpers.ts`, `src/config/routes.ts`, `src/integrations/feature-routes.ts`, `.swarm/README.md`, `.swarm/board.md`, `.swarm/decisions/RESOLVED.md`
- **Respect:** RB-ALL. tech.md stack table. Astro 7.x pinned to an exact version (7.5.2 or the latest 7.x at run time). `.nvmrc` = `24`. `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`. `site` from `process.env.SITE_URL` with the preview default from design §1.3.
- **Changes:**
  0. Create and push `swarm/p1` from `main`. This task's own PR targets `swarm/p1`.
  1. Initialize Astro (minimal template, TypeScript `strict`). Remove the template's demo pages and favicon.
  2. Install exact-pinned deps. Runtime: `astro`, `@astrojs/sitemap`, `@fontsource-variable/league-spartan`, `@fontsource-variable/atkinson-hyperlegible-next`, `sharp`. Dev: `@astrojs/check`, `typescript`, `vitest`, `eslint`, `eslint-plugin-astro`, `typescript-eslint`, `prettier`, `prettier-plugin-astro`, `html-validate`, `pa11y-ci`, `linkinator`, `@lhci/cli`, `@playwright/test`.
  3. Declare every script from tech.md. Each `verify:*` goes through `node scripts/run.mjs <name>`, which skips a missing script file with a warning unless `SS_REQUIRE_ALL_CHECKS=1`. `build:strict` = `SS_STRICT=1 astro build`.
  4. `astro.config.ts`: integrations `[featureRoutes(), sitemap({ filter: sitemapFilter })]`. Create **placeholders**: `src/config/routes.ts` exporting the real `RouteId`/`RouteDef` types (design §1.3) and `sitemapFilter = () => true`, and `src/integrations/feature-routes.ts` as a no-op integration. Both pass to FND-02.
  5. `src/content/helpers.ts`, exactly per design §1.5 (`owner`, `ui`, `pending`, `approved`, `registry`). `vitest.config.ts` uses `getViteConfig()` from `astro/config`, so tests can import content modules that reference `astro:assets` images.
  6. `scripts/check-ownership.mjs`: get the task ID from the branch (`p\d/(p\d-[a-z0-9]+-[0-9a-z]+)(-f\d+)?`). Read that task's `- **Owns:**` backticked globs from `.kiro/specs/steady-strides-site/tasks.md`. Always allow `.swarm/{decisions,requests,reports}/<ID>*.md`. Also accept the P2 page-pass table, where a row whose first cell is `**<ID>**` supplies the globs from its `Owns` column. Compare against `git diff --name-only <base>...HEAD`. On a violation, exit 1 and list the files. `swarm/*` branches are exempt.
  7. `.github/workflows/ci.yml`: on PR to `swarm/**` and `main`, run Node 24, `npm ci`, then V-CORE, V-DIST, V-A11Y, and V-OWN.
  8. `netlify.toml`: `command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "24"`. Headers: `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. `/_astro/*` gets `Cache-Control: public, max-age=31536000, immutable`.
  9. `.swarm/README.md` (a short copy of the design §6.6 escalation formats), `board.md` (a table of every task ID with status ☐), and an empty `RESOLVED.md`.
  10. Measure the woff2 sizes of the two fontsource packages (latin subset, the weights we use) and record them in `.swarm/reports/P1-FND-01.md` against the 120 KB budget. If they're over, recommend static weights and file a DN.
- **Out of scope:** components, pages, content, styles, any visual work.
- **Acceptance:**
  - [ ] `npm ci` is clean. `npm run build` succeeds with zero pages.
  - [ ] Every tech.md script name exists in `package.json`.
  - [ ] On a scratch branch `p1/p1-shl-01` that touches `src/pages/index.astro`, `verify:ownership` exits 1 and names the file. Touching `src/components/Header.astro` passes.
  - [ ] CI runs on a test PR. Netlify builds a deploy preview.
  - [ ] Font-size report written.
- **Verify:** `npm ci && npm run build && npm run check && npm test -- --passWithNoTests`, then `git checkout -b p1/p1-shl-01 && touch src/pages/index.astro && git add -A && git commit -m t && npm run verify:ownership -- --base origin/swarm/p1` (expect a failure), then delete the branch.
- **Status:** ☐

### P1-FND-02 · Config, lib, layout shell, base styles
- **Phase/Wave:** P1 · W0b · **Lane:** CORE · **Tier:** BUILD · **Seat:** SOL-1 (or any SOL)
- **Depends on:** P1-FND-01 · **Merge after:** P1-FND-03 and P1-FND-04 (rebase onto them, because BaseLayout imports their stubs) · **Linked:** none. Takes over `routes.ts` and `feature-routes.ts` from FND-01.
- **Objective:** Implement the flag and route system, env and launch guards, the layout shell, tokens, and base CSS, exactly as design §1.1–§1.3 specify.
- **Owns:** `src/config/features.ts`, `src/config/routes.ts`, `src/config/integrations.ts`, `src/lib/env.ts`, `src/lib/links.ts`, `src/lib/launch.ts`, `src/integrations/feature-routes.ts`, `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`, `src/styles/fonts.css`, `src/dev/Gallery.astro`, `src/env.d.ts`
- **Respect:** RB-ALL, RB-P1. Token names and values exactly as in design §1.1. The route table exactly as in §1.3. BaseLayout render order exactly as in §1.2.
- **Changes:**
  1. `features.ts`, `integrations.ts`, `routes.ts` (the full table, `isEnabled`, `href` that throws for disabled routes, `navRoutes`, `footerRoutes`, `sitemapFilter` excluding non-indexable, disabled, and `/dev/` routes).
  2. `feature-routes.ts`: `injectRoute` for each enabled flagged route. Inject `/dev/components/` → `src/dev/Gallery.astro` when `command === 'dev'` or `SS_GALLERY=1`.
  3. `env.ts`, `links.ts` (`donateHref`, `donateIsExternal`), `launch.ts` (`requireAtLaunch(value, flag)`, `missingAtLaunch`; records the flag and returns empty, throws only under `SS_STRICT=1`; design §9).
  4. `BaseLayout.astro` per §1.2: skip link, `<main id="main" tabindex="-1">`, scroll-padding, noindex on non-production builds, the `<noscript>` nav fallback, font preload.
  5. `tokens.css` (verbatim from §1.1). `base.css`: modern reset, body type (18px, 1.6, Atkinson), headings (League Spartan 700, `--leading-heading`, `text-wrap: balance`), links (navy, underlined, 2px offset), `:focus-visible` (3px navy outline, 2px offset; gold inside `[data-tone=navy]`), `.visually-hidden`, `.skip-link`, and a global `prefers-reduced-motion` kill switch. `layout.css`: `.container`, `.stack`, `.cluster`, `.prose` (max `--measure`). `fonts.css`: fontsource latin-only imports.
  6. `Gallery.astro`: globs `src/dev/fixtures/*.astro` and renders each under `<section id="<FileName>">` with an h2 heading.
- **Out of scope:** component internals, content files, pages, any decorative styling.
- **Acceptance:**
  - [ ] With default flags, `href('events')` throws `Route "events" is disabled by features.events`.
  - [ ] `donateHref()` returns `/get-involved/#donate`. With `donations: true` and an empty URL it throws.
  - [ ] `npm run build` output has no `/dev/` directory. `SS_GALLERY=1 npm run build` does.
  - [ ] Every page built with BaseLayout has the skip link as its first focusable element and `noindex` when `CONTEXT` isn't `production`.
  - [ ] `tokens.css` byte-matches the design §1.1 block, apart from comments.
- **Verify:** `V-CORE`, `SS_GALLERY=1 npm run build && ls dist/dev/components`, `npm run build && test ! -d dist/dev`, `V-OWN`
- **Status:** ☐

### P1-FND-03 · Shared types, component stubs, page stubs
- **Phase/Wave:** P1 · W0b · **Lane:** TYPES/STUBS · **Tier:** BUILD · **Seat:** SOL-2
- **Depends on:** P1-FND-01 · **Merge order:** first in W0b · **Linked:** none. Every stub it creates hands over to the W1 task that owns that file.
- **Objective:** Freeze every cross-lane type and create a working stub for every component and live page, so that all 19 W1 tasks can start at once against real imports.
- **Owns:** `src/content/types.ts`, `src/components/*.astro`, `src/dev/fixtures/*.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/approach.astro`, `src/pages/why-it-matters.astro`, `src/pages/get-involved.astro`, `src/pages/contact.astro`, `src/pages/privacy.astro`, `src/pages/thanks.astro`, `src/pages/404.astro`, `src/content/pages/*.ts`, `src/scripts/form-enhance.ts`
- **Respect:** RB-ALL, RB-P1. Props exactly as in the design §1.4 tables. Types exactly as in §1.5 and §3.5. Page H1s and SEO exactly as in design §2.
- **Changes:**
  1. `types.ts`: `SeoEntry`, `Cta`, `IconName` (full union), `FlagId`, `FieldSchema`, `FormSchema`, `Source`, `SourceId`, `ClaimId`, `ClaimEntry`, `CitationIndex`, `PhotoKey`, `EventItem`, `TeamMemberProps`, `HighlightTileProps`, `FocusAreaItemProps`, `HealthActionContent`, and the page content interfaces `HomeContent` … `ThanksContent`, with fields mapped one-to-one from the design §2 outlines.
  2. One stub per §1.4 component (27 files, including FocusAreaList, HighlightList, PathSegment, PreviewNotice, ContentSlot, SEO, JsonLd). Each exports its exact `Props` and renders **minimal semantic HTML** (Button → `<a>`/`<button>` with slot; FormField → `<label>` + control; Form → `<form>` with fields and the netlify attributes; Header → nav list from `navRoutes`; Footer → `<footer>` with the disclaimer). MobileCTABar and PathSegment render nothing. SEO renders title, description, and canonical.
  3. One fixture per component in `src/dev/fixtures/<Name>.astro`, showing the default state.
  4. Page stubs: each live page uses BaseLayout, reads `seo` and `h1` from its `src/content/pages/<x>.ts`, and renders the `h1` only. Content stubs hold only `seo` and `h1` (owner strings from §2).
  5. `form-enhance.ts`: an empty exported `init()`.
- **Out of scope:** real component behavior (that's the W1 tasks), styling, any content beyond seo/h1.
- **Acceptance:**
  - [ ] `npm run check` passes with every Props interface exported.
  - [ ] `npm run build` generates all 9 live routes, each with exactly one `h1`.
  - [ ] Each `.ts` page stub type-checks against its content interface (missing fields are allowed by `Partial<>` only in stubs, marked `// STUB`).
  - [ ] Gallery lists all 27 components.
- **Verify:** `V-CORE`, `SS_GALLERY=1 npm run dev` → `/dev/components/`, `V-OWN`
- **Status:** ☐

### P1-FND-04 · Global content, forms schema, brand and photo registries
- **Phase/Wave:** P1 · W0b · **Lane:** GLOBAL-CONTENT · **Tier:** BUILD · **Seat:** SOL-3
- **Depends on:** P1-FND-01 · **Merge order:** after FND-03 · **Linked:** none
- **Objective:** Write `site.ts` and `forms.ts` verbatim from design §1.5 and §3.2, stub `sources.ts`, and create the brand and photo registries, including web-ready crops of the logo PNG.
- **Owns:** `src/content/site.ts`, `src/content/forms.ts`, `src/content/sources.ts`, `src/content/flags.ts`, `src/assets/brand/**`, `src/assets/photos/index.ts`
- **Respect:** RB-ALL. Owner strings character-for-character from the brief. Form field names exactly as in §3.2. Do not recolor, redraw, or restyle the logo (§8 C-6).
- **Changes:**
  1. `site.ts`, exactly per design §1.5.
  2. `forms.ts`: all 4 schemas, labels, options, hints, error, success, and button copy from §3.2, with provenance wrappers.
  3. `sources.ts`: the 6 `Source` entries with `url` from plan §3, `publisher` filled, and `title`/`year` set to `null` (CIT-01 fills them from the source pages). Export an empty `claims` array placeholder.
  4. Crop the logo: from `assets/brand/steady-strides-logo-full.png`, produce `src/assets/brand/logo-full.png` (trimmed to the artwork plus 4% padding, near-white pixels flattened to pure `#FFFFFF`, ~1200px wide) and `src/assets/brand/logo-mark.png` (the S-mark only, square, ~512px). Use a one-off `sharp` command; don't commit a script. Record the exact command in the PR body.
  5. `src/assets/brand/index.ts` exports `logoFull`, `logoMark`, and `logoReversed = null`. `src/assets/photos/index.ts` exports every `PhotoKey` set to `null`, plus an empty `teamPhotos`.
  6. `src/content/flags.ts`: one entry per ID in `docs/flags-register.md` (OWNER-01…20, AGENT-01…17), with title, status, and affected files, per design §9.2.
- **Out of scope:** favicons and OG image (SEO-01), components, pages.
- **Acceptance:**
  - [ ] `tests/copy.test.ts` (once QA-01 lands) passes for `site.ts` and `forms.ts`. Until then, check each `owner()` string by hand against the brief with `grep -F`.
  - [ ] No `501(c)(3)` text renders anywhere (it lives only in `site.donationNote`).
  - [ ] The cropped logos have pure white corners (`sharp(...).stats()` corner pixel = 255,255,255) and no visible box behind the S-mark.
- **Verify:** `V-CORE`, `V-OWN`, plus this verbatim spot check (it prints nothing on success):
  `grep -ohP "owner\((['\"])\K.*?(?=\1\))" src/content/site.ts src/content/forms.ts | while IFS= read -r s; do sed 's/\*//g' docs/owner-content-brief.md | grep -qF -- "$s" || echo "NOT VERBATIM: $s"; done`
- **Status:** ☐

### P1-FND-05 · Contract merge and tag `contracts-v1`
- **Phase/Wave:** P1 · W0c · **Lane:** INFRA · **Tier:** INTEGRATOR · **Seat:** SOL-1
- **Depends on:** P1-FND-02, P1-FND-03, P1-FND-04 · **Linked:** L-FND (after FND-01)
- **Objective:** Merge W0b in order (FND-03 → FND-04 → FND-02), prove the contracts compile together, tag `contracts-v1`, and open W1.
- **Owns:** `.swarm/board.md`, `.swarm/reports/G0.md`
- **Respect:** RB-ALL. Don't edit W0b files except to resolve a merge, and log any such edit in `G0.md`.
- **Changes:** merge the three PRs; run the full build; check the gallery; tag `contracts-v1` on `swarm/p1`; mark the W1 tasks ☐ ready in `board.md`.
- **Out of scope:** any feature work.
- **Acceptance:**
  - [ ] `swarm/p1` builds. 9 routes. Gallery shows 27 stubs.
  - [ ] `git tag contracts-v1` is pushed.
  - [ ] `G0.md` lists every contract file and its SHA.
- **Verify:** `V-CORE && SS_GALLERY=1 npm run build`
- **Status:** ☐

## P1 · Wave 1: parallel build (19 tasks; all depend only on `contracts-v1`)

### P1-SHL-01 · Header and mobile nav
- **Phase/Wave:** P1 · W1 · **Lane:** SHELL · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-SHL-02 (no shared files)
- **Objective:** A working, accessible header: logo link, the 6 owner nav items in order, the gold Donate button, and a mobile disclosure menu below 64em.
- **Owns:** `src/components/Header.astro`, `src/dev/fixtures/Header.astro`
- **Respect:** RB-ALL, RB-P1. Header Props and a11y notes (design §1.4). X-NAV-1…5 and X-NAV-8. Donate always uses `donateHref()`. Logo from `src/assets/brand` (`logoFull`) through `astro:assets`. The menu button shows **text** labels (`site.a11y.menu`/`close`).
- **Changes:** nav from `navRoutes` with `aria-current`. Donate = `<Button variant="donate">`. Mobile: `<button aria-expanded aria-controls>` toggles the panel (a component `<script>`, ≤ 1 KB). Escape closes it and returns focus. Clicking a link closes it. `<noscript>` fallback per §1.2. Sticky with `--header-h`. In P1, Donate is inside the mobile panel.
- **Out of scope:** MobileCTABar, visual polish, any animation.
- **Acceptance:**
  - [ ] Nav order is exactly Home, About, Our Approach, Why It Matters, Get Involved, Contact, then Donate.
  - [ ] At 375px the panel opens and closes by click and Escape, `aria-expanded` is correct, and focus returns to the button.
  - [ ] With JS disabled, all links are visible and the button is hidden.
  - [ ] The current page link has `aria-current="page"`.
  - [ ] At ≥64em, exactly one gold Donate is visible.
- **Verify:** `V-CORE`, `V-GAL` (#Header), `V-A11Y`, then a manual JS-off check in DevTools. `V-OWN`
- **Status:** ☐

### P1-SHL-02 · Footer and HealthDisclaimer
- **Phase/Wave:** P1 · W1 · **Lane:** SHELL · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-SHL-01
- **Objective:** The footer on every page, with mission, quick links, socials, email, legal line, flagged EIN, and the full disclaimer. Plus the HealthDisclaimer component (full and inline).
- **Owns:** `src/components/Footer.astro`, `src/components/HealthDisclaimer.astro`, `src/dev/fixtures/Footer.astro`, `src/dev/fixtures/HealthDisclaimer.astro`
- **Respect:** RB-ALL, RB-P1. X-NAV-6, X-FLAG-5/6, X-HEALTH-1, design §3.4. Interim footer brand = the text "Steady Strides" (League Spartan, white on navy) because the PNG can't sit on navy (§8 C-6). Never use `ink-soft` on navy.
- **Changes:** navy footer (`data-tone="navy"`). Mission (O). `footerRoutes` links. Socials via ExternalLink (hidden live if empty). Email `mailto:` (`requireAtLaunch(…, 'OWNER-02')`; ContentSlot on preview, hidden live). Socials ContentSlot (OWNER-04) on preview. Legal = `© {copyrightYear} Steady Strides. ` + `site.footer.legal` (+ `EIN: {ein}` only when `irsApproved`, and throw if the EIN is empty or not `NN-NNNNNNN`). `<HealthDisclaimer variant="full"/>`.
- **Out of scope:** the logo SVG swap (P3-CNT-01), visual polish.
- **Acceptance:**
  - [ ] Every built page's footer contains the exact owner disclaimer and mission line.
  - [ ] With `irsApproved:false`, `grep -rE 'EIN|501\(c\)' dist/` returns nothing.
  - [ ] With `irsApproved:true` and `ein:null`, the build fails with a clear message.
  - [ ] Footer links come from `footerRoutes` (a flagged route appears when its flag is turned on locally).
- **Verify:** `V-CORE`, `V-DIST`, `V-GAL` (#Footer), `V-A11Y`, `V-OWN`
- **Status:** ☐

### P1-PRM-01 · Button and Section
- **Phase/Wave:** P1 · W1 · **Lane:** PRIMITIVES · **Tier:** BUILD · **Seat:** SOL
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-PRM-02
- **Objective:** Make the two most-used primitives complete: every variant, tone, and state in design §1.4.
- **Owns:** `src/components/Button.astro`, `src/components/Section.astro`, `src/dev/fixtures/Button.astro`, `src/dev/fixtures/Section.astro`
- **Respect:** RB-ALL, RB-P1. Gold fill only for `variant="donate"`. Min 44×44 targets. `<a>` vs `<button>` per props. No arrow glyphs. Section `tone` sets `data-tone` so the focus color flips on navy.
- **Changes:** Button variants primary, secondary, donate × tone light/dark × size m/l. States: hover (`color-mix` darken, no movement), focus-visible, disabled (`aria-disabled`, no click), busy (`aria-busy`). Section: `<section aria-labelledby>`, heading h2/h3 (optionally visually hidden), tone backgrounds, width prose/wide, inner `.container`.
- **Out of scope:** final visual tuning (P2-CMP-03).
- **Acceptance:**
  - [ ] Every variant × tone is in the fixture, and axe reports 0 contrast errors.
  - [ ] Donate text is navy on gold.
  - [ ] A Section with `heading` has a matching `aria-labelledby` id.
  - [ ] No `transition` declarations.
- **Verify:** `V-CORE`, `V-GAL` (#Button, #Section), `SS_GALLERY=1 npm run build && npx pa11y dist/dev/components/index.html`, `V-OWN`
- **Status:** ☐

### P1-PRM-02 · ExternalLink, Icon, Img
- **Phase/Wave:** P1 · W1 · **Lane:** PRIMITIVES · **Tier:** BUILD · **Seat:** SOL
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-PRM-01
- **Objective:** Safe external links with the new-tab rules, the frozen icon set as inline SVG, and a responsive image wrapper that requires alt text.
- **Owns:** `src/components/ExternalLink.astro`, `src/components/Icon.astro`, `src/components/Img.astro`, `src/dev/fixtures/ExternalLink.astro`, `src/dev/fixtures/Icon.astro`, `src/dev/fixtures/Img.astro`
- **Respect:** RB-ALL, RB-P1. X-A11Y-5/6. The `IconName` union is frozen. Icons are Lucide-style line SVGs copied inline (ISC license comment at the top of the file), with no icon package.
- **Changes:** ExternalLink: throws on a relative href, `target`/`rel` when `newTab`, icon + `site.a11y.newTab` sr text, never newTab for `mailto:`/`tel:`. Icon: a map of all 23 names to `<svg viewBox="0 0 24 24">`, `currentColor`, decorative by default. Img: `<Picture formats={['avif','webp']}>`, required `alt`, `widths` default `[480, 800, 1200]`, lazy by default, optional `<figure>` caption for `credit`, aspect ratio box.
- **Out of scope:** final icon art direction (P2-CMP-04), sourcing photos.
- **Acceptance:**
  - [ ] `<ExternalLink href="/about/">` fails the build.
  - [ ] A new-tab link has the visible icon and sr text "(opens in a new tab)".
  - [ ] All 23 icons render in the fixture.
  - [ ] `<Img>` without `alt` fails `astro check`.
  - [ ] A test image in the fixture outputs AVIF and WebP sources.
- **Verify:** `V-CORE`, `V-GAL` (#ExternalLink, #Icon, #Img), `V-OWN`
- **Status:** ☐

### P1-BLK-01 · HighlightTile/List, FocusAreaItem/List, CalloutBanner
- **Phase/Wave:** P1 · W1 · **Lane:** BLOCKS · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-BLK-02
- **Objective:** The content blocks used by Home, Approach, and Why It Matters, as semantic lists and a callout.
- **Owns:** `src/components/HighlightTile.astro`, `src/components/HighlightList.astro`, `src/components/FocusAreaItem.astro`, `src/components/FocusAreaList.astro`, `src/components/CalloutBanner.astro`, `src/dev/fixtures/HighlightList.astro`, `src/dev/fixtures/FocusAreaList.astro`, `src/dev/fixtures/CalloutBanner.astro`, `src/dev/fixtures/HighlightTile.astro`, `src/dev/fixtures/FocusAreaItem.astro`
- **Respect:** RB-ALL, RB-P1. No numbering. No shadows. Not links. `<ul role="list">` + `<li>`. Headings are h3 by default.
- **Changes:** implement per design §1.4. The fixtures use the real owner copy imported from the brief strings (Home highlights, Approach focus areas) so layout is tested with real lengths.
- **Out of scope:** gold rules, grids, and visual tuning (P2-CMP-05).
- **Acceptance:**
  - [ ] The lists are `<ul>` with `role="list"`, and each item has an h3.
  - [ ] Icons are `aria-hidden`.
  - [ ] The callout is `<div><p>` (not blockquote, not aside).
  - [ ] Text stays readable at 320px.
- **Verify:** `V-CORE`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P1-BLK-02 · HealthAction, TeamMember, ContentSlot
- **Phase/Wave:** P1 · W1 · **Lane:** BLOCKS · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** affinity with P1-BLK-01
- **Objective:** A health action that always carries its inline disclaimer, a team card that degrades gracefully without a photo, and the `ContentSlot` placeholder that reserves space for owner content (design §9).
- **Owns:** `src/components/HealthAction.astro`, `src/components/TeamMember.astro`, `src/components/ContentSlot.astro`, `src/dev/fixtures/HealthAction.astro`, `src/dev/fixtures/TeamMember.astro`, `src/dev/fixtures/ContentSlot.astro`
- **Respect:** RB-ALL, RB-P1. Design §3.4 rule 3 (the disclaimer is a required prop, sits directly below the link, and is tied by `aria-describedby`). Always opens in a new tab through ExternalLink. TeamMember never shows a silhouette avatar.
- **Changes:** implement per design §1.4. The fixture HealthAction uses `integrations.riskTest`. The fixture TeamMember uses an obviously fake name **only inside the fixture** (fixtures never ship).
- **Out of scope:** real team data.
- **Acceptance:**
  - [ ] Omitting `disclaimer` fails `astro check`.
  - [ ] The link's `aria-describedby` resolves to the disclaimer's id.
  - [ ] TeamMember without a photo renders no image element.
  - [ ] ContentSlot renders a dashed box with "{kind} needed · {flag} · {label}" at the right aspect ratio in dev, and **nothing** under `CONTEXT=production`.
  - [ ] An unknown flag ID fails the build.
- **Verify:** `V-CORE`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P1-FRM-01 · Form, FormField, validation, progressive enhancement
- **Phase/Wave:** P1 · W1 · **Lane:** FORMS · **Tier:** BUILD · **Seat:** SOL (strong seat; this is the most behavior-heavy task)
- **Depends on:** P1-FND-05 · **Linked:** L-FORMS-P1 (→ P1-FRM-02, same seat)
- **Objective:** Schema-driven Netlify forms that work without JS, and with JS add accessible validation, AJAX submit, and all 5 states.
- **Owns:** `src/components/Form.astro`, `src/components/FormField.astro`, `src/scripts/form-enhance.ts`, `src/lib/validate.ts`, `tests/forms.test.ts`, `src/dev/fixtures/Form.astro`, `src/dev/fixtures/FormField.astro`
- **Respect:** RB-ALL, RB-P1. X-FORM-1…9. Design §3.2 in full (field names, copy, the `response.ok` check, `/thanks/?form=` action, honeypot, no CAPTCHA). Copy only from `forms.ts`. JS ≤ 4 KB gzip.
- **Changes:**
  1. FormField renders label, "(optional)" suffix, hint, control, and error per §1.4.
  2. Form renders the netlify attributes, hidden `form-name`, honeypot, the error summary region, the status region, the success and error blocks (hidden), the privacy note, and the submit Button.
  3. `validate.ts`: pure functions `validateField(field, value) → errorKey | null` and `validateForm(schema, data)`.
  4. `form-enhance.ts`: on init, add `novalidate`. On submit: validate, render the summary (links to fields), focus it, and set `aria-invalid`. When valid, set the sending state and POST url-encoded to `/`. If `!response.ok` or the fetch throws, show the error state with values kept. On success, swap in the success block and focus its heading. Prefill selects from `field.prefillParam`.
  5. `tests/forms.test.ts`: validators for every rule. The schema field names equal the §3.2 table (snapshot).
- **Out of scope:** EmailSignup (FRM-02), visual polish, confirmation animation (P2).
- **Acceptance:**
  - [ ] JS off: an empty required field blocks submit natively, and a valid submit POSTs to `/thanks/?form=contact`.
  - [ ] JS on: an empty submit focuses the summary, which lists each error as a link that focuses its field.
  - [ ] Offline submit (DevTools) shows the error copy and keeps the values.
  - [ ] `?interest=partnership` preselects Partnership.
  - [ ] No "Submit" text anywhere.
  - [ ] Built JS for the form is ≤ 4 KB gzip (`gzip -c dist/_astro/*form*.js | wc -c`).
- **Verify:** `V-CORE`, `npm test -- forms`, `V-GAL` (#Form), manual JS-on/off/offline checks, `V-OWN`
- **Status:** ☐

### P1-FRM-02 · EmailSignup and email provider adapter
- **Phase/Wave:** P1 · W1 · **Lane:** FORMS · **Tier:** BUILD · **Seat:** same as FRM-01
- **Depends on:** P1-FND-05 (may start before FRM-01 merges, against the Form stub) · **Linked:** L-FORMS-P1 (after FRM-01). May extend `src/lib/validate.ts` only if FRM-01 has already merged; otherwise file a CR.
- **Objective:** A reusable email signup that posts to Netlify today and switches to Mailchimp or Buttondown by config alone.
- **Owns:** `src/components/EmailSignup.astro`, `src/lib/email-adapter.ts`, `src/dev/fixtures/EmailSignup.astro`
- **Respect:** RB-ALL, RB-P1. Design §1.4 EmailSignup and §3.3 email row. Copy from `forms.newsletter`. Unique ids per instance (`idPrefix`).
- **Changes:** `email-adapter.ts` maps the provider to `{ action, method, fieldName, netlify: boolean }`. EmailSignup renders a Form (netlify) or an equivalent `<form>` (mailchimp/buttondown) with the same states. Inline and stacked layouts.
- **Out of scope:** choosing a provider (DN-16), visual polish.
- **Acceptance:**
  - [ ] With the default config, it posts as Netlify form `newsletter` with field `email`.
  - [ ] Switching the provider to `mailchimp` with a test actionUrl changes the action and the field name to `EMAIL`, with no other edits.
  - [ ] Two instances on one page have no duplicate ids (html-validate).
- **Verify:** `V-CORE`, `V-GAL` (#EmailSignup), `npx html-validate "dist/**/*.html"`, `V-OWN`
- **Status:** ☐

### P1-CIT-01 · Citation system and strict guard
- **Phase/Wave:** P1 · W1 · **Lane:** CITATIONS · **Tier:** BUILD · **Seat:** SOL (careful seat)
- **Depends on:** P1-FND-05 · **Linked:** L-WHY (→ P1-PG-WHY, same seat recommended)
- **Objective:** Make it impossible to ship an unsourced statistic. Numbered footnotes, a sources list, a preview badge, a production hide, and a STRICT report failure.
- **Owns:** `src/components/Claim.astro`, `src/components/Citation.astro`, `src/components/SourceList.astro`, `src/lib/citations.ts`, `src/content/sources.ts`, `tests/citations.test.ts`, `src/dev/fixtures/Claim.astro`, `src/dev/fixtures/SourceList.astro`, `src/dev/fixtures/Citation.astro`
- **Respect:** RB-ALL, RB-P1. Design §3.5 in full. **Never set a claim to `verified`. Never edit claim text.** Fill a source `title`/`year` only from the live source page, opened in a browser. If you can't open it, leave `null` and file a DN.
- **Changes:** `buildCitationIndex` (first-appearance numbering, dedupe). Under STRICT, it throws **one aggregated error** listing every non-verified claim ID before any rendering happens. Claim's own throw is a backstop. Claim's three render modes (verified / flagged / throw). Citation `<sup>` links with aria-labels and ids. SourceList `<ol>` with back-links. Fill `sources.ts` metadata. Tests: unknown ids fail, STRICT throws for non-verified claims, numbering is stable.
- **Out of scope:** the Why It Matters page (PG-WHY), adding or rewording any claim.
- **Acceptance:**
  - [ ] Fixture claims show the "Unsourced claim" badge in dev.
  - [ ] `SS_STRICT=1 SS_GALLERY=1 npm run build` fails with `Unverified claim <id>`.
  - [ ] `CONTEXT=production` renders unverified claims as nothing and drops their sources from SourceList.
  - [ ] Footnote → source → back-link round trip works by keyboard.
  - [ ] `npm test -- citations` passes.
- **Verify:** `V-CORE`, `npm test -- citations`, `SS_STRICT=1 SS_GALLERY=1 npm run build; echo $?` (expect non-zero), `V-GAL`, `V-OWN`
- **Status:** ☐

### P1-SEO-01 · SEO head, JSON-LD, robots, OG image, favicons
- **Phase/Wave:** P1 · W1 · **Lane:** SEO · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Complete, correct metadata on every page, a context-aware robots.txt, NGO structured data, and interim share and favicon images.
- **Owns:** `src/components/SEO.astro`, `src/components/JsonLd.astro`, `src/lib/seo.ts`, `src/pages/robots.txt.ts`, `public/og-default.png`, `public/favicon-32.png`, `public/apple-touch-icon.png`, `public/favicon.ico`
- **Respect:** RB-ALL. X-SEO-1…6. Design §3.6 (`NGO`, not `NonprofitOrganization`; `nonprofitStatus` and `taxID` only when `irsApproved`). The logo crop comes from `src/assets/brand/` without recoloring.
- **Changes:** SEO (title rule, description, canonical from `SITE_URL`, OG/Twitter tags, `og:image` absolute URL, `robots` noindex on non-production). `seo.ts`: `ngoSchema()`, `websiteSchema()`, `pageSchema(type, extras)`. JsonLd with `<` escaped. `robots.txt.ts` per §3.6. OG 1200×630 interim (logo on white with a navy band) and favicons from `logo-mark.png`, generated once with sharp (record the command in the PR).
- **Out of scope:** page-specific JSON-LD content (page lanes pass `jsonLd`), the final OG/SVG favicon (P3-CNT-01).
- **Acceptance:**
  - [ ] Every page has title, description, canonical, `og:title`, `og:description`, `og:image`, `og:url`, and `twitter:card`.
  - [ ] JSON-LD passes validator.schema.org with no errors.
  - [ ] With `irsApproved:false`, no `nonprofitStatus` or `taxID` appears.
  - [ ] Non-production `robots.txt` = `Disallow: /`. With `CONTEXT=production` it has Allow plus the Sitemap line.
- **Verify:** `V-CORE`, `CONTEXT=production SITE_URL=https://example.org npm run build && cat dist/robots.txt`, `npm run build && cat dist/robots.txt`, paste `dist/index.html` JSON-LD into validator.schema.org, `V-OWN`
- **Status:** ☐

### P1-FLG-01 · Future pages, flag tests, PreviewNotice
- **Phase/Wave:** P1 · W1 · **Lane:** FLAGS · **Tier:** BUILD (LIGHT-capable) · **Seat:** OC-1 / FB-1 / any
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Scaffold the 4 disabled pages so they work the day a flag is turned on, prove they're absent while off, and show preview builds what owner content is missing.
- **Owns:** `src/future/**`, `src/content/future/**`, `src/components/PreviewNotice.astro`, `src/dev/fixtures/PreviewNotice.astro`, `tests/flags.test.ts`, `scripts/check-flags.mjs`
- **Respect:** RB-ALL, RB-P1. Design §1.3 "How a flag removes a page" and §2.10. All future-page copy is `pending()`. Use the shared `EventItem` type.
- **Changes:** 4 pages using BaseLayout, each with its empty state per §2.10. `tests/flags.test.ts` mocks `features` to check `isEnabled`, `href` throwing, nav/footer derivation, and `sitemapFilter` in both states. `check-flags.mjs` scans `dist` per §1.3 layer 4. PreviewNotice lists `missingAtLaunch` and unsourced claims, and renders nothing when `IS_PRODUCTION`.
- **Out of scope:** turning any flag on in a commit, Approach/About links to future pages (page lanes, via `isEnabled`).
- **Acceptance:**
  - [ ] With default flags, `npm run verify:flags` passes and `ls dist/resources dist/news dist/events dist/reports` all fail.
  - [ ] With each flag set true locally (not committed), the page builds, passes axe, and shows up in the footer and sitemap.
  - [ ] `CONTEXT=production npm run build` produces no PreviewNotice markup.
- **Verify:** `V-CORE`, `npm test -- flags`, `npm run verify:flags`, the local flag flips listed above, `V-OWN`
- **Status:** ☐

### P1-QA-01 · Verification tooling (dist checks, copy test, a11y/links/Lighthouse config)
- **Phase/Wave:** P1 · W1 · **Lane:** QA-TOOLS · **Tier:** LIGHT · **Seat:** FB-1 (or any)
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Turn the quality floor into commands: banned-string and structure checks on `dist`, the verbatim-copy test, readability, axe, link check, and Lighthouse budgets.
- **Owns:** `scripts/check-dist.mjs`, `scripts/readability.mjs`, `tests/copy.test.ts`, `tests/readability.test.ts`, `tests/flags-register.test.ts`, `.pa11yci.cjs`, `lighthouserc.cjs`, `budget.json`, `linkinator.config.json`
- **Respect:** RB-ALL. The avoid-list items marked **A** in design §5. The budgets in §3.7. The normalization rule for the brief in §1.5.
- **Changes:**
  1. `check-dist.mjs` on every `dist/**/*.html`: exactly one `h1`; `<title>` present and unique; meta description ≤ 160; canonical; `lang="en"`; first focusable = `.skip-link`; banned strings (AV-11, 13, 14, 15, 16, 28) with their exceptions; every same-page `#hash` and cross-page `href="/x/#hash"` target exists; no `href` to a disabled route. Plus a CSS scan for `text-transform: uppercase`, `box-shadow`, and gradients.
  2. `tests/copy.test.ts`: import every `src/content/**/*.ts`, then assert each `registry.owner` string is in the normalized brief and each `approved()` string has a DN ref present in `.swarm/decisions/RESOLVED.md`. Print the `pending()` inventory. Fail if pending is non-empty **only when** `SS_PHASE=3`.
  3. `readability.mjs` + `tests/readability.test.ts`: Flesch-Kincaid grade per `ui`/`pending` string (simple syllable heuristic, no new deps). Warn when > 8 in P1/P2, fail in P3.
  4. `.pa11yci.cjs`: start `astro preview`, test every live URL with the axe runner and WCAG2AA.
  5. `linkinator.config.json`: recurse `dist`, skip `cdc.gov` and `jom.osteopathic.org` (bot 403, design R-09).
  6. `lighthouserc.cjs` + `budget.json`: mobile preset, all live URLs, assertions per §3.7.
  7. `tests/flags-register.test.ts`: the IDs in `src/content/flags.ts` equal the IDs in the tables of `docs/flags-register.md`. Every `ContentSlot flag=` and `requireAtLaunch(…, '<flag>')` in `src/` names an existing ID. Also, `check-dist.mjs` under `CONTEXT=production` asserts there's no `content-slot`, `preview-notice`, or `unsourced` markup.
- **Out of scope:** fixing anything those checks find (report it to the owning lane).
- **Acceptance:**
  - [ ] Each check fails on a seeded bad fixture (a temp file, deleted before commit) and passes on clean stubs.
  - [ ] `npm test -- copy` catches a one-character change in an owner string.
  - [ ] `npm run verify:a11y`, `verify:links`, and `verify:lh` all run locally.
- **Verify:** `V-CORE`, `npm run verify:dist`, `npm run verify:a11y`, `npm run verify:links`, `npm run verify:lh`, `V-OWN`
- **Status:** ☐

### P1-PG-HOME · Home page (function + copy)
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-HOME · **Tier:** BUILD · **Seat:** AG / SOL
- **Depends on:** P1-FND-05 (build against the stubs) · **Linked:** none
- **Objective:** Build Home with every section, real owner copy, working CTAs, the risk link, and an inline signup, per design §2.1.
- **Owns:** `src/pages/index.astro`, `src/content/pages/home.ts`
- **Respect:** RB-ALL, RB-P1. Design §2.1 table (order, anchors, components, copy, provenance). All links go through `href()`. Only §1.4 components. No hero image unless `photos.homeHero` is set. Place **no** PathSegment in P1.
- **Changes:** place ContentSlots for `homeHero` and `homeJoin` (OWNER-08, design §9.3). Fill `home.ts` per `HomeContent`, with every owner string wrapped in `owner()`, plan copy in `pending(…, 'DN-20')`, and labels in `ui()`. Compose the page from Section, Button, HighlightList, CalloutBanner, HealthAction, and EmailSignup. `seo.titleExact = true`. Pass `jsonLd` with `websiteSchema()`.
- **Out of scope:** layout polish, the path, photos, new copy beyond §2.1.
- **Acceptance:**
  - [ ] R-HOME-1…7.
  - [ ] Section order and anchors match §2.1.
  - [ ] `npm test -- copy` passes.
  - [ ] Each Join-us link lands on its anchor.
  - [ ] One `h1`. Title exactly "Steady Strides | Diabetes Prevention & Education in Ohio".
- **Verify:** `V-PAGE`, `grep -c "<h1" dist/index.html`, `V-OWN`
- **Status:** ☐

### P1-PG-ABOUT · About page
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-ABOUT · **Tier:** BUILD · **Seat:** AG / SOL
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Build About per design §2.2 and §9.3, including the finished **story card** and **team grid**. Previews show them with ContentSlot placeholders, and production hides them while empty.
- **Owns:** `src/pages/about.astro`, `src/content/pages/about.ts`
- **Respect:** RB-ALL, RB-P1. §2.2. `story: null` and `team: []` by default. **Never** copy the brief's "[Name], [Title]…" placeholder or the owner instructions in italics.
- **Changes:** fill `about.ts`. Compose sections 1–8. Story card = Section `#our-story` + text area + founder name/title line + `aboutStory` photo, with ContentSlots for OWNER-06. Team grid = TeamMember list, or 3 ContentSlot cards for OWNER-07. Use `AboutPage` JSON-LD via `pageSchema`, adding `member` Persons only when team entries exist.
- **Out of scope:** writing a story or a team, photos.
- **Acceptance:**
  - [ ] R-ABOUT-1…4.
  - [ ] Dev build shows the story card and 3 dashed team cards. `V-PROD` output has no `Our Story`/`Our Team` heading.
  - [ ] A local test with a fake story and team renders both, and is reverted before commit.
  - [ ] Copy test passes.
- **Verify:** `V-PAGE`, `V-PROD && grep -c "Our Story" dist/about/index.html` → 0, `V-OWN`
- **Status:** ☐

### P1-PG-APPR · Our Approach page
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-APPR · **Tier:** BUILD · **Seat:** SOL / AG
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Build Approach per design §2.3: six focus areas, the `#upcoming` empty state with signup, two health tools, and the in-body disclaimer.
- **Owns:** `src/pages/approach.astro`, `src/content/pages/approach.ts`
- **Respect:** RB-ALL, RB-P1. §2.3. Focus areas unnumbered. `events: EventItem[] = []`. Link to `/events/` only if `isEnabled('events')`. URLs come only from `integrations.ts`.
- **Changes:** fill `approach.ts`. Compose the sections. ContentSlot for `approachHero` (OWNER-08). Render the event list when data exists (date formatted with `Intl.DateTimeFormat('en-US', { weekday:'long', month:'long', day:'numeric' })`).
- **Out of scope:** real events, a new Event component (use a plain list).
- **Acceptance:**
  - [ ] R-APPR-1…6.
  - [ ] The owner fallback line plus a signup show while events is empty.
  - [ ] Both HealthActions have their inline disclaimers.
  - [ ] The full disclaimer appears in the body and the footer (2 occurrences).
- **Verify:** `V-PAGE`, `grep -c "for education only and is not a substitute" dist/approach/index.html` → 2, `V-OWN`
- **Status:** ☐

### P1-PG-WHY · Why It Matters page (citations)
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-WHY · **Tier:** BUILD · **Seat:** same SOL as CIT-01 (recommended)
- **Depends on:** P1-FND-05. Uses CIT-01's data once merged and can start against the stub. · **Linked:** L-WHY (after CIT-01)
- **Objective:** Build the page per design §2.4 so each statistic is a Claim with footnotes and a Sources list. Unverified claims are badged on previews (OWNER-01) and left out on production.
- **Owns:** `src/pages/why-it-matters.astro`, `src/content/pages/why.ts`
- **Respect:** RB-ALL, RB-P1. Design §2.4 and §3.5. **Claim text is the owner's sentence, verbatim. Statuses are exactly as in the §3.5 table. Never `verified`.** Donate CTA = `donateHref()` as `variant="secondary"`.
- **Changes:** `why.ts` with `claims: ClaimEntry[]` (3 entries, IDs and statuses per §3.5, `replacementSuggestion` filled from plan §3 for the two blocked claims) and every other section. The opening `<p>` interleaves the three Claim components with a normal space between sentences. Build the index with `buildCitationIndex`. Render SourceList at `#sources`. Add WebPage JSON-LD with `citation` entries for verified sources only.
- **Out of scope:** editing `sources.ts`, rewording blocked claims, adding stats.
- **Acceptance:**
  - [ ] R-WHY-1…6.
  - [ ] `npm run build` shows 3 "Unsourced claim" badges.
  - [ ] `V-STRICT` exits non-zero and names all 3 claim IDs.
  - [ ] `V-PROD` passes, and `dist/why-it-matters/index.html` contains none of the 3 sentences.
  - [ ] Copy test passes (claim texts verbatim).
- **Verify:** `V-PAGE`, `V-STRICT 2>&1 | grep -E "appalachia-rates-mortality|ohio-mortality-rank-18pct|nine-of-ten-appalachia"`, `V-OWN`
- **Status:** ☐

### P1-PG-INV · Get Involved page
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-INV · **Tier:** BUILD · **Seat:** AG / SOL
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Build Get Involved per design §2.5: four anchored sections, the volunteer and partner forms, the flag-driven Donate states, and the signup.
- **Owns:** `src/pages/get-involved.astro`, `src/content/pages/involved.ts`
- **Respect:** RB-ALL, RB-P1. §2.5. The partner sentence is verbatim, typo included (DN-12). The three `#donate` states are driven only by `features`. The EIN comes from `site.ein`. No volunteer role cards (DN-08).
- **Changes:** ContentSlots for `involvedVolunteer`, `involvedPartner` (OWNER-08), volunteer roles (OWNER-15), and the donation platform (OWNER-09). Fill `involved.ts`. Jump nav (`<nav aria-label={site.a11y.onThisPage}>`). Sections with frozen anchors. `<Form schema={forms.volunteer}>`, `<Form schema={forms.partner}>`, `<EmailSignup>`. Donate block per state.
- **Out of scope:** the donation platform, roles.
- **Acceptance:**
  - [ ] R-INV-1…6.
  - [ ] Local flag flips produce the three `#donate` states and are reverted.
  - [ ] `irsApproved:false` → no EIN or 501(c)(3) text.
  - [ ] Both forms appear in the Netlify form detection list on the deploy preview.
- **Verify:** `V-PAGE`, `grep -cE "501\(c\)|EIN" dist/get-involved/index.html` → 0, `V-OWN`
- **Status:** ☐

### P1-PG-CON · Contact page
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-CON · **Tier:** BUILD · **Seat:** AG / SOL
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** Build Contact per design §2.6: the contact form with interest prefill, and only the contact details that exist.
- **Owns:** `src/pages/contact.astro`, `src/content/pages/contact.ts`
- **Respect:** RB-ALL, RB-P1. §2.6. Details come from `site.contact` and `site.socials`. Omit missing rows. Email is `requireAtLaunch(site.contact.email, 'OWNER-02')`, and phone/address/socials use OWNER-03/04 ContentSlots.
- **Changes:** fill `contact.ts`. Form `contact`. `<dl>` details. `ContactPage` JSON-LD.
- **Out of scope:** inventing an email or phone number.
- **Acceptance:**
  - [ ] R-CON-1…4.
  - [ ] With email null, no Email row and no `mailto:`.
  - [ ] `/contact/?interest=programs` preselects Programs.
  - [ ] Preview shows dashed rows for email and socials. `V-PROD` passes with those rows hidden.
- **Verify:** `V-PAGE`, `V-OWN`
- **Status:** ☐

### P1-PG-LEGAL · Privacy, Thanks, 404
- **Phase/Wave:** P1 · W1 · **Lane:** PAGE-LEGAL · **Tier:** BUILD (LIGHT-capable) · **Seat:** FB-1 / AG
- **Depends on:** P1-FND-05 · **Linked:** none
- **Objective:** A plain-language privacy draft that matches the real config, a thanks page that works without JS, and a helpful 404.
- **Owns:** `src/pages/privacy.astro`, `src/pages/thanks.astro`, `src/pages/404.astro`, `src/content/pages/privacy.ts`, `src/content/pages/thanks.ts`, `src/content/pages/notfound.ts`
- **Respect:** RB-ALL, RB-P1. Design §2.7–§2.9. Privacy copy is `pending(…, 'DN-19')` at grade ≤ 8. **No legal-compliance claims.** Storage and provider statements come from `integrations.ts` at build time. Thanks and 404 are `noindex`.
- **Changes:** fill the three content files. The thanks script picks the success copy by `?form=` (≤ 0.5 KB), with generic text by default.
- **Out of scope:** legal review (owner).
- **Acceptance:**
  - [ ] R-PRIV-1/2, R-THX-1/2, R-404-1.
  - [ ] `/thanks/` and `/404` are out of the sitemap and carry `noindex`.
  - [ ] Readability ≤ 8 for every privacy string (`npm test -- readability`).
- **Verify:** `V-PAGE`, `grep -c thanks dist/sitemap-0.xml` → 0, `V-OWN`
- **Status:** ☐

## P1 · Wave 2: integrate, audit, fix

### P1-INT-01 · Integrate Wave 1 and run the full suite on a deploy preview
- **Phase/Wave:** P1 · W2 · **Lane:** INFRA · **Tier:** INTEGRATOR · **Seat:** SOL-1
- **Depends on:** every P1 W1 task · **Linked:** L-FND
- **Objective:** Merge all W1 PRs, switch on required checks, and prove the forms on Netlify.
- **Owns:** `astro.config.ts`, `.github/workflows/ci.yml`, `netlify.toml`, `.swarm/board.md`, `.swarm/reports/P1-INT-01.md`
- **Respect:** RB-ALL. Merge order from design §6.7. Never fix a lane's file yourself unless the merge broke it, and log any such fix.
- **Changes:** merge. Set `SS_REQUIRE_ALL_CHECKS=1` in CI. On the deploy preview: submit each of the 4 forms with JS on and off, check that `?form=` survives the redirect (R-08), and check the Netlify Forms dashboard. Route failures as `-F1` tasks.
- **Out of scope:** feature work.
- **Acceptance:**
  - [ ] All CI checks are required and green.
  - [ ] The 4 forms are received.
  - [ ] Every F1 task filed in `board.md`.
- **Verify:** `V-CORE && V-DIST && V-A11Y && V-LINKS`, plus the manual form matrix (8 submissions)
- **Status:** ☐

### P1-QA-02 · Phase 1 gate audit
- **Phase/Wave:** P1 · W2 · **Lane:** — (read-only) · **Tier:** AUDIT · **Seat:** FB-1 + OC-1 (split: FB-1 = Home, About, Approach, Why; OC-1 = Get Involved, Contact, legal pages, flags)
- **Depends on:** P1-INT-01 · **Linked:** none
- **Objective:** Check every G1 box with evidence and every R-* requirement against the deploy preview.
- **Owns:** `.swarm/reports/P1-QA-02.md`
- **Respect:** RB-ALL, RB-AUDIT. Design §0.5 G1. requirements.md.
- **Changes:** a table of requirement ID → pass/fail → evidence. A keyboard walk-through per page. A JS-off walk-through.
- **Out of scope:** any fix.
- **Acceptance:**
  - [ ] Every R-* and X-* (P1-scoped) has a row.
  - [ ] Every fail names its owning task.
- **Verify:** `V-CORE && V-DIST && V-A11Y` (output pasted into the report)
- **Status:** ☐

**G1:** the Integrator ticks design §0.5 G1 into `.swarm/reports/G1.md`, opens `swarm/p1 → main`, and the Dispatcher approves.

---

# PHASE 2: UI and visual design (integration branch `swarm/p2`, cut from `main` after G1)

## P2 · Wave 0: design system (blocking)

### P2-DS-01 · Design system values and the visual spec
- **Phase/Wave:** P2 · W0 · **Lane:** CORE (styles + BaseLayout head) + DOCS · **Tier:** DESIGN-LEAD · **Seat:** OPUS-1 (with design skills)
- **Depends on:** G1 · **Linked:** L-DS (→ P2-PTH-01 → P2-REV-01, same seat)
- **Objective:** Set the final type scale, spacing rhythm, section recipes, icon style, and imagery treatment, and write them down precisely enough that 7+ Astra and AG seats can build consistent pages without asking.
- **Owns:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`, `src/styles/fonts.css`, `src/layouts/BaseLayout.astro`, `docs/visual-spec.md`
- **Respect:** RB-ALL, RB-P2. Token **names** are frozen (values may change, except the brand hexes). Plan §4 design direction. design-rules.md. The avoid list (design §5). Body ≥ 18px, nothing < 16px. No new colors without a DN.
- **Changes:**
  1. Tune the `--step-*`, `--space-*`, and `--section-pad` values. Add global utilities in `layout.css` only if the spec needs them (`.split`, `.grid-auto`), documented in the spec.
  2. Finalize `base.css` typography (heading spacing, list styles, link hover, `text-wrap`). Add font `size-adjust` fallbacks for CLS 0. Set the font preload in BaseLayout.
  3. Write `docs/visual-spec.md`: (a) one **recipe per section** in design §2 (grid, tone, spacing, max-widths at each breakpoint, what is emphasized), with an ASCII wireframe at 375px and 1280px for Home and one inner page; (b) the component visual rules for every §1.4 component (sizes, borders, rule placement); (c) the icon style (stroke, corner, grid) for CMP-04; (d) the imagery treatment; (e) where PathSegments go on Home (section boundaries and variants); (f) a list of "don'ts" specific to this design.
- **Out of scope:** component internals (CMP tasks), page files (P2-PG tasks), copy.
- **Acceptance:**
  - [ ] Every §2 section ID has a recipe.
  - [ ] Every §1.4 component has visual rules.
  - [ ] The gallery and every page still pass `V-A11Y` with the new values.
  - [ ] Fonts ≤ 120 KB. CLS 0 on Home (Lighthouse).
- **Verify:** `V-CORE`, `V-DIST`, `V-A11Y`, `V-LH`, `V-OWN`
- **Status:** ☐

### P2-IMG-01 · Interim photo shortlist (research only)
- **Phase/Wave:** P2 · W0 (parallel with DS-01) · **Lane:** DOCS · **Tier:** LIGHT · **Seat:** FB-1 / OC-1
- **Depends on:** G1 · **Linked:** none
- **Objective:** Give the owner 8–12 candidate photos per design §4.3, so DN-07 can be answered quickly.
- **Owns:** `docs/photo-shortlist.md`
- **Respect:** RB-ALL. §4.3 banned list. Free licenses only (Unsplash, Pexels), with the license link per photo. Ohio-specific where possible. **Download nothing into `src/`.**
- **Changes:** a table of PhotoKey slot → URL → photographer → license → why it fits → alt text draft → risk notes (identifiable people, implied endorsement).
- **Out of scope:** using any photo on the site.
- **Acceptance:**
  - [ ] Every PhotoKey has 2 or more candidates.
  - [ ] No banned imagery.
  - [ ] Every row has a license link.
- **Verify:** open each URL and confirm it loads and the license matches.
- **Status:** ☐

## P2 · Wave 1: parallel visual passes (all depend on DS-01)

### P2-PTH-01 · The path signature
- **Phase/Wave:** P2 · W1 · **Lane:** PATH · **Tier:** DESIGN-LEAD · **Seat:** OPUS-1 (fallback: AST seat working from the spec)
- **Depends on:** P2-DS-01 · **Linked:** L-DS (after DS-01). Appends a "Path" section to `docs/visual-spec.md`.
- **Objective:** Build the CSS-only two-strand path exactly as design §4.1 specifies: drawn on load, extended on scroll, static when motion is off.
- **Owns:** `src/components/PathSegment.astro`, `src/dev/fixtures/PathSegment.astro`, `docs/visual-spec.md`
- **Respect:** RB-ALL, RB-P2. Design §4.1 (every row) and §4.2 items 1–2. Props frozen (`variant`). The base state is fully drawn. 0 JS. ≤ 3 KB per segment. Don't redraw the logo itself; this is a motif traced from it.
- **Changes:** the SVG geometry for the 4 variants, keyframes, the scroll-timeline `@supports` block, reduced-motion, and mobile behavior. The fixture shows all variants plus a forced reduced-motion example.
- **Out of scope:** placing segments on Home (P2-PG-HOME), any other motion.
- **Acceptance:**
  - [ ] Chrome: draws on load in ~1.2s and connectors draw on scroll.
  - [ ] Firefox (no scroll timelines): fully drawn, static.
  - [ ] Reduced-motion emulation: fully drawn, no animation.
  - [ ] CLS 0. No long tasks while scrolling with a 4× CPU throttle.
  - [ ] The gold strand never sits under text.
- **Verify:** `V-CORE`, `V-GAL` (#PathSegment) in Chrome and Firefox, DevTools → Rendering → `prefers-reduced-motion: reduce`, Performance panel recording, `V-OWN`
- **Status:** ☐

### P2-CMP-01 · Header visual pass + MobileCTABar
- **Phase/Wave:** P2 · W1 · **Lane:** SHELL · **Tier:** VISUAL · **Seat:** AST
- **Depends on:** P2-DS-01 · **Linked:** none
- **Objective:** A slim, sticky, polished header, and the mobile bottom CTA bar from design §1.4 and X-NAV-7/8.
- **Owns:** `src/components/Header.astro`, `src/components/MobileCTABar.astro`, `src/dev/fixtures/Header.astro`, `src/dev/fixtures/MobileCTABar.astro`
- **Respect:** RB-ALL, RB-P2. Visual spec header and bar rules. One gold Donate per viewport at rest (≥48em: the header; <48em: the bar). The bar is hidden on involved, contact, and thanks, and while a field has focus. Menu motion ≤ 150ms (§4.2 item 3). `env(safe-area-inset-bottom)`.
- **Changes:** header layout and spacing, logo sizing (crisp 2× source), active-link indicator (navy underline, not gold-on-white text), and menu panel styling and motion. Build MobileCTABar ("Get Involved" secondary + "Donate" donate) and hide the header's Donate below 48em when the bar is showing.
- **Out of scope:** nav content and order, BaseLayout (DS-01 owns the scroll-padding values).
- **Acceptance:**
  - [ ] At 375px the bar is visible on Home, About, Approach, Why, and Privacy, and hidden on the other three.
  - [ ] Focusing any form input hides the bar.
  - [ ] Tabbing to the last footer link: it isn't covered.
  - [ ] Reduced motion: the menu opens instantly.
- **Verify:** `V-CORE`, `V-A11Y`, `V-GAL`, a manual 375px pass on 3 pages, `V-OWN`
- **Status:** ☐

### P2-CMP-02 · Footer and HealthDisclaimer visual pass
- **Phase/Wave:** P2 · W1 · **Lane:** SHELL · **Tier:** VISUAL · **Seat:** AST / AG
- **Depends on:** P2-DS-01 · **Linked:** none
- **Objective:** A footer that reads as trustworthy and local: clear hierarchy, readable legal and disclaimer text, gold accents only on navy.
- **Owns:** `src/components/Footer.astro`, `src/components/HealthDisclaimer.astro`, `src/dev/fixtures/Footer.astro`, `src/dev/fixtures/HealthDisclaimer.astro`
- **Respect:** RB-ALL, RB-P2. Visual spec footer rules. Text ≥ 16px. Never `ink-soft` on navy. The interim text wordmark (no PNG on navy).
- **Changes:** column layout at ≥48em, link list styling, social icon row, a gold rule accent, and inline vs full disclaimer styling.
- **Out of scope:** footer content.
- **Acceptance:**
  - [ ] axe shows 0 contrast errors.
  - [ ] Footer links are ≥ 44px targets.
  - [ ] 320px has no overflow.
- **Verify:** `V-CORE`, `V-A11Y`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P2-CMP-03 · Button, Section, ExternalLink visual pass
- **Phase/Wave:** P2 · W1 · **Lane:** PRIMITIVES · **Tier:** VISUAL · **Seat:** AST
- **Depends on:** P2-DS-01 · **Linked:** affinity with P2-CMP-04
- **Objective:** Final primitive styling that every page inherits.
- **Owns:** `src/components/Button.astro`, `src/components/Section.astro`, `src/components/ExternalLink.astro`, `src/dev/fixtures/Button.astro`, `src/dev/fixtures/Section.astro`, `src/dev/fixtures/ExternalLink.astro`
- **Respect:** RB-ALL, RB-P2. Visual spec. Hover is color only (§4.2 item 6). No shadows, gradients, or arrow glyphs. Gold fill is Donate only.
- **Changes:** button sizing and type, the focus ring on each tone, section padding and tone rhythm, external icon alignment.
- **Out of scope:** new variants (that's a DN).
- **Acceptance:**
  - [ ] Every variant × tone passes axe.
  - [ ] Focus is visible on paper, mist, and navy.
  - [ ] No `transform` in any `:hover`.
- **Verify:** `V-CORE`, `V-A11Y`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P2-CMP-04 · Icon set and image treatment
- **Phase/Wave:** P2 · W1 · **Lane:** PRIMITIVES · **Tier:** VISUAL · **Seat:** AST
- **Depends on:** P2-DS-01 · **Linked:** affinity with P2-CMP-03
- **Objective:** One consistent line-icon family for all 23 names per the visual spec, and the final photo treatment in `Img`.
- **Owns:** `src/components/Icon.astro`, `src/components/Img.astro`, `src/dev/fixtures/Icon.astro`, `src/dev/fixtures/Img.astro`
- **Respect:** RB-ALL, RB-P2. Visual spec (c) and (d). Design §4.3. One stroke weight. No pastel circles (AV-06). Icons for the three highlights and six focus areas must read clearly at 32px. Lucide-derived or hand-drawn SVG only.
- **Changes:** redraw or replace the glyphs, set sizes, add credit caption styling, aspect-ratio and radius treatment.
- **Out of scope:** choosing photos.
- **Acceptance:**
  - [ ] All 23 icons share a stroke width and grid.
  - [ ] Each icon file contributes ≤ 1 KB to the page.
  - [ ] Img output stays AVIF/WebP with correct `sizes`.
- **Verify:** `V-CORE`, `V-GAL`, `V-LH` (image audits), `V-OWN`
- **Status:** ☐

### P2-CMP-05 · Content blocks visual pass
- **Phase/Wave:** P2 · W1 · **Lane:** BLOCKS · **Tier:** VISUAL · **Seat:** AST
- **Depends on:** P2-DS-01 · **Linked:** none
- **Objective:** Make highlights, focus areas, the callout, health actions, and team cards look distinct and intentional, not like one card template repeated (AV-04).
- **Owns:** `src/components/HighlightTile.astro`, `src/components/HighlightList.astro`, `src/components/FocusAreaItem.astro`, `src/components/FocusAreaList.astro`, `src/components/CalloutBanner.astro`, `src/components/HealthAction.astro`, `src/components/TeamMember.astro`, `src/components/ContentSlot.astro`, `src/dev/fixtures/ContentSlot.astro`, `src/dev/fixtures/HighlightTile.astro`, `src/dev/fixtures/HighlightList.astro`, `src/dev/fixtures/FocusAreaItem.astro`, `src/dev/fixtures/FocusAreaList.astro`, `src/dev/fixtures/CalloutBanner.astro`, `src/dev/fixtures/HealthAction.astro`, `src/dev/fixtures/TeamMember.astro`
- **Respect:** RB-ALL, RB-P2. Visual spec (b). FocusAreaItem = icon + title + line with a gold left rule (`--rule-w`), two columns at ≥48em. Callout = navy band, `--step-3`, gold rule. No numbering, no shadows, no hover motion.
- **Changes:** per the visual spec.
- **Out of scope:** block content.
- **Acceptance:**
  - [ ] Highlights, focus areas, and team each use a different composition.
  - [ ] Callout text is ≥ 4.5:1 (white on navy, 14:1).
  - [ ] Real owner copy fits at 320px.
- **Verify:** `V-CORE`, `V-A11Y`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P2-CMP-06 · Forms visual pass and confirmation motion
- **Phase/Wave:** P2 · W1 · **Lane:** FORMS · **Tier:** VISUAL · **Seat:** AST
- **Depends on:** P2-DS-01 · **Linked:** none
- **Objective:** Large, calm, forgiving form styling with clear error and success states, plus the allowed confirmation motion.
- **Owns:** `src/components/Form.astro`, `src/components/FormField.astro`, `src/components/EmailSignup.astro`, `src/scripts/form-enhance.ts`, `src/dev/fixtures/Form.astro`, `src/dev/fixtures/FormField.astro`, `src/dev/fixtures/EmailSignup.astro`
- **Respect:** RB-ALL, RB-P2. §4.2 item 5 (≤ 150ms crossfade, check icon ≤ 300ms, none under reduced motion). Input borders `--border` (8.26:1). Error = `--error` + icon + text. 18px inputs (this also stops iOS zoom). Don't change validation logic or copy: `form-enhance.ts` changes are limited to toggling state classes.
- **Changes:** field spacing, label and hint typography, focus and invalid styling, button row, summary box, success block, inline vs stacked EmailSignup.
- **Out of scope:** validation rules, field names, copy.
- **Acceptance:**
  - [ ] All 5 states visible in the fixture (force each one via fixture props or a query param).
  - [ ] axe 0.
  - [ ] Reduced motion means instant state changes.
  - [ ] Form JS stays ≤ 4 KB gzip.
- **Verify:** `V-CORE`, `npm test -- forms`, `V-A11Y`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P2-CMP-07 · Citation visual pass
- **Phase/Wave:** P2 · W1 · **Lane:** CITATIONS · **Tier:** VISUAL · **Seat:** AST / AG
- **Depends on:** P2-DS-01 · **Linked:** none
- **Objective:** Footnotes that are easy to tap and a Sources list a funder can scan.
- **Owns:** `src/components/Claim.astro`, `src/components/Citation.astro`, `src/components/SourceList.astro`, `src/dev/fixtures/Claim.astro`, `src/dev/fixtures/Citation.astro`, `src/dev/fixtures/SourceList.astro`
- **Respect:** RB-ALL, RB-P2. Footnote links ≥ 24×24 target (WCAG 2.5.8). The unsourced badge stays loud (dev only). Don't touch `citations.ts`, `sources.ts`, or the strict logic.
- **Changes:** sup sizing, hit area, the target highlight (`:target`), source list typography, back-link styling.
- **Out of scope:** data and logic.
- **Acceptance:**
  - [ ] Footnote targets are ≥ 24px.
  - [ ] `:target` makes the jumped-to source visible.
  - [ ] `npm test -- citations` passes.
- **Verify:** `V-CORE`, `V-A11Y`, `V-GAL`, `V-OWN`
- **Status:** ☐

### P2 page passes: shared rules
All seven P2-PG tasks below share these:
- **Owns:** the page's `.astro` file only. **Content `.ts` files are frozen in P2.**
- **Respect:** RB-ALL, RB-P2, the page's recipe in `docs/visual-spec.md`, and the "P2" bullet of the page in design §2.
- **Changes:** composition only, meaning section tones, grid placement, spacing between and within sections, and responsive behavior at 320, 375, 768, 1024, and 1440px. Style component internals only through the `class` prop for layout.
- **Out of scope:** copy, section order, anchors, component internals, new components, motion other than the path on Home.
- **Acceptance (each page):**
  - [ ] Matches its recipe.
  - [ ] No horizontal scroll at 320px.
  - [ ] Usable at 200% zoom.
  - [ ] axe 0.
  - [ ] Lighthouse mobile ≥ 95 ×4.
  - [ ] Hash targets visible below the header.
  - [ ] No avoid-list violations (design §5).
- **Verify (each page):** `V-PAGE`, `V-LH`, `node scripts/screenshots.mjs <path>` (from P2-QA-01, once merged), `V-OWN`

| ID | Page | Owns | Seat | Depends on | Page-specific focus |
|---|---|---|---|---|---|
| **P2-PG-HOME** | Home | `src/pages/index.astro` | AST (strongest) | DS-01. PTH-01's API is frozen, so place segments now and they render once PTH-01 merges. | Hero composition with no photo (the path is the visual). Place `<PathSegment>` per visual spec (e). Highlights row. Callout band. Risk block on mist. Join-us as two columns. Hero image ≤ 150 KB if a photo is approved later. |
| **P2-PG-ABOUT** | About | `src/pages/about.astro` | AG | DS-01 | Mission, Vision, and Purpose as one composed group (not 3 identical cards). Who We Serve on mist. Team grid layout ready for 1–6 people. Story with an optional photo. |
| **P2-PG-APPR** | Our Approach | `src/pages/approach.astro` | AST | DS-01 | Focus list in two columns. `#upcoming` band. The tools pair. The disclaimer as a quiet but legible block. |
| **P2-PG-WHY** | Why It Matters | `src/pages/why-it-matters.astro` | AG | DS-01 | Long-form reading layout at prose width. Lists as calm blocks. The callout. The Sources list. Never decorate the statistics (no big-number styling, AV-23/25). |
| **P2-PG-INV** | Get Involved | `src/pages/get-involved.astro` | AG | DS-01 | Jump nav. Alternating section tones. Copy and form side by side at ≥64em. Donate state block. |
| **P2-PG-CON** | Contact | `src/pages/contact.astro` | AG / AST | DS-01 | Form wider than the details column at ≥64em. Details on mist. |
| **P2-PG-LEGAL** | Privacy, Thanks, 404 | `src/pages/privacy.astro`, `src/pages/thanks.astro`, `src/pages/404.astro` | AST / FB-1 | DS-01 | Prose layout. Thanks and 404 with a static path `end` mark if the visual spec allows it. |

(The `Owns` column is the `- **Owns:**` line for these seven tasks. `verify:ownership` reads this table row by task ID.)

## P2 · Wave 2: integrate and review

### P2-INT-01 · Integrate Phase 2
- **Phase/Wave:** P2 · W2 · **Lane:** INFRA · **Tier:** INTEGRATOR · **Seat:** SOL-1
- **Depends on:** all P2 W1 tasks · **Linked:** none
- **Objective:** Merge in the order DS-01 → PTH-01 and CMP-* → P2-PG-*, then confirm the suite and budgets.
- **Owns:** `.swarm/board.md`, `.swarm/reports/P2-INT-01.md`
- **Respect:** RB-ALL. Design §6.7.
- **Changes:** merge, run everything, file `-F1` tasks.
- **Out of scope:** design changes.
- **Acceptance:**
  - [ ] `swarm/p2` is green, including `V-LH`.
  - [ ] A deploy preview link is posted to the Dispatcher for the owner.
- **Verify:** `V-CORE && V-DIST && V-A11Y && V-LINKS && V-LH`
- **Status:** ☐

### P2-QA-01 · Screenshot matrix and motion/a11y regression
- **Phase/Wave:** P2 · W2 (script part can start in W1) · **Lane:** QA-TOOLS · **Tier:** LIGHT / AUDIT · **Seat:** FB-1 / OC-1
- **Depends on:** P2-INT-01 for the audit. The script part only needs G1.
- **Objective:** Automated screenshots across viewports and motion settings, plus the motion inventory grep, to catch layout and motion regressions.
- **Owns:** `scripts/screenshots.mjs`, `.swarm/reports/P2-QA-01.md`, `.swarm/reports/P2-QA-01/**`
- **Respect:** RB-ALL, RB-AUDIT (the script is the only code). Use the `@playwright/test` already installed (no new deps).
- **Changes:** the script captures every live page at 320, 375, 768, 1024, and 1440px, plus 375px with `reducedMotion: 'reduce'` and with JS off, into `.swarm/reports/P2-QA-01/`. Run the §4.2 grep, a 44px tap-target scan, and the CTA-bar visibility check. Report the findings by owning task.
- **Out of scope:** fixes.
- **Acceptance:**
  - [ ] 9 pages × 7 variants captured.
  - [ ] Every finding is tagged with its owning task.
- **Verify:** `npm run build && node scripts/screenshots.mjs --all`
- **Status:** ☐

### P2-REV-01 · Opus design review
- **Phase/Wave:** P2 · W2 · **Lane:** — (read-only) · **Tier:** DESIGN-LEAD / AUDIT · **Seat:** OPUS-1
- **Depends on:** P2-INT-01, P2-QA-01 screenshots · **Linked:** L-DS (same seat, for context)
- **Objective:** Judge the built site against the visual spec and the avoid list, and produce a prioritized must/should/could fix list per owning task.
- **Owns:** `.swarm/reports/P2-REV-01.md`
- **Respect:** RB-ALL, RB-AUDIT. Design §4 and §5. Plan §4 "Review against generic defaults".
- **Changes:** review the screenshots and the live preview. Write each finding with ID, severity, owning task, file, and a concrete fix (values, not adjectives).
- **Out of scope:** editing code (the fixes go to `-F1` tasks).
- **Acceptance:**
  - [ ] Every page and component is reviewed.
  - [ ] Every "must" is actionable by its owner without asking.
- **Verify:** n/a (review). The Integrator confirms that each finding maps to a task.
- **Status:** ☐

### P2 · Wave 3: `-F1` fix rounds
The fixes are filed by the Integrator from QA-01 and REV-01. Each one inherits its parent's Owns and Respect. Once the "must" items are closed, P2-REV-01 does a short re-check (OPUS-1 quota permitting; otherwise AST-1).

**G2:** the Integrator ticks design §0.5 G2 into `.swarm/reports/G2.md`. The Dispatcher gets the owner's visual sign-off. Then `swarm/p2 → main`.

---

# PHASE 3: Polish, final edits, launch (integration branch `swarm/p3`, cut from `main` after G2)

## P3 · Wave 0: audits (all read-only, all parallel)
All audits: **Respect** RB-ALL + RB-AUDIT. **Out of scope:** any source edit. **Depends on:** G2. **Linked:** none. The output is a finding table routed to the P3 fix and content lanes (design §6.2).

### P3-AUD-01 · Avoid-list audit
- **Phase/Wave:** P3 · W0 · **Tier:** DESIGN-LEAD / AUDIT · **Seat:** OPUS-1
- **Objective:** Check every AV-01…AV-37 item in design §5, plus anything else that reads as templated or amateur.
- **Owns:** `.swarm/reports/P3-AUD-01.md`
- **Changes:** run the automated AV checks, do the manual review on the preview, and fill in the gold-usage table (AV-34) with every gold use, its background, and its ratio.
- **Acceptance:**
  - [ ] All 37 items are marked ✅/❌ with evidence.
  - [ ] Every ❌ names a fix lane.
  - [ ] New items found are appended as AV-38+.
- **Verify:** `V-DIST`, the grep commands from §5, screenshots from `scripts/screenshots.mjs --all`
- **Status:** ☐

### P3-AUD-02 · Accessibility audit and screen-reader script
- **Phase/Wave:** P3 · W0 · **Tier:** AUDIT · **Seat:** AG-1
- **Objective:** Run the full WCAG 2.2 AA pass per design §3.7, and write the human screen-reader script for P3-HUM-01.
- **Owns:** `.swarm/reports/P3-AUD-02.md`, `.swarm/reports/P3-AUD-02-sr-script.md`
- **Changes:** axe on every page and state (menu open, form errors, form success). Keyboard-only walk-throughs. 200% and 400% zoom. Forced-colors mode. Reduced motion. Write a step-by-step NVDA+Firefox and VoiceOver+iOS script (what to press, what should be announced) for every page and every form.
- **Acceptance:**
  - [ ] Each §3.7 criterion has a result.
  - [ ] The SR script covers all 9 pages and 4 forms.
- **Verify:** `V-A11Y`, Playwright accessibility snapshots (`page.accessibility.snapshot()`) saved under `.swarm/reports/P3-AUD-02/`
- **Status:** ☐

### P3-AUD-03 · Performance audit (rural mobile)
- **Phase/Wave:** P3 · W0 · **Tier:** AUDIT · **Seat:** FB-1
- **Objective:** Prove every budget in design §3.7 on throttled mobile.
- **Owns:** `.swarm/reports/P3-AUD-03.md`
- **Changes:** Lighthouse CI (mobile, slow 4G) ×3 runs per page, taking the median. Per-page transfer breakdown (fonts, CSS, JS, images). Check LCP element and CLS sources.
- **Acceptance:**
  - [ ] A table of page × metric vs budget.
  - [ ] Every over-budget item has a file-level cause.
- **Verify:** `V-LH`
- **Status:** ☐

### P3-AUD-04 · Copy audit: verbatim, reading level, pending inventory, owner questions
- **Phase/Wave:** P3 · W0 · **Tier:** AUDIT · **Seat:** AG-2
- **Objective:** Produce the owner's copy decision sheet. Every `pending()` string, every reading-level warning, every typo or case issue in owner copy (DN-12, DN-13), and every `ui()` string that could be tighter.
- **Owns:** `.swarm/reports/P3-AUD-04.md`
- **Changes:** dump `registry.pending`, `ui`, and `owner` with their file locations. Add the FK grade per string. For `ui()` strings, propose tighter versions (agents may tighten `ui()` copy in CNT-06). For `owner()` and `pending()` strings, list proposals **as owner questions only**. Check active voice and the absence of apologies in form copy.
- **Acceptance:**
  - [ ] Every pending string has an approve/replace question.
  - [ ] Reading-level table complete.
  - [ ] Zero "Submit"/"Click here" strings.
- **Verify:** `SS_PHASE=3 npm test -- copy readability` (expected to fail and list items)
- **Status:** ☐

### P3-AUD-05 · Links, SEO, structured data, conversion paths
- **Phase/Wave:** P3 · W0 · **Tier:** AUDIT · **Seat:** OC-1
- **Objective:** Confirm there are no dead links or anchors, that metadata and JSON-LD are correct, that the §3.1 click counts hold, and check bot-blocked links by hand.
- **Owns:** `.swarm/reports/P3-AUD-05.md`
- **Changes:** linkinator, then a manual browser check of each skipped host (cdc.gov, jom) and each `sources.ts` URL. validator.schema.org on 3 pages. OG preview via the Facebook Sharing Debugger and LinkedIn Post Inspector on the preview URL. Re-walk every §3.1 path at 375px and 1280px, counting clicks.
- **Acceptance:**
  - [ ] Every link and anchor is checked.
  - [ ] The click-count table is re-verified.
  - [ ] Each source URL is confirmed to support its claim, or flagged for DN-02.
- **Verify:** `V-LINKS`, `V-DIST`
- **Status:** ☐

### P3-AUD-06 · Launch-readiness inventory
- **Phase/Wave:** P3 · W0 · **Tier:** LIGHT / AUDIT · **Seat:** FB-1
- **Objective:** One checklist of everything still missing for `build:strict` and G3: owner items, flags, env vars, Netlify settings.
- **Owns:** `.swarm/reports/P3-AUD-06.md`
- **Changes:** run `V-STRICT` and capture each failure. Cross-check design §7 for DN status. List Netlify UI tasks (form notifications, domain, HTTPS, env vars `SITE_URL`).
- **Acceptance:**
  - [ ] Every launch blocker has an owner, a DN, and a target lane.
- **Verify:** `V-STRICT`
- **Status:** ☐

## P3 · Wave 1: fix lanes (one seat per lane for the whole phase) and content lanes

Fix lanes take **only** findings from the P3 audit reports that name their files. Each finding is fixed and checked as a sub-item, and one PR per lane per batch is fine (`p3/p3-fix-shell`, then `p3/p3-fix-shell-f1`, and so on).
**Shared Respect:** RB-ALL, RB-P2 (P3 adds no new layouts or features). **Shared Out of scope:** content files (those go to the CNT lanes), any finding not routed to this lane.

### P3-FIX-SHELL · Shell, SEO components, styles
- **Phase/Wave:** P3 · W1 · **Tier:** VISUAL / BUILD · **Seat:** AST-1 · **Depends on:** the AUD reports · **Linked:** L-FIX-SHELL (all shell findings in P3)
- **Objective:** Close every audit finding routed to the shell, SEO, or styles.
- **Owns:** `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/MobileCTABar.astro`, `src/components/Footer.astro`, `src/components/HealthDisclaimer.astro`, `src/components/SEO.astro`, `src/components/JsonLd.astro`, `src/components/PreviewNotice.astro`, `src/lib/seo.ts`, `src/styles/**`, `src/dev/fixtures/Header.astro`, `src/dev/fixtures/MobileCTABar.astro`, `src/dev/fixtures/Footer.astro`, `src/dev/fixtures/HealthDisclaimer.astro`
- **Changes:** one commit per finding ID, titled `<FINDING-ID>: …`.
- **Acceptance:**
  - [ ] Every routed finding is closed or answered with a DN.
  - [ ] No new findings when the related AUD check is re-run.
- **Verify:** `V-PAGE` on affected pages, `V-LH`, `V-OWN`
- **Status:** ☐

### P3-FIX-UI · Primitives, blocks, citations UI, path
- **Phase/Wave:** P3 · W1 · **Tier:** VISUAL / BUILD · **Seat:** AST-2 · **Depends on:** the AUD reports · **Linked:** L-FIX-UI
- **Objective:** Close every audit finding routed to the primitive, block, citation, or path components.
- **Owns:** `src/components/Button.astro`, `src/components/Section.astro`, `src/components/ExternalLink.astro`, `src/components/Icon.astro`, `src/components/Img.astro`, `src/components/HighlightTile.astro`, `src/components/HighlightList.astro`, `src/components/FocusAreaItem.astro`, `src/components/FocusAreaList.astro`, `src/components/CalloutBanner.astro`, `src/components/HealthAction.astro`, `src/components/TeamMember.astro`, `src/components/Claim.astro`, `src/components/Citation.astro`, `src/components/SourceList.astro`, `src/components/PathSegment.astro`, `src/components/ContentSlot.astro`, `src/lib/citations.ts`, `src/dev/fixtures/Button.astro`, `src/dev/fixtures/Section.astro`, `src/dev/fixtures/ExternalLink.astro`, `src/dev/fixtures/Icon.astro`, `src/dev/fixtures/Img.astro`, `src/dev/fixtures/HighlightTile.astro`, `src/dev/fixtures/HighlightList.astro`, `src/dev/fixtures/FocusAreaItem.astro`, `src/dev/fixtures/FocusAreaList.astro`, `src/dev/fixtures/CalloutBanner.astro`, `src/dev/fixtures/HealthAction.astro`, `src/dev/fixtures/TeamMember.astro`, `src/dev/fixtures/Claim.astro`, `src/dev/fixtures/Citation.astro`, `src/dev/fixtures/SourceList.astro`, `src/dev/fixtures/PathSegment.astro`
- **Changes:** one commit per finding. The strict-citation logic may change only to fix a bug, never to loosen it.
- **Acceptance:**
  - [ ] Every routed finding is closed.
  - [ ] `npm test -- citations` passes.
- **Verify:** `V-CORE`, `V-GAL`, `V-A11Y`, `V-OWN`
- **Status:** ☐

### P3-FIX-FORMS · Forms
- **Phase/Wave:** P3 · W1 · **Tier:** BUILD · **Seat:** AST-3 · **Depends on:** the AUD reports · **Linked:** L-FIX-FORMS
- **Objective:** Close every audit finding routed to the forms.
- **Owns:** `src/components/Form.astro`, `src/components/FormField.astro`, `src/components/EmailSignup.astro`, `src/scripts/form-enhance.ts`, `src/lib/validate.ts`, `src/lib/email-adapter.ts`, `tests/forms.test.ts`, `src/dev/fixtures/Form.astro`, `src/dev/fixtures/FormField.astro`, `src/dev/fixtures/EmailSignup.astro`
- **Changes:** one commit per finding. After merge, re-run the 8-submission matrix on the preview.
- **Acceptance:**
  - [ ] Every routed finding is closed.
  - [ ] The form matrix passes.
- **Verify:** `V-CORE`, `npm test -- forms`, `V-A11Y`, the manual form matrix, `V-OWN`
- **Status:** ☐

### P3-FIX-PAGES · Page compositions and future pages
- **Phase/Wave:** P3 · W1 · **Tier:** VISUAL · **Seat:** AST-4 · **Depends on:** the AUD reports · **Linked:** L-FIX-PAGES
- **Objective:** Close every audit finding routed to a page's composition or to a future page.
- **Owns:** `src/pages/*.astro`, `src/future/**`
- **Changes:** one commit per finding. Composition only.
- **Acceptance:**
  - [ ] Every routed finding is closed.
  - [ ] Lighthouse is still ≥ 95 ×4.
- **Verify:** `V-PAGE` on affected pages, `V-LH`, `V-OWN`
- **Status:** ☐

### Content lanes (owner-dependent; start each one when its DN is resolved)
**Shared Respect:** RB-ALL. Owner deliveries go in **exactly as given**. New owner text not in the brief is wrapped `approved(text, 'DN-xx')`, and that DN must be in `RESOLVED.md`. Never invent missing parts. **Shared Out of scope:** layout and components. If new content breaks a layout, file a CR to the matching FIX lane.

### P3-CNT-01 · Brand assets swap (owner SVG logo)
- **Phase/Wave:** P3 · W1 · **Lane:** CNT-BRAND · **Tier:** BUILD · **Seat:** SOL-4 · **Depends on:** DN-01 resolved · **Linked:** none
- **Objective:** Replace the interim PNG crops with the owner's vector logo everywhere, and switch the footer and OG image to the reversed logo.
- **Owns:** `src/assets/brand/**`, `public/og-default.png`, `public/favicon.svg`, `public/favicon-32.png`, `public/favicon.ico`, `public/apple-touch-icon.png`
- **Changes:** add `logo-full.svg`, `logo-mark.svg`, and `logo-reversed.svg` (owner files, optimized with SVGO-equivalent cleanup by hand: no color or shape changes). Update `index.ts` exports (names unchanged, `logoReversed` now set). Regenerate the favicons and the OG image (reversed logo on navy). The footer switches automatically because it reads `logoReversed` when non-null. If it doesn't, file a CR to FIX-SHELL.
- **Acceptance:**
  - [ ] Header and footer logos are crisp at 2×.
  - [ ] OG image is 1200×630 and ≤ 200 KB.
  - [ ] The SVG favicon is referenced.
  - [ ] Colors match `#0B2A5B` and `#C8962A` exactly.
- **Verify:** `V-CORE`, the Facebook Sharing Debugger on the preview, `V-OWN`
- **Status:** ⛔ DN-01

### P3-CNT-02 · Contact details, socials, domain
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-A · **Tier:** BUILD · **Seat:** SOL-2 · **Depends on:** DN-04, DN-05, DN-09 · **Linked:** L-CNT-A (first in chain)
- **Objective:** Fill in the real contact email, optional phone and mailing address, and social links.
- **Owns:** `src/content/site.ts`
- **Changes:** set `contact.email`, `phone`, `mailingAddress`, and `socials` exactly as supplied. The domain goes into Netlify env `SITE_URL` (the Dispatcher sets it; record it in the PR).
- **Acceptance:**
  - [ ] The email appears in the footer, on Contact, and in the error copy.
  - [ ] `mailto:` works.
  - [ ] Socials render with text labels.
  - [ ] `OWNER-02` disappears from the `V-STRICT` output. Integrator marks OWNER-02 ☑ in the register and `flags.ts`.
- **Verify:** `V-CORE`, `V-STRICT`, `V-OWN`
- **Status:** ⛔ DN-04

### P3-CNT-03 · Our Story and Our Team
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-B · **Tier:** BUILD · **Seat:** SOL-3 · **Depends on:** DN-06 (team photos via P3-CNT-05) · **Linked:** L-CNT-B (first in chain)
- **Objective:** Add the founder story and the team exactly as supplied.
- **Owns:** `src/content/pages/about.ts`
- **Changes:** `story`, `team[]` (name, title, bio, photo slug). Photo alt text comes from the owner, or is the person's name.
- **Acceptance:**
  - [ ] The sections render.
  - [ ] JSON-LD `member` entries appear.
  - [ ] No placeholder text.
  - [ ] Copy test passes (`approved` refs resolve).
- **Verify:** `V-PAGE` (/about/), `V-OWN`
- **Status:** ⛔ DN-06

### P3-CNT-04 · Statistics sources and claim verification
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-B · **Tier:** BUILD (careful) · **Seat:** SOL-3 · **Depends on:** DN-02 · **Linked:** L-CNT-B (after CNT-03)
- **Objective:** Apply the owner's DN-02 resolution: add or confirm sources, set the claims `verified` with `verifiedBy: 'DN-02'`, or swap in approved replacement text.
- **Owns:** `src/content/sources.ts`, `src/content/pages/why.ts`
- **Respect:** design §3.5. **Only what DN-02 says, word for word.** Fill source title and year from the live page.
- **Acceptance:**
  - [ ] No "Unsourced claim" badges.
  - [ ] `V-STRICT` no longer lists any claim. Integrator marks OWNER-01 ☑.
  - [ ] Every source URL opens in a browser.
- **Verify:** `V-CORE`, `npm test -- citations`, `V-STRICT`, `V-OWN`
- **Status:** ⛔ DN-02

### P3-CNT-05 · Photos
- **Phase/Wave:** P3 · W1 · **Lane:** CNT-PHOTO · **Tier:** BUILD · **Seat:** SOL-4 · **Depends on:** DN-07 (and DN-06 for team photos) · **Linked:** none
- **Objective:** Add the approved photos with credits and alt text, within budget.
- **Owns:** `src/assets/photos/**`
- **Changes:** add the source images (≤ 2400px long edge, sRGB). Fill the `photos` registry `{ src, alt, credit }` and `teamPhotos`. Alt text from the owner or §4.3 rules (a `pending` alt needs DN approval).
- **Acceptance:**
  - [ ] Hero ≤ 150 KB at the largest mobile candidate.
  - [ ] Page ≤ 1 MB.
  - [ ] Every photo has a credit and alt.
  - [ ] No banned imagery.
- **Verify:** `V-CORE`, `V-LH`, `V-OWN`
- **Status:** ⛔ DN-07

### P3-CNT-06A · Copy approvals and ui tightening (global + Home, Involved, Contact)
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-A · **Tier:** BUILD · **Seat:** SOL-2 · **Depends on:** P3-AUD-04 + the owner's answers (DN-12, 13, 14, 19, 20, 24) · **Linked:** L-CNT-A (after CNT-02)
- **Objective:** Turn every `pending()` in the lane's files into `approved()` or replaced text per the owner's answers, and apply AUD-04's `ui()` tightening.
- **Owns:** `src/content/site.ts`, `src/content/forms.ts`, `src/content/pages/home.ts`, `src/content/pages/involved.ts`, `src/content/pages/contact.ts`
- **Respect:** owner text exactly as answered. `ui()` edits keep grade ≤ 8, active voice, no apologies, and specific verbs.
- **Acceptance:**
  - [ ] No `pending()` left in the owned files.
  - [ ] Copy and readability tests pass with `SS_PHASE=3` for these files.
- **Verify:** `SS_PHASE=3 npm test -- copy readability`, `V-PAGE`, `V-OWN`
- **Status:** ☐

### P3-CNT-06B · Copy approvals and ui tightening (About, Approach, Why, legal)
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-B · **Tier:** BUILD · **Seat:** SOL-3 · **Depends on:** P3-AUD-04 + the owner's answers · **Linked:** L-CNT-B (after CNT-04)
- **Objective:** The same as CNT-06A, for the remaining content files.
- **Owns:** `src/content/pages/about.ts`, `src/content/pages/approach.ts`, `src/content/pages/why.ts`, `src/content/pages/privacy.ts`, `src/content/pages/thanks.ts`, `src/content/pages/notfound.ts`, `src/content/future/**`
- **Acceptance:**
  - [ ] No `pending()` left in the owned files.
  - [ ] Privacy has an approved "Last updated" date.
- **Verify:** `SS_PHASE=3 npm test -- copy readability`, `V-PAGE`, `V-OWN`
- **Status:** ☐

### P3-CNT-07 · Volunteer and partner form fields (owner decision)
- **Phase/Wave:** P3 · W1 · **Lane:** L-CNT-A · **Tier:** BUILD · **Seat:** SOL-2 · **Depends on:** DN-08 · **Linked:** L-CNT-A (after CNT-06A)
- **Objective:** Apply the owner's field decisions to `forms.ts`.
- **Owns:** `src/content/forms.ts`
- **Respect:** existing field **names** never change. Removing a field is fine. Adding one needs a contract change (design §6.6), because Netlify and the privacy page list fields.
- **Acceptance:**
  - [ ] Forms match DN-08.
  - [ ] The privacy page field list still matches (it's generated).
  - [ ] Forms tests pass.
- **Verify:** `npm test -- forms`, `V-PAGE` (/get-involved/), `V-OWN`
- **Status:** ⛔ DN-08

### P3-CFG-01 · Flags and integrations at launch
- **Phase/Wave:** P3 · W1 (anytime its DNs resolve) · **Lane:** CORE (config only) · **Tier:** INTEGRATOR · **Seat:** SOL-1 · **Depends on:** DN-10, DN-15, DN-16, DN-17 · **Linked:** with P3-LCH-01 (same seat)
- **Objective:** Point every off-site integration at its final value, and flip `donations`/`irsApproved` only if the owner has confirmed them.
- **Owns:** `src/config/features.ts`, `src/config/integrations.ts`, `netlify.toml`
- **Respect:** RB-ALL. Design §1.3 and §3.3. Turning on `irsApproved` needs the EIN in `site.ts` first (from L-CNT-A). Turning on `donations` needs `donation.url`. Update the `netlify.toml` CSP for any new origin in the same PR.
- **Changes:** set `riskTest`, `email`, `analytics`, and `donation`, and set the flags per DN answers.
- **Out of scope:** content.
- **Acceptance:**
  - [ ] `verify:flags` passes.
  - [ ] Donate goes to the platform when it's on.
  - [ ] JSON-LD shows `nonprofitStatus` only when `irsApproved`.
  - [ ] The CSP allows exactly the new origins.
- **Verify:** `V-CORE`, `V-DIST`, a browser console showing no CSP violations on the preview
- **Status:** ⛔ DN-10/16/17

## P3 · Wave 2: verify and sign off

### P3-RE-01 · Re-run every audit check
- **Phase/Wave:** P3 · W2 · **Tier:** AUDIT · **Seat:** SOL-1 runs the commands, and the original audit seats re-check their own "must" items
- **Depends on:** all FIX and CNT tasks that are unblocked · **Linked:** none
- **Objective:** Show that every "must" finding is closed and nothing regressed.
- **Owns:** `.swarm/reports/P3-RE-01.md`
- **Respect:** RB-AUDIT.
- **Changes:** run every V-* set. Walk each AUD report and mark each finding closed or still open.
- **Out of scope:** fixes (reopen the lane instead).
- **Acceptance:**
  - [ ] 0 open "must" items.
  - [ ] Every "should" item is closed or waived by the owner.
- **Verify:** `V-CORE && V-DIST && V-A11Y && V-LINKS && V-LH && SS_PHASE=3 npm test`
- **Status:** ☐

### P3-HUM-01 · Human screen-reader pass and owner sign-off
- **Phase/Wave:** P3 · W2 · **Tier:** human · **Seat:** Dispatcher + owner (+ a screen-reader user if one is available)
- **Depends on:** P3-RE-01 · **Linked:** none
- **Objective:** The checks agents can't do: a real screen reader, a real phone on a weak signal, and the owner reading every word.
- **Owns:** `.swarm/decisions/G3.md`
- **Respect:** the SR script from P3-AUD-02.
- **Changes:** NVDA + Firefox (Windows) and VoiceOver + Safari (iPhone) per the script. Load Home on a real phone with weak signal. The owner reads all 9 pages and approves.
- **Out of scope:** editing code.
- **Acceptance:**
  - [ ] SR script results recorded.
  - [ ] Owner approval line with date in `G3.md`.
- **Verify:** n/a (human)
- **Status:** ☐

## P3 · Wave 3: launch

### P3-LCH-01 · Production launch
- **Phase/Wave:** P3 · W3 · **Lane:** INFRA · **Tier:** INTEGRATOR · **Seat:** SOL-1 (+ Dispatcher for the account steps) · **Depends on:** P3-HUM-01, `V-PROD` passing, owner OK on every open flag · **Linked:** with P3-CFG-01
- **Objective:** Ship to the owner's domain with forms, analytics, and search set up.
- **Owns:** `netlify.toml`, `.github/workflows/ci.yml`, `.swarm/reports/G3.md`
- **Respect:** RB-ALL. Design §0.5 G3. Ask the Dispatcher before every account-level action (domain DNS, transferring the Netlify site to the owner, Search Console).
- **Changes:**
  1. `www` → apex (or the reverse) redirect in `netlify.toml`.
  2. Set Netlify env `SITE_URL` to the production domain.
  3. Form notifications to the owner's email (Dispatcher, in the UI).
  4. Add the analytics snippet via `integrations.analytics` (P3-CFG-01) and update the CSP.
  5. Production deploy.
  6. Search Console verification and sitemap submission (Dispatcher).
  7. Lighthouse run on the production URL.
  8. Merge `swarm/p3 → main`.
- **Out of scope:** new features. Turning on future-page flags (that's after launch, one flag at a time).
- **Acceptance:**
  - [ ] Every G3 box ticked in `G3.md`.
  - [ ] The production `robots.txt` allows crawling and lists the sitemap.
  - [ ] A test submission from production reaches the owner's inbox.
- **Verify:** `V-PROD`, `V-STRICT > .swarm/reports/G3-open-flags.txt` (the open-flag list for the record), `npx lhci autorun --collect.url=https://<domain>/`, `curl -s https://<domain>/robots.txt`
- **Status:** ☐

---

## After launch (not scheduled; one task each when the owner is ready)
- Turn on `events` (Approach `#upcoming` links to `/events/`) once there are 2 or more real events.
- Turn on `reports` once the first annual report exists.
- Turn on `resources` once there are 3 or more approved handouts or recipes.
- Turn on `news` once the owner commits to posting monthly.
- Spanish (DN-11).

Each one is a new task. It flips the flag in `features.ts` (CORE lane), fills `src/content/future/<x>.ts` (owner copy), and runs `V-PAGE`, `V-DIST`, and `V-LH`.
