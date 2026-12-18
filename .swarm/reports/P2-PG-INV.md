# P2-PG-INV report: Get Involved visual pass

Branch `p2/p2-pg-inv`, based on `origin/swarm/p2` @ d1822ef. Only `src/pages/get-involved.astro` changed: composition only, with no copy, content, Props, section-order, or anchor changes.

## Delivered (visual-spec §2.5 + design §2.5 P2)
- **Page header:** h1, `p.lead`, and the jump nav as a `.cluster` of **text links** (not buttons) in `nav[aria-label="On this page"]`.
- **Alternating section tones:** header paper → Volunteer paper → **Partner mist** → Donate paper → **Stay connected mist**. No two mist sections are adjacent, and there's no navy.
- **Volunteer and Partner: copy and form side by side at ≥ 64em.**
  - Copy column (2fr): h2, body, roles slot and photo or slot. Form column (3fr): the form. The form sits on the same side in both sections (no zig-zag), so forms scan in one line.
  - **Below 64em:** one column of text, form, then photo last (as the spec orders it), all at most `--measure`.
  - In production (no photos or slots yet) the copy is left and the form right.
  - Photo `sizes` match the columns.
  - Element order within these two sections changed (photo moved after the form) to give the spec's mobile order. Section order and anchors are unchanged.
- **Donate state block:** prose; the body, then the state.
- **Stay connected:** mist, prose, EmailSignup stacked.
- **MobileCTABar:** already hidden on this route (`hiddenRoutes`).
- **No Section padding overrides were needed.** The `.section.<class>[data-tone]` rule had nothing to apply to; the grid is on `.form-row > .container`.

## Acceptance
- [x] **Matches recipe:** 320/375/768/1024/1280/1440, preview and production.
  - Below 64em the form follows the text, at the same left edge.
  - At ≥ 64em the form sits beside the h2 (top aligned, offset 0) at x = 445, 560 or 640.
- [x] **No horizontal scroll at 320:** none at any width.
- [x] **200% zoom:** 640×450 at DPR 2, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** Get Involved 100/100/100, CLS 0. V-LH passes on all 9 pages.
- [x] **Hash targets:** clicking each jump-nav link lands its h2 at top 128, below the 64px header.
- [x] **No avoid-list violations:** left-aligned, no cards, gold only on the Donate button.
- **Design §2.5 verify, all three `#donate` states** (local flips, reverted with `git checkout`, not committed):
  1. **Default** (`donations:false`): the coming-soon line + "Join the email list" link (and the OWNER-09 slot in preview).
  2. **`donations:true`** (needs a temporary `integrations.donation.url`): a gold Donate button with the external icon and "(opens in a new tab)".
  3. **`+ irsApproved:true`** (needs a temporary EIN): the 501(c)(3) line with the EIN.
  - With `irsApproved:false`, the production page has **0** matches for `501(c)(3)|tax-deductible|EIN`.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔.
- V-LH ✔. V-OWN: see the PR.

## Observations
- **Two spec sources differ:** visual-spec §2.5 says "left = h2, body, form; right = photo at md", while design §2.5 P2 and the task say "copy left, form right at ≥ 64em".
  - I followed the task and design: form right at lg, with the photo under the copy in the left column.
  - The visual-spec row could be updated to match.
- **Header and form-section edges:** the header is prose width while Volunteer and Partner are wide. At 1280 their left edges differ (159 vs 62px in the screenshot scale). That is per recipe, but worth an eye in review.
