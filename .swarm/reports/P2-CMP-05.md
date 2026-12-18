# P2-CMP-05 report: Content blocks visual pass

Branch `p2/p2-cmp-05`, based on `origin/swarm/p2` @ c4942dd.

## Delivered (Owns only; no content changes)
Each block now has its own composition (AV-04), per visual-spec §3:

| Block | Composition |
|---|---|
| **HighlightTile / HighlightList** | **Icon on top** at `l` (32px) in navy, with no circle, border, or background; h3 `--step-1`; body below. 1 col, **3 cols at md** with an `--space-xl` gap, top-aligned (F-3). The list sits `--space-l` below the text above it (`--space-xl` at md). |
| **FocusAreaItem / FocusAreaList** | **Gold left rule** (4px `--rule-w`, full height, decorative) with `--space-m` inset. Icon `m` **inline beside the h3** (8px gap), body below. 1 col; **2 cols at md** (xl columns, l rows). No numbers. |
| **TeamMember** | **Square 160px photo beside the text** at ≥ 30em (stacked below); no photo means no box. Name h3 `--step-1`, title `--text-soft`, bio. |
| **CalloutBanner** | Full-bleed navy band with **content inside `.container`** (F-2), `--section-pad` padding. A 48 × 4 gold rule sits above the `--step-3` display text (max 30ch, balanced). The optional CTA is now `Button primary tone="dark"`. |
| **HealthAction** | Description **above** (it used to sit below the disclaimer). The link is styled like Button `secondary` (48px, 2px navy border, color-only hover; paper fill on mist). The inline disclaimer is `--text-soft` `--step--1`, `--space-2xs` below. **Fixed the missing space:** it now reads "Take the 1-minute risk test (CDC)". |
| **ContentSlot** | 2px dashed border, `--radius-m`, label `--step--1` `--text-soft`, centred; keeps its aspect. Inherits white on navy, never ink-soft on navy. The fixture adds a navy example. |

## Acceptance
- [x] **Highlights, focus areas, and team each use a different composition:** icon-on-top in 3 columns; gold rule with an inline icon in 2 columns; photo-beside-text. Screenshots checked at 1280.
- [x] **Callout text is ≥ 4.5:1:** white on navy measures **14.03:1** on Home and Why at 320, 768, and 1280. At 1280 the text starts at the container edge (96px), not the viewport edge.
- [x] **Real owner copy fits at 320px:** no horizontal overflow and no element past the viewport on Home, Approach, Why, or About.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST ✔. V-A11Y 9/9 ✔.
- V-GAL: axe 0 issues at 375 and 1280.
- V-OWN: see the PR.

## Notes
1. **The missing space was an Astro + Prettier interaction.** Astro drops the whitespace in `{label} <span>`, and Prettier rewrites `{label}{' '}` back into that form. The fix is `` {`${label} `} ``, which Prettier leaves alone; there's a comment in the source.
2. **HealthAction keeps its own link styling** instead of using Button, because Button has no `aria-describedby` prop and the link must point at its disclaimer. Adding that prop to Button would let it reuse Button directly (frozen Props, so that's a DN).
