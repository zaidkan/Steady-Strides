# Steady Strides — Visual spec (P2-DS-01)

The one document Phase 2 builds from. Page passes (P2-PG-*), component passes (P2-CMP-*), and the path (P2-PTH-01) follow it without asking. If something here conflicts with `design.md`, design.md wins and you return `DECISION NEEDED`. Brand, copy, Props, section order, and anchors never change in Phase 2 (RB-P2).

Breakpoints are the design §1.1 literals: `sm` = `(min-width: 30em)` · `md` = `(min-width: 48em)` · `lg` = `(min-width: 64em)` · `xl` = `(min-width: 80em)`. "375" and "1280" in this doc mean the two check widths.

---

## 1. System values

### 1.1 Type scale (`tokens.css`)
Every fluid step reaches its maximum at 1280px (80em). Line-height: body `--leading-body` 1.6, headings `--leading-heading` 1.1, `.lead` 1.5.

| Token | 375 | 1280 | Used for | Family / weight |
|---|---|---|---|---|
| `--step-4` | 36px | 64px | Home `h1` **only** | display 700 |
| `--step-3` | 30px | 44px | inner-page `h1`, CalloutBanner text | display 700 |
| `--step-2` | 24px | 32px | `h2` | display 700 |
| `--step-1` | 20px | 24px | `h3`, `.lead` | display 700 (h3) · body 400 (lead) |
| `--step-0` | 18px | 18px | body, buttons, inputs, nav | body 400 / 700 |
| `--step--1` | 16px | 16px | captions, legal, inline disclaimers, footer legal. **The floor.** | body 400 |

- Two families, three weights in use: display 700, body 400 and 700 (AV-09). No italics in UI.
- `h1`/`h2` are capped at `30ch` (base.css) so `text-wrap: balance` gives 2–3 even lines. Body is `text-wrap: pretty`.
- The Home h1 gets `--step-4` from a page-scoped class in `index.astro` (P2-PG-HOME; no `style` attribute). Every other h1 keeps the base `--step-3`.
- Sentence case exactly as written in content. Never `text-transform`.

### 1.2 Space and rhythm
Space scale (rem): `3xs` 4 · `2xs` 8 · `xs` 12 · `s` 16 · `m` 24 · `l` 32 · `xl` 48 · `2xl` 64 · `3xl` 96 (px at 16px root).

| Rule | Value | Where it lives |
|---|---|---|
| Section padding (top and bottom) | `--section-pad` = 48px at 375 → 83px at 1280 → 96px cap | Section |
| Gap between direct children of a section body | `--space-m` (24) | layout.css `.section > .container > * + *` |
| Gap under a section `h2`/`h3` | `--space-s` (16) | layout.css (none after a visually hidden heading) |
| Inside a group (`.stack`) | `--space-m`; `.stack-s` 16 · `.stack-l` 32 · `.stack-xl` 48 | layout.css |
| Between buttons (`.cluster`) | `--space-s` | layout.css |
| Between prose list items | `--space-2xs` | base.css |
| Page header (h1 → lead → CTAs) | `.stack` (24); CTAs `.cluster` | page |

Rhythm rule of thumb: **related = 16, sibling blocks = 24, sub-sections = 48, sections = `--section-pad`.** Never stack two sections of the same tone with content that should read as one — merge them or change tone.

### 1.3 Fonts and CLS
- Two variable woff2 files, latin only: League Spartan 24.0 KB + Atkinson Hyperlegible Next 34.0 KB = **58 KB** (budget 120 KB). Both are preloaded in BaseLayout; both paint above the fold on every page.
- `fonts.css` defines metric-matched fallbacks (`League Spartan Fallback` 700, `Atkinson Fallback` 400/700, from local Arial / Arimo / Liberation Sans) with `size-adjust` measured in Chrome over every heading and body string on the live pages: display 91.52 %, body 98.99 % (400) / 98.62 % (700). Blocking the web fonts entirely, text blocks keep their exact height at 375; at 1280 only a few lines that sit within ~1 % of the column edge rewrap.
- **Re-measure** if a font file, weight, or most of the copy changes (method in the P2-DS-01 report).
- Lighthouse CLS with these values: 0.00007 on every page, and **all** of it is the Header logo (see §8, F-1). With the one-line Header fix, CLS is 0 on all 9 pages.

