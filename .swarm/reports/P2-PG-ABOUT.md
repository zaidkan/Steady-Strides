# P2-PG-ABOUT report: About visual pass

Branch `p2/p2-pg-about`, based on `origin/swarm/p2` @ 316fd02. Only `src/pages/about.astro` changed: composition only, with no copy, content, Props, section-order, or anchor changes.

## Delivered (visual-spec §2.2)
- **Page header:** the h1 only. Its bottom padding is dropped, so there's one `--section-pad` to Mission rather than two (68px at 375, 103px at 1280).
- **Mission, Vision, Purpose as one composed group (AV-04):**
  - The three sections stay separate (anchors intact), with `--space-xl` (48px) between them instead of two section paddings.
  - **Mission leads:** a gold 48×4 rule above the h2, and the body at `--step-1`.
  - **Vision:** a plain h2 + body.
  - **Purpose:** the body in `--text-soft` (the formal statement).
  - Three different weights, so they never read as three identical cards.
- **Who We Serve:** mist, prose width, a real bulleted `ul` (unchanged).
- **Our Story:** wide, `.split.split-wide-start`.
  - Left: story text + founder line (`--text-soft`, `--step--1`). Right: the 4/3 photo (`sizes` fixed to the 2fr column, 27rem). Below md: text, then photo.
  - **Production with a story but no photo stays one column**, so no empty column ships.
- **Our Team:** `.grid-auto`, 1 → 2 → 3 columns, ready for 1–6 people. It replaces the one-column `.team-grid`.
- **Next steps:** unchanged (a `.cluster` of 2 secondary buttons).

## Acceptance
- [x] **Matches recipe:** 320/375/768/1024/1280/1440, in preview and production.
- [x] **No horizontal scroll at 320:** none at any width.
- [x] **200% zoom:** 640×450 at DPR 2, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** About 100/100/100, CLS 0. V-LH passes on all 9 pages.
- [x] **Hash targets:** `#mission`, `#vision`, `#purpose` and `#who-we-serve` all land below the 64px header at 375 and 1280.
- [x] **No avoid-list violations:** left-aligned, no cards, one mist band, and gold appears only as a rule.
- **Design §2.2 verify:** a temporary story + **6 team members** in a production build (not committed; reverted with `git checkout`):
  - The story rendered in one column (no photo).
  - The team went 1 → 2 → 3 columns, with no horizontal scroll at any width.
- **Placeholder check:** no `[Name]`, `Title` or `bio` placeholder text in `dist/about/index.html`. The pattern only matched JSON-LD and CSS attribute selectors.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔: no slot, notice or unsourced markup in the HTML.
- V-LH ✔. V-OWN: see the PR.
- Tab order: skip link, header, Partner with us, Why It Matters, footer, with visible rings.

## Observations
- **TeamMember layout:** at md the component puts its photo beside the text (a 10rem photo column). In a 3-column grid that's about 22rem per card. That fits, but with real photos it may be tight at 1024. If so, P3 could keep the photo stacked when the card is in a grid (a component-internal change, so out of scope here).
- **Specificity:** Section's scoped padding is `.section[data-astro-cid]`, so page overrides need `.section.<class>`. A bare `.<class>` loses.
