# P2-REV-01 · Opus design review

Reviewer: OPUS-1. This is read-only (RB-AUDIT), and the only file written is this report. Target: `swarm/p2` @ `4aa2ed0` (P2-INT-01 and P2-QA-01 merged).

## Sources and method
- **Specs:** design §4 (visual system, motion §4.2) and §5 (avoid list AV-01…28); `docs/visual-spec.md` §2 (page recipes), §3 (components), §6 (Home path) and §7 (Don'ts).
- **P2-QA-01 screenshots:** all 9 routes reviewed at 375 and 1440. Home was also reviewed at 768 and in the reduced-motion capture. The 320, 1024 and no-JS sets were spot-checked against `audit.json`.
- **Own measurements:** puppeteer on the preview build at 375/768/1024/1280, with `prefers-reduced-motion: reduce` so every path is fully drawn. Checked:
  - headline widows (AV-19)
  - text below 16px
  - button label wrapping
  - left edges of section content
  - the box of every PathSegment
- **Avoid-list greps** over `src/` and `dist/` (AV-02/03/05/07/09/11/12/14/15/17/21/22).

The P2-PG-* passes already checked production, so this review does not repeat it.

## Verdict

The site meets the visual spec and the avoid list in all the areas the spec weighs most:
- One navy moment per page, plus the footer.
- Alternating paper and mist with no two mist sections adjacent.
- Left-aligned text everywhere.
- No cards, shadows, gradients, uppercase or arrow glyphs.
- Three different compositions for Mission/Vision/Purpose, the highlights and the focus areas.
- The path draws on Home only and is static on Thanks and 404.
- The motion inventory equals §4.2 (P2-QA-01).

**4 must, 6 should, 6 could.** Every "must" is a contained CSS change, or a DN with a recommended default. None needs a structural change.

## Findings

| ID | Sev | Owning task (F1) | File | Finding (evidence) | Fix (concrete) |
|---|---|---|---|---|---|
| REV-01 | **must** | P2-CMP-06 | `src/components/EmailSignup.astro` (inline layout, the `@media (min-width: 48em)` block) | **"Join the list" wraps to 3 lines ("Join / the / list", 57px wide) on Home at 768.** The inline grid is `minmax(16rem, 1fr) auto`. In the 48–64em `.split` column (≈330px) the 16rem input leaves the button 57px. ([home/768](P2-QA-01/home/768.png), measured.) | Change it to `grid-template-columns: minmax(10rem, 1fr) max-content;` and add `white-space: nowrap;` to the inline `.button` rule. Result at 768: input ≈190px, and the button keeps its one-line label (≈120px). Verify at 768, 1024 and 1280 on Home: one line, no overflow. |
| REV-02 | **must** | P2-PG-HOME + P2-PG-INV | `src/pages/index.astro` (Join-us `ul.cluster`, l.97) · `src/pages/get-involved.astro` (`ul.cluster.jump-nav`) | **Standalone text links are 24px tall,** below the design §6 target (`--tap-min` 44px on all controls, row 2.5.8). QA2-01: Volunteer and Partner are 75×24 / 119×24. QA2-02: the 4 jump links are 57–121×24. | In each page's scoped style: `:global(.join-links a), .jump-nav a { display: inline-flex; align-items: center; min-block-size: var(--tap-min); }`. Give the Home list `class="cluster join-links"`; the cluster gap stays `--space-s`. Inline prose links are exempt (REV-13). |
| REV-03 | **must** (G2 owner review) | P1-FLG-01 | `src/components/PreviewNotice.astro` | **The preview notice is 914px tall at 320 and 786px at 375,** so the header and hero start below the first screen on every page of the build the owner signs off on (G2). QA2-03; [home/375](P2-QA-01/home/375.png). | Wrap the lists in `<details>`, with the summary `<summary><strong>{previewNotice.heading}</strong> {missing.length} open items · {unsourced.length} unsourced claims</summary>`, collapsed by default and with the existing styles kept. The collapsed height is about 1 line + padding (~48px at 375). Count strings are `ui` copy (U), so get dispatcher OK on the wording. |
| REV-04 | **must** (DN) | P2-CMP-01 | `src/components/Header.astro` (the `@media (width < 64em)` block, `.header-donate-item`) | **From 48 to 64em no gold Donate is visible at rest.** The nav (with Donate) is collapsed behind Menu, and MobileCTABar only shows below 48em ([home/768](P2-QA-01/home/768.png): logo + Menu only). X-NAV-8 expects the gold Donate on every page except where the spec hides it. Filed in P2-INT-01 as P2-CMP-01-F1. | Recommended default (no new breakpoint): from 48em to 64em, move `.header-donate-item` out of the collapsed nav and show it in the header row left of Menu. That means one extra `Button variant="donate"` in the header row, rendered with `display: none` outside `48em ≤ width < 64em`, with `aria-hidden` off and the same `donateHref()`. Height `--tap-min`; gap to Menu `--space-s`. Keeps one gold control per view. Needs a spec-owner DN before the change. |
| REV-05 | should | P2-DS-01 | `src/styles/layout.css` (`.section-prose` container), `src/components/Section.astro` | **At ≥ 64em, prose sections start at a different left edge than wide sections on the same page:** 96 vs 243px at 1280, 32 vs 115 at 1024, measured on Home, About, Approach and Get Involved. On Home this also offsets the `to-right` connector (x243, w793) from `to-left` (x96, w1088), so the path reads as two pieces. ([home/1440](P2-QA-01/home/1440.png), [about/1440](P2-QA-01/about/1440.png).) | Keep the prose measure and align it to the wide grid: `.section-prose` → `max-inline-size: var(--container-max)` (same as `.container`), and `.section-prose > * { max-inline-size: var(--measure); }`. Then every section's text starts at the container edge (96px at 1280). Headings stay capped by base.css. Re-run the PG screenshots at 1024, 1280 and 1440. If the owner prefers centred prose columns, record that in the visual spec §2 header instead and close this. |
| REV-06 | should | P2-PG-ABOUT | `src/pages/about.astro` l.166 | **`:global(.section.about-head)` ties Section's scoped padding (0,2,0) and wins only by bundle order.** P2-PG-APPR showed the same tie losing. (P2-PG-ABOUT-F1.) | Make it `:global(.section.about-head[data-tone])` (0,3,0), the form APPR, WHY, INV, CON and LEGAL use. |
| REV-07 | should | P2-PG-ABOUT | `src/pages/about.astro` | **Intermittent Lighthouse CLS 0.341 / perf 83 on `/about/`** (1 of 5 runs in P2-INT-01, and once in P2-PG-CON). The median passes. | Reproduce with `lhci collect --url=/about/ -n 10`, read `layout-shift-elements` from the worst report, then reserve the shifting box. Likely candidates: the `.mvp-lead .container::before` rule (no block size until fonts?) or the team `.grid-auto` slots. Exit criterion: 10/10 runs with CLS < 0.01. |
| REV-08 | should | P2-DS-01 | `src/layouts/BaseLayout.astro` l.37 | **No `viewport-fit=cover`,** so `env(safe-area-inset-bottom)` is always 0 and MobileCTABar sits under the iPhone home indicator. (P2-DS-01-F1.) | `content="width=device-width, initial-scale=1, viewport-fit=cover"`. The bar already pads with `env(safe-area-inset-bottom)`. |
| REV-09 | should | P2-PG-HOME | `src/pages/index.astro` (hero) | **At ≥ 48em in preview, the hero's right column stacks the hero path above the dashed hero-photo slot,** so the visual weight sits top-right and below the CTAs ([home/1440](P2-QA-01/home/1440.png)). The spec's launch state is the path alone, and a real photo moves the path to the section's bottom edge. Production already matches; this affects only the preview the owner reviews. | Show the OWNER-08 hero slot in the path's place (right column, 3/2, the same box the photo will take), and drop the path from preview when the slot is shown. The owner then sees the with-photo layout, and production (no slot) keeps path-only. In code that's `heroPhoto \|\| !IS_PRODUCTION` for the photo branch. |
| REV-10 | should | P2-CMP-05 | `src/components/TeamMember.astro` (`@media (min-width: 30em)`) | **In About's 3-column `.grid-auto` (≈22rem cards at 1024), the 10rem photo-beside layout leaves ≈11rem for name, title and bio.** This can't be seen until OWNER-07 lands, but the layout already guarantees it. (P2-CMP-05-F1.) | Make the photo-beside rule conditional on the card's own width: wrap the card in `container-type: inline-size`, and switch `@media (min-width: 30em)` to `@container (min-width: 30em)`. Same rem value, so not a new breakpoint. Cards in the 3-up grid then stack the photo above the text. |
| REV-11 | could | DS / visual-spec | `docs/visual-spec.md` §2.5 | The Get Involved row says "form left, photo right at md". The shipped layout follows design §2.5 P2 and the task: copy left (with the photo under it), form right at ≥ 64em. (P2-DS-01-F2.) | Update the §2.5 rows for `#volunteer` and `#partner` to match the shipped layout. |
| REV-12 | could (DN) | P2-PG-LEGAL | `docs/visual-spec.md` §2.7 / `src/pages/thanks.astro`, `src/pages/404.astro` | The spec says "link `.cluster`"; the pages ship secondary Buttons. Buttons meet the 44px target and are a sensible next action on a dead end, so the spec wording is the thing to fix. | Recommend keeping the Buttons and changing §2.7 to "secondary Button `.cluster`". No code change. |
| REV-13 | could | P2-CMP-06 / P2-PG-INV | `src/components/Form.astro` (privacy note) · `src/pages/get-involved.astro` (donate `signupLink`) | Inline links in sentences are 21–24px tall (QA2-04/05). They are exempt under WCAG 2.5.8 (inline), and the project target applies to controls. | No change. If the owner wants it: `padding-block: 0.625rem; margin-block: -0.625rem` on these two links only, and check that axe doesn't report overlap (see the P2-CMP-07 rule: the hit area must not cover sibling text). |
| REV-14 | could | P2-CMP-04 | `src/pages/dev/components` Img fixture | Gallery-only CLS 0.17 from the lazy `#Img .credited-example` (P2-CMP-04-F1). Live pages are unaffected. | Give the fixture `aspect="3/2"` (or explicit width/height). |
| REV-15 | could | P2-PG-WHY | `src/pages/why-it-matters.astro` | At 1440 the page-header section (h1, lead, the three claims) ends with ≈150px of paper before the paper `#everyday-life` h2, because two `--section-pad`s run together with no tone change ([why/1440](P2-QA-01/why/1440.png)). It reads as a break between unrelated topics, but these two belong together. | Add `class="everyday"` to the `#everyday-life` Section and `:global(.section.everyday[data-tone]) { padding-block-start: var(--space-xl); }`, the same `[data-tone]` pattern as `.sources`. |
| REV-16 | could | P3-CNT-01 (owner asset) | `src/assets/logo-full.*` | At 1440 the header logo's tagline ("EDUCATION. PREVENTION. MOBILITY.") renders at ≈5px and reads as noise. Known as AGENT-08 / OWNER-11. | When the vector logo arrives, use the mark + wordmark without the tagline in the header (`--space-3xl` wide), and keep the full lockup for the footer and OG image. |

## Avoid list (design §5) and visual-spec §7 Don'ts: status

| Check | Result |
|---|---|
| AV-01 Palette only | ✅ No hex outside `tokens.css`. |
| AV-02 No shadows | ✅ `box-shadow` is used 0 times. |
| AV-03 No gradients | ✅ |
| AV-04 Distinct compositions | ✅ MVP is the lead statement + plain + soft; highlights are a 3-up icon row; focus areas use gold left rules. |
| AV-05 Left-aligned text | ✅ `text-align: center` appears only in Button, Citation `sup` and ContentSlot (all non-prose). Measure ≤ 68ch. |
| AV-06 Icons | ✅ One line set, none in circles. |
| AV-07 No carousels or modals | ✅ |
| AV-08 No embeds | ✅ |
| AV-09 Fonts | ✅ 2 families, 2 weights (400/700). |
| AV-10 Favicon, title, 404 | ✅ Custom. |
| AV-11 No uppercase | ✅ No `text-transform`. |
| AV-12 No coloured words | ✅ No `<span>` in h1–h3. |
| AV-13 No fake numbering | ✅ |
| AV-14 No arrow glyphs | ✅ None in dist. |
| AV-15 Specific labels | ✅ No "Submit", "Click here", "Read more" or "Learn more". |
| AV-17 Filler vocabulary | ✅ No AI vocabulary in the content. |
| AV-19 Widows | ✅ None in h1–h3 or callouts at 375, 768, 1024 or 1280. `text-wrap: balance` on headings. |
| AV-21/22/23/24 Motion | ✅ No reveal or observer code, no hover transforms, no counters; the inventory equals §4.2 (P2-QA-01). |
| AV-25 Invented content | ✅ No invented numbers, quotes or logo wall. |
| AV-26 Unsourced statistics hidden live | ✅ Verified in PG-WHY production. |
| AV-28 No IRS text while `irsApproved` is false | ✅ 0 matches (verified in PG-INV). |
| §7.1–10 | ✅ No new colours or tints; gold only on rules, the Donate fill and the callout rule; no cards; no adjacent mist; no text below 16px (measured); no px media queries were added in the P2 page passes; no inline styles; no icon circles. |
| AV-16, AV-18, AV-20, AV-27 | Owned by `verify:dist` and P3-AUD-01. Not re-run here beyond `verify:dist` passing in P2-INT-01. |

## Page and component coverage

| Page / component | Reviewed | Findings |
|---|---|---|
| Home | 320, 375, 768, 1024, 1440, reduced motion | REV-01, 02, 05, 09 |
| About | 375, 1440 | REV-05, 06, 07, 10 |
| Our Approach | 375, 1440 | REV-05 |
| Why It Matters | 375, 1440 | REV-15 |
| Get Involved | 375, 1024, 1440 | REV-02, 05, 11, 13 |
| Contact | 375, 1440 | none (form 3fr + mist card match §2.6 P2) |
| Privacy | 375, 1440 | none |
| Thanks, 404 | 375, 1440 | REV-12 |
| Header, MobileCTABar | all widths | REV-04, 08, 16 |
| Footer, HealthDisclaimer | all widths | none |
| Button, Section, ExternalLink, Icon, Img | via pages + gallery | REV-05, 14 |
| HighlightList/Tile, FocusAreaItem, CalloutBanner, TeamMember, HealthAction | via pages | REV-10 |
| Form, FormField, EmailSignup | via pages | REV-01, 13 |
| Citation, SourceList, Claim | via Why (preview) | none |
| PathSegment | Home + Thanks/404, measured | none on its own; alignment is in REV-05 |
| PreviewNotice, ContentSlot | all pages | REV-03 |

## Mapping for the Integrator

| Owning task | Findings to file as `-F1` |
|---|---|
| P2-CMP-06-F1 | REV-01 (must) |
| P2-PG-HOME-F1 | REV-02 Home part (must), REV-09 (should) |
| P2-PG-INV-F1 | REV-02 Get Involved part (must) |
| P1-FLG-01-F1 | REV-03 (must) |
| P2-CMP-01-F1 | REV-04 (must, needs DN first) |
| P2-DS-01-F1 | REV-05 (should), REV-08 (should), REV-11 (docs) |
| P2-PG-ABOUT-F1 | REV-06, REV-07 (should) |
| P2-CMP-05-F1 | REV-10 (should) |
| P2-PG-LEGAL | REV-12 (DN, docs only) |
| P2-PG-WHY-F1 | REV-15 (could) |
| P2-CMP-04-F1 | REV-14 (could) |
| P3-CNT-01 | REV-16 (could) |

The G2 line "0 open must items" needs REV-01 to REV-04 closed, or REV-04 waived by DN. After the F1 round, re-check 768 Home, 320/375 preview first screen, and the 48–64em header on Home and About.
