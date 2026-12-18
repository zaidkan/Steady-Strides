# P2-PG-LEGAL report: Privacy, Thanks, 404 visual pass (final P2 page pass)

Branch `p2/p2-pg-legal`, based on `origin/swarm/p2` @ 12ec467. Changed `src/pages/privacy.astro`, `src/pages/thanks.astro` and `src/pages/404.astro`: composition only. No copy, content, logic, script, SEO or noindex changes.

## Delivered (visual-spec §2.7, design §2.7–2.9)
- **Privacy:**
  - One paper prose Section. The top stack is `.stack-xl`, so every h2 gets `--space-xl` above it (48px measured).
  - h2s at `--step-2`, with an h2 → content gap of `--space-s` (the same as layout.css gives direct container children).
  - The "Last updated" line is `.updated`: `--step--1`, `--text-soft`.
  - Form field lists keep their bullets (they are unclassed).
- **Thanks and 404 (identical treatment):**
  - Paper prose, `--section-pad` × 2 on top via `:global(.section.end-page[data-tone])`.
  - h1, body, links cluster, then a **static `PathSegment end`** under the links: left-aligned, `min(100%, 10rem)` (160×64 measured).
  - The SVG has no `data-motion` (§9.2: only Home animates), it's `aria-hidden`, and it's sized before paint, so CLS stays 0.
  - The `?form=` script on Thanks is unchanged and still swaps the h1 and body (checked with `?form=volunteer`).

## Acceptance
- [x] **Widths:** 320/375/768/1024/1280/1440, preview and production.
  - Privacy, Thanks, 404 and Thanks `?form=volunteer`: no horizontal scroll at any width.
- [x] **200% zoom:** 640×450 at DPR 2 on all three pages, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** Privacy, Thanks and 404 each score 100/100/100, CLS 0. V-LH passes on all pages.
- [x] **The path is static off Home:** there's no `data-motion` on the SVG. The only `data-motion` text in the HTML is the component's own inlined CSS selector.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔.
- V-LH ✔.
- V-OWN: see the PR.

## Observations
- **Thanks and 404 links:** visual-spec §2.7 says "link `.cluster`". The pages already render the links as secondary Buttons inside a `.cluster`, and I kept them. Switching them to plain text links would change P1 component use, which is out of scope for a layout pass. Flagging it in case text links were meant.
- **Privacy screenshots:** the fixed MobileCTABar appears at the top of full-page screenshots on mobile. That's a screenshot artifact, not a layout issue.
