# P2-CMP-01 report: Header visual pass + MobileCTABar

Branch `p2/p2-cmp-01`, based on `origin/swarm/p2` @ f386cb3. BAGEL drafted the four Owns files before running out of usage. I copied that draft in, then reviewed, fixed, and verified it here.

## Delivered (Owns only)
- **`Header.astro`**
  - Layout: 64px tall, white, with a 1px `--bg-alt` bottom border, sticky.
  - Logo (F-1): `width={192}` source for a crisp 2× image, fixed `inline-size: var(--space-3xl)` (96px), `loading="eager"`. CLS is now 0 on all 9 pages.
  - Nav links: `--step-0`, 48px rows, no underline at rest. The current page and hover get a 2px navy underline at offset 6px (replaces bold).
  - Mobile menu: the panel drops below the header, white with a bottom border, opacity + translateY(−4px) over 150ms. With reduced motion it opens instantly (§4.2 item 3).
  - `inert` stays in step with the collapsed panel.
  - Below 48em the header's Donate is hidden while the bar is on the page.
- **`MobileCTABar.astro`**
  - Fixed bottom bar: "Get Involved" (secondary) + "Donate" (donate), side by side.
  - Height is `--cta-bar-h` + `env(safe-area-inset-bottom)`, with a 1px top border.
  - An in-flow spacer the same height keeps the footer reachable.
  - Not rendered on involved, contact, or thanks. Hidden ≥ 48em, and while any input, select, or textarea has focus.
- **Fixtures**
  - Header: two instances (About current, Contact current).
  - MobileCTABar: shown in flow, with an EmailSignup to show hide-on-focus.

## Fixes on top of the draft
1. Nav items didn't line up: "Home" sat 4px high. The `ul` had no class, so base.css's prose `li + li` spacing applied. I gave the list a class (`nav-list`).
2. Nav rows came out 44px, not 48px, because `nav a` (tap-min) out-ranked `.primary-nav-link`. I raised the specificity.

## Acceptance (Chrome, 375 × 800)
- [x] The bar is visible on Home, About, Approach, Why, and Privacy (and 404), and absent on Get Involved, Contact, and Thanks.
- [x] One gold Donate in the viewport at rest on every page: the bar's below 48em, the header's at 1280. The three pages without the bar show 0 at 375 (Donate sits in the collapsed menu; that was the Phase 1 behaviour, per X-NAV-8).
- [x] Focusing the Home email field hides the bar (`display: none`). The spacer stays, so nothing shifts.
- [x] Keyboard-tabbing to the last footer link: it ends 250px clear of the bar on every page with a bar.
- [x] Reduced motion: the menu opens and closes instantly (transition 0s). With motion on it fades over 150ms.

## Verify
- V-CORE: build ✔, check 0/0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔, flags ✔. V-A11Y 9/9 ✔.
- V-LH: assertions pass; **CLS 0** and performance 100 on all 9 pages.
- V-GAL: axe WCAG2AA on the gallery found 0 issues at 375 and 1280.
- Manual 375 pass: Home, About, and the About menu open.
- V-OWN: see the PR.

## Observations (not in my Owns)
1. **`env(safe-area-inset-bottom)` is always 0 right now.** The viewport meta in BaseLayout lacks `viewport-fit=cover`, so on notched iPhones the bar won't clear the home indicator. That's a one-word change in BaseLayout (DS-01 / shell owner).
2. **48–64em (tablet):** the nav collapses into the menu below 64em, but the bar only shows below 48em. Between those widths the only gold Donate is inside the closed menu, so there's none in view at rest. X-NAV-8 says "desktop: header button". Either move the menu breakpoint to 48em or show the header Donate beside the Menu button at md. This needs a call from the spec owner.
3. On Get Involved, Contact, and Thanks below 48em there's no Donate in view at rest, which matches the spec (the bar is hidden there on purpose).
