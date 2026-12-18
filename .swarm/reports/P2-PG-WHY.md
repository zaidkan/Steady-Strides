# P2-PG-WHY report: Why It Matters visual pass

Branch `p2/p2-pg-why`, based on `origin/swarm/p2` @ 9f30fd0. Only `src/pages/why-it-matters.astro` changed: composition only, with no copy, content, claims, Props, section-order, or anchor changes.

## Delivered (visual-spec §2.4)
- **Long-form reading layout:** everything at prose width except the callout. The widest text line is 793px at ≥ 1024 (68ch).
- **Page header:** h1, the opening line as **`.lead`**, then the claims paragraph and the Beyond-Appalachia paragraph in the existing `.stack`.
- **Statistics are never decorated (AV-23/25):** the claims stay plain body text inside one `<p>`, with no size, weight, color or number styling. Footnotes come from Citation (P2-CMP-07).
- **Lists as calm blocks:**
  - `#everyday-life` keeps the lead-in + prose `ul`.
  - `#hit-hardest` (mist) uses `--space-s` between its full-sentence items. That's set with a **data attribute, not a class**, because base.css strips bullets from classed lists.
- **Callout:** unchanged (the navy band).
- **Next steps:** primary Get Involved + secondary Donate (not gold), unchanged.
- **`#sources`:** a quiet reference block.
  - **A 1px `--border` rule above the heading**, drawn as a `::before` on the container, so it spans the text column exactly (343px at 375, 793px at 1280) rather than the padded container.
  - h2 at `--step-1`, SourceList at `--step--1`.
  - The rule is the divider from the next steps, so the section's top padding is 0.
- Section padding override uses **`.section.sources[data-tone]`** (order-proof specificity), as the dispatcher asked.

## Acceptance
- [x] **Matches recipe:** 320/375/768/1024/1280/1440, preview and production.
- [x] **No horizontal scroll at 320:** none at any width.
- [x] **200% zoom:** 640×450 at DPR 2, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** Why 100/100/100, CLS 0. V-LH passes on all 9 pages.
- [x] **Hash targets:** `#everyday-life`, `#hit-hardest`, `#good-news` and `#sources` all land below the header.
- [x] **No avoid-list violations:** no big-number or stat styling, left-aligned, one mist band, one navy callout.
- **Design §2.4 checks:**
  - **Preview** shows the 3 "Unsourced claim" badges.
  - **`CONTEXT=production`** contains **none of the 3 claim sentences** and no badge or slot markup; the Sources section is hidden (no verified sources).
  - **Verified-source test:** one claim temporarily set to `verified` in a production build (not committed; reverted with `git checkout`).
    - The footnote [1, 2, 3] renders, and Sources lists 3 entries under the rule.
    - Clicking [1] lands `#source-cdc-appalachia` at top 80 (header 64), with the `:target` band.
    - "Back to text" returns to `#cite-…-1` at top 80.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔.
- V-LH ✔. V-OWN: see the PR.

## Observations
- **AGENT-02 (known):** in production all three claims are hidden, so "These gaps are not limited to Appalachia…" follows the lead line directly. It still reads acceptably as a second paragraph, but it refers back to claims the reader can't see. That's owner content, not layout.
