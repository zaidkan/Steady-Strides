# Strict citation verification

Context: At `c80d71e`, running `SS_STRICT=1 SS_GALLERY=1 npm run build` exits 1 while rendering `/404.html`. Footer calls `requireAtLaunch()`, which immediately throws `Open launch flags` in `src/lib/launch.ts`. The gallery renders later, so the command cannot reach the required `Unverified claim <id>` error. The launch helper, Footer, and Astro integration are outside P1-CIT-01 ownership.

Option A: Have the Integrator collect missing launch values during rendering and report them from the existing `astro:build:done` hook. The standalone strict gallery build can then exercise the citation guard. Option B: Accept isolated strict citation verification on this task and defer the combined strict-build acceptance to integration. Option A preserves the task's exact verification command.

Resolved. The dispatcher approved option B. P1-CIT-01 verifies strict citation errors in isolation. P1-INT-01 owns the combined strict gallery build check.

# Citation copy and preview notice

Design §1.4 prescribes the unsourced badge, source-link badge, source link aria-label, and back-link text, but limits component text to props or `site.ts`/`forms.ts`. The frozen props and current site/form copy have no fields for these labels. P1-CIT-01 can store the exact strings as `ui()` values in its owned citation content module without changing those contracts. Design §3.5 also calls for unsourced claims in the sitewide PreviewNotice, which P1-FLG-01 owns.

Resolved. The dispatcher approved the citation labels in `src/content/sources.ts` and left the sitewide PreviewNotice integration with P1-FLG-01.
