# Design and swarm coordination: Steady Strides website

Status: v1 · 2026-12-18 · Author: lead planning agent
Inputs: `docs/owner-content-brief.md` (the **brief**), `docs/planning.md` (the **plan**), `assets/brand/steady-strides-logo-full.png`.
Companions: `requirements.md` (EARS requirement IDs) and `tasks.md` (the claimable task list). Steering: `.kiro/steering/*.md`.

How to read this doc:
- **Dispatcher (the human running the swarm):** read §0 and §6, then hand out tasks from `tasks.md`.
- **Worker agents:** read the steering files, then §1 (contracts), then the section your task points to.
- Anything labelled **GUESS** is my best call and not yet confirmed. Anything labelled **DN-xx** is an open decision (§7).

---

## 0. Build order, phase gates, and the swarm at a glance

### 0.1 Phases
| Phase | Goal | Main model | Integration branch | Gate |
|---|---|---|---|---|
| **P1: Functionality** | All 6 live pages plus privacy, thanks, and 404, with real owner copy, working nav, working forms, flags, SEO, and an a11y baseline. Tokens plus a clean, readable layout. No motion. | Sol 6.2 (Codex) | `swarm/p1` | G1 |
| **P2: UI and visual design** | Type scale, section layouts, imagery treatment, icons, the path motif, the one motion moment, the mobile CTA bar, responsive polish. | Opus (design system, path, reviews) + Astra 6.3 (component and page passes) | `swarm/p2` | G2 |
| **P3: Polish and final edits** | Avoid-list audit, copy tightening, performance budget, cross-device and screen-reader QA, owner content swaps, launch. | Audits on free and cheap seats, fixes by lane owners, Opus for the avoid-list audit | `swarm/p3` | G3 → `main` |

Phases never overlap. P2 work starts only after G1 is green and `swarm/p1` is merged to `main`. P2 changes no copy and adds no features. P3 adds no new layouts.

### 0.2 The parallelism model
Three mechanisms let many agents work at once without colliding:
1. **Contracts first.** Wave 0 of P1 freezes every shared interface: tokens, route IDs, component Props, content types, form field names, source IDs, and anchors (§1). After that, each agent builds against the contract, not against another agent's code.
2. **Stubs.** Wave 0 also creates every component as a working stub with its final Props. Page agents can build pages on day one while component agents fill in the components. Neither waits for the other.
3. **One owner per file per phase.** Every task lists the files it `Owns`. CI rejects a PR that touches anything else (`npm run verify:ownership`). When two tasks have to touch the same file, they are **Linked**: one agent does both, in order (§6.3).

### 0.3 Waves (summary; the full DAG is §6.4)
```
P1  W0a  FND-01 scaffold ─────────────────────────────┐ 1 agent
    W0b  FND-02 config/lib/layout │ FND-03 stubs/types │ FND-04 global content+brand   3 agents
    W0c  FND-05 contract merge → tag contracts-v1     ┘ Integrator
    W1   19 tasks in parallel: 10 component/system tasks + 7 page tasks + flags + QA tooling
    W2   INT-01 integrate → QA-02 gate audit (read-only) → <TASK>-F1 fixes by original owners
    G1
P2  W0   DS-01 design system + visual spec (Opus)  ║  IMG-01 photo shortlist (free seat)
    W1   PTH-01 path (Opus, linked to DS-01) + 7 component passes + 7 page passes (Astra/AG)
    W2   INT-01 → REV-01 Opus design review (read-only) + QA-01 screenshot/a11y matrix (free)
    W3   <TASK>-F1 fixes by original owners
    G2
P3  W0   6 audits in parallel (read-only)
    W1   fix lanes by file group + content-swap lanes (owner-dependent)
    W2   re-audit + human screen-reader pass + owner preview sign-off
    W3   LCH-01 launch
    G3
```

### 0.4 Seat roster (adjust counts to the accounts you actually have)
| Seat | Platform / model | Count | Tier tags it may take | Notes |
|---|---|---|---|---|
| `SOL-1` | Codex, Sol 6.2 | 1 | BUILD, INTEGRATOR | **Integrator for all phases.** Owns package.json, lockfile, astro config, CI, netlify.toml, and task status. |
| `SOL-2…SOL-4` | Codex, Sol 6.2 (other accounts) | 3 (**GUESS**: "multiple" read as 4 total) | BUILD | The P1 workhorses. With more accounts, add `SOL-5+`. W1 has 19 tasks, so up to 19 seats can be busy. |
| `AST-1…AST-4` | Astra 6.3 (**GUESS**: same Codex accounts, switched model) | 3–4 | VISUAL, BUILD | P2 component and page passes. P3 fix lanes. |
| `OPUS-1` | Claude Pro, Opus + design skills | 1, **quota-limited** | DESIGN-LEAD, VISUAL, AUDIT | Spend it only on the tasks marked DESIGN-LEAD: DS-01, PTH-01, P2-REV-01, P3-AUD-01. That is about 4–5 sessions in total. |
| `AG-1`, `AG-2` | Antigravity | 2 | BUILD, VISUAL, AUDIT | Page lanes in P1 and P2. A11y and copy audits in P3. |
| `FB-1` | Freebuff (free) | 1 | LIGHT, AUDIT | Read-only audits, scripts, research. Never contract files, owner copy, brand, or medical/statistical content. |
| `OC-1` | OpenCode (free tier) | 1 | LIGHT, AUDIT | Same limits as FB-1. Use it for short tasks, because the free usage runs out. |

Tier tags in `tasks.md`:
- **BUILD**: functional code.
- **VISUAL**: CSS and layout refinement.
- **DESIGN-LEAD**: taste-critical system decisions (Opus only).
- **AUDIT**: read-only, writes only `.swarm/reports/`.
- **LIGHT**: isolated and low risk (any seat).
- **INTEGRATOR**: SOL-1 only.

### 0.5 Phase gates
Every box must be checked by the Integrator, with evidence in `.swarm/reports/G<n>.md`, before the next phase starts.

**G1: Functionality gate**
- [ ] `npm run build`, `check`, `lint`, `test`, `verify:dist`, `verify:flags` all pass on `swarm/p1`.
- [ ] All 9 live routes are generated: `/`, `/about/`, `/approach/`, `/why-it-matters/`, `/get-involved/`, `/contact/`, `/privacy/`, `/thanks/`, `/404.html`. `/resources/`, `/news/`, `/events/`, `/reports/` are absent from `dist/`, from every `href`, and from `sitemap-*.xml`.
- [ ] `tests/copy.test.ts` passes: every `owner()` string appears verbatim in the brief.
- [ ] `tests/flags-register.test.ts` passes. `CONTEXT=production npm run build` succeeds with every flag open and contains no ContentSlot, PreviewNotice, or "Unsourced claim" markup. The preview build shows a dashed slot for every row in §9.3.
- [ ] Flag flip test: with each page flag set true locally, the page builds and shows up in the footer and sitemap. With `donations: true` and an empty URL, the build fails. With `irsApproved: true` and an empty EIN, the build fails.
- [ ] `npm run build:strict` **fails**, and one aggregated error names all three claims (`appalachia-rates-mortality`, `ohio-mortality-rank-18pct`, `nine-of-ten-appalachia`). With the claims temporarily set to verified locally, it fails again on `contactEmail` or `SITE_URL`. A non-strict preview's PreviewNotice lists every missing item. These failures are expected and prove the guards work.
- [ ] On a Netlify deploy preview, all four forms submit and show in Netlify → Forms. The no-JS path redirects to `/thanks/?form=…`. The JS path shows inline success. A forced offline submit shows the error copy and keeps the values.
- [ ] `verify:a11y` (axe via pa11y-ci) reports 0 errors on all live pages.
- [ ] Keyboard pass: skip link, nav, mobile menu (Escape closes it and focus returns), every form, every anchor target.
- [ ] No motion anywhere. No `transition` or `animation` declarations except `scroll-behavior` under no-preference.
- [ ] Every page has one `h1`, a unique title, a meta description ≤ 160 characters, a canonical URL, and OG tags. JSON-LD validates (Schema.org validator).
- [ ] `.swarm/decisions/` is reviewed. Every open DN is either answered or has its default applied and logged.

