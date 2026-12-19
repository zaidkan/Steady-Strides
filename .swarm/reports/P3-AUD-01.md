# P3-AUD-01: Avoid-list audit

- **Branch:** `p3/p3-aud-01`, from `origin/swarm/p3` at `1c49d54`
- **Mode:** RB-AUDIT (read-only). This report is the only file changed.
- **Scope:** every built page, in both builds:
  - **preview:** `npm run build`
  - **production:** `CONTEXT=production npm run build`
  - **pages:** `/`, `/about/`, `/approach/`, `/why-it-matters/`, `/get-involved/`, `/contact/`, `/privacy/`, `/thanks/`, `/404.html`
  - **sources:** `src/**`
- **Checklist:** design.md §5 (AV-01 to AV-37), §1.1 gold rules 1–4, §4.2 motion list, §4.3 imagery.

## Summary

| Result | Count | Items |
|---|---|---|
| ✅ pass | 34 | AV-01 to AV-17, AV-19 to AV-30, AV-33 to AV-37 |
| ❌ open (blocked on a decision or deploy) | 3 | AV-18 (DN-13), AV-31 and AV-32 (DN-23) |
| New items | 2 | AV-38 (could), AV-39 (could) |

- No *must* findings. No code fault breaks an avoid-list rule today.
- The 3 open items wait on an owner decision (DN-13) or a Netlify deploy preview (DN-23). Local evidence for all 3 is recorded below.

## Method and evidence

**V-DIST**

| Command | Result |
|---|---|
| `npm run verify:dist` (preview) | `Checked 9 HTML pages and built CSS.` |
| `CONTEXT=production npm run verify:dist` | `Checked 9 HTML pages and built CSS.` |
| `npm run verify:flags` | `Flags OK: resources=false, news=false, events=false, reports=false` |
| `npm run verify:links` | `✓ Successfully scanned 17 links` |

**§5 greps over `src/`**
- `box-shadow`: 0 matches.
- `gradient`: 0 matches.
- Hex, `rgb()` or `hsl()` outside `tokens.css`: 0 matches.
- `text-transform`, `uppercase`, `letter-spacing`: 0 matches.
- `text-align: center`: 3 matches, none of them body text:
  - `Button.astro:99` (button labels)
  - `Citation.astro:56` (the superscript number box)
  - `ContentSlot.astro:47` (the preview-only slot)
- `:hover` rules containing `transform`, `scale`, `translate` or `shadow`: 0 matches.
- `animation|transition|@keyframes`: matches only the files that own §4.2 items 1–6 (see AV-24).

**Text scan of the built HTML** (Node, both builds, scripts, styles and PreviewNotice stripped)
- `\b0[1-9]\b`
- CTA words
- placeholder words
- AI-vocabulary list
- `<span>` inside `h1`–`h3`
- © year
- 501(c)(3) / EIN
- digit review
- `mailto:`

**Browser pass** (Puppeteer with system Chrome, served from scratch copies of the builds)
- **Coverage:** 9 pages × 375 and 1280px × 2 builds, with reduced motion set.
- **Computed-style walk of every visible element:**
  - Text and background colors are mapped to palette names; anything off-palette is flagged.
  - Gold text on a light background is flagged.
  - `ink-soft` on navy is flagged.
  - Every gold background, border and stroke is listed.
  - Font family and weight are recorded.
  - Icon stroke width is recorded.
- **Widow check:** the last heading line is under 20% of the box width and the heading has more than 2 words.
- **Gold-fill count:** the page is scrolled in 600px steps, counting visible gold fills in each step.
- **Keyboard focus walk:** Tab through every focusable element, recording outline color, width and contrast against the actual background.
- **Anchor and orphan check:** every same-page and cross-page `#hash` is checked, and every page must be linked from nav or footer.
- **Measure check:** every `main p/li/dd` and footer `p` at 1280 and 1440px, measured in real `ch`.
- **Screenshots:**
  - Full-page production at 1280px: Home and About.
  - Production also at 375px: Home and Why It Matters; at 1280px: Get Involved.
  - They were saved to the session scratchpad and not committed, since the audit edits no other path.
  - `scripts/screenshots.mjs` was not used, because it writes into `.swarm/reports/P2-QA-01/`, which this task does not own.

