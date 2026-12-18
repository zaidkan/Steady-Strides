# P1-PG-INV report: Get Involved page

Branch `p1/p1-pg-inv`, based on `origin/swarm/p1` @ 942079a.

## Delivered (Owns only)
- `src/content/pages/involved.ts`: the full `InvolvedContent`.
  - Owner copy is verbatim via `owner()`: h1, intro, and the four headings and bodies. The partner sentence keeps its missing punctuation (DN-12).
  - Donate "coming soon" is `pending(…, 'DN-20')`. "Join the email list" is `ui()` and links to `href('involved','stay-connected')`.
  - `involvedSlots` holds the `ui()` labels for the preview-only ContentSlots.
- `src/pages/get-involved.astro`:
  - Header: h1, intro, and the jump nav `<nav aria-label="On this page">`.
  - Sections in owner order: `#volunteer` (`Form volunteer`), `#partner` (mist, `Form partner`), `#donate`, and `#stay-connected` (mist, EmailSignup with no inner heading).
  - ContentSlots: OWNER-08 photos (volunteer and partner; they become `Img` when `photos.*` is set), OWNER-15 volunteer roles (there are no role cards, DN-08), and OWNER-09 donation platform (only while `donations` is false).
  - The `#donate` states are driven only by `features`. `DonateAction` JSON-LD is added only when `donations` is true.

## Acceptance
- [x] R-INV-1…3: h1 "Get Involved" and the owner intro. `#volunteer`, `#partner`, `#donate`, `#stay-connected` are in order, with forms `volunteer`, `partner`, `newsletter`.
- [x] R-INV-4/5 and the local flag flips (all reverted; `features.ts`, `integrations.ts`, `site.ts` are clean):
  - **Default:** owner Donate text, the "coming soon" line, a "Join the email list" link to `/get-involved/#stay-connected`, and the OWNER-09 slot.
  - **`donations: true`** (test Zeffy URL): Donate button (`data-variant="donate"`, new tab with sr text). JSON-LD `DonateAction` targets the platform.
  - **`+ irsApproved: true`** (test EIN `12-3456789`): adds "Steady Strides is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law. EIN: 12-3456789".
- [x] `irsApproved:false`: `grep -cE "501\(c\)|EIN" dist/get-involved/index.html` gives 0 (preview and production).
- [x] R-INV-6: in real Chrome at 375px and 1280px, opening each `#hash` puts its h2 at 128px / 157px, below the 64px sticky header. The jump nav works by keyboard (Tab order volunteer → partner → donate → stay-connected, Enter navigates).
- [ ] Netlify form detection: can only be checked on the deploy preview. Both forms render static `data-netlify="true"` markup with `form-name` and the honeypot, so the Integrator should confirm in Netlify → Forms (P1-INT-01).

## V-PAGE
V-CORE: build ✔, check 0/0/0 ✔, lint ✔ (html-validate clean), test 43/43 ✔ (copy test included). V-DIST: `verify:dist` ✔ ("Checked 9 HTML pages", so the `/get-involved/#donate` anchor finding from QA-01 is resolved), `verify:flags` ✔. `verify:links` ✔ (14 links). V-A11Y: 9/9 pages pass axe. V-PROD: `CONTEXT=production` build passes `verify:dist`, with no `content-slot`, `preview-notice` or `unsourced` markup. Prettier is clean.

## Concerns
- The "coming soon" line is `pending()` per design §2.5 (P, DN-20), while R-INV-4 calls it a `ui()` line. I followed design.md, which is higher in the source-of-truth order, and the flags register (OWNER-13 lists the Donate "coming soon" line).
- The page is still listed in MobileCTABar's hide set. That is P2, per §2.5 CTAs.
