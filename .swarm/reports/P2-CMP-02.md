# P2-CMP-02 report: Footer and HealthDisclaimer visual pass

Branch `p2/p2-cmp-02`, based on `origin/swarm/p2` @ 3b87c50.

## Delivered (Owns only, no content changes)
- **`Footer.astro`**
  - **Layout:**
    - Below 48em: brand, links, contact, then the base, stacked.
    - 48–64em: brand on the left; links and contact on the right.
    - ≥ 64em: brand and contact side by side, then **all links in one row**, then the base.
  - **Brand:**
    - The text wordmark is the interim mark; there's no PNG on navy.
    - A short 3px **gold rule** sits under the wordmark.
    - The mission is capped at 40ch.
  - **Links:**
    - A 2-column list of 48px rows on mobile.
    - Inverse text with no underline at rest; gold plus an underline on hover, via base.css's navy-tone rule.
    - Every footer link is ≥ 44 × 44.
  - **Contact:**
    - The email link gets the `mail` icon.
    - Social links get icon + text: facebook, instagram, linkedin, youtube.
    - `x` has no icon in the frozen `IconName` set, so it shows text only.
    - Both currently render their OWNER-02 / OWNER-04 slots.
  - **Base:**
    - A 1px gold top rule.
    - Legal text and the full disclaimer at `--step--1` (16px), max `--measure`.
- **`HealthDisclaimer.astro`**
  - Both variants: `--text-soft`, `--step--1`, max `--measure`.
  - `inline`: `--space-2xs` below its button.
  - **On navy the text inherits the inverse color**, so it's never ink-soft on navy. This covers the footer.
- **Fixtures**
  - The Footer fixture is unchanged (the real footer).
  - The HealthDisclaimer fixture shows full and inline-under-a-button on paper, plus full on navy.

## Acceptance
- [x] axe shows 0 contrast errors.
  - Gallery axe WCAG2AA: 0 issues at 375 and 1280. I confirmed axe was really running with a canary page, which it flagged: 3 errors.
  - V-A11Y: 9/9.
- [x] Footer links are ≥ 44px targets: 0 undersized of 7 links at 320, 375, 768 and 1280, on Home, Approach and Contact.
- [x] 320px has no overflow: document scrollWidth equals the viewport, and 0 footer elements pass the right edge, at all four widths.
- Smallest footer font is 16px. The footer disclaimer is white; the Approach page's disclaimer is `rgb(61, 79, 110)` (ink-soft on paper).

## Verify
- V-CORE: build ✔, check 0/0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔. V-A11Y 9/9 ✔.
- V-GAL ✔ (axe, 375/1280).
- V-OWN: see the PR.

## Observations (not in my Owns)
1. **MobileCTABar at 320** (P2-CMP-01 / Button lane): "Get Involved" wraps onto two lines inside its 50%-width button, and the text looks cramped. Options: `white-space: nowrap` plus smaller inline padding below 22em, or shorter bar labels.
2. **Social icons need checking once filled:** they can't be shown until OWNER-04 fills `site.socials`, and Footer has no props to feed it in a fixture.