## AV-01 to AV-37

Lane names follow design §6.2. The P3 fix lane is given when an item is ❌.

### Look and layout

| ID | Result | Evidence | Lane |
|---|---|---|---|
| AV-01 | ✅ | Hex values appear only in `src/styles/tokens.css:3-11`. The computed-style walk found 0 off-palette text or background colors in either build. Fonts are League Spartan and Atkinson Hyperlegible Next, both sans-serif. No cream or terracotta. | CORE |
| AV-02 | ✅ | `rg box-shadow src` → 0. Focus uses `outline` (`base.css:133-140`). | CORE |
| AV-03 | ✅ | `rg gradient src` → 0. There are no photos, so no scrim is needed. | CORE |
| AV-04 | ✅ | 3 different compositions (screenshot `/about/` and `/` at 1280):<br>• **Mission / Vision / Purpose:** Mission has a gold 48×4 rule and a `--step-1` lead; Vision is plain; Purpose uses `--text-soft` (`about.astro:176-207`).<br>• **Highlights:** a 3-column icon row with no box (`HighlightList`).<br>• **Focus areas:** a list with a 4px gold left rule (`FocusAreaItem.astro:32`). | PAGE-ABOUT, BLOCKS |
| AV-05 | ✅ | Centered text is limited to button labels and the menu label. The hero is left-aligned at every width. The longest line measured is **68ch** (`/privacy/` at 1280), and nothing exceeds 68ch at 1280 or 1440. | CORE, SHELL |
| AV-06 | ✅ | One icon style: Lucide/Tabler outline with `stroke-width="1.5"` (`Icon.astro:255`), measured at 32, 24 and 14px. No filled circles behind icons. | PRIMITIVES |
| AV-07 | ✅ | No carousel, swiper, autoplay, `<dialog>`, modal, pop-up or cookie banner in `src/` or `dist/`. The only grep hit is the word "counterparts" in `why.ts:16`. | — |
| AV-08 | ✅ | 0 `<iframe>`. No `src="http…"` scripts in any page; both `<script>` tags on `/` are first-party `/_astro/` modules. Social links are not rendered (OWNER-04 is null). | SHELL |
| AV-09 | ✅ | 2 families (League Spartan Variable 700 for display; Atkinson Hyperlegible Next Variable 400 and 700 for body). 2 weights in use. Every `font-weight` uses a `--weight-*` token except the `@font-face` ranges in `fonts.css`. | CORE |
| AV-10 | ✅ | Custom `favicon.ico`, `favicon-32.png` and `apple-touch-icon.png`. Titles are `<page> \| Steady Strides`. The custom 404 title is "We can't find that page. \| Steady Strides". | SEO |

### Type and copy

| ID | Result | Evidence | Lane |
|---|---|---|---|
| AV-11 | ✅ | 0 `text-transform`, `uppercase` or `letter-spacing` in `src/`. The only all-caps text is inside the logo image and the OG image. | CORE |
| AV-12 | ✅ | 0 `span`, `em`, `strong` or `mark` inside a visible `main h1–h3` or callout. | — |
| AV-13 | ✅ | Production text has 0 matches for `\b0[1-9]\b`. The 37 preview matches are all `OWNER-0N` codes inside preview-only ContentSlots. | — |
| AV-14 | ✅ | 0 matches for `→ ↗ » › &rarr; &raquo;` in `dist/**/*.html`. External links use the SVG from ExternalLink. | — |
| AV-15 | ✅ | 0 buttons or links reading Submit, Click here, Read more or Learn more. Labels found include "Get in touch", "Join the list", "Partner with us", "Take the 1-minute risk test (CDC)" and "Join the email list". | — |
| AV-16 | ✅ | Production contains only the 2 approved "coming soon" strings: Approach "Programs are coming soon." and Donate "Online giving is coming soon." There is no `[`, lorem, TBD, TODO, `XX-` or `Name]`. Slot text such as "Text needed · OWNER-02" appears in preview only. | — |
| AV-17 | ✅ | `rg -i 'leverage\|holistic\|robust\|journey\|unlock\|empower\|passionate\|welcome to'` over `src/content`, components and pages finds "empower*" only in owner copy:<br>• `about.ts:7`<br>• `home.ts:33`<br>• `site.ts:12`, which is `owner()`<br>No hits in `ui()` or `pending()` strings. | — |
| AV-18 | ❌ open | Heading case is mixed.<br>• **Title Case:** "Who We Are", "Our Mission", "Who We Serve", "Get Involved", "Contact Us", "Our Approach".<br>• **Sentence case:** "Focus areas", "Check your risk", "Send us a message", "Other ways to reach us", "Stay connected", "Who is hit hardest", "Upcoming programs and events".<br>DN-13 is still open, so this item is blocked rather than failed. See **AUD-01** below. | GLOBAL-CONTENT / CNT (owner) |
| AV-19 | ✅ | 0 widowed headlines at 375 or 1280px on any page in either build. `text-wrap: balance` is set on headings (`base.css:42`) and the callout. | CORE |
| AV-20 | ✅ | Every page shows "© 2026"; today is 2026-12-18. The year comes from the build date, `copyrightYear: new Date().getFullYear()` (`site.ts:14`), as DN-14 decided. | GLOBAL-CONTENT |