### 1.4 Tones
| Tone | Background | Text | Links / hover | Focus ring | Use |
|---|---|---|---|---|---|
| `paper` | `--bg` white | navy | navy → `--accent-text` hover | navy | default |
| `mist` | `--bg-alt` | navy | same as paper | navy | one band to separate a utility or a list; never two mist sections in a row |
| `navy` | `--bg-inverse` | `--text-inverse` | inverse → `--accent` (gold) hover | gold | the callout band, the footer, and nothing else at launch |

Gold appears only as: Donate button fill, rules (`--rule-w`), path strands, text and focus on navy. `--color-gold-ink` (`--accent-text`) is the only gold-colored text on light tones (hover state).

### 1.5 Global utilities (`layout.css`)
| Class | Does | Use |
|---|---|---|
| `.container` | max 72rem, side padding `--container-pad` (16→32px) | Section does this; pages rarely need it |
| `.stack` (+ `.stack-s/-l/-xl`) | vertical flex, gap | grouping inside a section |
| `.cluster` | wrapping row, gap 16 | buttons, link rows |
| `.prose` | `max-inline-size: --measure` (68ch) | long text not inside a `width="prose"` Section |
| `.split` | 1 col; 2 equal cols at `md`, top-aligned | text + form, text + photo |
| `.split .split-wide-start` | 3fr / 2fr at `md` | Home hero, Get Involved form rows |
| `.grid-auto` | auto-fill columns, min 16rem | team grid, link lists |
| `.lead` (base.css) | `--step-1`, 60ch | the paragraph under each page h1 |

Prose lists (a `ul`/`ol` with no class and no role) keep bullets/numbers. Any classed list is unstyled. Layout spacing comes from these classes; pages never set colors, fonts, or borders.

---

## 2. Section recipes

Widths: **prose** = Section `width="prose"` (68ch, ≈ 680px of text). **wide** = 72rem container. Every page header is `Section` paper + `.stack`: `h1`, `p.lead`, then CTAs in `.cluster` when the page has them.

### 2.1 Home `/`
| # | Section | Tone · width | 375 | ≥ `md` / 1280 | Emphasis |
|---|---|---|---|---|---|
| 1 | Hero (no id) | paper · wide | 1 col: h1 (`--step-4`), lead, CTA cluster (buttons full-width below 30em), then PathSegment `hero` (right-aligned, ≤ 12rem wide), then the photo slot/photo | `.split.split-wide-start`: left = h1 + lead + CTAs; right = PathSegment `hero` (launch state). With a photo: right = photo 3/2, and the hero path moves to the bottom edge of the section | the headline; the path is the only visual until photos exist |
| 2 | `#who-we-are` | paper · wide | body (prose measure) then HighlightList 1-up | body max `--measure`; HighlightList 3-up at `md` with `--space-xl` above it | three highlights read as a row, not cards |
| 3 | CalloutBanner | navy band | text `--step-3`, gold rule 4px at the top-left (48px long) | text inside the 72rem container, `max-inline-size: 30ch` | the one navy moment on Home |
| 4 | `#check-your-risk` | mist · prose | h2, body, HealthAction, inline disclaimer | same, prose | the risk-test button |
| 5 | `#join-us` | paper · wide | h2, body, Button, link row, photo slot, EmailSignup stacked | `.split`: left = h2, body, Get Involved button, Volunteer · Partner links, EmailSignup (inline layout); right = photo 4/3 (or slot) | Get Involved button |

