DECISION NEEDED: Who may change `src/dev/fixtures/SEO.astro` so the SS_GALLERY build passes html-validate?

Context: An SS_GALLERY build plus `npx html-validate "dist/**/*.html"` reports `element-permitted-parent: <title> element requires a <head> element as parent` in `dist/dev/components/index.html`. The FND-03 stub fixture wraps `<SEO/>` in a `<template>` in the page body. SEO.astro must emit a real `<title>` (X-SEO-1, BaseLayout puts it in `<head>`), so no change inside SEO.astro can make that fixture valid. `src/dev/fixtures/SEO.astro` (and `JsonLd.astro`) are not in any task's `Owns` line, so editing them here fails `verify:ownership`. The regular `npm run lint` (no gallery) passes.

Options:
A) The Integrator (or a P1-SEO-01-F1 round with the fixture added to Owns) replaces the fixture body with a static, escaped preview of the head output, for example:
   ```astro
   ---
   import { site } from '../../content/site';
   ---
   <p>SEO renders only inside <code>&lt;head&gt;</code>. View source on any page. Title: {site.seo.homeTitle}</p>
   ```
B) Drop the SEO fixture from the gallery. SEO is head-only and has no visual states.

Recommended: A. It keeps a gallery entry and validates cleanly.

Blocking: no. Everything in P1-SEO-01's Owns is done and verified. The two other gallery html-validate errors (`tel-non-breaking`) come from the ExternalLink fixture (PRIMITIVES).