### Motion

| ID | Result | Evidence | Lane |
|---|---|---|---|
| AV-21 | ✅ | 0 IntersectionObserver, AOS or reveal libraries. | — |
| AV-22 | ✅ | No `:hover` rule moves, scales or adds a shadow. Hover changes color only:<br>• `base.css:75-81` (links)<br>• `Button.astro:102-105`<br>• `HealthAction.astro:61` | PRIMITIVES, BLOCKS |
| AV-23 | ✅ | No counters or tickers. No number animations. | — |
| AV-24 | ✅ | The motion inventory equals §4.2:<br>1. Hero draw: `PathSegment.astro:124-128`, 1.2s, gold starts 150ms later.<br>2. Scroll-driven connectors: `PathSegment.astro:134-147`, `entry 10% cover 45%`.<br>3. Menu: `Header.astro:253-262`, opacity plus transform at `--dur-fast`.<br>4. `<details>`: PreviewNotice, native, not animated.<br>5. Form: `Form.astro:170-195`, fade at `--dur-fast` and the check draws once in 300ms.<br>6. Hover and focus color: `base.css:72`, Button, HealthAction.<br>Smooth scroll is set only under no-preference (`base.css:21`). Reduced motion turns everything off (`base.css:164-170`). | — |

### Trust and content

| ID | Result | Evidence | Lane |
|---|---|---|---|
| AV-25 | ✅ | The only digits in production copy are the © year, the Privacy "Last updated" date and "1-minute" in the CDC link label. No impact numbers, testimonials, quotes or logo walls. | — |
| AV-26 | ✅ | Production shows **no** statistics. The 3 unsourced claims are left out of production, and the Sources section is hidden. In preview they appear as `mark.unsourced` with an OWNER-01 badge. | CITATIONS |
| AV-27 | ✅ | No photos at launch. The only raster images are the logo, the favicons and the OG card. Layouts look complete without photos (screenshots of Home, About and Get Involved). | — |
| AV-28 | ✅ | 0 matches for 501(c)(3), tax-deductible or EIN in either build (`irsApproved: false`). | — |
| AV-29 | ✅ | `verify:links`: 17 links OK. The browser anchor check found 0 dead same-page or cross-page `#hash` links in either build. | QA-TOOLS |
| AV-30 | ✅ | Every live page is linked from the header nav or the footer (Privacy is in the footer). Thanks and 404 are endpoints by design. | SHELL |
| AV-31 | ❌ open | Needs the Netlify deploy preview (DN-23). Locally, Form success and error states are covered by `forms.test.ts` and the gallery. See **AUD-02**. | INFRA / QA |
| AV-32 | ❌ open | Needs a public URL for the Facebook Sharing Debugger and LinkedIn Post Inspector (DN-23). Locally:<br>• `public/og-default.png` is 1200×630, with navy and gold on white and a navy band.<br>• `og:title`, `og:image` and `twitter:card` are present on `/`.<br>See **AUD-02**. | SEO / INFRA |
| AV-33 | ✅ | No icon-only `mailto:` anywhere. The email is null (OWNER-02), so production shows no email, and preview shows a labeled slot. Re-check once OWNER-02 lands. | SHELL, PAGE-CONTACT |

