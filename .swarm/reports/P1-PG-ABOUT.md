# P1-PG-ABOUT report: About page

Branch `p1/p1-pg-about`, based on `origin/swarm/p1` @ a407b40.

## Delivered (Owns only)
- `src/content/pages/about.ts`: the full `AboutContent`.
  - Owner copy is verbatim: h1, Mission, Vision, Purpose, the Who We Serve heading and 4 items, "Our Story", "Our Team", "Partner with us", "Why It Matters".
  - `story: null` and `team: []` by default.
  - `aboutStoryCard.founder` holds the founder name/title line, which AboutContent has no field for.
  - `aboutSlots` holds the `ui()` ContentSlot labels. The labels deliberately avoid the brief's placeholder words.
  - The brief's "[Name], [Title]…" placeholder and the owner's italic instructions are never copied.
- `src/pages/about.astro`: sections in §2.2 order:
  - h1, `#mission`, `#vision`, `#purpose`, `#who-we-serve` (mist, a real `<ul>`).
  - `#our-story` card: story text, founder line, and the `aboutStory` photo. Each part falls back to an OWNER-06 ContentSlot while empty.
  - `#our-team` grid: TeamMember cards, or 3 dashed OWNER-07 cards.
  - Next steps: two secondary Buttons to `/get-involved/#partner` and `/why-it-matters/`.
  - Both conditional sections render on previews and are hidden in production while empty (`requireAtLaunch` records OWNER-06/07).
  - JSON-LD: `AboutPage` with `mainEntity` pointing to the NGO. It adds `member` Person entries only when `team` has entries.

## Acceptance
- [x] R-ABOUT-1…4. Headings run h1 → h2 ×6 with no skips (TeamMember h3s nest under "Our Team").
- [x] The dev build shows the story card and 3 dashed team cards. `V-PROD`: `grep -c "Our Story" dist/about/index.html` gives **0** ("Our Team" also 0, with 0 content-slot or preview-notice).
- [x] Local test with a fake story, founder and team (reverted, never committed): the story text, "Test Founder, Test Founder Role", the TeamMember card and JSON-LD `member` all render. Production keeps both sections with 0 slots.
- [x] Copy test passes (in 43/43).
- [x] No placeholder pattern (`[`, "Name", "Title", "bio") in the visible text of `dist/about/index.html`, in preview or production. The raw grep finds `[` only in inline CSS and JSON-LD arrays.

## V-PAGE
- V-CORE: build ✔, check 0/0/0 ✔, lint (eslint + html-validate) ✔, test 43/43 ✔, prettier clean.
- V-DIST: `verify:dist` ✔ and `verify:flags` ✔. `verify:links` ✔.
- V-A11Y: 9/9 pass axe.
- V-PROD: ✔.
- Keyboard pass at 375px and 1280px: skip link → header → "Partner with us" → "Why It Matters" → footer. ContentSlots are never focusable.

## Notes
- The `aboutStory` photo slot uses OWNER-06, per the §9.3 table (the story card is a single OWNER-06 item), not OWNER-08.
