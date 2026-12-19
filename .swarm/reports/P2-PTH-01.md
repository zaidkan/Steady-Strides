# P2-PTH-01 report: The path signature

Branch `p2/p2-pth-01`, based on `origin/swarm/p2` @ 1d7da77.

## Delivered (Owns only)
- **`src/components/PathSegment.astro`**:
  - The four variants (`hero`, `to-left`, `to-right`, `end`) as inline SVG, about 450 bytes each.
  - Two strands traced from the logo mark: navy 3px, gold 2px. Gold joins partway and runs 12–16 units outside the navy.
  - `pathLength="1"`, non-scaling strokes, round caps, `aria-hidden`, `focusable="false"`, no title. 0 JS. Props unchanged.
  - **Base state is fully drawn.** The undrawn state exists only in `@keyframes`.
  - Hero: a 1.2s draw on load, gold 150ms later.
  - Connectors and `end`: scroll-driven (`view-timeline`, `entry 10% cover 45%`) inside `@supports (animation-timeline: view())`.
  - All motion is inside `prefers-reduced-motion: no-preference`. `reduce` and `print` force the drawn state.
  - **Only Home animates**, per design §4.1: `data-motion` is set only on `/` and the dev gallery, so Thanks and 404 get a static `end`.
- **`src/dev/fixtures/PathSegment.astro`**: a Home-like sequence (hero, then three tall sections with connectors placed in the top padding) plus a forced-static set.
- **`docs/visual-spec.md`**:
  - §6: the `end` row is now right side, continuing from `to-right`.
  - New §9: geometry table, motion rules, the exact placement CSS for P2-PG-HOME, and verification results.

## Acceptance
- [x] **Chrome:** the hero draws on load in ~1.2s (mid-draw at 0.35s: navy 0.14, gold 0.27 undrawn; complete by 2.1s). Connectors draw on scroll: 0 → 0.05 → 0.21 → 0.43 → 0.88 → 1 as one moves from just below the fold to 30% of the viewport.
- [x] **Firefox without scroll timelines:** fully drawn and static, 0 connector animations.
  - **Note:** Firefox 162 now supports scroll timelines and behaves like Chrome.
  - The fallback was tested on Firefox 162 with `layout.css.scroll-driven-animations.enabled=false`. The hero still draws once on load, which design §4.2 item 1 allows.
- [x] **Reduced motion emulated:** every strand is drawn (offset 0), 0 animations.
- [x] **CLS 0** with the path fixtures isolated, through the load draw and every scroll draw.
  - **No long tasks while scrolling at a 4× CPU throttle.** The frame interval was 18.1ms median, identical to the same run with motion off (18.0ms), so the path costs nothing measurable.
- [x] **The gold strand never sits under text:** 0 path/text box intersections at 375px and 1280px. On Home, connectors sit in the section top padding (§9.3).

## Verify
- V-CORE: build ✔, check 0/0/0 ✔, lint ✔, test 43/43 ✔, prettier ✔.
- V-DIST ✔. V-A11Y 9/9 ✔.
- V-GAL `#PathSegment`: axe WCAG2AA on the whole gallery, 0 issues at 375px and 1280px.
- Motion inventory grep: `animation`/`@keyframes` appear only in PathSegment (items 1–2), its fixture's forced-static override, and base.css.
- V-OWN: see the PR.

## Observations
1. **Minifier trap.** `animation: …` followed by `animation-timeline: …` got folded by the CSS minifier into a single shorthand that Chrome rejects, which silently disabled the scroll effect. Fixed by using longhands; documented in spec §9.2. Anyone adding scroll-driven CSS will hit the same trap.
2. **Test note.** On this Windows machine Chrome reports `prefers-reduced-motion: reduce` by default (the OS animation setting). Motion tests must emulate `no-preference`, or they'll wrongly conclude nothing animates.
3. **Gallery CLS 0.17 comes from the Img fixture.** A lazy image in `#Img .credited-example` shifts every section below it when it loads. Not PathSegment; it belongs to the Img lane.
4. The geometry is an interim hand trace. P3-CNT-01 should re-trace from the owner's SVG (DN-01), keeping the viewBoxes and box sizes so Home placement doesn't change.
5. Firefox's tooling build: this repo's Playwright expects firefox-1589, and only 1586 is installed. I passed the 1586 executable path explicitly; nothing new was downloaded.