### Color and contrast

| ID | Result | Evidence | Lane |
|---|---|---|---|
| AV-34 | ✅ | See the gold-usage table below. All uses pass rules 1–4. | — |
| AV-35 | ✅ | At most **1** gold fill per viewport at rest on every page, at 375 and 1280px, in both builds. Count 0 at 375px on `/get-involved/`, `/contact/` and `/thanks/`: MobileCTABar is hidden there (`MobileCTABar.astro:12`). Gold fill appears only on `.button[data-variant='donate']`. | SHELL, PRIMITIVES |
| AV-36 | ✅ | The keyboard walk covered 13–46 focusables per page in each build, at both widths. Every one showed a 3px solid outline. Only 3 combinations occur:<br>• navy on paper, 14.03:1<br>• navy on mist, 12.85:1<br>• gold on navy, 5.25:1<br>0 failures. | CORE, SHELL |
| AV-37 | ✅ | The computed-style walk found 0 `ink-soft` text on navy. The source guards are `ContentSlot.astro:51` and `HealthDisclaimer.astro:28`. | — |

## AV-34 gold-usage table

**Background ratios:**
- gold `#C8962A`: 2.67:1 on paper, 2.45:1 on mist, 5.25:1 with navy.
- gold-ink `#8C6519`: 5.26:1 on paper, 4.82:1 on mist.

| # | Where (file:line) | Token | Use | Background | Ratio | Rule | OK |
|---|---|---|---|---|---|---|---|
| G1 | `Button.astro:138-142` | `--accent` | Donate button **fill**, with navy label | paper, mist (header, MobileCTABar, Get Involved) | label 5.25:1 | 3, 4 | ✅ |
| G2 | `Button.astro:142` | `--accent-text` | Donate hover border (decorative edge on its own gold fill) | gold | n/a, decorative | 2 | ✅ |
| G3 | `Button.astro:128-134` | `--accent` | Secondary button on navy: hover text and border | navy | 5.25:1 | 1, 2 | ✅ |
| G4 | `base.css:75-77` | `--accent-text` | Link hover text | paper, mist | 5.26:1, 4.82:1 | 1 | ✅ |
| G5 | `base.css:80-81` | `--accent` | Link hover text inside `[data-tone='navy']` (footer, callout) | navy | 5.25:1 | 1 | ✅ |
| G6 | `tokens.css:20`, `base.css:138-140`, `Section.astro:64`, `CalloutBanner.astro:30` | `--focus-dark` (gold) | Focus ring | navy only (measured) | 5.25:1 | 2 | ✅ |
| G7 | `CalloutBanner.astro:59` | `--accent` | 48×4 rule above the callout | navy | decorative | 2 | ✅ |
| G8 | `Footer.astro:121-128` | `--accent` | Rule under the wordmark | navy | decorative | 2 | ✅ |
| G9 | `Footer.astro:182` | `--accent` | 1px top border on `.footer-base` | navy | decorative | 2 | ✅ |
| G10 | `about.astro:197` | `--accent` | Mission lead rule (`.mvp-lead`) | paper | 2.67:1, decorative | 2 | ✅ |
| G11 | `FocusAreaItem.astro:32` | `--accent` | 4px left rule | paper | 2.67:1, decorative | 2 | ✅ |
| G12 | `PathSegment.astro:81-82` | `--accent` | Gold strand of the path (hero, connectors, end mark) | paper, mist | decorative | 2 | ✅ |
| — | logo image, `og-default.png` | raster | Brand mark artwork | paper | logo, exempt | — | ✅ |

- **Rule 1:** no gold text on a light background. The computed walk found 0 elements with gold text outside navy.
- **Rule 3:** the only gold fill is G1.
- **Rule 2:** every indicator that carries meaning is on navy (G3, G5, G6). Gold on paper or mist is decorative only (G10–G12).
- **Rule 4:** text on a gold fill is always navy.