### 2.2 About `/about/`
| Section | Tone · width | Recipe |
|---|---|---|
| Page header | paper · prose | h1 + nothing else (no lead in content) |
| `#mission` | paper · prose | **The lead statement**: body at `--step-1` with a gold top rule (48 × 4px) above the h2. Mission, Vision, Purpose must not be three identical blocks (AV-04). |
| `#vision` | paper · prose | plain h2 + body, `--space-xl` above (the three follow each other with no band change; reduce `--section-pad` between them to `--space-xl` via a page class) |
| `#purpose` | paper · prose | h2 + body in `--text-soft` (it's the formal, legal-sounding one), same spacing as vision |
| `#who-we-serve` | mist · prose | h2 + real bulleted `ul` (prose list) |
| `#our-story` | paper · wide | `.split.split-wide-start`: story text + founder line (`--text-soft`, `--step--1`) left; photo 4/3 right. Below `md`: text then photo |
| `#our-team` | paper · wide | h2 + `.grid-auto` of TeamMember (1 → 2 → 3 cols) |
| Next steps | paper · prose | `.cluster` of 2 secondary Buttons, no heading, `--section-pad` top only |

### 2.3 Our Approach `/approach/`
| Section | Tone · width | Recipe |
|---|---|---|
| Page header | paper · prose | h1, `.lead` intro, photo slot/photo 3/2 below |
| `#focus-areas` | paper · wide | hidden h2; FocusAreaList 1 col → 2 cols at `md` (`--space-xl` column gap, `--space-l` row gap); gold left rules |
| `#upcoming` | mist · prose | h2, fallback line, EmailSignup stacked (or the event `ul` as a plain list with `--space-l` between items, date line in `--text-soft`) |
| `#check-your-risk` | paper · prose | h2, then the two HealthActions in `.stack-l` (each: button, description, inline disclaimer) |
| `#health-information` | paper · prose | the full disclaimer at `--step--1`, `--text-soft`, a 1px `--border` rule above; no heading |
| Next step | paper · prose | one primary Button |

### 2.4 Why It Matters `/why-it-matters/`
Long-form reading page: everything **prose** width except the callout.

| Section | Tone · width | Recipe |
|---|---|---|
| Page header | paper · prose | h1, `.lead` opening line, then the claims paragraph and the Columbus paragraph in a `.stack` |
| `#everyday-life` | paper · prose | h2, lead-in `p`, prose `ul` |
| `#hit-hardest` | mist · prose | h2, prose `ul` with `--space-s` between items (they're full sentences) |
| `#good-news` | paper · prose | h2, body |
| CalloutBanner | navy band | as Home |
| Next steps | paper · prose | `.cluster`: primary Get Involved, secondary Donate |
| `#sources` | paper · prose | h2 at `--step-1`; SourceList at `--step--1`; 1px `--border` rule above the section heading |

### 2.5 Get Involved `/get-involved/`
| Section | Tone · width | Recipe |
|---|---|---|
| Page header | paper · prose | h1, `.lead`, jump nav as a `.cluster` of text links (not buttons) |
| `#volunteer` | paper · wide | At ≥ 64em, left copy column (2fr) with h2, body, roles slot, and 4/3 photo or slot. Right form column (3fr). Below 64em, one column with text, form, then photo or slot. |
| `#partner` | mist · wide | Same layout as Volunteer. At ≥ 64em, copy and photo or slot in the left column (2fr), form in the right column (3fr). Below 64em, one column with text, form, then photo or slot. |
| `#donate` | paper · prose | h2, body, the state block (coming-soon line + link, or the Donate button) |
| `#stay-connected` | mist · prose | h2, body, EmailSignup stacked. (Navy is allowed later, but only after FormField gets an on-navy state.) |

### 2.6 Contact `/contact/`
| Section | Tone · width | Recipe |
|---|---|---|
| Page header | paper · prose | h1, `.lead` |
| `#message` | paper · prose | h2, contact Form (labels above fields, full width ≤ `--measure`) |
| `#details` | mist · prose | h2, `dl` as rows: `dt` bold, `dd` below it on mobile; at `md` a 2-column grid (`dt` 10rem, `dd` 1fr), `--space-s` row gap |

P2 alternative (design §2.6) — at `lg` the page may become `.split.split-wide-start` with `#message` left and `#details` right as a mist card. Only if both sections keep their ids and order.

### 2.7 Privacy, Thanks, 404
| Page | Recipe |
|---|---|
| Privacy | one paper prose Section; h1, h2s at `--step-2` with `--space-xl` above each; the "last updated" line at `--step--1` `--text-soft` |
| Thanks | paper prose, `--section-pad` × 2 at the top; h1, body, link `.cluster`; a static PathSegment `end` under the links (left-aligned, ≤ 10rem) |
| 404 | identical to Thanks |

### 2.8 Future pages (`src/future/*`)
Same as Privacy: one paper prose Section, h1, then the list or HealthActions in `.stack-l`. No path.

### 2.9 Wireframes

**Home — 375px**
```
┌─────────────────────────────┐
│ [S]STEADY STRIDES   [Menu]  │ header 64
├─────────────────────────────┤
│                             │ pad 48
│ Steady Strides              │ h1 36/40
│ towards healthier           │
│ communities.                │
│                             │ 24
│ Steady Strides brings…      │ lead 20
│ [   Get in touch        ]   │ full-width < 30em
│ [   Get Involved        ]   │
│                    ╭──╮     │ PathSegment hero ≤ 12rem
│                    ╰─╮│     │
│                      ╰╯     │ pad 48
├─────────────────────────────┤ (paper)
│ ╰─╮ path to-left (top pad)  │
│ Who We Are                  │ h2 24
│ Steady Strides is an Ohio…  │
│ (✎) Education               │ HighlightTile ×3, 1-up
│     Clear, practical…       │
│ (✓) Prevention …            │
│ (↗) Mobility …              │
├─────────────────────────────┤
│█ ▬▬ Diabetic complications █│ navy callout 30px
│█ can often be prevented…   █│
├─────────────────────────────┤ (mist)
│      ╰─╮ path to-right      │
│ Check your risk             │
│ Answer a few quick…         │
│ [Take the 1-minute risk ↗]  │ HealthAction
│ This isn't a diagnosis…     │ 16px
├─────────────────────────────┤ (paper)
│ ╰ path end                  │
│ Join us.                    │
│ Whether you want to…        │
│ [Get Involved]              │
│ Volunteer · Partner with us │
│ ┌ photo 4/3 ──────────────┐ │
│ └─────────────────────────┘ │
│ Stay connected              │ h3
│ Email address [__________]  │
│ [Join the list]             │
├─────────────────────────────┤
│ footer (navy)               │
│ [Get Involved] [Donate]     │ MobileCTABar
└─────────────────────────────┘
```

**Home — 1280px**
```
┌──────────────────────────────────────────────────────────────────┐
│ [S]STEADY STRIDES      Home About Approach Why Involved Contact [Donate]│
├──────────────────────────────────────────────────────────────────┤
│  Steady Strides towards               │            ╭───────╮       │ split 3fr/2fr
│  healthier communities.   (64px)      │      ╭─────╯  ╭────╯       │ PathSegment hero
│  Steady Strides brings diabetes…      │      ╰──────╮ ╰──╮         │
│  [Get in touch] [Get Involved]        │             ╰────╯         │
├──────────────────────────────────────────────────────────────────┤
│  ╰──╮                                                            │ to-left
│  Who We Are                                                      │
│  Steady Strides is an Ohio nonprofit… (≤ 68ch)                   │
│                                                                  │ 48
│  (✎) Education        (✓) Prevention         (↗) Mobility        │ 3-up
│  Clear, practical…    Early screening…       Connecting…         │
├──────────────────────────────────────────────────────────────────┤
│██ ▬▬                                                            ██│
│██ Diabetic complications can often be prevented or delayed.     ██│ 44px, ≤ 30ch
│██ It starts with someone showing up in the community…           ██│
├──────────────────────────────────────────────────────────────────┤ mist
│                                       ╰──╮                       │ to-right
│        Check your risk                                           │ prose column
│        Answer a few quick questions…                             │
│        [Take the 1-minute risk test ↗]  This isn't a diagnosis…  │
├──────────────────────────────────────────────────────────────────┤
│  ╰─ end                                                          │
│  Join us.                             │ ┌──── photo 4/3 ───────┐ │ split 1/1
│  Whether you want to volunteer…       │ │                      │ │
│  [Get Involved]                       │ │                      │ │
│  Volunteer · Partner with us          │ └──────────────────────┘ │
│  Stay connected   Email [_______] [Join the list]                │ inline signup
├──────────────────────────────────────────────────────────────────┤
│ footer                                                           │
└──────────────────────────────────────────────────────────────────┘
```

**Get Involved — 375px**
```
│ Get Involved                │ h1 30
│ Healthier communities are…  │ lead
│ Volunteer · Partner with us │ jump links (cluster)
│ Donate · Stay connected     │
├─────────────────────────────┤ paper
│ Volunteer                   │
│ Share your time…            │
│ Name [_________________]    │ form, labels above
│ Email [________________]    │
│ …                           │
│ [Send volunteer form]       │
│ ┌ photo 4/3 ──────────────┐ │ photo after the form
├─────────────────────────────┤ mist
│ Partner with us (same)      │
├─────────────────────────────┤ paper
│ Donate                      │
│ Your gift supports…         │
│ Online giving is coming…    │
│ Join the email list         │
├─────────────────────────────┤ mist
│ Stay connected              │
│ Email address [_________]   │
│ [Join the list]             │
```

**Get Involved — 1280px**
```
│  Get Involved (44px)                                              │
│  Healthier communities are built together…                        │
│  Volunteer   Partner with us   Donate   Stay connected            │
├───────────────────────────────────────────────────────────────────┤
│  Volunteer                              │ ┌──── photo 4/3 ──────┐ │ 3fr / 2fr
│  Share your time and skills…            │ │                     │ │
│  Name  [______________________]         │ └─────────────────────┘ │
│  Email [______________________]         │                         │
│  …     [Send volunteer form]            │                         │
├───────────────────────────────────────────────────────────────────┤ mist
│  Partner with us        (same split)                              │
├───────────────────────────────────────────────────────────────────┤
│        Donate (prose column) …                                    │
├───────────────────────────────────────────────────────────────────┤ mist
│        Stay connected (prose column) …                            │
```

---

## 3. Component visual rules (design §1.4)

General: no `box-shadow` anywhere (AV-02). Radii: `--radius-s` for buttons and inputs, `--radius-m` for images and slots. Borders are 1px `--border` unless stated. Interactive hover is a color change only, ≤ `--dur-fast` (§4.2 item 6).

| Component | Rules |
|---|---|
| **Header** | Height `--header-h` (64), white, 1px `--bg-alt` bottom border, sticky. Logo: **fixed `inline-size: var(--space-3xl)` (96px) with `block-size: auto`** so the width/height attributes reserve its box (F-1), `loading="eager"`. Nav links `--step-0`, no underline until hover/current; current page = 2px navy underline at offset 6px. Donate button on the right at `lg`. Mobile: "Menu" button ≥ 44×44; the panel drops below the header, white, links stacked 48px rows, motion §4.2 item 3. |
| **MobileCTABar** | Fixed bottom, height `--cta-bar-h`, white with a 1px `--bg-alt` top border, two buttons side by side (each 50 % minus gap), `--space-xs` padding. Hidden ≥ `md`. |
| **Footer** | Navy. Wordmark/mission at top; links as a 2-column list below `md`, one row at `lg`; social links with icon + text; legal and full disclaimer at `--step--1`, max `--measure`. Links in inverse color, gold on hover. 48px rows on mobile (tap targets). |
| **HealthDisclaimer** | `full`: `--step--1`, `--text-soft`, max `--measure`. `inline`: `--step--1`, `--text-soft`, `--space-2xs` below its button. |
| **Button** | Height ≥ 48px, padding `--space-xs` × `--space-m`, `--radius-s`, `--weight-bold` body font, no icons except the external icon. `primary`: navy fill, white text; hover = `--color-ink-soft` fill. `secondary`: 2px navy border, navy text, transparent; hover = `--bg-alt` fill. `donate`: gold fill, navy text; hover = `--accent-text` border. `tone="dark"` (on navy): primary = white fill / navy text, secondary = white border / white text. `size="l"`: 56px. `busy`: label "Sending…", no spinner. Full width below 30em in hero and MobileCTABar only. |
| **Section** | Tones and widths per §1.4 and §2. Heading `h2` `--step-2`, `--space-s` under it. No borders between sections; the band color is the divider. |
| **ExternalLink** | Inline link; external icon 0.8em, 0.2em gap, after the text, never wrapping alone (`white-space: nowrap` on the last word + icon). |
| **Icon** | See §4. |
| **Img** | `--radius-m`, no border. Caption (credit) below at `--step--1` `--text-soft`, `--space-2xs` gap. Never text on the photo. |
| **HighlightTile** | Icon `l` (32px) in navy, no circle; title `h3` `--step-1`; body `--step-0`. No border, no background. |
| **HighlightList** | 1 col below `md`, 3 cols at `md` (`--space-xl` gap). Top-aligned. |
| **FocusAreaItem** | 4px gold left rule (`--rule-w`, full item height), `--space-m` padding-left; icon `m` beside the h3 (same line, 8px gap); body below. |
| **FocusAreaList** | 1 col; 2 cols at `md`, `--space-xl` column gap, `--space-l` row gap. No numbers. |
| **CalloutBanner** | Navy band, full bleed; **content inside `.container`** (F-2). Text `--step-3`, display 700, max `30ch`, white; 48×4px gold rule above the text, `--space-m` gap. Padding `--section-pad`. Optional CTA = Button `primary tone="dark"`. |
| **HealthAction** | Secondary Button styled link with the external icon; provider in the label as written; description `--step-0` above the button; inline disclaimer below. Block max `--measure`. |
| **TeamMember** | Photo 1/1, 160px, `--radius-m`; no placeholder silhouette (no photo = no image box). Name `h3` `--step-1`; title `--text-soft`; bio body. |
| **FormField** | Label above, bold, `--space-2xs` gap. Input height 48px, 1px `--border` (8.26:1), `--radius-s`, white fill, `--space-xs` padding. Focus: the global ring (navy 3px). Invalid: 2px `--error` border + error text (icon + words) below. Hint and "(optional)" in `--text-soft`. Textarea min 6 rows (contact) as schema says. |
| **Form** | Fields in a `.stack` (24). Submit button left-aligned, not full width (except < 30em). Error summary: 2px `--error` left rule, `--space-m` padding, heading `--step-1`. Success block: a check icon in `--success` + heading; crossfade ≤ 150ms (§4.2 item 5). |
| **EmailSignup** | `stacked`: field then button. `inline` at `md`: label above, input and button on one row (input flex 1, min 16rem). Body text max 40ch. |
| **Claim** | Inline. Preview-only `mark.unsourced` stays as is (dev signal). |
| **Citation** | `sup`, `--step--1` (16px, never smaller), brackets kept, link underlined. **Keep line-height normal** — a global `sup { line-height: 0 }` broke axe color-contrast in the gallery; if the line gap needs control, do it with `vertical-align: super` + `line-height: 1` inside the component. |
| **SourceList** | `ol` with numbers, `--step--1`, items `--space-s` apart; publisher · title link · year on one line, "Back to text" link after. |
| **ContentSlot** | Preview only. 2px dashed `--border`, `--radius-m`, label `--step--1` `--text-soft`, centered vertically; keeps its aspect ratio. Never styled to look finished. |
| **PreviewNotice** | Preview only. `--bg-alt`, `--step--1`, `--space-xs` padding, dashed bottom border. Collapsible is not required. |
| **PathSegment** | §6 (placement) and §9 (build). |
| **SEO** | No visual output (head tags only). |
| **JsonLd** | No visual output (one `<script type="application/ld+json">`). |

---

## 4. Icon style (P2-CMP-04)
- 24 × 24 viewBox, 2px safe area (live area 20 × 20), `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Built from circles, arcs, and straight lines on whole or half pixels; corner radius 2 on rectangles. One idea per icon, no detail below 2px.
- Sizes: `s` 20px (inline with text), `m` 24px (lists, buttons), `l` 32px (HighlightTile). The stroke scales with size (1.5 → 2px at `l`); no `vector-effect`.
- Color is inherited: navy on light, white on navy. Never gold on light (it's a non-text graphic below 3:1). Never in a filled circle or tinted badge (AV-06).
- Social icons follow the same line style (simplified outlines of the marks), always next to the network name.
- Subject guidance: education = open book; prevention = shield with a check; mobility = two footprints; nutrition = leaf or apple; whole-health = heart with a pulse line; community = three heads; culture = two speech bubbles; literacy = a line chart; prevention-first = a path sign.

## 5. Imagery treatment
Follows design §4.3. In layout terms:
- Ratios: 3/2 for page-header photos, 4/3 for section photos, 1/1 for team. Never crop faces at the frame edge.
- `--radius-m`, no border, no shadow, no duotone, no overlay. Credit as a caption.
- Hero photo is `eager` + `fetchpriority="high"`; every other photo is lazy.
- **Layouts are complete without photos** (the launch state): on production the slots disappear and the split collapses to one column. Page passes must check that state at 1280 (no empty right column).

## 6. PathSegments on Home (P2-PTH-01 builds, P2-PG-HOME places)
| # | Variant | Placed | Size / side |
|---|---|---|---|
| 1 | `hero` | hero right column (launch); with a photo, the bottom edge of the hero | right column width, aspect box ~4/3; below `md` right-aligned under the CTAs, ≤ 12rem |
| 2 | `to-left` | first child of `#who-we-are`'s container, before the h2 | occupies the section's top padding (pull up by `--section-pad`), left side |
| 3 | `to-right` | first child of `#check-your-risk`'s container | same, right side (skips the navy callout so the navy strand never sits on navy) |
| 4 | `end` | first child of `#join-us`'s container | short tail, **right side** (it continues from `to-right`, then settles leftward) |

- 4 segments total (limit 6). Connectors live **inside the top padding** of the section they enter, so they never touch text at any width, including below 22em — they are never hidden.
- Navy strand on mist stays navy (12.85:1); the path never sits on the navy band.
- Static `end` mark on Thanks and 404 (§2.7). No path on any other page.

## 7. Don'ts (this design)
1. No new colors, gradients, shadows, or tints of the brand colors (`color-mix` included).
2. No gold text, gold borders, or gold focus rings on white or mist. Gold rules are decorative only.
3. No centered text. Design rules allow centering the short hero line on mobile; this spec doesn't use it, so everything is left-aligned at every width.
4. No cards: tiles and focus areas have no box, border, or background. The gold left rule is the only container cue.
5. No two adjacent mist sections; no navy section other than the callout and footer.
6. No text below 16px, no all-caps, no letter-spacing on headings, no italics for emphasis in UI.
7. No new breakpoints and no media queries in px.
8. No motion outside design §4.2 (no hover lifts, no fades on scroll, no smooth scroll under reduced motion).
9. No inline `style` attributes on pages (CSP), no page-level overrides of component internals — use the `class` prop for placement only.
10. No icon in a circle, no emoji, no arrow glyphs in text.

## 8. Findings for other lanes (from P2-DS-01 verification)
| ID | Lane | Finding | Fix |
|---|---|---|---|
| F-1 | P2-CMP (Header) | The only remaining layout shift (CLS 0.00007 on all 9 pages): `.home-link img { inline-size: auto; block-size: auto }` overrides the logo's width/height attributes, so the lazy logo has no reserved box until it loads. | `inline-size: var(--space-3xl)` (keeps `block-size: auto`), and `loading="eager"`. Verified locally: V-LH passes on all 9 pages with CLS 0. |
| F-2 | P2-CMP-05 (CalloutBanner) | At 1280 the text runs edge to edge with no container. | Wrap the text in `.container` per §3. |
| F-3 | P2-CMP-05 (HighlightList) | Tiles are 1-up at every width. | 3 cols at `md` per §3. |
| F-4 | P2-CMP-07 (Citation) | See the Citation row: don't zero the `sup` line-height globally. | Inside the component if needed. |

## 9. Path (P2-PTH-01)
Built in `src/components/PathSegment.astro`; every variant and a forced-static set are in the gallery (`/dev/components/#PathSegment`).

### 9.1 Geometry
- Two strands traced from the logo mark's S-curve (a motif, not the logo). **Navy** 3px is Steady Strides; **gold** 2px is the community. As in the mark, gold joins partway and then runs alongside the navy, 12–16 viewBox units outside it. All strokes are `vector-effect: non-scaling-stroke`, `stroke-linecap: round`, `pathLength="1"`.
- Interim, hand-traced from `logo-mark.png`. Re-trace from the owner's SVG in P3-CNT-01 (DN-01); keep the viewBoxes and sizes so placement doesn't change.

| Variant | viewBox · fit | Box | Shape |
|---|---|---|---|
| `hero` | 400×300 · meet | `aspect-ratio: 4/3`; max 12rem below `md`, 28rem at `md`; right-aligned (`margin-inline-start: auto`) | enters at the right edge, full S, exits bottom-centre |
| `to-left` | 1000×120 · `none` | full width × `--section-pad` tall | drops in at 70 % across, one gentle wave, lands bottom-left |
| `to-right` | 1000×120 · `none` | same | mirror of `to-left` |
| `end` | 400×160 · meet | `aspect-ratio: 5/2`, max 12rem | drops in top-right, settles flat to the left |

Connectors stretch to the section width. Their strands run mostly horizontally, so the navy–gold gap is vertical and scales with `--section-pad`: about 6px at 375 and 11px at 1280.

### 9.2 Motion (design §4.2 items 1–2 only)
- **Base state is fully drawn** (`stroke-dasharray: 1; stroke-dashoffset: 0`). The undrawn state exists only in `@keyframes path-draw`.
- **Only Home animates.** The component sets `data-motion` when the page is `/` (and the dev gallery). On Thanks, 404, or anywhere else, every variant is static.
- `hero`: `path-draw` 1.2s `--ease-out` on load, gold 150ms later, once (`fill-mode: both`).
- Connectors and `end`: scroll-driven, `view-timeline: --path-segment block` on the SVG, `animation-range: entry 10% cover 45%`, inside `@supports (animation-timeline: view())`. **Written as longhands on purpose**: the CSS minifier folds `animation` + `animation-timeline` into one shorthand that Chrome rejects, which silently disables the effect.
- Everything is inside `@media (prefers-reduced-motion: no-preference)`; `reduce` and `print` force `animation: none; stroke-dashoffset: 0`.
- 0 JS. About 450 bytes of markup per segment (limit 3 KB). Only `stroke-dashoffset` animates.

### 9.3 Placement CSS for P2-PG-HOME
Pass the class with the `class` prop (layout only), as the first child of the section container:
```css
/* connectors + end: fill the top padding of the section they enter */
:global(.path-in) { margin-block-start: calc(-1 * var(--section-pad)); }
/* end on Home: right-aligned, as tall as the padding */
:global(.path-end) { margin-inline-start: auto; block-size: var(--section-pad); inline-size: auto; }
```
The layout.css rhythm then puts `--space-m` between the segment and the section's h2. The hero needs no class: it sits in the right column of the hero `.split`.

### 9.4 Verified (P2-PTH-01)
- Chrome: the hero is mid-draw at 0.35s (navy 0.14, gold 0.27 still undrawn) and complete by 2.1s. A connector goes 0 → 0.05 → 0.21 → 0.43 → 0.88 → 1 drawn as it moves from just below the fold to 30 % of the viewport.
- Firefox 162 **supports** scroll timelines and behaves like Chrome. With that support switched off (`layout.css.scroll-driven-animations.enabled = false`, standing in for older browsers), connectors are fully drawn with 0 animations and the hero still draws once.
- Reduced motion emulated: every strand fully drawn, 0 animations.
- CLS 0 with the path fixtures isolated, through the load draw and every scroll draw. At 4× CPU throttle: 0 long tasks while scrolling, frame interval 18.1ms median — identical to the same run with motion off (18.0ms), so the path adds no measurable cost.
- No path box intersects any text box at 375 or 1280.
- Test note: on this Windows machine Chrome reports `prefers-reduced-motion: reduce` by default (the OS "animation effects" setting), so motion tests must emulate `no-preference`.
