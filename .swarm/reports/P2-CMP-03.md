# P2-CMP-03 report: Button, Section, ExternalLink visual pass

Branch `p2/p2-cmp-03`, based on `origin/swarm/p2` @ efe3dce.

## Delivered (Owns only)
- **`Button.astro`**: visual spec §3 values.
  - **Sizing:** ≥ 48px (`--space-xl`), padding `--space-xs` × `--space-m`, `--radius-s`, bold body font, line-height 1.2, centred text. `size="l"` is 56px with `--space-l` side padding.
  - **Hover is color only, ≤ 150ms** (design §4.2 item 6). It's instant under reduced motion via base.css.
  - **Removed the `color-mix()` hover/active darkening.** Visual spec Don't #1 bans tints, `color-mix` included. Hovers now use tokens only:
    - primary: navy → `--color-ink-soft` fill (white text 8.26:1)
    - secondary: transparent → mist fill (paper fill inside a mist Section, where mist would be invisible)
    - donate: gold fill, border → `--accent-text`
    - dark primary: white → mist fill
    - dark secondary: white border/text → gold border/text (gold text is allowed on navy, 5.25:1)
  - **Disabled:** dashed `currentColor` border, no hover change. It also overrides the global `a:hover` color, which used to turn disabled link-buttons gold on hover.
  - **Below 22.5em the side padding drops to `--space-xs`.** That fixes the P2-CMP-02 observation: MobileCTABar's "Get Involved" now sits on one line at 320 (h=48, text 138 of 142px).
- **`ExternalLink.astro`**
  - The external icon is 0.8em with a 0.2em gap.
  - It sits in a `white-space: nowrap` span **together with the last word**, or with a trailing simple element such as `<span>(CDC)</span>`, so it never wraps onto a line alone.
  - Links without a new tab are unchanged (a plain slot).
- **`Section.astro`**: no change needed. It already uses `--section-pad`, tone bands with no borders, h2 at `--step-2` (base.css), and `--space-s` below it (layout.css). It also sets the gold focus ring on navy.
- **Fixtures**
  - Button: added a **mist** surface, so every variant × size × state is shown on paper, mist, and navy.
  - ExternalLink: added a narrow-column example showing the icon staying with the last word.

## Acceptance
- [x] **Every variant × tone passes axe:** gallery axe WCAG2AA found 0 issues at 375 and 1280. Measured contrast:
  - Text: ≥ 5.25:1 at rest and on hover for every enabled button (31 rows: 3 surfaces × variants × sizes × states).
  - Every enabled button visibly changes on hover; disabled ones don't.
- [x] **Focus is visible on paper, mist, and navy.** Every focusable button shows a 3px solid `:focus-visible` ring. Ring against surface: 14.03:1 on paper, 12.85:1 on mist, 5.25:1 on navy (gold).
- [x] **No `transform` in any `:hover`:** a CSSOM scan of the whole gallery found 0 `:hover` rules with transform, translate, scale, rotate, or box-shadow. Computed `transform: none` on every hovered button.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔. V-A11Y 9/9 ✔. V-GAL ✔.
- V-OWN: see the PR.

## Observations (not in my Owns)
1. **HealthAction (pre-existing):** the link reads "Take the 1-minute risk test(CDC)" with no space. Astro drops the whitespace in `{label} <span>({provider})</span>`. Confirmed by building the original ExternalLink: same output. Fix in HealthAction: `{label}{' '}<span>`.
2. The donate hover is subtle by spec (only the border darkens to `--accent-text`). If the owner wants a stronger hover, that's a visual-spec decision.