## Findings

Fix lanes follow the P3 task blocks: P3-FIX-SHELL, P3-FIX-UI, P3-FIX-FORMS, P3-FIX-PAGES and the content lanes.

| ID | Sev | AV | File | Lane | Evidence | Fix |
|---|---|---|---|---|---|---|
| AUD-01 | should | AV-18 | `src/content/pages/*.ts` (headings); owner copy is in `docs/owner-content-brief.md` | Content (CNT / GLOBAL-CONTENT), **DECISION NEEDED: DN-13 (owner)** | 7+ Title Case headings sit next to 7+ sentence-case headings (lists in AV-18). | When DN-13 is decided, change the heading strings in content `.ts` to the chosen case; no CSS `text-transform`. Agent-written `ui()` headings ("Focus areas", "Send us a message", "Other ways to reach us", "Stay connected", "Check your risk", "Upcoming programs and events", "Tools you can use today") can change without owner input. Owner headings stay verbatim unless the owner agrees. |
| AUD-02 | should | AV-31, AV-32 | Netlify site (no repo file) | INFRA / P3 QA, **blocked on DN-23** | No deploy preview exists, so live form submission and the social share debuggers cannot be run. | After DN-23:<br>1. Submit the Contact, Volunteer, Partner and EmailSignup forms on the deploy preview. Confirm the success block and `/thanks/` on success, and the inline error on a 4xx response, using offline DevTools.<br>2. Paste the preview URL into the Facebook Sharing Debugger and the LinkedIn Post Inspector, and confirm the 1200×630 card and title. |
| AV-38 | could | new: no empty landmark wrappers | `src/components/Footer.astro` (`.footer-connect`) | P3-FIX-SHELL | In production, every page renders an empty `<div class="footer-connect"></div>`, because OWNER-02 (email) and OWNER-04 (socials) are both null. It is an empty grid item inside `.footer-inner`. | Render the wrapper only when it has a child: wrap lines 42+ in `{(email \|\| socials?.length \|\| <the same condition that renders the OWNER-02/OWNER-04 ContentSlots>) && (<div class="footer-connect">…</div>)}`. This keeps the preview slots and drops the empty grid cell in production. |
| AV-39 | could | new: no section that promises more than it shows | `src/pages/contact.astro` (`#details`) | P3-FIX-PAGES, **DECISION NEEDED (copy)** | In production, "Other ways to reach us" contains only "Location: Columbus, Ohio", because email and phone are null (OWNER-02 and OWNER-03). On desktop it sits in a mist card beside the form. | Either:<br>(a) until OWNER-02 or OWNER-03 lands, keep the card but add the existing `ui()` line pointing back to the form (dispatcher approves the wording), or<br>(b) keep it as is and close this once OWNER-02 lands.<br>Do not invent contact details. |

## Observation (no finding)

`scripts/check-dist.mjs:32,203` decides the noindex expectation from `process.env.CONTEXT`. After `CONTEXT=production npm run build`, running `verify:dist` without `CONTEXT=production` reports a false "Expected robots noindex" error. This is by design (the env must match the build), but V-PROD docs should spell out `CONTEXT=production npm run verify:dist`. The script already skips `.content-slot` and `.preview-notice` text for AV-13 and AV-16 (lines 139–171), so the preview `OWNER-0N` hits seen by the raw grep are not flagged.

## Cross-references (not avoid-list items)

P2-REV-01 items still open after Gate 2, for P3-FIX lane planning:
- **REV-05:** prose vs wide left edge. At 1280px the Home "Check your risk" section starts at x≈243, while neighbouring sections start at x≈96 (screenshot of `/` at 1280).
- **REV-08:** `viewport-fit=cover` is still at `BaseLayout.astro:39`.

## Verification

- **V-DIST:** preview and production `verify:dist`, plus `verify:flags`, all pass (see Method).
- **`verify:links`:** pass.
- **§5 greps:** results above.
- **Screenshots:** production Home and About at 1280px, reviewed.
- **V-OWN:** `npm run verify:ownership -- --base origin/swarm/p3` (result in the PR body).
