# P2-PG-HOME report: Home visual pass

Branch `p2/p2-pg-home`, based on `origin/swarm/p2` @ 39cc09e. Only `src/pages/index.astro` changed: composition only, with no copy, content, Props, section-order, or anchor changes.

## Delivered (visual-spec §2.1, §6, §9.3)
1. **Hero:** `.split.split-wide-start`.
   - Left: h1 at `--step-4`, `p.lead`, and the CTA cluster (full width below 30em).
   - Right: PathSegment `hero`. In preview the OWNER-08 slot sits under it; production shows the path only.
   - With an approved photo, the photo takes the right column (3/2, `sizes` 28rem) and the hero path moves to the bottom edge, as the spec says.
2. **`#who-we-are`:** now **wide**, so HighlightList can go 3-up at md. The body is held to `--measure` with `.prose`. The `to-left` connector sits in the top padding.
3. **CalloutBanner:** unchanged (the navy band).
4. **`#check-your-risk`:** mist, prose width. The `to-right` connector sits in the top padding, on mist and never on navy.
5. **`#join-us`:** wide.
   - At ≥ md, **two columns**: left = body, Get Involved, Volunteer · Partner, and the EmailSignup (inline); right = the photo or slot, top-aligned.
   - The `end` mark sits right-side in the top padding.
   - **In production with no photo the section stays one column** (`joinSplit`), so no empty right column ships.

### Path placement note
Section renders its `h2` before the slot, so a segment can't be the "first child before the h2". The connectors sit in a wrapper that is the **last** child and is absolutely positioned into the section's top padding (`inset-block-end: 100%`, inset by `--container-pad`). It looks the same as the §9.3 negative-margin recipe, and the `h2 + *` rhythm stays untouched. In the Join-us grid the wrapper resets `grid-column: auto`, so it positions against the whole container rather than column 1.

## Acceptance
- [x] **Matches recipe:** checked at 320/375/768/1024/1280/1440, in both preview and production.
- [x] **No horizontal scroll at 320:** scrollWidth equals clientWidth at all 6 widths, preview and prod.
- [x] **Usable at 200% zoom:** 640×450 at DPR 2 has no horizontal scroll, and the menu, CTAs and form all work.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse mobile:** Home perf 100, a11y 100, best practices 100. CLS 0.0000, LCP ~0.75s. V-LH passes on all 9 pages.
- [x] **Hash targets visible below the header:** for `#who-we-are`, `#check-your-risk` and `#join-us`, the h2 top (128 at 375, 163 at 1280) is below the header bottom (64).
- [x] **No avoid-list violations:**
  - Left-aligned, no cards, and no new colors.
  - The path never touches text: **no path box intersects any text box** at any of the 6 widths.
  - One navy band; mist is not adjacent to mist.
- **Tab order:** skip link, header, Get in touch, Get Involved, risk test, Get Involved, Volunteer, Partner, email, Join the list, Privacy, footer. Every stop has a visible ring.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔, plus verify:flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔: no ContentSlot, PreviewNotice or Unsourced markup in the HTML.
- `grep -c '<h1' dist/index.html` gives 1.
- V-LH ✔. V-OWN: see the PR.
- `scripts/screenshots.mjs` isn't on `swarm/p2` yet (P2-QA-01), so I captured screenshots with Puppeteer instead.

## Observations
- The production EmailSignup in single-column Join-us is full container width. The input stretches to the form's `--measure`, which reads fine.
- The h1 size (`--step-4`) is set in the page's scoped style, because the recipe asks for it on Home only.