**G2: Visual gate**
- [ ] Every G1 check still passes, plus `verify:lh`: mobile ≥ 95 in all four categories on all live pages, hero ≤ 150 KB, page ≤ 1 MB, JS ≤ 15 KB gzip, fonts ≤ 120 KB.
- [ ] `docs/visual-spec.md` exists, and every page matches its recipe (P2-REV-01 report shows 0 open "must" items).
- [ ] The path motif draws on load (~1.2 s) and extends on scroll on Home only. With reduced motion it is fully drawn and static. Where scroll-driven animations aren't supported it is fully drawn. CLS = 0.
- [ ] Motion inventory matches §4.2 exactly. A grep finds no other `animation`/`transition`.
- [ ] The mobile CTA bar shows below 48em. It is hidden on `/get-involved/`, `/contact/`, and `/thanks/`, and hidden while a form field has focus. It never covers a focused element (WCAG 2.4.11).
- [ ] Screenshot matrix (320, 375, 768, 1024, 1440 px) has no overflow, overlap, clipped text, or orphaned headings (P2-QA-01).
- [ ] Owner preview link sent. Owner visual sign-off recorded in `.swarm/decisions/G2.md` (this replaces the plan's "mockup sign-off" step; see §8 C-10).

**G3: Launch gate**
- [ ] Every open flag in `docs/flags-register.md` is either resolved or marked "OK to launch with" by the owner. `npm run build:strict` output (the open-flag list) is attached to `G3.md`. A clean pass is **not** required, because we launch with flags (see §9).
- [ ] Every item in the §5 avoid-list audit is ✅, or waived in writing by the owner.
- [ ] Human screen-reader pass done (NVDA + Firefox, VoiceOver + iOS Safari) using `.swarm/reports/P3-AUD-02-sr-script.md`.
- [ ] Lighthouse mobile ≥ 95 ×4 on the production URL. A slow-4G throttle run finishes LCP ≤ 2.5 s on Home.
- [ ] `verify:links` has 0 broken links (bot-blocked hosts are on the allow-list and were checked by hand).
- [ ] Netlify form notifications go to the owner's address. Analytics configured. Search Console verified and sitemap submitted.
- [ ] Owner final sign-off. Then `swarm/p3` → `main` and production deploy.

---

## 1. Shared foundation (contracts)

Built in P1 Wave 0 by the FND tasks. Everything in this section is **frozen at tag `contracts-v1`**. Names, Props, IDs, and field names don't change without a contract change request (§6.6). P2-DS-01 may change token **values** but not token **names**.

### 1.1 Design tokens: `src/styles/tokens.css`
All contrast ratios were computed for this doc (WCAG relative luminance).

```css
:root {
  /* Brand colors (plan §4). Values locked. */
  --color-navy:     #0B2A5B; /* 14.03:1 on paper, 12.85:1 on mist */
  --color-gold:     #C8962A; /* 2.67:1 on paper ✗, 2.45:1 on mist ✗, 5.25:1 with navy ✓ */
  --color-gold-ink: #8C6519; /* 5.26:1 on paper, 4.82:1 on mist: the only gold-colored text on light bg */
  --color-paper:    #FFFFFF;
  --color-mist:     #F3F5F8;
  --color-ink-soft: #3D4F6E; /* 8.26:1 on paper, 7.56:1 on mist, 1.7:1 on navy ✗ */
  /* Added by this doc (needed for form states; plan §4 has none). GUESS values, a11y-checked. */
  --color-error:    #A4161A; /* 7.75:1 on paper */
  --color-success:  #1E6B3A; /* 6.52:1 on paper */

  /* Semantic aliases. Components use ONLY these. */
  --text: var(--color-navy);            --text-soft: var(--color-ink-soft);
  --bg: var(--color-paper);             --bg-alt: var(--color-mist);
  --bg-inverse: var(--color-navy);      --text-inverse: var(--color-paper);
  --accent: var(--color-gold);          /* fills, rules, strokes; text only on navy */
  --accent-text: var(--color-gold-ink); /* gold-looking text on light bg */
  --border: var(--color-ink-soft);      /* input borders: 8.26:1, passes 1.4.11 */
  --focus-light: var(--color-navy);     --focus-dark: var(--color-gold);
  --error: var(--color-error);          --success: var(--color-success);

  /* Type */
  --font-display: "League Spartan Variable", "League Spartan", system-ui, sans-serif;
  --font-body: "Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", system-ui, sans-serif;
  --step--1: 1rem;                                       /* 16px: the floor. Captions, legal. */
  --step-0:  1.125rem;                                   /* 18px body */
  --step-1:  clamp(1.25rem, 1.18rem + 0.35vw, 1.5rem);   /* 20→24 lead text, h3 */
  --step-2:  clamp(1.5rem, 1.36rem + 0.7vw, 2rem);       /* 24→32 h2 */
  --step-3:  clamp(1.875rem, 1.6rem + 1.4vw, 2.75rem);   /* 30→44 inner-page h1 */
  --step-4:  clamp(2.25rem, 1.8rem + 2.25vw, 3.5rem);    /* 36→56 Home h1, callout */
  --leading-body: 1.6;  --leading-heading: 1.15;  --measure: 68ch;
  --weight-regular: 400; --weight-bold: 700;

  /* Space (rem, so it scales with user font size) */
  --space-3xs: 0.25rem; --space-2xs: 0.5rem; --space-xs: 0.75rem; --space-s: 1rem;
  --space-m: 1.5rem;    --space-l: 2rem;     --space-xl: 3rem;    --space-2xl: 4rem; --space-3xl: 6rem;
  --section-pad: clamp(var(--space-xl), 6vw, var(--space-3xl));

  /* Shape and layout */
  --radius-s: 0.25rem;  --radius-m: 0.5rem;
  --container-max: 72rem; --container-pad: clamp(1rem, 4vw, 2rem);
  --header-h: 4rem;     --cta-bar-h: 4.5rem;
  --rule-w: 4px;        /* gold left rule on FocusAreaItem, callout rule */
  --focus-w: 3px;       --focus-offset: 2px;
  --tap-min: 44px;

  /* Motion. Only used by the items in §4.2. */
  --dur-fast: 150ms;    --dur-path: 1200ms;   --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);

  /* Stacking */
  --z-ctabar: 90; --z-header: 100; --z-menu: 110;
}
```

**Breakpoints** (CSS variables can't be used in media queries, so these exact literals are the contract):
| Name | Query | What changes |
|---|---|---|
| `sm` | `(min-width: 30em)` | Two-up highlight tiles |
| `md` | `(min-width: 48em)` | Two-column layouts. Mobile CTA bar hidden at and above this width. |
| `lg` | `(min-width: 64em)` | Full horizontal nav. Menu button hidden. |
| `xl` | `(min-width: 80em)` | Max container width reached |

**Gold rules (lint-checked by `verify:dist` where possible):**
1. Gold is never text color on `--bg` or `--bg-alt`. Use `--accent-text`.
2. Gold as a meaningful non-text indicator (focus ring, input border, active state) is allowed only on navy. Decorative gold (path, rules) is fine anywhere.
3. Gold **fill** is reserved for the Donate button. Rules and strokes may be gold.
4. Text on a gold fill is always navy (5.25:1).

### 1.2 Layout shell: `src/layouts/BaseLayout.astro`
```ts
interface Props {
  routeId: RouteId;                 // drives aria-current, canonical, MobileCTABar visibility
  seo: SeoEntry;                    // { title: string; description: string; titleExact?: boolean; ogImage?: string }
  noindex?: boolean;                // thanks, 404; forced true on every non-production build
  jsonLd?: Record<string, unknown>[]; // page-specific schema; NGO schema is always added
}
// slots: default → inside <main>; "head" → extra <head> tags
```
Render order (frozen):
```
<html lang="en">
 <head> meta charset/viewport · <SEO …/> · <JsonLd …/> · font preload (body font only) ·
        tokens.css → base.css → layout.css → fonts.css · <noscript><style> nav fallback </style></noscript> · <slot name="head"/>
 <body>
   <a class="skip-link" href="#main">{site.a11y.skipLink}</a>   ← first focusable element
   <PreviewNotice/>                                               ← renders nothing in production
   <Header current={routeId}/>
   <main id="main" tabindex="-1"><slot/></main>
   <Footer/>
   <MobileCTABar current={routeId}/>                              ← stub renders nothing until P2
 </body>
</html>
```
- `html { scroll-padding-top: calc(var(--header-h) + var(--space-s)); }`. Below 48em, also `scroll-padding-bottom: var(--cta-bar-h)`. This handles WCAG 2.4.11 and the hash targets (R-INV-6).
- No-JS: the nav is collapsed only by the `.js-menu` behavior. A `<noscript>` style shows the full nav list and hides the menu button. No inline script is needed, so the CSP can be `script-src 'self'`.
- Dev-only component gallery: `src/integrations/feature-routes.ts` injects `/dev/components/` when `command === 'dev'` or `SS_GALLERY=1`. It renders `src/dev/Gallery.astro`, which globs `src/dev/fixtures/*.astro`. Each component task owns its own fixture file. Production builds never include the gallery.

### 1.3 Config contracts
**`src/config/features.ts`** (FND-02). Values are the plan §5 defaults:
```ts
export const features = {
  resources: false, news: false, events: false, reports: false,
  donations: false, irsApproved: false,
} as const satisfies Record<string, boolean>;
export type PageFlag = 'resources' | 'news' | 'events' | 'reports';
```

**`src/config/routes.ts`** (FND-02). The single source for nav, footer, sitemap, and gating:
```ts
export type RouteId = 'home'|'about'|'approach'|'why'|'involved'|'contact'|'privacy'|'thanks'|'notfound'
                    | 'resources'|'news'|'events'|'reports';
export interface RouteDef {
  id: RouteId; path: string;               // trailing slash, e.g. '/about/'; notfound = '/404'
  navLabel?: string;                       // owner() for the 6 owner nav items
  inNav: boolean; inFooter: boolean; indexable: boolean;
  flag?: PageFlag; entrypoint?: string;    // future pages only: './src/future/<id>.astro'
}
export const routes: readonly RouteDef[];
export function isEnabled(id: RouteId): boolean;          // false when its flag is off
export function href(id: RouteId, hash?: string): string; // THROWS at build if the route is disabled
export const navRoutes: RouteDef[];     // enabled && inNav, in owner order
export const footerRoutes: RouteDef[];  // enabled && inFooter
export function sitemapFilter(url: string): boolean;      // used by @astrojs/sitemap in astro.config.ts
```
| id | path | navLabel | inNav | inFooter | indexable | flag |
|---|---|---|---|---|---|---|
| home | `/` | owner "Home" | ✓ | ✓ | ✓ | |
| about | `/about/` | owner "About" | ✓ | ✓ | ✓ | |
| approach | `/approach/` | owner "Our Approach" | ✓ | ✓ | ✓ | |
| why | `/why-it-matters/` | owner "Why It Matters" | ✓ | ✓ | ✓ | |
| involved | `/get-involved/` | owner "Get Involved" | ✓ | ✓ | ✓ | |
| contact | `/contact/` | owner "Contact" | ✓ | ✓ | ✓ | |
| privacy | `/privacy/` | ui "Privacy" | | ✓ | ✓ | |
| thanks | `/thanks/` | | | | ✗ | |
| notfound | `/404` | | | | ✗ | |
| resources | `/resources/` | pending "Resources" | | ✓ | ✓ | resources |
| news | `/news/` | pending "News" | | ✓ | ✓ | news |
| events | `/events/` | pending "Events" | | ✓ | ✓ | events |
| reports | `/reports/` | pending "Reports and financials" | | ✓ | ✓ | reports |

**How a flag removes a page.** There are four layers, each enforced:
1. **Build.** Future pages live in `src/future/`, not `src/pages/`, so Astro never routes them by file. `src/integrations/feature-routes.ts` runs in `astro:config:setup` and calls `injectRoute({ pattern, entrypoint })` only for routes whose flag is true. No flag means no route and no HTML file.
2. **Links.** All internal links go through `href(id)`, which throws `Route "<id>" is disabled by features.<flag>` during the build. A stray link fails the build instead of shipping a 404.
3. **Nav, footer, and sitemap.** These are derived from `navRoutes`, `footerRoutes`, and `sitemapFilter`. All three read `isEnabled`.
4. **Proof.** `scripts/check-flags.mjs` (`npm run verify:flags`) asserts that `dist/<path>/index.html` is absent, that no `href="/<path>` appears in any `dist/**/*.html`, and that no `<loc>` in the sitemap contains the path, for each disabled flag.

**`src/lib/links.ts`** (FND-02). The Donate reroute:
```ts
export function donateHref(): string;     // donations ? integrations.donation.url : href('involved','donate')
                                          // throws if donations && !integrations.donation.url
export function donateIsExternal(): boolean; // === features.donations
```
Every Donate control (Header, MobileCTABar, Why It Matters CTA, `#donate` section) calls `donateHref()`. Nobody hard-codes a donate URL.

**`src/config/integrations.ts`** (FND-02). Each off-site dependency sits behind one value:
```ts
export const integrations = {
  riskTest:   { url: 'https://www.cdc.gov/prediabetes/risktest/index.html', provider: 'CDC' }, // DN-15
  dppLocator: { url: 'https://dprp.cdc.gov/Registry', provider: 'CDC' },
  forms:      { provider: 'netlify' as const, successPath: '/thanks/' },
  email:      { provider: 'netlify' as 'netlify'|'mailchimp'|'buttondown', actionUrl: '' },     // DN-16
  donation:   { platform: null as null|'zeffy'|'givebutter'|'paypal-giving-fund', url: '' },  // DN-10
  analytics:  { provider: null as null|'cloudflare'|'plausible', token: '' },                // DN-17
} as const;
```

**`src/lib/env.ts`** (FND-02):
```ts
export const IS_PRODUCTION: boolean; // process.env.CONTEXT === 'production'
export const STRICT: boolean;        // process.env.SS_STRICT === '1' only. A launch-readiness REPORT mode, never used by Netlify production (§9).
export const SITE_URL: string;       // process.env.SITE_URL ?? 'https://steady-strides.netlify.app' (GUESS preview default)
```
**`src/lib/launch.ts`** (FND-02): `requireAtLaunch(value, flag: FlagId): value`. When the value is empty, it records the flag in `missingAtLaunch` (shown by `PreviewNotice` on previews) and returns the empty value, so the caller hides the element. Under STRICT (report mode) it throws instead, listing every missing flag. Production builds never fail on owner content (§9).

### 1.4 Component inventory (Props frozen at `contracts-v1`)
Rules for every component:
- One component per file in `src/components/`.
- Typed `Props` export. No copy literals: all text comes from props or from `site.ts`/`forms.ts`.
- An optional `class` prop is passed to the outer element for **layout only** (grid placement, margins). Callers never restyle component internals.
- Each component task owns `src/dev/fixtures/<Name>.astro`, which shows every variant and state in the gallery.

| Component | Props (TS) | Variants / states | A11y notes | P1 task / P2 task |
|---|---|---|---|---|
| **Header** | `{ current: RouteId }` | desktop (≥64em) horizontal nav + Donate; mobile: logo + "Menu" button + disclosure panel (nav + Donate); menu open/closed | `<header>`; `<nav aria-label={site.a11y.mainNav}>`; logo link alt `site.a11y.logoHome` ("Steady Strides home"); `aria-current="page"`; button `aria-expanded`/`aria-controls`, visible **text** "Menu"/"Close" (not icon-only); Escape closes and returns focus; no focus trap (disclosure, not modal); sticky, height `--header-h` | P1-SHL-01 / P2-CMP-01 |
| **MobileCTABar** | `{ current: RouteId }` | hidden ≥48em; hidden when `current ∈ {involved, contact, thanks}`; hidden when `body:has(:is(input,select,textarea):focus)`; two buttons: owner "Get Involved" (secondary-on-light) and owner "Donate" (donate) | `<nav aria-label={site.a11y.quickActions}>`; does not cover focused content (scroll-padding-bottom); safe-area inset padding | stub in P1 (renders nothing) / P2-CMP-01 |
| **Footer** | `{}` | — | `<footer>`; `<nav aria-label={site.a11y.footerNav}>`; social links via ExternalLink with network names as text for screen readers; legal line and disclaimer at `--step--1` (16px, never smaller) | P1-SHL-02 / P2-CMP-02 |
| **HealthDisclaimer** | `{ variant: 'full' \| 'inline'; text?: string }` | full = owner disclaimer (`site.disclaimer`); inline = short `text` prop | `full` renders `<p class="disclaimer">` with no landmark; `inline` is referenced by `aria-describedby` from its HealthAction | P1-SHL-02 / P2-CMP-02 |
| **Button** | `{ href?: string; type?: 'button'\|'submit'; variant: 'primary'\|'secondary'\|'donate'; tone?: 'light'\|'dark'; size?: 'm'\|'l'; external?: boolean; disabled?: boolean; busy?: boolean; id?: string; class?: string }` + default slot (label) | primary: light = navy fill/white text, dark = white fill/navy text; secondary: light = 2px navy outline, dark = 2px white outline; donate: gold fill/navy text (allowed only in Header, MobileCTABar, `#donate` when donations on); states: hover (darken 10% via `color-mix`, underline none), focus-visible ring, active, disabled (`aria-disabled`), busy (`aria-busy`, label from caller) | renders `<a>` if `href`, else `<button>`; min 44×44; `external` → delegates icon + sr text to ExternalLink rules; never a "→" glyph; label must be a specific verb (no "Submit", "Click here", bare "Learn more") | P1-PRM-01 / P2-CMP-03 |
| **Section** | `{ id?: string; tone?: 'paper'\|'mist'\|'navy'; width?: 'prose'\|'wide'; heading?: string; headingLevel?: 2\|3; headingVisuallyHidden?: boolean; class?: string }` + slot | tones set `--bg`/`--text` locally (navy tone flips focus to gold); prose = max `--measure`; wide = `--container-max` | `<section>` with `aria-labelledby` to its heading if `heading` given; `scroll-margin-top` via html scroll-padding | P1-PRM-01 / P2-CMP-03 |
| **ExternalLink** | `{ href: string; newTab?: boolean /* default true */; class?: string }` + slot | inline text link; with icon when newTab | throws if `href` is not absolute `https:`/`mailto:`/`tel:`; newTab → `target="_blank" rel="noopener"` + `<Icon name="external"/>` + visually hidden `site.a11y.newTab` "(opens in a new tab)"; `mailto:`/`tel:` never newTab | P1-PRM-02 / P2-CMP-03 |
| **Icon** | `{ name: IconName; size?: 's'\|'m'\|'l'; label?: string }` | inline SVG, `currentColor`, 1.5px stroke line style (P2 may refine) | decorative by default (`aria-hidden="true" focusable="false"`); with `label` → `role="img" aria-label` | P1-PRM-02 / P2-CMP-04 |
| **Img** | `{ src: ImageMetadata; alt: string; sizes: string; widths?: number[]; loading?: 'lazy'\|'eager'; fetchpriority?: 'high'\|'auto'; aspect?: '3/2'\|'4/3'\|'1/1'\|'16/9'; credit?: string; class?: string }` | `<Picture formats={['avif','webp']}>`; lazy by default; `credit` → `<figure>` + `<figcaption>` | `alt` is a required prop (TS); `alt=""` allowed only when the caller passes it explicitly; width/height always set (CLS 0) | P1-PRM-02 / P2-CMP-04 |

`IconName` (frozen union): `'education' | 'prevention' | 'mobility' | 'prevention-first' | 'literacy' | 'nutrition' | 'whole-health' | 'community' | 'culture' | 'external' | 'menu' | 'close' | 'mail' | 'phone' | 'location' | 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'x' | 'check' | 'alert' | 'calendar'`. P1 uses simple line glyphs (Lucide, ISC license, inlined, no package). P2-CMP-04 delivers the final set.

| Component | Props (TS) | Variants / states | A11y notes | P1 task / P2 task |
|---|---|---|---|---|
| **HighlightTile** | `{ icon: IconName; title: string; body: string; headingLevel?: 3 }` | — (not a link, not a card with a shadow) | renders `<li>` with icon (decorative), `h3`, `p` | P1-BLK-01 / P2-CMP-05 |
| **HighlightList** | `{ items: HighlightTileProps[]; class?: string }` | 1-up <30em, 3-up ≥48em | `<ul role="list">` | P1-BLK-01 / P2-CMP-05 |
| **FocusAreaItem** | `{ icon: IconName; title: string; body: string; headingLevel?: 3 }` | gold left rule (`--rule-w`) in P2 | `<li>`; `h3` title; no numbers | P1-BLK-01 / P2-CMP-05 |
| **FocusAreaList** | `{ items: FocusAreaItemProps[]; class?: string }` | 1 col <48em, 2 col ≥48em | `<ul role="list">` | P1-BLK-01 / P2-CMP-05 |
| **CalloutBanner** | `{ text: string; tone?: 'navy'; cta?: { label: string; href: string } }` | navy band, gold rule, `--step-3` text | `<div class="callout"><p>`: no landmark, no fake quote marks | P1-BLK-01 / P2-CMP-05 |
| **HealthAction** | `{ label: string; href: string; provider: string; description?: string; disclaimer: string; id: string }` | button-styled ExternalLink (secondary) + description + inline disclaimer | link `aria-describedby="{id}-disclaimer"`; provider named in visible text ("from the CDC"); always newTab | P1-BLK-02 / P2-CMP-05 |
| **TeamMember** | `{ name: string; title: string; bio: string; photo?: ImageMetadata; photoAlt?: string }` | with or without photo; **no silhouette avatars** when the photo is missing | `<li>`; `h3` name; photo `alt` = `photoAlt ?? name` | P1-BLK-02 / P2-CMP-05 |
| **FormField** | `{ field: FieldSchema; idPrefix: string; value?: string }` | text, email, tel, textarea, select; states: default, focus, invalid, disabled | visible `<label for>`; optional fields get `forms.ui.optional` "(optional)" suffix in the label; required → `required` + `aria-required`; hint `<p id="…-hint">`; error `<p id="…-error" hidden>` with alert icon + text; `aria-describedby` = hint + error; `aria-invalid` toggled; `autocomplete` from schema; select prefill via `field.prefillParam` | P1-FRM-01 / P2-CMP-06 |
| **Form** | `{ schema: FormSchema; idPrefix: string; headingId?: string }` | idle · invalid · sending · success · error | `<form name={schema.name} method="POST" action="/thanks/?form={name}" data-netlify="true" netlify-honeypot="bot-field">`; hidden `form-name`; honeypot `<p hidden><label>Don't fill this out: <input name="bot-field"></label></p>`; error summary `<div role="alert" tabindex="-1">` focused on invalid submit, listing links to fields; status `<div role="status" aria-live="polite">`; success replaces the form and moves focus to the success heading; privacy link beside the submit button; JS adds `novalidate` (native validation remains for no-JS) | P1-FRM-01 / P2-CMP-06 |
| **EmailSignup** | `{ idPrefix: string; heading?: string; headingLevel?: 2\|3; body?: string; layout?: 'inline'\|'stacked' }` | provider adapter: netlify → Form `newsletter`; mailchimp → posts to `integrations.email.actionUrl` with field `EMAIL`; buttondown → `email`; all share `forms.newsletter` copy | same as Form; one email field + button "Join the list" | P1-FRM-02 / P2-CMP-06 |
| **Claim** | `{ claim: ClaimEntry; index: CitationIndex }` | verified → text + Citation; not verified on dev/preview → text wrapped in `<mark class="unsourced">` + visible "Unsourced claim · OWNER-01" badge; not verified on **production → renders nothing** (the sentence is left out); not verified + STRICT report → **throws** | the badge is real text (not color only) | P1-CIT-01 / P2-CMP-07 |
| **ContentSlot** | `{ flag: FlagId; kind: 'photo' \| 'text' \| 'card'; label: string; aspect?: '3/2'\|'4/3'\|'1/1'; class?: string }` | dev/preview → dashed box (`--border`, 2px dashed) with "{kind} needed · {flag} · {label}" and the correct aspect ratio, so layouts are reviewed with the space reserved; **production → renders nothing** | real text, `role="note"`; never focusable | P1-BLK-02 / P2-CMP-05 |
| **Citation** | `{ sourceIds: SourceId[]; index: CitationIndex; claimId: ClaimId }` | `<sup>` numbered links `[1]`, `[1, 3]` | link text is the number; `aria-label="Source 1: {publisher}"`; `id="cite-{claimId}-{n}"` for back-links | P1-CIT-01 / P2-CMP-07 |
| **SourceList** | `{ index: CitationIndex; headingId: string }` | `<ol>` in citation order; each item: publisher, title, year, ExternalLink, back-link "Back to text" | each `<li id="source-{sourceId}">` | P1-CIT-01 / P2-CMP-07 |
| **SEO** | `{ seo: SeoEntry; canonicalPath: string; noindex: boolean }` | — | title, description, canonical, OG and Twitter tags, `robots` meta | P1-SEO-01 |
| **JsonLd** | `{ data: Record<string, unknown>[] }` | — | `JSON.stringify` with `<` escaped as `\u003c` | P1-SEO-01 |
| **PreviewNotice** | `{}` | non-production only: a slim bar "Preview build · Missing owner content: …" listing `missingAtLaunch` and unsourced claims | `role="note"`; renders **nothing** when `IS_PRODUCTION` | P1-FLG-01 |
| **PathSegment** | `{ variant: 'hero'\|'to-left'\|'to-right'\|'end'; class?: string }` | see §4.1 | `aria-hidden="true"`, `focusable="false"` | stub in P1 (renders nothing) / P2-PTH-01 |

**Adding a component.** A page task that needs one not listed here returns `DECISION NEEDED: new component <Name> because <reason>`. The Integrator adds it to this table and creates a task before anyone builds it.

### 1.5 Content contracts
**Provenance helpers: `src/content/helpers.ts`** (FND-01). Each helper returns the plain string and records it, so components stay simple and tests can audit everything.
```ts
export function owner(s: string): string;                 // verbatim from the brief; checked by tests/copy.test.ts
export function ui(s: string): string;                    // interface microcopy we wrote; reading level ≤ 8
export function pending(s: string, dn?: `DN-${number}`): string; // non-owner prose needing owner approval; blocks G3
export function approved(s: string, dn: `DN-${number}`): string; // owner-approved non-brief text; dn must be resolved
export const registry: { owner: Set<string>; ui: Set<string>; pending: Map<string, string|undefined>; approved: Map<string,string> };
```
The verbatim check normalizes the brief this way: strip `**` and `*`, collapse whitespace, keep punctuation, quotes, and casing exactly. Then `brief.includes(s)` must hold for every `owner()` string.

**Global copy: `src/content/site.ts`** (FND-04):
```ts
export const site = {
  name: 'Steady Strides',
  tagline: owner('Education. Prevention. Mobility.'),
  seo: { homeTitle: owner('Steady Strides | Diabetes Prevention & Education in Ohio'),
         defaultDescription: owner('Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities.'),
         titleSuffix: ' | Steady Strides' },
  footer: { mission: owner('Empowering underserved Ohio communities to manage diabetes and prevent avoidable complications.'),
            legal: owner('All rights reserved. Steady Strides is a nonprofit organization based in Ohio.'),
            copyrightYear: new Date().getFullYear() /* DN-14; renders "© {year} Steady Strides." before legal */ },
  disclaimer: owner('The information on this website is for education only and is not a substitute for professional medical advice, diagnosis, or treatment. Always talk with your doctor or another qualified health provider about your health.'),
  contact: { email: null as string|null /* OWNER-02 */, phone: null as string|null,
             location: owner('Columbus, Ohio'), mailingAddress: null as string|null,
             labels: { email: owner('Email'), phone: owner('Phone'), location: owner('Location'), social: owner('Social media') } },
  socials: [] as { network: 'facebook'|'instagram'|'linkedin'|'youtube'|'x'; url: string; label: string }[], // DN-09
  ein: null as string|null,  // DN-10; shown only when features.irsApproved
  donationNote: owner('Steady Strides is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law.'),
  einLabel: owner('EIN:'),
  cta: { getInvolved: owner('Get Involved'), donate: owner('Donate'), contact: owner('Contact') },
  a11y: { skipLink: ui('Skip to main content'), mainNav: ui('Main'), footerNav: ui('Footer'), quickActions: ui('Quick actions'),
          menu: ui('Menu'), close: ui('Close'), newTab: ui('(opens in a new tab)'), logoHome: ui('Steady Strides home'),
          onThisPage: ui('On this page') },
} as const;
```

**Page content: `src/content/pages/<page>.ts`.** Each page lane owns its file. The interfaces live in `src/content/types.ts` (FND-03), and the field names follow the §2 outlines one-to-one. Example:
```ts
export interface HomeContent {
  seo: SeoEntry;
  hero: { headline: string; sub: string; primary: Cta; secondary: Cta; image: PhotoKey | null };
  whoWeAre: { heading: string; body: string };
  highlights: { icon: IconName; title: string; body: string }[];   // exactly 3
  callout: string;
  riskCheck: { heading: string; body: string; action: HealthActionContent };
  joinUs: { heading: string; body: string; cta: Cta; links: Cta[]; signup: { heading: string; body: string } };
}
export interface Cta { label: string; href: string }   // href always built with href()/donateHref()
```
`AboutContent`, `ApproachContent`, `WhyContent`, `InvolvedContent`, `ContactContent`, `PrivacyContent`, `NotFoundContent`, and `ThanksContent` follow the same pattern from §2.2–§2.9. FND-03 writes all of them.

**Photo registry: `src/assets/photos/index.ts`** (FND-04 creates it with every key set to `null`; P3-CNT-05 fills it in). Content refers to `PhotoKey` strings and never imports image files directly:
```ts
export type PhotoKey = 'homeHero' | 'homeJoin' | 'aboutStory' | 'approachHero' | 'involvedVolunteer' | 'involvedPartner';
export const photos: Record<PhotoKey, { src: ImageMetadata; alt: string; credit: string } | null>;
export const teamPhotos: Record<string, ImageMetadata>; // keyed by a team member slug
```
**Brand registry: `src/assets/brand/index.ts`** (FND-04): exports `logoFull`, `logoMark`, `logoReversed` (`null` until DN-01) as `ImageMetadata`. Header and Footer import only from here, so swapping in the owner's SVG later is a one-file change.

**Forms: `src/content/forms.ts`** (FND-04). Field names are frozen because Netlify stores submissions by name. The full schemas are in §3.2.

**Shared types: `src/content/types.ts`** (FND-03) holds every cross-lane type: `SeoEntry`, `Cta`, `IconName`, `FieldSchema`, `FormSchema`, `Source`, `SourceId`, `ClaimId`, `ClaimEntry`, `CitationIndex`, `PhotoKey`, `EventItem`, `TeamMemberProps`, and the per-page content interfaces. `RouteId` and `PageFlag` stay in `src/config/`.

**Sources: `src/content/sources.ts`** (stub by FND-04, owned by CIT-01). Source IDs and claim IDs are in §3.5.

---

## 2. Per-page specs

Legend for the **Prov** column: **O** = `owner()` verbatim · **U** = `ui()` · **P** = `pending()`, needs owner approval · **—** = no copy.
The section anchors (`#…`) are frozen. "P1" is the functionality scope, "P2" the visual scope. P2 never changes copy or structure order.

Verification shared by every page (`V-PAGE`): `npm run build && npm run check && npm test && npm run verify:dist && npm run verify:flags && npm run verify:a11y`, then load the page in `npm run dev` at 375px and 1280px and tab through it once.

### 2.1 Home: `/` · `src/pages/index.astro` · `src/content/pages/home.ts`
**Purpose:** answer "who is this and is it for me?" in one screen, then give every visitor type a next step. **Primary visitor:** resident. Secondary: everyone.

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Hero | Section(paper), `h1`, `p`, Button primary + secondary, Img (only if `photos.homeHero`), PathSegment `hero` (P2) | **H1:** Steady Strides towards healthier communities.<br>**Sub:** Steady Strides brings diabetes prevention and management education directly to underserved communities across Ohio.<br>**Primary:** "Get in touch" → `/contact/?interest=programs` (DN-03)<br>**Secondary:** "Get Involved" → `/get-involved/` | O · O · U · O |
| 2 | Who we are `#who-we-are` | Section(paper, prose, h2) | **H2:** Who We Are<br>**Body:** Steady Strides is an Ohio nonprofit that empowers underserved communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care. We meet people where they are, with practical, culturally respectful support they can use in everyday life. | O |
| 3 | Highlights (inside #who-we-are, so the h3s nest under "Who We Are") | HighlightList ×3 | **Education** (icon `education`): Clear, practical lessons on diabetes risk, blood sugar, nutrition, and movement.<br>**Prevention** (`prevention`): Early screening and support to help people prevent or delay type 1 and 2 diabetic complications.<br>**Mobility** (`mobility`): Connecting neighbors to care, resources, and the confidence to keep moving forward. | O |
| 4 | Call-out | CalloutBanner(navy) | Diabetic complications can often be prevented or delayed. It starts with someone showing up in the community to teach, support, and encourage. | O |
| 5 | Check your risk `#check-your-risk` | Section(mist, h2), HealthAction(riskTest) | **H2:** Check your risk<br>**Body:** Answer a few quick questions to learn your risk for prediabetes. It's free and takes about a minute.<br>**Action:** "Take the 1-minute risk test" (from the CDC)<br>**Inline disclaimer:** This isn't a diagnosis. Talk with your doctor about your results. | P (from plan §4) · P · U · P (DN-20) |
| 6 | Join us `#join-us` | Section(paper, h2), Button primary, two text links, EmailSignup(inline, h3) | **H2:** Join us.<br>**Body:** Whether you want to volunteer, partner, or support our work, there is a place for you.<br>**Button:** Get Involved → `/get-involved/`<br>**Links:** Volunteer → `/get-involved/#volunteer` · Partner with us → `/get-involved/#partner`<br>**Signup h3:** Stay connected · **body:** Get updates on programs and events. | O · O · O · O · O |

- **CTAs:** primary = "Get in touch" (resident), secondary = "Get Involved" (supporters). Header Donate is global.
- **Placeholders:** with no hero photo, previews show a dashed `homeHero` ContentSlot (OWNER-08) where the photo goes. On production, the hero is a single column and the PathSegment (P2) is the visual. No stock filler. With no events, nothing on Home mentions dates.
- **SEO:** title "Steady Strides | Diabetes Prevention & Education in Ohio" (`titleExact`, O). Description "Steady Strides is an Ohio nonprofit bringing diabetes prevention and management education to underserved communities." (117 chars, O). H1 = the hero headline. JSON-LD: global `NGO` + `WebSite` (`name`, `url`).
- **Acceptance:** R-HOME-1…8. Exactly one `h1`. Section order exactly as above. The risk-test link opens in a new tab with the icon and sr text, and its disclaimer is referenced by `aria-describedby`. Both Join-us links land on their anchors with the heading visible below the sticky header. The newsletter form posts as `newsletter`.
- **Verify:** `V-PAGE`, plus: `grep -c '<h1' dist/index.html` → 1; open `/#join-us` and check the h2 is not hidden under the header.
- **P1:** all sections, real copy, working links and form, tokens-only styling, single-column flow. **P2:** hero composition with the path, highlight tile layout, navy callout band, risk block on mist, Join-us two-column (links + signup) at ≥48em, path segments between sections 1→2→4→5→6.

### 2.2 About: `/about/` · `about.astro` · `pages/about.ts`
**Purpose:** build trust. Who runs this, what they're for, who they serve. **Primary visitors:** partner, donor/funder.

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Page header | Section, `h1` | About Steady Strides | O |
| 2 | `#mission` | Section(h2) | **Our Mission**: Steady Strides empowers underserved Ohio communities to manage diabetes and prevent avoidable complications through education, outreach, and access to care. | O |
| 3 | `#vision` | Section(h2) | **Our Vision**: We envision Steady Strides as a trusted source of chronic disease education and preventive health resources for communities throughout Ohio, growing beyond diabetes to help close the health gaps facing underserved populations. | O |
| 4 | `#purpose` | Section(h2) | **Our Purpose**: Steady Strides is organized exclusively for charitable and educational purposes. We promote health, wellness, and education among underserved populations in Ohio communities through outreach, health screenings, and disease prevention and management programs. | O |
| 5 | `#who-we-serve` | Section(mist, h2), `ul` | **Who We Serve**: Residents of Appalachian and other underserved areas of Ohio · Low-income residents and families · Communities of color, especially those that are also rural or low-income · Underserved neighborhoods in and around Columbus and Franklin County | O |
| 6 | `#our-story` *(conditional)* | Section(prose, h2), Img (`photos.aboutStory`, optional) | **Our Story** + the owner's 2–4 sentences (`about.story: string \| null`) | O when supplied (added to the brief or `approved()`) |
| 7 | `#our-team` *(conditional)* | Section(h2), `ul` of TeamMember | **Our Team** + `about.team: TeamMemberProps[]` (empty by default) | O / approved |
| 8 | Next steps | cluster of Button secondary ×2 (no heading) | "Partner with us" → `/get-involved/#partner` · "Why It Matters" → `/why-it-matters/` | O · O |

- **CTAs:** primary "Partner with us" (partner path, 2 clicks from Home). Secondary "Why It Matters" (donor path).
- **Placeholders (built now, see §9):** `#our-story` is a finished **story card**: the h2 "Our Story", a text area, the founder name/title line, and the `aboutStory` photo spot. While `story === null`, previews show the card with `ContentSlot` boxes (OWNER-06), and production hides the whole section. `#our-team` is a finished **team grid** of TeamMember cards. While `team` is empty, previews show 3 dashed sample cards (OWNER-07), and production hides the section. The brief's "[Name], [Title], [1 to 2 sentence bio]" text is **never** copied into content.
- **SEO:** title "About Steady Strides" (`titleExact`, O). Description = the mission sentence (156 chars, O). H1 "About Steady Strides". JSON-LD: `AboutPage` with `mainEntity` → the NGO; adds `founder`/`member` `Person` entries only when `team` has entries.
- **Acceptance:** R-ABOUT-1…4. The headings run h1 → h2 with no skips. The Who We Serve list is a real `<ul>`. No placeholder pattern (`\[`, "Name", "Title", "bio") appears in `dist/about/index.html`.
- **Verify:** `V-PAGE`. Then set a test story/team locally (don't commit), build, confirm the sections render, and revert.
- **P1:** all sections, conditional logic. **P2:** Mission/Vision/Purpose as a three-part composition (not three identical cards; see §5), Who We Serve on mist, team grid, story with a pull-out photo.

### 2.3 Our Approach: `/approach/` · `approach.astro` · `pages/approach.ts`
**Purpose:** "what would I actually get?" Programs, focus areas, and tools that work today. **Primary visitor:** resident. Secondary: partner.

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Page header | Section, `h1`, lead `p` | **Our Approach**: Diabetes is shaped by far more than a doctor's visit. Our whole-person approach brings education and support directly into the communities that need them most. | O |
| 2 | `#focus-areas` | Section(h2 visually hidden "Focus areas"), FocusAreaList ×6 | **Prevention-first education** (`prevention-first`): We help residents understand their risk, recognize prediabetes, and take early, achievable steps to prevent or delay diabetes.<br>**Diabetes management literacy** (`literacy`): We teach blood sugar monitoring, medication adherence, and how blood sugar control connects to long-term health.<br>**Nutrition and physical activity** (`nutrition`): We share practical, affordable ways to eat well and move more that fit the realities of each community.<br>**Whole-health support** (`whole-health`): We address complications and related conditions, mental and emotional well-being, and connection to screening, primary care, and community resources.<br>**Community-based delivery** (`community`): We meet people where they are, so no one has to travel to an urban specialty center to get help.<br>**Culturally responsive outreach** (`culture`): We build trust through local partnerships and respectful engagement with communities that have historically been underserved by the healthcare system. | U (hidden h2) · O |
| 3 | `#upcoming` | Section(mist, h2), event `ul` **or** fallback `p` + EmailSignup(h3 omitted) | **Upcoming programs and events**<br>Empty (`events.length === 0`): Programs are coming soon. Sign up below to be the first to hear.<br>With events: list items `{ title, date (ISO → "Saturday, March 6"), town, venue, whatToBring?, signupUrl? }`. When `isEnabled('events')`, add a link to `/events/`. | O · O · owner data |
| 4 | `#check-your-risk` | Section(h2), HealthAction ×2 | **H2:** Tools you can use today<br>**Risk test:** "Take the 1-minute risk test" (CDC), inline: This isn't a diagnosis. Talk with your doctor about your results.<br>**DPP locator:** "Find a CDC-recognized program" (CDC); description: The National Diabetes Prevention Program lists lifestyle change programs, including online options.; inline: For education only. Ask your doctor if a program is right for you. | P · U · P · U · P · P (DN-20) |
| 5 | `#health-information` | HealthDisclaimer `full` (in body, R-APPR-5) | The information on this website is for education only… (full owner disclaimer) | O |
| 6 | Next step | Button primary | "Contact" → `/contact/?interest=programs` | O |

- **CTAs:** primary is the signup in `#upcoming` (0 extra clicks). Secondary "Contact".
- **Placeholders:** events empty → the owner fallback line plus signup. Event items with no `signupUrl` show no button.
- **SEO:** title "Our Approach | Steady Strides". Description = the intro (159 chars, O; ≤160 ✓). H1 "Our Approach". JSON-LD: none beyond global. **Phase 3+:** `Event` JSON-LD per event when events exist.
- **Acceptance:** R-APPR-1…6. The six items have **no numbers** (§5). The disclaimer is present in the body and in the footer. Both HealthActions show an inline disclaimer.
- **Verify:** `V-PAGE`. Add a fake event locally, confirm the list renders, and revert.
- **P1:** all sections. **P2:** two-column focus list with gold left rules and line icons, `#upcoming` band, tool pair layout.

### 2.4 Why It Matters: `/why-it-matters/` · `why-it-matters.astro` · `pages/why.ts`
**Purpose:** show the need with evidence a funder can check. **Primary visitors:** donor/funder, partner. **The highest-risk page** (plan §3).

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Page header | Section, `h1`, lead `p` | **The Need in Ohio**: Diabetes is not distributed equally across Ohio. | O |
| 2 | Opening paragraph | one `<p>` with three inline Claim components | `appalachia-rates-mortality`: Residents of Ohio's Appalachian counties experience diabetes rates well above the state and national average, and they are considerably more likely to die from diabetes than their suburban counterparts.<br>`ohio-mortality-rank-18pct` (**blocked**): Statewide, Ohio's diabetes mortality rate ranks among the worst in the nation and has risen roughly 18% over the past decade.<br>`nine-of-ten-appalachia` (**blocked**): Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia. | O (each claim) |
| 3 | Beyond Appalachia | `p` | These gaps are not limited to Appalachia. Underserved communities around Columbus and in Franklin County face many of the same barriers. | O (no citation required; DN-22) |
| 4 | `#everyday-life` | Section(h2), lead `p`, `ul` | **Health is shaped by everyday life**: For many Ohioans, the risk of developing diabetes, and the ability to manage it, depends on whether: · Fresh, affordable food is nearby · There is a safe place to be physically active · Transportation, insurance, and a consistent primary care provider are within reach · Health information is understandable, trusted, and culturally relevant | O |
| 5 | `#hit-hardest` | Section(mist, h2), `ul` | **Who is hit hardest**: the three owner bullets verbatim (Appalachian…, Low-income…, Communities of color…) | O |
| 6 | `#good-news` | Section(h2) | **The good news**: Type 2 diabetes can often be prevented or delayed, and complications can be reduced, through healthy eating, physical activity, early screening, medication adherence, and ongoing support. These changes work best when someone in the community teaches, models, and reinforces them. That is where Steady Strides comes in. | O |
| 7 | Call-out | CalloutBanner(navy) | Steady Strides steps in where change is still most possible: before diabetes develops, and early enough to prevent serious complications. | O |
| 8 | Next steps | Button primary + Button secondary | "Get Involved" → `/get-involved/` · "Donate" → `donateHref()` (secondary style, **not** gold) | O · O |
| 9 | `#sources` | Section(h2), SourceList | **Sources** + an ordered list of every cited source | O |

- **CTAs:** primary "Get Involved". Secondary "Donate" (donor path, 3 clicks from Home via About).
- **Placeholders:** blocked or unverified claims → the dev/preview badge ("Unsourced claim · OWNER-01"). **Production → the sentence is left out** and its sources drop from the list. If the owner approves the plan §3 replacements, they enter as `approved(text, 'DN-02')` claims. Agents never write or swap statistic text. Known side effect: if all three are hidden, "These gaps are not limited to Appalachia…" has nothing before it (AGENT-02).
- **SEO:** title "The Need in Ohio | Steady Strides". Description (P, DN-24): "Diabetes is not distributed equally across Ohio. See who is hit hardest, what shapes the risk, and how prevention helps." (120 chars). H1 "The Need in Ohio". JSON-LD: a `WebPage` node with one `citation` entry per verified source URL.
- **Acceptance:** R-WHY-1…6, X-CITE-1…4. `npm run build:strict` (report) fails and names the claim IDs. The preview build shows 3 badges. `CONTEXT=production npm run build` succeeds, contains none of the 3 sentences, and has no badge markup. Every footnote number links to `#source-<id>`, and every source links back.
- **Verify:** `V-PAGE`. `SS_STRICT=1 npm run build` → non-zero exit with the claim IDs in stderr. `CONTEXT=production npm run build && ! grep -q "roughly 18%" dist/why-it-matters/index.html`. `npm test -- citations`.
- **P1:** citations, strict guard, all copy. **P2:** readable long-form layout (prose width, lists as styled blocks), footnote styling, Sources list typography.

### 2.5 Get Involved: `/get-involved/` · `get-involved.astro` · `pages/involved.ts`
**Purpose:** every supporter conversion in one place. **Primary visitors:** volunteer, partner, donor.

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Page header | Section, `h1`, lead `p`, on-page jump nav | **Get Involved**: Healthier communities are built together. Here is how you can help.<br>Jump nav (`aria-label` "On this page"): Volunteer · Partner with us · Donate · Stay connected | O · U (label) · O |
| 2 | `#volunteer` | Section(h2), `p`, Form `volunteer` | **Volunteer**: Share your time and skills at community events and education sessions. | O |
| 3 | `#partner` | Section(mist, h2), `p`, Form `partner` | **Partner with us**: Churches, clinics, schools, food pantries, and community organizations let's bring programs to your neighbors. *(verbatim, including the missing punctuation; DN-12)* | O |
| 4 | `#donate` | Section(h2), `p`, then state block | **Donate**: Your gift supports community education and outreach across Ohio.<br>`donations:false` → `p`: Online giving is coming soon. Join our email list to hear when it opens. + link "Join the email list" → `#stay-connected`<br>`donations:true` → Button `donate` "Donate" → `donateHref()` (ExternalLink rules)<br>`irsApproved:true` → `p`: Steady Strides is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law. EIN: {site.ein} | O · P (DN-20) · U · O · O |
| 5 | `#stay-connected` | Section(navy or mist, h2), `p`, EmailSignup (no inner heading) | **Stay connected**: Get updates on programs and events. | O |

- **CTAs:** each section is its own conversion. The page hides the MobileCTABar (P2).
- **Placeholders:** volunteer role cards ("Good fit if…", plan §2) have a reserved slot: a dashed ContentSlot on previews (OWNER-15), hidden live until the owner supplies roles. Photo slots `involvedVolunteer` and `involvedPartner` (OWNER-08) work the same way. EIN shows only with `irsApproved`, and an empty EIN fails the build.
- **SEO:** title "Get Involved | Steady Strides". Description = the intro (67 chars, O). H1 "Get Involved". JSON-LD: none beyond global. Add a `DonateAction` on the NGO only when `donations` is true.
- **Acceptance:** R-INV-1…6, X-FLAG-3…6. With `irsApproved:false`, `grep -E '501\(c\)\(3\)|tax-deductible|EIN' dist/get-involved/index.html` finds nothing. Hash links land with the heading visible.
- **Verify:** `V-PAGE`. Flip `donations`/`irsApproved` locally, rebuild, check all three `#donate` states, and revert.
- **P1:** all sections, three forms working. **P2:** section rhythm (alternating tones), forms two-column at ≥64em (copy left, form right), jump nav styling.

### 2.6 Contact: `/contact/` · `contact.astro` · `pages/contact.ts`
**Purpose:** the catch-all conversion. **Primary visitor:** resident. Also partners and anyone unsure where to go.

| # | Section (anchor) | Components | Copy | Prov |
|---|---|---|---|---|
| 1 | Page header | Section, `h1`, lead `p` | **Contact Us**: Questions, ideas, or want to bring Steady Strides to your community? We'd love to hear from you. | O |
| 2 | `#message` | Section(h2), Form `contact` | **H2:** Send us a message · fields per §3.2 | U · O labels |
| 3 | `#details` | Section(mist, h2), `dl` | **H2:** Other ways to reach us<br>Email: `mailto:` link (dashed slot on preview, hidden live if null) · Phone: `tel:` (same) · Location: Columbus, Ohio (+ mailing address if set) · Social media: ExternalLinks (dashed slot on preview, hidden live if none) | U · O labels · O |

- **CTAs:** the form ("Send message"). `?interest=` prefill (R-CON-3) makes deep links like `/contact/?interest=programs` land preselected.
- **Placeholders:** each missing detail row is a dashed ContentSlot on previews (OWNER-02/03/04) and hidden live. With email null, the error copy drops the "email us at" clause (§3.2). Tracked as OWNER-02. It never fails a production build.
- **SEO:** title "Contact Us | Steady Strides". Description = the intro (96 chars, O). H1 "Contact Us". JSON-LD: `ContactPage`. NGO `contactPoint` gets the email once it's set.
- **Acceptance:** R-CON-1…4, X-FORM-1…9. The dropdown has the five owner options plus a "Choose one" empty first option, and it is required.
- **Verify:** `V-PAGE`. Open `/contact/?interest=partnership` → "Partnership" preselected. Submit empty → the error summary gets focus.
- **P1:** form + details. **P2:** two-column at ≥64em (form wider), details card on mist.

### 2.7 Privacy: `/privacy/` · `privacy.astro` · `pages/privacy.ts`
**Purpose:** say plainly what the forms collect. **Primary visitors:** anyone filling out a form, and funders checking legitimacy.
Outline (all **P**, DN-19, plain language, grade ≤ 8):
- **h1** "Privacy"
- What we collect: the fields from each of the 4 forms, listed by form name.
- How we use it: to reply, to coordinate volunteers and partners, and to send updates when you join the list.
- Where it's stored: Netlify, the form host. The newsletter goes to `integrations.email.provider` when set. This text is generated from config, so it stays accurate.
- What we don't do: we don't sell or share your information, and we don't use advertising cookies.
- Health information: "Don't send medical details through our forms. We're not a medical provider."
- Analytics: cookie-free, if `integrations.analytics.provider` is set. Otherwise the paragraph is omitted.
- Your choices: ask us to delete your information (via the contact email, or the contact form while there's no email).
- Last updated: `privacy.updated` (ISO date).

**Must not** claim HIPAA, COPPA, GDPR, or any other legal compliance. **SEO:** title "Privacy | Steady Strides" (U). Description (U): "How Steady Strides handles the information you share through our forms." Indexable. **P1:** full draft. **P2:** prose layout only.

### 2.8 Thanks: `/thanks/` · `thanks.astro` · `pages/thanks.ts`
- **Purpose:** the no-JS success page (Netlify redirects here).
- `h1` + `p` from `forms.<name>.success` chosen by `?form=` (a tiny script). The default is the generic text "Thanks. We got your form." / "We'll be in touch by email." (U). The no-JS fallback is the generic text.
- Links: Home, Get Involved (O labels).
- `noindex`, out of the sitemap, MobileCTABar hidden.
- **P1:** all of it. **P2:** simple centered-left composition with the path `end` mark (static).

### 2.9 404: `/404` · `404.astro` · `pages/notfound.ts`
- `h1` "We can't find that page." (U)
- `p` "The link may be old or mistyped. Try one of these:" (U)
- Links: Home · Get Involved · Contact (O labels)
- `noindex`. Netlify serves `dist/404.html` automatically.
- **P1:** all of it. **P2:** same treatment as Thanks.

### 2.10 Future pages (disabled; never built, linked, or indexed while their flag is false)
Each one lives in `src/future/<id>.astro` with data in `src/content/future/<id>.ts`, and is owned by P1-FLG-01. They are minimal, but valid if switched on:
| Page | Flag | Content when enabled | Empty state (P, so switching it on still needs owner copy) | Links in when enabled |
|---|---|---|---|---|
| `/resources/` | `resources` | Risk test and DPP links (HealthAction), recipe and handout list `{title, url, kind}` | `h1` "Resources" + HealthActions only | footer |
| `/news/` | `news` | Post list `{title, date, summary, url}`; later becomes an Astro content collection | `h1` "News" + "No posts yet." | footer |
| `/events/` | `events` | The same event shape as Approach `#upcoming` (shared type `EventItem`) | `h1` "Events" + the owner fallback line + EmailSignup | footer + Approach `#upcoming` |
| `/reports/` | `reports` | Report list `{year, title, pdfUrl}` and a financials summary | `h1` "Reports and financials" | footer + About next-steps + `#donate` |

**Acceptance (all four):** R-FUT-1…3. With flags false: absent from `dist`, hrefs, and the sitemap. With each flag true, built locally: renders, passes axe, appears in the footer and sitemap. `tests/flags.test.ts` covers both states by importing `routes.ts` with mocked features.

---

## 3. Cross-page systems

### 3.1 Global UI flow: every path from Home to a conversion
```mermaid
flowchart LR
  H["Home /"] -->|"hero: Get in touch"| C["/contact/ · contact form"]
  H -->|"nav: Contact"| C
  H -->|"Join us: Volunteer"| V["/get-involved/#volunteer · volunteer form"]
  H -->|"Join us: Partner with us"| P["/get-involved/#partner · partner form"]
  H -->|"hero: Get Involved"| GI["/get-involved/"]
  GI -->|"jump nav"| V
  GI -->|"jump nav"| P
  H -->|"header or bar: Donate"| D["/get-involved/#donate"]
  D -->|"donations:false · Join the email list"| S["/get-involved/#stay-connected · newsletter"]
  D -.->|"donations:true"| Z[("Zeffy / Givebutter (off-site)")]
  H -->|"inline Join us signup"| N(("newsletter form"))
  H -->|"Take the 1-minute risk test"| RT[("CDC risk test (off-site)")]
  H -->|"nav: Our Approach"| A["/approach/"]
  A -->|"#upcoming signup"| N
  A -->|"Contact"| C
  A -->|"Find a CDC-recognized program"| DPP[("CDC DPP registry (off-site)")]
  H -->|"nav: About"| AB["/about/"]
  AB -->|"Partner with us"| P
  AB -->|"Why It Matters"| W["/why-it-matters/"]
  W -->|"Donate"| D
  W -->|"Get Involved"| GI
```
Clicks are counted from Home to the point where the visitor can start filling in or acting. Scrolling is not a click.
| Visitor | Goal | Shortest path | Clicks | Plan path (§1) | Clicks |
|---|---|---|---|---|---|
| Resident | Contact | Hero "Get in touch" | **1** | Home → Our Approach → Contact | 2 |
| Resident | Program updates | Home Join-us signup (inline) | **0** | Our Approach → `#upcoming` signup | 1 |
| Resident | Check risk | Home "Take the 1-minute risk test" | **1** (off-site) | Our Approach → tools | 2 |
| Partner | Partner form | Join us "Partner with us" | **1** | About → "Partner with us" | 2 |
| Volunteer | Volunteer form | Join us "Volunteer" | **1** | Mobile bar "Get Involved" → jump "Volunteer" | 2 |
| Donor | Donate | Header/bar "Donate" | **1** (coming soon → "Join the email list" +1 same page) | About → Why It Matters → Donate | 3 |
| Anyone | Email signup | Home inline | **0** | Donate → "Join the email list" | 2 |

**Rule:** every conversion is reachable in **≤ 2 clicks** from Home on the shortest path, at every viewport. P3-AUD-05 re-checks this table against the built site.

### 3.2 Forms
**Provider: Netlify Forms (decided).** It needs no backend and no API key. Spam filtering (Akismet) is built in, the honeypot is supported, and on Netlify's credit-based plans forms are free and unlimited (docs.netlify.com/manage/forms/usage-and-billing, checked 2026-12-18). The owner gets email notifications, which a human sets up in Netlify → Forms → Notifications (DN-23). Formspree is the fallback only if hosting moves off Netlify. In that case only the `Form` component's attributes change, via `integrations.forms.provider`.

**Submission flow**
1. **No JS:** native HTML validation, then `POST action="/thanks/?form=<name>"`. Netlify stores the submission and serves `/thanks/`. GUESS: Netlify keeps the query string on the action redirect. P1-INT-01 checks this on a deploy preview, and if it's lost, `/thanks/` falls back to the generic text.
2. **JS (`src/scripts/form-enhance.ts`, ≤ 4 KB gzip):** add `novalidate`, validate on submit (and on blur after the first submit), build the error summary, then `fetch('/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form)) })`. **`response.ok` is required.** Netlify's docs sample doesn't check it, and we must. On success, swap the form for its success block and focus the heading. On failure, keep the values, show the error block, and re-enable the button.
3. **Prefill:** a select with `field.prefillParam` reads `URLSearchParams` (contact `interest`).

**Field schemas (`src/content/forms.ts`, names frozen)**
| Form `name` | Field `name` | Label | Type | Req | autocomplete | Notes | Prov |
|---|---|---|---|---|---|---|---|
| `contact` | `name` | Name | text | ✓ | name | max 120 | O |
| | `email` | Email | email | ✓ | email | | O |
| | `organization` | Organization | text | – | organization | "(optional)" suffix | O |
| | `interest` | I'm interested in | select | ✓ | – | options `volunteering`/Volunteering, `partnership`/Partnership, `programs`/Programs, `donating`/Donating, `other`/Other; empty first option "Choose one"; `prefillParam: 'interest'` | O (+U "Choose one") |
| | `message` | Message | textarea | ✓ | – | rows 6, max 5000; hint "Please don't include medical details." | O (+U hint) |
| `volunteer` (DN-08) | `name`, `email` | Name, Email | | ✓ | | | U |
| | `phone` | Phone | tel | – | tel | | U |
| | `area` | City or county | text | – | address-level2 | | U |
| | `availability` | When are you usually free? | select | – | – | Weekdays · Evenings · Weekends · Not sure yet | U |
| | `message` | What would you like to help with? | textarea | – | – | rows 4 | U |
| `partner` (DN-08) | `name`, `email` | Your name, Email | | ✓ | | | U |
| | `organization` | Organization name | text | ✓ | organization | | U |
| | `orgType` | Type of organization | select | ✓ | – | Church · Clinic · School · Food pantry · Community organization · Other (from the owner's list) | U |
| | `area` | City or county | text | ✓ | address-level2 | | U |
| | `message` | How would you like to work together? | textarea | – | – | rows 4 | U |
| `newsletter` | `email` | Email address | email | ✓ | email | | U |
All four forms also carry hidden `form-name` and the honeypot `bot-field`.

**Buttons, validation, and status copy** (all U; active voice, no apologies, no "Submit")
| Key | Copy |
|---|---|
| submit: contact / volunteer / partner / newsletter | "Send message" / "Send volunteer form" / "Send partner request" / "Join the list" |
| sending | "Sending…" |
| error summary heading | "Check these and try again:" |
| required (per field) | name "Enter your name." · email "Enter your email address." · interest "Choose what you're interested in." · message "Write your message." · organization (partner) "Enter your organization's name." · orgType "Choose a type of organization." · area "Enter your city or county." |
| invalid email | "Enter an email address like name@example.com." |
| too long | "Shorten this to {max} characters or fewer." |
| success: contact | **Message sent.** We'll reply by email. |
| success: volunteer | **Thanks for offering your time.** We'll email you about upcoming events. |
| success: partner | **Request sent.** We'll email you to set up a time to talk. |
| success: newsletter | **You're on the list.** We'll email you when programs and events are announced. |
| error (all) | **Your form didn't send.** Check your internet connection and try again. (+ if `site.contact.email`: "You can also email us at {email}.") |
| privacy note (beside button) | "We only use this to reply to you. Privacy" (link → `/privacy/`) |

**Spam protection:** Netlify honeypot plus Netlify spam filtering. No CAPTCHA (an accessibility cost with little gain at this volume). If spam appears after launch, the first step is Netlify's reCAPTCHA option on that one form, and that change needs an owner decision.
**Where submissions go:** Netlify → Forms (4 named forms), then email notification to the owner contact email (DN-04/DN-23). The newsletter moves to Mailchimp or Buttondown later by changing `integrations.email` only (DN-16).

### 3.3 Off-site integrations (each behind one value in `integrations.ts`)
| Integration | Config key | Default | Used by | Open in | Switch-over |
|---|---|---|---|---|---|
| Prediabetes risk test | `riskTest.url` | CDC `https://www.cdc.gov/prediabetes/risktest/index.html` (GUESS; ADA alternative `https://diabetes.org/diabetes-risk-test`, DN-15) | Home `#check-your-risk`, Approach `#check-your-risk`, `/resources/` | new tab + icon + sr text | edit the URL |
| National DPP locator | `dppLocator.url` | `https://dprp.cdc.gov/Registry` (resolves 200, checked 2026-12-18) | Approach, `/resources/` | new tab | edit the URL |
| Email list | `email.provider`, `email.actionUrl` | `netlify` (stores signups as the `newsletter` form) | EmailSignup ×3 | same page | set provider + actionUrl; update the CSP `form-action` in `netlify.toml` |
| Donations | `features.donations` + `donation.platform/url` | off | Header, MobileCTABar, `#donate`, Why It Matters | new tab | set the URL, then the flag |
| Analytics | `analytics.provider/token` | null (no script) | BaseLayout (P3-LCH-01) | — | set provider; update the CSP `script-src`/`connect-src` |

Note: `cdc.gov` returns HTTP 403 to non-browser clients (seen from this sandbox). `linkinator.config.json` puts `cdc.gov` on a skip list, and P3-AUD-05 checks those links by hand in a browser.

### 3.4 Health disclaimer placement rules
1. **Footer, every page:** the full owner disclaimer (`HealthDisclaimer variant="full"` inside Footer).
2. **Approach body:** the full owner disclaimer in `#health-information` (R-APPR-5).
3. **Inline, next to every health action:** each HealthAction renders its `disclaimer` prop directly under the link. The link is tied to it with `aria-describedby`. A HealthAction without a disclaimer fails type-checking (the prop is required).
4. Never in a modal, tooltip, or accordion. Never below 16px. Never in gold.

### 3.5 Citation system (Why It Matters)
**Hard rule: no statistic renders without a source link.** Agents never write, edit, or "fix" statistic text, and never mark a claim verified.

Data model. The types live in `src/content/types.ts` (FND-03), the data in `src/content/sources.ts` (P1-CIT-01), and the claims in `src/content/pages/why.ts` (P1-PG-WHY). All IDs are frozen here:
```ts
export type SourceId = 'cdc-appalachia' | 'ohio-u-diabetes-belt' | 'jom-endocrinologist' | 'kff-diabetes-deaths'
                     | 'ahr-diabetes-oh' | 'ohio-alliance-vinton';
export interface Source { id: SourceId; publisher: string; title: string; year: string | null; url: string | null; accessed: string /* ISO */ }
export type ClaimId = 'appalachia-rates-mortality' | 'ohio-mortality-rank-18pct' | 'nine-of-ten-appalachia';
export interface ClaimEntry { id: ClaimId; text: string; sourceIds: SourceId[];
  status: 'verified' | 'needs-review' | 'blocked'; verifiedBy?: `DN-${number}`; replacementSuggestion?: string }
export function buildCitationIndex(claims: ClaimEntry[]): CitationIndex; // in src/lib/citations.ts; numbering = first-appearance order
```
| Claim | Text (owner, verbatim) | Proposed sources | Status at start | What unblocks it |
|---|---|---|---|---|
| `appalachia-rates-mortality` | Residents of Ohio's Appalachian counties experience… than their suburban counterparts. | `cdc-appalachia`, `jom-endocrinologist`, `ohio-u-diabetes-belt` | `needs-review` | The owner confirms the sources support **both** halves (rates and the mortality-vs-suburban comparison). DN-02 |
| `ohio-mortality-rank-18pct` | Statewide, Ohio's diabetes mortality rate ranks among the worst… roughly 18%… | `kff-diabetes-deaths`, `ahr-diabetes-oh` | `blocked` | The owner sources it, or approves the replacement from plan §3 ("Ohio's diabetes death rate is above the national average." [KFF]). DN-02 |
| `nine-of-ten-appalachia` | Nine of the ten Ohio counties with the highest diabetes mortality are in Appalachia. | `ohio-alliance-vinton` (URL unknown) | `blocked` | The owner sources it, or approves a replacement based on the Southeast Ohio / Vinton County fact (88.3 per 100k, 2018–2022, plan §3) with a working URL. DN-02 |

Candidate source URLs come from plan §3. Status checked 2026-12-18: KFF, America's Health Rankings, and Ohio University return 200. CDC and JOM return 403 to bots and need a browser check. Titles and years are filled in only from the source page itself. If an agent can't open the page, it leaves the field `null` and files a DN. Never guess a title or year.

**Build behavior (enforced in `Claim.astro` + `tests/citations.test.ts`):**
| Build | Claim not `verified` | Claim with no sources | Source with `url: null` cited by a verified claim |
|---|---|---|---|
| `npm run dev` / deploy preview | visible `<mark>` + "Unsourced claim" badge; listed in PreviewNotice | same | badge "Source link missing" |
| Production (`CONTEXT=production`) | **sentence left out**, no badge | left out | source omitted from the list; claim kept only if another source is valid |
| STRICT report (`build:strict`) | **throws** `Unverified claim <id>` (aggregated) | **throws** | **throws** |
| Unit test | asserts every claim ID in `why.ts` exists in the registry; every `sourceId` exists; no claim text differs from the brief unless `approved()` | | |

Additions that need an owner decision (agents don't add them): the endocrinologist statistic (only 9 of 32 Appalachian counties have one; plan §3, DN-21), and citations for "The good news" and the Columbus sentence (DN-22).

### 3.6 SEO, sitemap, robots, OG, JSON-LD
| Item | Spec | Owner task |
|---|---|---|
| Titles | `seo.titleExact ? seo.title : seo.title + site.seo.titleSuffix`. Unique per page (checked by `verify:dist`). | SEO-01 + page lanes |
| Descriptions | ≤ 160 chars (test-enforced). Owner sentences where they fit (§2). | page lanes |
| Canonical | `new URL(path, SITE_URL)` with trailing slash | SEO-01 |
| Sitemap | `@astrojs/sitemap` in `astro.config.ts` with `filter: sitemapFilter` (excludes `/thanks/`, `/404`, disabled routes, `/dev/`) | FND-01 config, FND-02 filter |
| robots.txt | `src/pages/robots.txt.ts`. Production: `Allow: /` + `Sitemap: {SITE_URL}/sitemap-index.xml`. Any other context: `Disallow: /`. Non-production pages also get `<meta name="robots" content="noindex">`. | SEO-01 |
| OG image | `public/og-default.png`, 1200×630. Target: logo reversed on navy. **Interim:** cropped logo on a white field with a navy bottom band (the PNG has no transparency, §8 C-6). Swapped in P3-CNT-01. | SEO-01 → P3-CNT-01 |
| Favicons | Interim: PNG 32 and 180 cropped from the S-mark of the PNG. SVG favicon when DN-01 lands. | SEO-01 → P3-CNT-01 |
| JSON-LD | Global: `{"@type":"NGO", name, url, logo, description: site.seo.defaultDescription, slogan: site.tagline, areaServed:{"@type":"State","name":"Ohio"}, address:{"@type":"PostalAddress", addressLocality:"Columbus", addressRegion:"OH", addressCountry:"US"}, email?, sameAs: socials[].url, nonprofitStatus?:"Nonprofit501c3", taxID?: ein}`. The last two appear **only** when `irsApproved`. Built in `src/lib/seo.ts`. | SEO-01 |
| Keywords | Brief §4 terms appear naturally in owner copy already ("prediabetes", "Appalachian", "Columbus", "Franklin County"). We do not add keyword stuffing to owner copy. `ui()`/`pending()` copy (alt text, the Why It Matters description) may use them. | page lanes |

### 3.7 Accessibility, plain language, performance
**WCAG 2.2 AA checklist (automated where possible):**
| Criterion | How we meet it | Check |
|---|---|---|
| 1.4.3 / 1.4.11 contrast | token table §1.1; gold rules | `verify:a11y` + P3-AUD-01 gold audit |
| 2.4.1 bypass | skip link first | `verify:dist` asserts the first focusable is `.skip-link` |
| 2.4.7 / 2.4.13 focus | 3px ring, 2px offset; navy on light, gold on navy | manual keyboard pass |
| 2.4.11 focus not obscured | scroll-padding for the header and bar; bar hides on field focus | manual at 375px |
| 2.5.8 target size | `--tap-min` 44px on all controls | P2-QA-01 |
| 3.3.1 / 3.3.3 errors | error summary + inline text + `aria-invalid` | FRM-01 fixture + manual |
| 3.3.7 redundant entry | forms never ask for the same info twice | review |
| 1.4.10 reflow / 1.4.4 resize | rem tokens, 320px check, 200% zoom | P2-QA-01 |
| 2.3.3 animation | reduced-motion kills all motion | P2-QA-01 with emulation |

**Plain language:** `ui()` and `pending()` strings must score Flesch-Kincaid grade ≤ 8 (`tests/readability.test.ts`, warning in P1, failing in P3). Owner copy is reported but not changed. The report goes to DN-13 so the owner can choose to simplify.

**Performance budget (`budget.json`, Lighthouse CI, mobile preset):**
| Metric | Budget |
|---|---|
| Hero image (largest mobile candidate) | ≤ 150 KB |
| Total transfer per page, first load | ≤ 1 MB (target < 400 KB without photos) |
| Fonts (woff2, latin subset) | ≤ 120 KB total; preload the body regular weight only. If the variable files exceed this, switch to static 400/700 files (GUESS on sizes; FND-01 measures). |
| JS per page | ≤ 15 KB gzip |
| CSS per page | ≤ 30 KB gzip |
| LCP (slow 4G, Moto G-class) | ≤ 2.5 s |
| CLS | 0.00 (fonts use `size-adjust` fallbacks; every image has dimensions) |
| Lighthouse Perf / A11y / BP / SEO | ≥ 95 each |

---

## 4. Motion and visual system (Phase 2 only)

### 4.1 The "path" signature
**Idea (plan §4):** the logo's two strands (navy = Steady Strides, gold = the community) become a thin line that runs down the Home page and links the sections.

| Aspect | Spec |
|---|---|
| Files and owner | `src/components/PathSegment.astro` (SVG + scoped CSS) and `src/dev/fixtures/PathSegment.astro`. Owner: **P2-PTH-01 (OPUS-1)**. Home placement in `index.astro` belongs to **P2-PG-HOME**, which only inserts `<PathSegment variant=…/>` where `docs/visual-spec.md` says. |
| Geometry | Two cubic-Bézier strands that trace the logo mark's S-curve. Navy stroke 3px, gold 2px, running parallel about 8–12px apart, converging and diverging as in the mark. Interim: hand-traced from the PNG and checked by eye against it. Final: re-traced from the owner SVG (DN-01, P3-CNT-01). Each strand uses `pathLength="1"`, `fill="none"`, `vector-effect="non-scaling-stroke"`, and `stroke-linecap="round"`. |
| Variants | `hero`: enters from the right edge beside the headline and curves down. `to-left` / `to-right`: connectors between sections, alternating sides. `end`: a short tail that settles into the Join-us section. Each segment is its own inline SVG in an aspect-ratio box, so it scales with the section and never overlaps text. |
| Load animation (hero only) | CSS `@keyframes draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }` with `stroke-dasharray: 1`, `var(--dur-path)` (1.2s) `var(--ease-out)`, gold strand delayed 150ms. Runs once and stays drawn. |
| Scroll extension (connectors) | `@supports (animation-timeline: view())` → `animation: draw linear both; animation-timeline: view(); animation-range: entry 10% cover 45%;`. Unsupported browsers get the **fully drawn static** segment. No JS, no IntersectionObserver, no library. |
| Base state rule | **The undrawn state exists only inside keyframes.** The base CSS is fully drawn, so no-CSS-animation, reduced-motion, print, and screenshot tools all see the complete path. |
| Reduced motion | `@media (prefers-reduced-motion: reduce) { .path * { animation: none !important; stroke-dashoffset: 0; } }` gives a fully drawn, static path. |
| Mobile (<48em) | Hero segment scaled down beside or under the headline. Connectors run in the left gutter (≤ 24px wide) and never cross text. Hidden below 22em only if they would collide (Opus decides, and records the call in the visual spec). |
| Performance limits | ≤ 3 KB of SVG markup per segment, ≤ 6 segments on Home, 0 JS. Only `stroke-dashoffset` is animated: no filters, blur, or `will-change`. CLS 0. Chrome Performance panel: no long tasks while scrolling, and 60 fps on a 4× CPU throttle. |
| A11y | `aria-hidden="true"`, `focusable="false"`, no `<title>`. It's decorative and carries no information. |
| Scope | **Home only animates.** Thanks and 404 may use a static `end` mark. Other pages get none unless the visual spec adds a static variant (Opus decides in DS-01). |

### 4.2 Motion allowed list (everything not on this list is static)
| # | Motion | Trigger | Spec | Reduced motion |
|---|---|---|---|---|
| 1 | Path draw-in (hero) | page load, once | 1.2s stroke draw | static, fully drawn |
| 2 | Path extension (connectors) | scroll position (scroll-driven) | entry 10% → cover 45% | static, fully drawn |
| 3 | Mobile menu open/close | user click | ≤ 150ms opacity + translateY(−4px) | instant |
| 4 | Accordion expand (only if a future page needs one; none planned at launch) | user click | `<details>` native, no height animation | instant |
| 5 | Form state change (sending → success) | user submit | ≤ 150ms opacity crossfade; success check icon draws once (≤ 300ms) | instant |
| 6 | Focus ring and hover color change | user | color only, ≤ 150ms; **no movement, scale, or shadow** | instant |
| — | `scroll-behavior: smooth` for in-page anchors | user click | only under `prefers-reduced-motion: no-preference` | `auto` |
Check: `grep -rnE 'animation|transition|@keyframes' src/` matches only the files that own items 1–6 (P2-QA-01).

### 4.3 Imagery guide
- **What we want:** candid, dignified photos of real Steady Strides events and real Ohio places and people. Hills and hollows, small-town main streets, Columbus neighborhoods, church halls, people cooking, walking, and talking. People are shown *doing*, in context, as equals (plan §2, PIH).
- **Credit and consent:** every photo has a credit (`credit` prop → caption) and an alt text that describes what's happening, not "image of". The owner confirms consent and model releases for identifiable people (DN-07).
- **Until real photos exist:** layouts must look complete **with no photos at all**. The hero uses the path as its visual. P2-IMG-01 writes a shortlist (Unsplash/Pexels license, Ohio-specific, matching this guide) to `docs/photo-shortlist.md` for owner approval. Nothing from it ships until it's `approved()`.
- **Treatment:** natural color, no duotone or color wash. `--radius-m` corners. Aspect ratios 3/2 or 4/3. Never text over a photo, except where a navy scrim guarantees ≥ 4.5:1 (prefer not to).
- **Banned:** sad-poverty stock; glucose meters, needles, or finger-prick close-ups; "before" or weight-loss bodies; scales and measuring tapes; doctors in white coats pointing at clipboards; diverse-hands-in-a-pile and heart-in-hands; AI-generated people or places; anything that implies a partnership, place, or event that didn't happen.
- **Weight:** hero ≤ 150 KB; other photos ≤ 100 KB at the largest mobile candidate; `loading="lazy"` except the hero.

---

## 5. Professional-look avoid list (P3-AUD-01 checklist)
Each item has an ID, a pass condition, and how to check it. **A** = automated in `verify:dist` or a grep, **M** = manual and visual. P3-AUD-01 writes ✅/❌ plus file paths to `.swarm/reports/P3-AUD-01.md`.

**Look and layout**
| ID | Must be true | Check |
|---|---|---|
| AV-01 | No cream backgrounds, serif type, or terracotta/earth accents. Only the §1.1 palette. | A: grep for hex values outside the token file; M |
| AV-02 | No row of identical rounded cards sharing one soft shadow. `box-shadow` is unused. | A: `grep -rn box-shadow src/` → 0 (focus rings use outline) |
| AV-03 | No decorative gradients (`linear-/radial-gradient` only for a functional photo scrim, if one exists) | A: grep |
| AV-04 | Mission/Vision/Purpose, highlights, and focus areas each use a different composition, not one card template repeated sitewide | M |
| AV-05 | Body text left-aligned. Only the short hero line is centered on mobile. Measure ≤ 68ch. | M + A (`text-align:center` grep) |
| AV-06 | No icons in pastel circles. One icon style (line, same stroke) sitewide. | M |
| AV-07 | No carousel or slider, no auto-playing video, no newsletter pop-up or modal, no cookie banner (none is needed) | A: grep `carousel\|swiper\|autoplay\|dialog` |
| AV-08 | No social feed embeds or share widgets. Social links are plain icons with text labels. | A: no third-party iframes or scripts |
| AV-09 | At most 2 font families and 3 weights in use | A: CSS scan |
| AV-10 | No default Astro favicon, title, or 404 | A |

**Type and copy**
| ID | Must be true | Check |
|---|---|---|
| AV-11 | No ALL-CAPS eyebrow labels. No `text-transform: uppercase` anywhere. The logo is the only all-caps. | A: grep |
| AV-12 | No single highlighted or colored word inside a headline | M + A (`<span` inside `h1–h3` grep) |
| AV-13 | No "01 / 02 / 03" numbering unless the content is a real sequence (none at launch) | A: regex `\b0[1-9]\b` in dist text |
| AV-14 | No "→", "↗", "»", or "›" text glyphs on buttons or links. The external icon is an SVG from ExternalLink. | A: grep dist |
| AV-15 | No "Submit", "Click here", "Read more", or bare "Learn more". Every button is a specific verb. | A: grep dist |
| AV-16 | No placeholder text: `[`, "lorem", "TBD", "TODO", "XX-", "Name]", "coming soon" (except the 2 approved strings: Approach fallback and Donate) | A: `verify:dist` |
| AV-17 | No "Welcome to our website", "We are passionate about…", or similar filler. No AI vocabulary (leverage, holistic, empower* except owner copy, robust, journey, unlock) in `ui`/`pending` strings. | A: word list over the registry |
| AV-18 | Heading capitalization is consistent sitewide once DN-13 is decided | M |
| AV-19 | No widowed single words in headlines at 375px and 1280px (`text-wrap: balance`) | M (screenshots) |
| AV-20 | Copyright year is current (DN-14) | A |

**Motion**
| ID | Must be true | Check |
|---|---|---|
| AV-21 | No fade-up-on-scroll for sections. No scroll-reveal library. | A: grep `IntersectionObserver\|aos\|reveal` |
| AV-22 | No hover animations on cards. Hover is a color change on interactive elements only. | A: grep `:hover` rules containing `transform` |
| AV-23 | No counting-up counters, no live tickers | A |
| AV-24 | Motion inventory equals §4.2 exactly | A + M |

**Trust and content**
| ID | Must be true | Check |
|---|---|---|
| AV-25 | No invented impact numbers ("100+ served"), no fake testimonials or quotes, no partner logo wall | M + A (digits in owner/ui copy reviewed) |
| AV-26 | Every statistic **shown on the live site** has a working source link (unverified ones are hidden by design) | A |
| AV-27 | No banned imagery (§4.3) | M |
| AV-28 | No 501(c)(3), tax-deductible, or EIN text while `irsApproved` is false | A |
| AV-29 | No dead links or dead anchors. Every `#hash` exists on its page. | A: linkinator + anchor check in `verify:dist` |
| AV-30 | No orphan pages. Every live page is reachable from the nav or footer. | A |
| AV-31 | Every form succeeds visibly or fails visibly. No silent failure. | M on the deploy preview |
| AV-32 | OG preview looks correct when shared (Facebook Sharing Debugger, LinkedIn Post Inspector) | M |
| AV-33 | Contact email shown as visible text, not just an icon `mailto:` | M |

**Color and contrast**
| ID | Must be true | Check |
|---|---|---|
| AV-34 | Every gold usage is listed with its background and passes §1.1 rules 1–4 | A: grep `--accent`/`--color-gold` uses → manual table in the report |
| AV-35 | Gold fill appears only on Donate buttons (≤ 1 visible per viewport at rest) | A + M |
| AV-36 | Focus visible on every interactive element on every background tone | M keyboard pass |
| AV-37 | `ink-soft` is never used on navy | A |

---

## 6. Swarm coordination

### 6.1 Roles
| Role | Who | Does | Never does |
|---|---|---|---|
| **Dispatcher** | you (human) | assigns task IDs to seats, answers or relays `DECISION NEEDED`, relays owner questions, approves contract changes | merges by hand without the Integrator's checks |
| **Integrator** | `SOL-1` | owns the integration branches and the infra files (package.json, lockfile, `astro.config.ts`, `netlify.toml`, `tsconfig.json`, CI, `.swarm/board.md`, `.swarm/decisions/RESOLVED.md`); reviews and merges PRs in DAG order; runs the gate checks; resolves mechanical conflicts | edits copy, brand, or statistics; edits another lane's files except to fix a broken merge (and logs it) |
| **Worker** | every other seat | one task at a time, in its own worktree, only its `Owns` files | edits unowned files, renames contract items, adds dependencies, writes owner copy |
| **Auditor** | AUDIT-tier tasks | reads everything, writes only `.swarm/reports/<TASK-ID>.md` (findings tagged with file path → owning task) | changes source files |

### 6.2 Lanes (workstreams)
A lane is a group of files with one owner at a time. Different phases may hand a lane to a different seat, but two agents never hold the same lane at once.
| Lane | Files | P1 tasks | P2 tasks | P3 tasks |
|---|---|---|---|---|
| **INFRA** | package.json, lockfile, astro.config.ts, tsconfig, netlify.toml, .github/**, eslint/prettier/html-validate configs, `scripts/run.mjs`, `scripts/check-ownership.mjs`, `.swarm/board.md` | FND-01, FND-05, INT-01 | INT-01 | LCH-01 |
| **CORE** (config + lib + layout + styles) | `src/config/**`, `src/lib/{env,links,launch}.ts`, `src/integrations/**`, `src/layouts/**`, `src/styles/**`, `src/dev/Gallery.astro`, `src/env.d.ts` | FND-02 | DS-01 (styles + BaseLayout head only) | FIX-SHELL |
| **TYPES/STUBS** | `src/content/types.ts`, `src/content/helpers.ts` (FND-01), all `src/components/*.astro` stubs at W0 | FND-03 | — | — |
| **GLOBAL-CONTENT** | `src/content/site.ts`, `src/content/forms.ts`, `src/assets/brand/**`, `src/assets/photos/index.ts` | FND-04 | — (frozen) | CNT-A, CNT-BRAND, CNT-PHOTO |
| **SHELL** | Header, MobileCTABar, Footer, HealthDisclaimer (+ fixtures) | SHL-01, SHL-02 | CMP-01, CMP-02 | FIX-SHELL |
| **PRIMITIVES** | Button, Section, ExternalLink, Icon, Img (+ fixtures) | PRM-01, PRM-02 | CMP-03, CMP-04 | FIX-UI |
| **BLOCKS** | HighlightTile/List, FocusAreaItem/List, CalloutBanner, HealthAction, TeamMember (+ fixtures) | BLK-01, BLK-02 | CMP-05 | FIX-UI |
| **FORMS** | Form, FormField, EmailSignup, `src/scripts/form-enhance.ts`, `src/lib/{validate,email-adapter}.ts`, `tests/forms.test.ts` | FRM-01, FRM-02 | CMP-06 | FIX-FORMS |
| **CITATIONS** | Claim, Citation, SourceList, `src/lib/citations.ts`, `src/content/sources.ts`, `tests/citations.test.ts` | CIT-01 | CMP-07 | CNT-B (sources), FIX-UI (components) |
| **SEO** | SEO, JsonLd, `src/lib/seo.ts`, `src/pages/robots.txt.ts`, `public/og-default.png`, `public/favicon*`, `public/apple-touch-icon.png` | SEO-01 | — | CNT-BRAND (images), FIX-SHELL (components) |
| **FLAGS** | `src/future/**`, `src/content/future/**`, PreviewNotice, `tests/flags.test.ts`, `scripts/check-flags.mjs` | FLG-01 | — | FIX-PAGES |
| **QA-TOOLS** | `scripts/check-dist.mjs`, `scripts/readability.mjs`, `tests/copy.test.ts`, `tests/readability.test.ts`, `.pa11yci.cjs`, `lighthouserc.cjs`, `budget.json`, `linkinator.config.json`, `scripts/screenshots.mjs` | QA-01 | QA-01 (screenshots script only) | AUD-* (read-only) |
| **PAGE-<X>** ×7 | `src/pages/<x>.astro` + `src/content/pages/<x>.ts` (+ `privacy`/`notfound`/`thanks` in PAGE-LEGAL) | PG-HOME, PG-ABOUT, PG-APPR, PG-WHY, PG-INV, PG-CON, PG-LEGAL | P2-PG-* (the `.astro` only; content is frozen in P2) | FIX-PAGES (`.astro`), CNT-A/CNT-B (`.ts`) |
| **PATH** | PathSegment (+ fixture) | stub by FND-03 | PTH-01 | FIX-UI |
| **DOCS** | `docs/visual-spec.md`, `docs/photo-shortlist.md` | — | DS-01, IMG-01 | — |

### 6.3 Linked tasks (same file, so the same agent does them in order)
Tasks that share a file are **Linked**. Hand the whole chain to one seat, in order. The table below lists every chain, and each task in `tasks.md` carries the same `Linked:` note.
| Chain | Tasks (in order) | Shared files | Seat |
|---|---|---|---|
| **L-FND** | P1-FND-01 → P1-FND-05 → P1-INT-01 | package.json, astro.config.ts, netlify.toml, CI, board.md | SOL-1 (Integrator) |
| **L-DS** | P2-DS-01 → P2-PTH-01 (→ P2-REV-01, read-only, same seat for context) | `docs/visual-spec.md` (PTH-01 appends its Path section) | OPUS-1 |
| **L-SHELL-P1** | P1-SHL-01 ↔ P1-SHL-02 (no shared file; *affinity* only) | — | any; same seat preferred |
| **L-FORMS-P1** | P1-FRM-01 → P1-FRM-02 | `src/lib/validate.ts` (FRM-02 imports it and may extend it with `validateEmail`) | same SOL seat |
| **L-WHY** | P1-CIT-01 → P1-PG-WHY | none shared, but PG-WHY needs CIT-01's real `sources.ts` data | same seat recommended (context reuse); PG-WHY may start against the stub |
| **L-CFG** | P3-CFG-01 ↔ P3-LCH-01 | `netlify.toml` (CSP origins) | SOL-1 |
| **L-CNT-A** | P3-CNT-02 → P3-CNT-06A → P3-CNT-07 | `site.ts`, `forms.ts`, `home.ts`, `involved.ts`, `contact.ts` | one AST/SOL seat for all of P3 |
| **L-CNT-B** | P3-CNT-03 → P3-CNT-04 → P3-CNT-06B | `about.ts`, `approach.ts`, `why.ts`, `sources.ts`, `privacy.ts`, `notfound.ts`, `thanks.ts` | one AST/SOL seat for all of P3 |
| **L-FIX-<group>** | every P3 finding routed to that group | the group's files | one seat per group for all of P3 |
| **Fix rounds** | `<TASK>-F1`, `-F2`… | inherit the parent's `Owns` | same seat as the parent if it's free; otherwise any seat of the same tier |

### 6.4 Dependency DAG
**Phase 1**
```mermaid
flowchart TD
  FND01["P1-FND-01 scaffold"] --> FND02["P1-FND-02 config/lib/layout"]
  FND01 --> FND03["P1-FND-03 types + stubs"]
  FND01 --> FND04["P1-FND-04 site/forms/brand"]
  FND02 --> FND05{{"P1-FND-05 contracts-v1"}}
  FND03 --> FND05
  FND04 --> FND05
  FND05 --> SHL01["SHL-01 Header"] & SHL02["SHL-02 Footer"] & PRM01["PRM-01 Button/Section"] & PRM02["PRM-02 ExtLink/Icon/Img"]
  FND05 --> BLK01["BLK-01 tiles/list/callout"] & BLK02["BLK-02 HealthAction/Team"] & FRM01["FRM-01 Form/Field"] & CIT01["CIT-01 citations"]
  FND05 --> SEO01["SEO-01"] & FLG01["FLG-01 future/flags"] & QA01["QA-01 tooling"]
  FND05 --> PGH["PG-HOME"] & PGA["PG-ABOUT"] & PGP["PG-APPR"] & PGI["PG-INV"] & PGC["PG-CON"] & PGL["PG-LEGAL"]
  FRM01 --> FRM02["FRM-02 EmailSignup"]
  CIT01 -.->|"data, not files"| PGW["PG-WHY"]
  FND05 --> PGW
  SHL01 & SHL02 & PRM01 & PRM02 & BLK01 & BLK02 & FRM02 & CIT01 & SEO01 & FLG01 & QA01 & PGH & PGA & PGP & PGW & PGI & PGC & PGL --> INT01{{"P1-INT-01 integrate"}}
  INT01 --> QA02["P1-QA-02 gate audit"] --> FIX1["*-F1 fixes"] --> G1(("G1"))
```
Pages depend only on **contracts-v1** (the stubs), not on the finished components. That's why all 19 W1 tasks can start at once.

**Phase 2**
```mermaid
flowchart TD
  G1(("G1 merged to main")) --> DS01["P2-DS-01 design system + visual spec (Opus)"]
  G1 --> IMG01["P2-IMG-01 photo shortlist (free)"]
  DS01 --> PTH01["P2-PTH-01 path (Opus)"]
  DS01 --> CMP01["CMP-01 Header+Bar"] & CMP02["CMP-02 Footer"] & CMP03["CMP-03 Button/Section/Link"] & CMP04["CMP-04 Icons/Img"] & CMP05["CMP-05 blocks"] & CMP06["CMP-06 forms"] & CMP07["CMP-07 citations"]
  DS01 --> PH["P2-PG-HOME"] & PA["P2-PG-ABOUT"] & PP["P2-PG-APPR"] & PW["P2-PG-WHY"] & PI["P2-PG-INV"] & PC["P2-PG-CON"] & PL["P2-PG-LEGAL"]
  PTH01 -.->|"API frozen; renders once merged"| PH
  PTH01 & CMP01 & CMP02 & CMP03 & CMP04 & CMP05 & CMP06 & CMP07 & PH & PA & PP & PW & PI & PC & PL --> INT2{{"P2-INT-01"}}
  INT2 --> REV01["P2-REV-01 Opus review"] & QA21["P2-QA-01 screenshot+a11y matrix"]
  REV01 & QA21 --> FIX2["*-F1 fixes"] --> G2(("G2"))
```

**Phase 3**
```mermaid
flowchart TD
  G2(("G2 merged")) --> AUD01["AUD-01 avoid list (Opus)"] & AUD02["AUD-02 a11y"] & AUD03["AUD-03 perf"] & AUD04["AUD-04 copy+reading level"] & AUD05["AUD-05 links/SEO/flows"] & AUD06["AUD-06 launch readiness"]
  AUD01 & AUD02 & AUD03 & AUD04 & AUD05 & AUD06 --> FIXS["FIX-SHELL"] & FIXU["FIX-UI"] & FIXF["FIX-FORMS"] & FIXP["FIX-PAGES"]
  OWNER[/"owner deliveries (async)"/] --> CNT01["CNT-01 brand"] & CNT02["CNT-02 contact/domain/socials"] & CNT03["CNT-03 story/team"] & CNT04["CNT-04 sources"] & CNT05["CNT-05 photos"] & CNT06["CNT-06A/B copy approvals"] & CNT07["CNT-07 form fields"]
  FIXS & FIXU & FIXF & FIXP & CNT01 & CNT02 & CNT03 & CNT04 & CNT05 & CNT06 & CNT07 --> RE["P3-RE-01 re-audit"]
  RE --> HUM["P3-HUM-01 SR pass + owner sign-off"] --> LCH["P3-LCH-01 launch"] --> G3(("G3"))
```

### 6.5 Suggested seat schedule (8 seats; more seats means fewer rounds)
| Round | SOL-1 | SOL-2 | SOL-3 | SOL-4 | AG-1 | AG-2 | FB-1 | OC-1 |
|---|---|---|---|---|---|---|---|---|
| P1 W0a | FND-01 | — | — | — | — | — | — | — |
| P1 W0b | FND-02 | FND-03 | FND-04 | — | — | — | — | — |
| P1 W0c | FND-05 | — | — | — | — | — | — | — |
| P1 W1-A | SHL-01 | FRM-01 | CIT-01 | PRM-01 | PG-HOME | PG-INV | QA-01 | FLG-01 |
| P1 W1-B | SHL-02 | FRM-02 | PG-WHY | PRM-02 | PG-ABOUT | PG-CON | PG-LEGAL | — |
| P1 W1-C | SEO-01 | BLK-01 | BLK-02 | PG-APPR | — | — | — | — |
| P1 W2 | INT-01 → fix merges | F1 fixes | F1 fixes | F1 fixes | F1 fixes | F1 fixes | QA-02 | QA-02 (split pages) |

| Round | OPUS-1 | AST-1 | AST-2 | AST-3 | AST-4 / SOL | AG-1 | AG-2 | FB-1 / OC-1 |
|---|---|---|---|---|---|---|---|---|
| P2 W0 | DS-01 | — | — | — | — | — | — | IMG-01 |
| P2 W1-A | PTH-01 | CMP-01 | CMP-03 | CMP-05 | CMP-06 | P2-PG-ABOUT | P2-PG-WHY | — |
| P2 W1-B | (idle; save quota) | P2-PG-HOME | CMP-04 | CMP-02 | CMP-07 | P2-PG-INV | P2-PG-CON | — |
| P2 W1-C | — | — | P2-PG-APPR | P2-PG-LEGAL | — | — | — | — |
| P2 W2 | REV-01 | INT-01 (SOL-1) | — | — | — | — | — | QA-01 |
| P2 W3 | — | F1 fixes by owner seats | … | … | … | … | … | — |
P3: OPUS-1 → AUD-01. AG-1 → AUD-02. FB-1 → AUD-03 + AUD-06. AG-2 → AUD-04. OC-1 → AUD-05. Then AST-1 = FIX-SHELL, AST-2 = FIX-UI, AST-3 = FIX-FORMS, AST-4 = FIX-PAGES, SOL-2 = L-CNT-A, SOL-3 = L-CNT-B, SOL-4 = CNT-BRAND + CNT-PHOTO, SOL-1 = re-audit runs + LCH-01.

### 6.6 Escalation, change requests, and contract changes
**DECISION NEEDED (stop and ask).** The trigger is any ambiguity about brand, copy, medical or statistical content, a new component, a new dependency, or a contract change.
1. Write `.swarm/decisions/<TASK-ID>.md`:
   ```
   DECISION NEEDED: <one question>
   Context: <file/requirement IDs>
   Options: A) … B) …   Recommended: A because …
   Blocking: yes|no  (if no: what I did in the meantime)
   ```
2. End your session with the same `DECISION NEEDED:` line as your final output. Don't guess. Don't put the content in a "temporary" form either, because temporary copy ships.
3. The Dispatcher answers, then appends `RESOLUTION (DN-xx): …` to `.swarm/decisions/RESOLVED.md` (Integrator-owned) and re-launches the task.

**Change request (you need someone else's file changed).** Write `.swarm/requests/<TASK-ID>.md` as `CHANGE REQUEST: <file> | <change> | <why> | blocking: yes/no`. If it isn't blocking, finish your own work against the current contract. The Integrator routes it to the owning task as an `-F` round.

**Contract change** (§1 names, Props, IDs, field names). Only the Dispatcher approves one. The Integrator implements it on `swarm/pN`, bumps the tag (`contracts-v1.1`), and posts the list of affected tasks. Open PRs from those tasks rebase onto the new tag.

### 6.7 Integration: branches, merge order, conflicts
| Item | Rule |
|---|---|
| Branches | `swarm/p1`, `swarm/p2`, `swarm/p3` (each cut from `main` after the previous gate merges). Task branches are named `p<N>/<task-id-lowercase>` (e.g. `p1/p1-pg-home`) and fix rounds `p<N>/<task-id>-f1`. |
| Worktrees | `git fetch && git worktree add ../ss-wt/<task-id> -b p1/<task-id> origin/swarm/p1`, then `npm ci` in the worktree. |
| PRs | one PR per task into `swarm/pN`. The title is `<TASK-ID>: <title>`. The body has the acceptance checklist ticked, the verification output, and links to any DN or CR files. |
| CI on every PR | `npm ci && npm run build && npm run check && npm run lint && npm test && npm run verify:dist && npm run verify:flags && npm run verify:ownership -- --base origin/swarm/pN`, plus a Netlify deploy preview |
| Merge order (P1) | FND-01 → (FND-02, FND-03, FND-04 in any order) → FND-05 (tag) → W1 PRs **in any order**. Files are disjoint, so the order only affects which stubs are live. Suggestion: primitives before blocks, blocks before pages, so preview screenshots get better as you go. → INT-01. |
| Merge order (P2) | DS-01 → PTH-01 and CMP-* → P2-PG-* → INT-01 → F1 rounds |
| Merge order (P3) | AUD reports (no code) → FIX-* and CNT-* as they're ready → RE-01 → LCH-01 |
| Squash merge | yes. The Integrator merges, and nobody else does. |
| Who resolves conflicts | **The Integrator.** Disjoint ownership means a real conflict signals one of two things. (a) An ownership violation: the PR is rejected and the agent re-does the work within its `Owns`. (b) A lockfile or config conflict: the Integrator regenerates it. A semantic conflict (two tasks disagree on behavior) becomes a DN to the Dispatcher. |
| Gate merge | the Integrator opens `swarm/pN → main` with the `G<N>.md` evidence. The Dispatcher approves it. |

### 6.8 Agent launch prompt (paste into any seat; fill the `<…>`)
```
You are <SEAT> working on the Steady Strides website, task <TASK-ID>.
Repo: https://github.com/zaidkan/Steady-Strides  Integration branch: swarm/p<N>
1. Read, in order: .kiro/steering/product.md, tech.md, structure.md, design-rules.md;
   .kiro/specs/steady-strides-site/design.md §1 (contracts) and the sections your task cites;
   your task block in .kiro/specs/steady-strides-site/tasks.md.
2. Create your worktree: git worktree add ../ss-wt/<task-id> -b p<N>/<task-id> origin/swarm/p<N> && cd ../ss-wt/<task-id> && npm ci
3. Edit ONLY the files listed under "Owns". Respect every item under "Respect". Do nothing under "Out of scope".
4. Owner copy is verbatim (wrap with owner()). Never invent copy, statistics, people, events, or photos.
5. On any ambiguity about brand, copy, medical or statistical content, or contracts: write .swarm/decisions/<TASK-ID>.md and
   end with "DECISION NEEDED: <question>". Do not guess.
6. Run every command under "Verify". All must pass. Then push and open a PR into swarm/p<N> titled "<TASK-ID>: <title>",
   with the acceptance checklist and the command output in the body.
```

---

## 7. Open decisions and owner blockers
The plain-language master list is **`docs/flags-register.md`**: OWNER-xx items for the owner, AGENT-xx items for agent findings. The DN table below is the agent-facing view of the same items, and each DN names its OWNER flag where one exists. Since we launch with flags (§9), no row here blocks launch.
**Bold** = blocks a gate. "Meantime" is what agents do until it's answered, which is also the default if nobody answers before the gate.
| DN | Question | Blocks | Decides | Meantime (default) |
|---|---|---|---|---|
| **DN-01** | Logo as SVG (full, S-mark only, and a reversed version for navy) | P3-CNT-01; final OG, favicon, footer logo, path geometry | Owner | Header uses the cropped PNG. Footer shows the text "Steady Strides" in League Spartan, white on navy (§8 C-6). PNG favicons. OG on a white field. |
| **DN-02** (OWNER-01) | Sources for every statistic, or approval of the plan §3 replacements | Full Why It Matters text | Owner | Previews show the badge. Production leaves the unproven sentences out. |
| DN-03 | Home hero CTA labels and targets | — | Owner (Dispatcher can approve) | Primary "Get in touch" → `/contact/?interest=programs`. Secondary "Get Involved" → `/get-involved/`. |
| **DN-04** (OWNER-02) | Contact email (ideally a domain address) | Form notifications | Owner | Email rows hidden. Contact error copy drops the "email us" clause. Submissions are still saved in Netlify. |
| DN-05 (OWNER-05, ⏸ parked) | Domain name and ownership | Nothing; parked for later | Owner | Launch on the free Netlify address. `SITE_URL` defaults to it. Switching later is a settings change plus a redirect. |
| DN-06 (OWNER-06/07) | Founder story (2–4 sentences); team names, titles, bios, photos | — | Owner | Story card and team grid are built. Previews show the slots, and production hides them. |
| DN-07 | Real photos (with consent), or approval of the P2-IMG-01 shortlist | — | Owner | Photo slots built. Dashed boxes on previews. Live is photo-free with the path as the hero visual (OWNER-08). |
| DN-08 | Volunteer and partner form fields (§3.2 proposal); volunteer roles with "Good fit if…" | — | Owner | Ship the §3.2 fields (U). Role-card slot built, dashed on previews, hidden live (OWNER-15). |
| DN-09 | Social links | — | Owner | Dashed slots on previews. Hidden live (OWNER-04). |
| DN-10 | Donation platform (Zeffy / Givebutter / PayPal Giving Fund); IRS status and EIN | `features.donations`, `irsApproved` | Owner | Both flags false. Donate → `#donate` "coming soon". |
| DN-11 | Spanish version? | — | Owner | Not at launch. All copy lives in `src/content/`, `lang="en"` set, no i18n routing yet. |
| DN-12 | The partner sentence is missing punctuation: "…community organizations let's bring programs…". OK to add a colon ("…organizations: let's bring…")? | G3 polish | Owner | Ship verbatim. Listed in the AUD-04 report. |
| DN-13 | Heading case: the brief uses Title Case for some headings ("Who We Are", "Get Involved", "Contact Us") and sentence case for others ("Who is hit hardest"). The plan says sentence case. Normalize? | AV-18 | Owner | Verbatim. No CSS `text-transform`. |
| DN-14 | The footer says "© 2026". Use the build year automatically? | — | Owner/Dispatcher | Build year (`new Date().getFullYear()`). |
| DN-15 | Risk test: CDC page or ADA's interactive version? | — | Dispatcher | CDC (no fundraising prompts). P3-AUD-05 checks it renders well on mobile. |
| DN-16 | Email list provider: Mailchimp or Buttondown | — | Owner | Netlify form `newsletter`. The owner exports it as CSV later. |
| DN-17 | Analytics: Cloudflare Web Analytics (free) or Plausible (paid) | LCH-01 | Owner | Cloudflare Web Analytics at launch (GUESS: it's the free, cookie-free option). |
| DN-18 | "Is it free? Do I need insurance?" Owner answers for a short FAQ near the top of Home/Approach (plan §2, RAM pattern) | — | Owner | No FAQ. Nothing implies cost or insurance terms. |
| **DN-19** | Approve the Privacy page draft. Who handles deletion requests? | Owner OK at G3 (OWNER-14) | Owner | Ships live as written and is listed as an open flag until the owner approves. |
| **DN-20** | Approve the `pending()` strings: Home risk-check block, inline disclaimers, Approach tools copy, Donate "coming soon" | Owner OK at G3 (OWNER-13) | Owner | Ships live as written and is listed as an open flag until the owner approves. |
| DN-21 | Add the endocrinologist statistic (9 of 32 Appalachian counties; plan §3)? | — | Owner | Not added. |
| DN-22 | Cite "The good news" and the Columbus/Franklin County sentence? | — | Owner | Not cited. They're not statistics. |
| DN-23 | Netlify account owner; enable form detection; notification email | **G1 form test**, G3 | Owner + Dispatcher | The Dispatcher's Netlify account for previews. The site transfers to the owner before launch. |
| DN-24 | Meta description for Why It Matters (§2.4) | G3 | Owner | Ship as P. |
| DN-25 | Should the gold Donate show at all before donations are possible? (§8 R-07) | — | Owner | Show it, routed to `#donate` coming-soon (plan §5 decision). |

---

## 8. Conflicts and risks

### 8.1 Conflicts found in the sources (and how this plan resolves them)
| ID | Conflict | Resolution |
|---|---|---|
| C-1 | The brief says gold is for "accents, highlights, **secondary buttons**". The plan reserves gold for the single Donate button and shows gold fails contrast as text on white (2.67:1). | **The plan wins** (accessibility and its explicit decision). Secondary buttons are navy outline. Gold fill is Donate only. |
| C-2 | The brief's nav includes **Home**. The plan's mockup omits it. | **The brief wins** (owner sitemap). Home stays in the nav. |
| C-3 | The brief puts the disclaimer in the "footer *or* small text on Approach". The plan says footer and Approach. This task adds inline next to every health action. | Use the superset: footer on every page, Approach body, and inline (§3.4). |
| C-4 | The plan says headings are sentence case. Several owner headings are Title Case. | Verbatim wins. Never use `text-transform`. Owner decides (DN-13). |
| C-5 | The plan's mockup uses "[Take the risk test ↗]". The avoid list bans glyphs on buttons. | The external icon is an SVG added by ExternalLink, with sr text. No text glyph. |
| C-6 | **The logo PNG is RGB with no alpha channel** (an opaque white background, checked from the file header), 2000×2000 with wide margins, and it has a faint off-white box behind the S-mark. It can't sit on the navy footer, the mist background, or an OG image on navy. | Crop and flatten it for the header only. Text wordmark in the footer and white-field OG until DN-01. Agents must not redraw or recolor the logo. |
| C-7 | The task and plan ask for "`NonprofitOrganization` JSON-LD". **That isn't a schema.org type** (schema.org/NonprofitOrganization returns 404). | Use `@type: "NGO"` (schema.org/NGO exists), with `nonprofitStatus: "Nonprofit501c3"` and `taxID` only when `irsApproved`. |
| C-8 | The brief hard-codes "© 2026". The launch may be in 2027. | Build year (DN-14). The rest of the legal line stays verbatim. |
| C-9 | The plan's Home mockup adds sections that aren't in the brief (the risk check, Join-us links, inline signup), and **paraphrases the hero subheadline** ("…brought to underserved communities in Ohio."). | The brief's hero sub is used verbatim. Plan-only sections are kept (settled design) but their copy is `pending()` (DN-20). Join-us links and signup reuse owner strings. |
| C-10 | Plan §9 orders the work Design → Build. This task orders it Functionality → UI → Polish. | This task's three phases supersede it. The plan's "owner signs off on mockups before build" becomes **owner sign-off on the P2 deploy preview** at G2. Risk: visual rework after function is done. That's acceptable, because P2 changes no structure. |
| C-11 | The plan wants volunteer role cards with "Good fit if…". The brief has no roles. | Not built until the owner supplies roles (DN-08). |
| C-12 | The brief lists Approach focus areas as "1.–6." and says "use cards or icons". The plan says no numbering and use a list. | No numbers (not a sequence). Icon list with gold rules. Numbering in the brief is just document formatting. |
| C-13 | The plan's hero sketch has the path "draw in from the right beside the photo". There are no photos yet. | The path is the hero visual until photos arrive. Layouts must be complete without photos. |
| C-14 | The brief's Footer line "[Add EIN once confirmed.]" and Donate note conflict with the plan's `irsApproved` flag only in timing. | Gated entirely by `irsApproved`. Build fails if the flag is on without an EIN. |
| C-15 | The brief §4 example alt "Steady Strides logo". For a linked logo, the alt should name the destination. | Header logo alt = "Steady Strides home". Standalone logo images use "Steady Strides logo". |

**Stack check:** Astro (static) plus plain CSS custom properties holds up. Nothing here needs a client framework, and Astro's `injectRoute` (still in the current integrations API, checked 2026-12-18) gives a clean way to keep flagged pages out of the build. Current Astro is **7.5.2**, which needs Node ≥ 22.23. The sandbox has Node 24. FND-01 pins exact versions. There's no reason to deviate.

### 8.2 Top risks
| ID | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| R-01 | **Statistics accuracy:** a funder finds a wrong number | High / high | Unverified claims never render on production (§3.5). `build:strict` report lists them. Agents can't mark claims verified. DN-02 sits first on the owner checklist. AUD-05 re-opens every source URL in a browser before launch. |
| R-02 | **Gold contrast** regressions in P2 (gold text on white, gold focus on mist) | Medium / high | Semantic tokens only (`--accent-text` for text). AV-34 audit table. axe on every PR. Gold rules in `design-rules.md` steering, loaded by every agent. |
| R-03 | **Rural mobile performance:** fonts and photos blow the budget | Medium / high | Self-hosted subset fonts with only the body font preloaded. AVIF/WebP with `sizes`. Lighthouse CI budgets in P2 and P3. Zero-JS default. Photo-free layouts as the baseline. |
| R-04 | **Owner content arrives late** (email, domain, sources, story) | High / medium | Every missing item renders gracefully. PreviewNotice and `docs/flags-register.md` list what's missing. Nothing blocks launch (§9). P3 content swaps are small, isolated tasks that can land any time. |
| R-05 | **Swarm collisions:** two agents edit one file, or an agent invents its own component | Medium / medium | `verify:ownership` in CI. Frozen contracts. Linked chains. "New component = DN". One Integrator merges everything. |
| R-06 | **Copy drift:** an agent "improves" owner copy | High / high | `owner()` + `tests/copy.test.ts` fails on any change. Copy edits only through `approved(…, DN)`. |
| R-07 | Donate shows everywhere but leads to "coming soon", which can read as unfinished | Medium / low | Honest copy with an immediate signup. DN-25 lets the owner hide it until donations are on. |
| R-08 | Netlify drops the `?form=` query on the no-JS redirect | Low / low | Generic thanks fallback. Checked in INT-01. |
| R-09 | Link checker false failures (cdc.gov and JOM return 403 to bots) | High / low | Skip list in `linkinator.config.json` plus a manual browser check in AUD-05. |
| R-10 | **Free-tier seats** produce low-quality or partial work, or run out mid-task | Medium / medium | Free seats get only LIGHT/AUDIT tasks (read-only reports or isolated scripts). Their work is never on the critical path. Any task can be re-run on another seat. |
| R-11 | **Claude Pro quota** runs out during design-lead work | Medium / high | Opus gets exactly 4 DESIGN-LEAD tasks. DS-01 writes `docs/visual-spec.md` so Astra seats can carry on without Opus. If quota runs out, an AST seat finishes PTH-01 or REV-01 from the spec. |
| R-12 | Scroll-driven animation support differs across browsers | Low / low | Progressive enhancement. The static drawn path is the baseline (§4.1). |
| R-13 | Spam on Netlify forms | Medium / low | Honeypot plus Akismet. The reCAPTCHA escalation needs an owner decision. |
| R-14 | Health or legal exposure: a resident sends medical details, or reads content as advice | Low / medium | Message hint "Please don't include medical details." Disclaimers (§3.4). The privacy page claims no compliance. |

---

## 9. Flags and content slots (launch-with-flags policy)

Steady Strides is brand new, so **we launch before every owner item exists.** This section overrides any earlier line that says a missing item "fails the build" or makes a section "omitted entirely".

**The master list** is `docs/flags-register.md` (human-readable, kept by the Integrator). `OWNER-xx` items are the owner's to supply, and `AGENT-xx` items are problems found during planning. The design §7 DN table maps onto these IDs.

### 9.1 Rules
1. **Build the slot now.** Every owner-dependent element gets its final layout space, component, and styling in P1/P2, empty or not.
2. **Previews show the gap, live hides it.** On dev and deploy previews, an empty slot renders `ContentSlot` (a dashed box: "Photo needed · OWNER-08 · Hero photo…"), and `PreviewNotice` lists every open flag. On production (`CONTEXT=production`), an empty slot renders nothing, the layout closes up, and no placeholder text ever appears.
3. **Production never fails on owner content.** Only config mistakes fail a build: `donations:true` without a URL, `irsApproved:true` without a valid EIN, an unknown flag ID, or a slot with a flag missing from the registry.
4. **Statistics:** an unverified claim is **left out** on production and badged on previews (§3.5).
5. **Track everything.** Each slot names its flag. `src/content/flags.ts` is the code registry. `tests/flags-register.test.ts` fails if a flag ID appears in code but not in the register, or the reverse.
6. `npm run build:strict` is a **report**, not a gate. It fails and prints every open flag, and the result goes into the G3 evidence.

### 9.2 Code contract (added to `contracts-v1`)
```ts
// FlagId lives in src/content/types.ts (FND-03): export type FlagId = `OWNER-${string}` | `AGENT-${string}`;
// src/content/flags.ts  (created by P1-FND-04; in P3 the Integrator flips statuses when content PRs merge)
export const flags: Record<FlagId, { title: string; status: 'open' | 'owner' | 'resolved' | 'parked'; affects: string[] }>;
export function isOpen(id: FlagId): boolean;
```
`ContentSlot` Props are in the §1.4 table. `requireAtLaunch(value, flag)` (§1.3) records the flag instead of throwing.

### 9.3 Where the slots go
| Page / place | Slot | Flag | Kind | Built in | Preview shows | Live shows while empty |
|---|---|---|---|---|---|---|
| Home hero | `homeHero` photo | OWNER-08 | photo 3/2 | P1-PG-HOME (place), P2-PG-HOME (layout) | dashed 3:2 box beside or below the headline | single-column hero with the path artwork as the visual |
| Home Join us | `homeJoin` photo | OWNER-08 | photo 4/3 | same | dashed box | links + signup only |
| About `#our-story` | story card: text, founder name/title, `aboutStory` photo | OWNER-06 | card | P1-PG-ABOUT + `StoryCard` composition from Section + Img + ContentSlot | full card with dashed text and photo boxes | section hidden |
| About `#our-team` | team grid of TeamMember | OWNER-07 | card ×3 | P1-PG-ABOUT | 3 dashed sample cards | section hidden |
| Approach intro | `approachHero` photo | OWNER-08 | photo 3/2 | P1-PG-APPR | dashed box | text only |
| Approach `#upcoming` | event list | OWNER-12 | — | P1-PG-APPR | owner fallback line + signup (that's real owner copy, so no dashed box) | same |
| Get Involved `#volunteer` | `involvedVolunteer` photo; role cards | OWNER-08, OWNER-15 | photo 4/3; card | P1-PG-INV | dashed boxes | form only |
| Get Involved `#partner` | `involvedPartner` photo | OWNER-08 | photo 4/3 | P1-PG-INV | dashed box | form only |
| Get Involved `#donate` | platform button; 501(c)(3)/EIN note | OWNER-09, OWNER-10 | text | P1-PG-INV | "coming soon" state + dashed note "Donation platform needed · OWNER-09" | "coming soon" state |
| Contact `#details` | email, phone, address, socials | OWNER-02/03/04 | text | P1-PG-CON | dashed row per missing item | rows hidden |
| Footer | email, socials, reversed logo | OWNER-02/04/11 | text / photo | P1-SHL-02 | dashed items | hidden; text wordmark |
| Why It Matters | the 3 claims | OWNER-01 | — (Claim badge) | P1-PG-WHY | badge | sentences left out |

### 9.4 Who changes what
| Change | Task |
|---|---|
| `ContentSlot` component + fixture | P1-BLK-02 (P1), P2-CMP-05 (visual), P3-FIX-UI |
| `flags.ts` registry | P1-FND-04 creates it. In P3, the Integrator flips statuses directly on `swarm/p3` when a content PR merges, and updates the register in the same commit. |
| `flags-register.test.ts` | P1-QA-01 |
| Slot placement on each page | the page's P1 task (see the table) and its P2 task (layout) |
| `docs/flags-register.md` | Integrator only (`.swarm/requests/` to propose) |
