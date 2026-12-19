# P2-CMP-01-F1 report: Show the header Donate beside Menu at 48–64em (P2-REV-01 REV-04, must)

Branch `p2/p2-cmp-01-f1`, based on `origin/swarm/p2` @ 398ea76. Only `src/components/Header.astro` changed. The menu script, Props and copy are unchanged.

## Change (the approved default from REV-04)
- **Second Donate:** a second `Button variant="donate"` (`.header-donate.header-donate-tablet`, same `donateHref()`, same `site.cta.donate`) sits in the header row between the logo and Menu. It's `display: none` by default.
- **Tablet range** (`@media (48em <= width < 64em)`, existing breakpoints, no px): only when the JS menu is active (`.header-inner:has(> .menu-toggle:not([hidden]))`):
  - the header grid becomes `minmax(0, 1fr) auto auto`
  - the tablet Donate shows
  - the in-menu `.header-donate-item` is hidden, so opening the menu never shows a second Donate.
- **Tap target:** the shared `min-block-size` / `min-inline-size: var(--tap-min)` rule now targets `:global(.header-donate)` instead of `nav :global(.header-donate)`, so the tablet copy is ≥ 44px too.
- **No JS:** the Menu button stays hidden, so the tablet copy stays hidden, and the expanded no-JS nav shows its own Donate (one).
- **Unchanged:** below 48em (MobileCTABar) and at ≥ 64em (inline nav).

## Evidence: visible gold Donate count (preview build, Chrome, header stuck at top after scrolling)
All 9 routes × 320/375/768/900/1023/1024/1280/1440, with JS on and off:

| Width | JS at rest | JS, menu open | No JS |
|---|---|---|---|
| 320, 375 | 1 (the bar). **0 on Get Involved, Contact and Thanks, where the spec hides the bar.** | 1 (bar; or the nav item on bar-less routes) | 1 |
| 768, 900, 1023 | **1 (tablet copy beside Menu, 111×50)** | 1 (tablet copy; the in-menu item is hidden) | 1 (nav) |
| 1024, 1280, 1440 | 1 (nav, unchanged) | n/a | 1 |

- **Overall:** 0 failures across 144 JS-on and 144 no-JS loads, and no horizontal scroll.
- **Keyboard at 768 and 1023:** Tab goes skip link → logo → **Donate** → Menu. Escape and focus return are unchanged (script untouched).
- **Gallery `#Header`:** both Header fixtures show exactly 1 Donate at 768.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-GAL: `SS_GALLERY=1` build ✔, `#Header` checked at 768.
- V-OWN ✔.

## Observations
- **The tablet Donate appears only once the header script un-hides Menu.** That's the same moment Menu itself appears, so it adds no new shift class (the Menu toggle already did this). Lighthouse runs at mobile width, so it won't measure this range. Worth checking in the next tablet screenshot pass.
- **Duplicate link in the DOM:** the header now renders two Donate links, but exactly one is ever rendered (the other is `display: none`, so it's out of the accessibility tree too). `verify:dist` and axe stay green.
