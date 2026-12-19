# P2-PG-CON report: Contact visual pass

Branch `p2/p2-pg-con`, based on `origin/swarm/p2` @ 4166522. Only `src/pages/contact.astro` changed: composition only, with no copy, content, Props, section-order, anchor or logic changes.

## Delivered (visual-spec §2.6 + design §2.6 P2)
- **Page header:** h1 + `p.lead`.
- **Below 64em:** header (paper), then `#message` (paper, prose; the form at full width ≤ `--measure`), then `#details` as a mist band (prose).
- **At ≥ 64em**, the "P2 alternative" from design §2.6:
  - A `.contact-split` wrapper puts `#message` (3fr, wider) and `#details` (2fr) side by side in one `--container-max` row, with their tops aligned.
  - `#details` becomes a **mist card** (space-l padding, `--radius-m`, no border or shadow).
  - Both sections keep their ids and DOM order, and the header joins the row's left edge.
  - At 1280 the form is 624px wide and the card 416px.
- **Details `dl`:** `dt` bold with `dd` below it on mobile, a 10rem / 1fr grid at md (768), and stacked again inside the narrower card at lg. Row gap is `--space-s`.
- **Section padding overrides** use `:global(.section.<class>[data-tone])`:
  - `contact-head`: bottom padding `--space-xl` at lg.
  - `message-col` and `details-col`: block padding 0 at lg (the row gets the section padding instead).
  - `details-col`: card padding.
  - The containers inside both columns drop their own max-width and inline padding at lg.
- **MobileCTABar:** already hidden on `/contact/`.

## Acceptance
- [x] **Recipe:** checked at 320/375/768/1024/1280/1440, preview and production.
- [x] **No horizontal scroll at 320:** none at any width.
- [x] **200% zoom:** 640×450 at DPR 2, no horizontal scroll.
- [x] **axe 0:** V-A11Y 9/9.
- [x] **Lighthouse:** Contact 100/100/100, CLS 0.
- [x] **Hash targets:** `#message` and `#details` land their h2 below the header.
- [x] **Form:** wider than the details column at ≥ 64em.
- [x] **Details:** on mist (a band on mobile, a card at lg).
- [x] **Design verify:** `/contact/?interest=partnership` preselects "Partnership". An empty submit focuses the error summary.
- [x] **Production:** detail rows without owner data are hidden; only Location shows.

## Verify
- V-CORE: build ✔, check 0/0 ✔, lint ✔, prettier ✔, test 43/43 ✔.
- V-DIST + flags ✔.
- V-A11Y 9/9 ✔.
- V-PROD ✔.
- V-LH ✔ on the rerun (see below).
- V-OWN: see the PR.

## Observations
- **First V-LH run failed on `/about/`** (perf 83, CLS 0.34). That page is not touched here. The rerun passed all 9 pages, so the result is flaky, but it's worth watching About's layout shift (the PG-ABOUT story/team blocks or the font swap).
- **Production details card:** it holds only Location until OWNER-02/03/04 arrive, so it is short beside the form. That is acceptable, and it fills in as the owner supplies details.
