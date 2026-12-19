# P2-PG-APPR report: Our Approach visual pass

Branch `p2/p2-pg-appr`, based on `origin/swarm/p2` @ a1f1966. Only `src/pages/approach.astro` changed: composition only, with no copy, content, Props, section-order, or anchor changes.

## Delivered (visual-spec §2.3)
- **Page header:** h1, `p.lead` intro, then the 3/2 photo or slot. `sizes` is corrected to the prose column (43rem).
- **`#focus-areas`:** hidden h2. FocusAreaList is 1 column, then **2 columns at md** (48px column gap, 32px row gap) with gold left rules. This is already in the component; the page only checks it. No numbers.
- **`#upcoming`:** a mist band, prose width. With no events: the fallback line + EmailSignup (stacked).
  - With events: a plain list with `--space-l` between items and the **date line in `--text-soft`**.
- **`#check-your-risk` (tools pair):** both HealthActions in a `.stack-l`, each with its inline disclaimer.
- **`#health-information`:** a **quiet, legible block**. The full disclaimer at 16px `--text-soft`, under a **1px `--border` rule**, with no heading.
  - It sits with the tools it qualifies: tools→rule is 48px (`--space-xl`) rather than two section paddings.
- **Next step:** one primary Button, one section padding below the disclaimer (not two).

## Acceptance
- [x] **Matches recipe:** 320/375/768/1024/1280/1440, preview and production.
- [x] **No horizontal scroll at 320:** none at any width.
- [x] **200% zoom:** 640×450 at DPR 2, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** Approach 100/100/100, CLS 0. V-LH passes on all 9 pages.
- [x] **Hash targets:** `#focus-areas`, `#upcoming`, `#check-your-risk` and `#health-information` all land below the header.
- [x] **No avoid-list violations:** left-aligned, no cards, one mist band, gold only as rules, no numbering.
- **Design §2.3 verify:** two fake events in a production build (not committed; reverted with `git checkout`).
  - The list rendered: title, date line in `--text-soft` ("Saturday, March 6, Test Library, Athens"), what-to-bring, and the sign-up link only on the event that has one.
  - No horizontal scroll from 320 up.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔: no slot, notice or unsourced markup in the HTML.
- V-LH ✔. V-OWN: see the PR.

## Observations
- **Cascade-order trap for page overrides of Section padding.** Section's scoped rule is `.section[data-astro-cid-…]` (0,2,0). A page rule `.section.<class>` ties it, so the winner depends on stylesheet order in the bundle. On this page the tie **lost**, while About's `.section.about-head` currently wins. I used `.section.<class>[data-tone]` (0,3,0), which wins regardless of order.
  - **Recommend that P2-PG-* and any F1 pass use the `[data-tone]` form.** About's `.about-head` override may be worth hardening the same way (a one-line change in `about.astro`, out of scope here).
- The risk-test HealthAction has no description above its button while the DPP locator has one. That's the content (only the DPP has a `description`), not layout.
