# P2-CMP-06-F1 report: Prevent EmailSignup button wrap at 768px (P2-REV-01 REV-01, must)

Branch `p2/p2-cmp-06-f1`, based on `origin/swarm/p2` @ 65b539a. Only `src/components/EmailSignup.astro` changed (the inline layout at ≥ 48em). No props, markup or copy changes.

## Change
- **Inline grid:** `grid-template-columns: minmax(16rem, 1fr) auto` → `minmax(10rem, 1fr) max-content`. The input now gives way down to 10rem, and the button column is always as wide as its one-line label.
- **Inline button:** gets `white-space: nowrap`.

## Evidence (preview build, Chrome)

| Where | 320 | 375 | 768 | 1024 | 1280 |
|---|---|---|---|---|---|
| Home `#join-us` (inline) | stacked, button 288×50, 1 line | stacked, 343×50, 1 line | **same row: input 160px (10rem) + button 153×50, 1 line** (before: 57px wide, 3 lines) | same row, input 287 | same row, input 351 |
| Approach / Get Involved (stacked) | 1 line | 1 line | 1 line | 1 line | 1 line |
| Gallery `#EmailSignup` (inline + 2 stacked) | 1 line each | 1 line each | inline same row, input 538 | same row, 624 | same row, 624 |

- **Overflow:** no horizontal scroll anywhere, and the button never overflows its form.
- **Error state, Home at 768:** an empty submit shows the summary. The button stays one line on the input's row, and the field error wraps inside the 10rem column under the input. That's readable, and it's the narrowest the inline state gets.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-GAL: `SS_GALLERY=1` build ✔. `#EmailSignup` was measured at all 5 widths; inline and stacked states are each 1 line.
- V-OWN ✔.

## Observations
- At 768 the inline input is at its 10rem floor (160px). That's enough for an email address, but it's narrow. If REV-05 (prose/wide alignment) or a later Home change widens the Join-us text column, it will grow on its own.
