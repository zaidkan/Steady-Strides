---
inclusion: always
---

# Design rules

Full spec: `.kiro/specs/steady-strides-site/design.md` §1 (tokens, components) and §4–§5 (motion, imagery, avoid list).

## Color tokens (brand-locked)
| Token | Hex | Allowed use |
|---|---|---|
| `--color-navy` | `#0B2A5B` | Headings, body text, nav, footer background, primary buttons. 14.0:1 on white. |
| `--color-gold` | `#C8962A` | Donate button fill (navy text, 5.25:1), accents and rules, text **on navy only** (5.25:1), path motif, focus ring **on navy only**. |
| `--color-gold-ink` | `#8C6519` | The rare gold-colored text on white (5.26:1) or mist (4.82:1). |
| `--color-paper` | `#FFFFFF` | Main background. |
| `--color-mist` | `#F3F5F8` | Alternate section background. |
| `--color-ink-soft` | `#3D4F6E` | Secondary text, captions, input borders. 8.26:1 on white. **Never on navy (1.7:1).** |
| `--color-error` | `#A4161A` | Form errors only (7.75:1 on white). Always with an icon and text, never color alone. |
| `--color-success` | `#1E6B3A` | Form success marker only (6.52:1 on white). |

**Gold is never text on white or mist** (2.67:1 and 2.45:1). Gold also fails the 3:1 non-text minimum on white and mist, so a gold focus ring or gold border that carries meaning is only allowed on navy. The logo is exempt as a logotype.

## Type
- Display: League Spartan, bold, **sentence case as written in the content**. Never `text-transform: uppercase`. The logo is the only all-caps element.
- Body: Atkinson Hyperlegible Next, 18px base (`--step-0`), line-height 1.6, measure ≤ 68ch, left-aligned. Nothing is centered except the short hero line on mobile. No text below 16px.
- Headings use `text-wrap: balance`. Body text uses `text-wrap: pretty`.

## Layout
- Mobile-first. Breakpoints are em-based `min-width` queries: 30em, 48em, 64em, 80em. The full nav appears at 64em.
- No box shadows. Depth comes from navy and mist bands and gold rules.
- Radii: `--radius-s` (0.25rem) for buttons and inputs, `--radius-m` (0.5rem) for images. No pills. Don't give every block the same rounded card.
- Touch targets ≥ 44×44px.

## Components
Use only the components in design.md §1.4. Need a new one? `DECISION NEEDED`. Don't create your own.

## Motion
Only these move: the nav menu opening, accordion expand, form state changes (sending, success), and the Home "path" (drawn once on load, extended on scroll, CSS only). Everything else is static. `prefers-reduced-motion: reduce` removes all of it, and the path then shows fully drawn.

## Never (short form of the avoid list, design.md §5)
Cream or serif or terracotta looks · identical rounded cards with soft shadows · decorative gradients · ALL-CAPS eyebrows · one highlighted word in a headline · 01/02/03 numbering for things that aren't a sequence · "→" or "↗" text glyphs on buttons · fade-up on scroll · hover animation on every card · counting-up stats · invented numbers · sad-poverty, glucose-meter, or "before" body imagery · AI-generated people · "Submit" or "Click here" or bare "Learn more" · placeholder text in production.
