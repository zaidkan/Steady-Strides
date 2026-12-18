# P1-SEO-01 report: SEO head, JSON-LD, robots, OG image, favicons

Branch `p1/p1-seo-01`, based on `origin/swarm/p1` @ 0b0924a.

## Delivered (Owns only)
- `SEO.astro`:
  - The title rule. Description, and canonical built from `SITE_URL`.
  - `robots noindex` when `noindex` is set (BaseLayout forces it on non-production).
  - OG: type, site_name, locale, title, description, url, and an absolute `og:image` (default `/og-default.png`, with width and height). The page's `seo.ogImage` wins.
  - Twitter: `summary_large_image`, title, description, image.
  - Favicon links: `favicon.ico` (16/32/48), `favicon-32.png`, `apple-touch-icon.png`.
- `JsonLd.astro`: always emits `ngoSchema()` first (X-SEO-3; BaseLayout passes only page entries), then the page's entries. Duplicate `NGO` entries are dropped, and `<` is escaped as `<`.
- `src/lib/seo.ts`:
  - `ngoSchema()`: `NGO`, with `@id`, url, logo (absolute), description, slogan, areaServed, address. `email` and `sameAs` appear only when set. `nonprofitStatus` and `taxID` appear **only** when `irsApproved`.
  - `websiteSchema()` and `pageSchema(type, extras)` link to the org and site by `@id`.
  - Also `defaultOgImage` and `robotsTxt()`.
- `src/pages/robots.txt.ts`: production gets `Allow: /` plus `Sitemap: {SITE_URL}/sitemap-index.xml`. Every other context gets `Disallow: /`.
- `public/og-default.png` (1200×630, 49 KB), `favicon-32.png`, `apple-touch-icon.png` (180), `favicon.ico` (PNG-in-ICO: 16/32/48).
  - Generated once with sharp from `src/assets/brand/logo-full.png` and `logo-mark.png`, trimmed, without recoloring.
  - OG: logo on white with a navy (#0B2A5B) bottom band. Icons: the S-mark padded square with its own #F8F8F8 field.
  - The generator script is in the PR body (not committed).

## Acceptance
- [x] Every page (9/9) has title, description, canonical, `og:title`, `og:description`, `og:image`, `og:url`, and `twitter:card`.
- [x] JSON-LD passes validator.schema.org: Home `NGO` gives 0 errors and 0 warnings. A sample of `NGO` + `WebSite` + `AboutPage`, matching the `websiteSchema()` and `pageSchema()` output, also gives 0 errors and 0 warnings.
- [x] With `irsApproved:false`, `dist/**/*.html` has no `nonprofitStatus`, `taxID`, or `501` (grep exit 1).
- [x] Non-production `robots.txt` is `User-agent: * / Disallow: /`. With `CONTEXT=production SITE_URL=https://example.org` it is `Allow: /` plus `Sitemap: https://example.org/sitemap-index.xml`.

V-CORE: build ✔, check 0/0/0 ✔, lint ✔, test 31/31 ✔. `verify:dist` (preview and production): no SEO findings; the only failure is the known `/get-involved/#donate`. Prettier is clean.

## Concerns
| ID | Severity | File | Lane | Note |
|---|---|---|---|---|
| SEO01-1 | should | `src/dev/fixtures/SEO.astro` | Integrator (unowned) | `<title>` inside `<template>` fails html-validate on SS_GALLERY builds. It can't be fixed inside SEO.astro and the fixture is not in any Owns. See `.swarm/decisions/P1-SEO-01.md` (non-blocking, with a patch) |
| SEO01-2 | could | `src/lib/seo.ts` | SEO → P3-CNT-01 | The NGO `logo` URL is the hashed `/_astro/logo-full.*.png`. It is valid, but the hash changes whenever the logo changes. A stable `public/logo.png` could be added once DN-01 delivers the SVG/PNG |
| SEO01-3 | info | `public/*` | P3-CNT-01 | Interim images keep the opaque #F8F8F8 logo field (AGENT-08). It is faintly visible on the white OG field |
